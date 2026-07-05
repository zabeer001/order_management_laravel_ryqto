import { create } from 'zustand';
import {
    createTapeComment,
    createTapeCommentReply,
    fetchTapeComments,
    removeCommentReaction,
    upsertCommentReaction,
} from './utils/tapeCommentsApi';
import { getErrorMessage } from './utils/tapeFeedbackUtils';

const REACTION_NOTICE_MESSAGES = {
    like: 'Thanks, you liked this {target}.',
    love: 'Wow, you loved this {target}.',
    angry: 'Sorry, anger added to this {target}.',
    laugh: 'Haha, you laughed at this {target}.',
};

let reactionNoticeTimeoutId = null;

const initialState = {
    tapeId: null,
    comments: [],
    isLoading: false,
    isSubmitting: false,
    error: '',
    message: '',
    sentiment: 'neutral',
    rating: '',
    comment: '',
    mentionUsers: [],
    activeReplyCommentId: null,
    isReplySubmitting: false,
    isReactionUpdating: false,
    reactionNotice: '',
};

function clearReactionNoticeTimeout() {
    if (reactionNoticeTimeoutId) {
        window.clearTimeout(reactionNoticeTimeoutId);
        reactionNoticeTimeoutId = null;
    }
}

const useTapeFeedbackStore = create((set, get) => ({
    ...initialState,

    resetForTape: (tapeId = null) => {
        clearReactionNoticeTimeout();
        set({
            ...initialState,
            tapeId,
        });
    },

    setSentiment: (sentiment) => set({ sentiment }),
    setRating: (rating) => set({ rating }),
    clearRating: () => set({ rating: '' }),
    setComment: (comment) => set({ comment }),
    setMentionUsers: (mentionUsers) => set({ mentionUsers }),
    setActiveReplyCommentId: (activeReplyCommentId) => set({ activeReplyCommentId }),
    clearReactionNotice: () => {
        clearReactionNoticeTimeout();
        set({ reactionNotice: '' });
    },

    loadComments: async (tapeId) => {
        if (!tapeId) {
            return;
        }

        set({ isLoading: true, error: '' });

        try {
            const payload = await fetchTapeComments(tapeId);
            const data = payload?.data;

            set({ comments: Array.isArray(data) ? data : [] });
        } catch (loadError) {
            set({ error: loadError?.message || 'Failed to load comments.' });
        } finally {
            set({ isLoading: false });
        }
    },

    submitComment: async () => {
        const { comment, isSubmitting, loadComments, mentionUsers, rating, sentiment, tapeId } = get();
        const trimmedComment = comment.trim();

        if (!tapeId || !trimmedComment || isSubmitting) {
            return;
        }

        set({ isSubmitting: true, error: '', message: '' });

        try {
            await createTapeComment(tapeId, {
                sentiment,
                rating: rating || null,
                comment: trimmedComment,
                mention_user_ids: mentionUsers.map((user) => user.id),
            });

            set({
                sentiment: 'neutral',
                rating: '',
                comment: '',
                mentionUsers: [],
                message: 'Comment posted.',
            });
            await loadComments(tapeId);
        } catch (submitError) {
            set({ error: getErrorMessage(submitError, 'Failed to post comment.') });
        } finally {
            set({ isSubmitting: false });
        }
    },

    submitReply: async (commentId, payload) => {
        const { loadComments, tapeId } = get();

        if (!tapeId) {
            return false;
        }

        set({ isReplySubmitting: true, error: '', message: '' });

        try {
            await createTapeCommentReply(commentId, payload);
            set({
                activeReplyCommentId: null,
                message: 'Reply posted.',
            });
            await loadComments(tapeId);
            return true;
        } catch (replyError) {
            set({ error: getErrorMessage(replyError, 'Failed to post reply.') });
            return false;
        } finally {
            set({ isReplySubmitting: false });
        }
    },

    showReactionNotice: (targetType, reaction, isRemoving = false) => {
        clearReactionNoticeTimeout();

        const targetLabel = targetType === 'reply' ? 'reply' : 'comment';
        const nextNotice = isRemoving
            ? 'Reaction removed.'
            : (REACTION_NOTICE_MESSAGES[reaction] || 'Reaction added.').replace('{target}', targetLabel);

        set({ reactionNotice: nextNotice });
        reactionNoticeTimeoutId = window.setTimeout(() => {
            set({ reactionNotice: '' });
            reactionNoticeTimeoutId = null;
        }, 2400);
    },

    react: async (targetType, targetId, currentReaction, nextReaction) => {
        const { isReactionUpdating, loadComments, showReactionNotice, tapeId } = get();

        if (!tapeId || isReactionUpdating) {
            return;
        }

        set({ isReactionUpdating: true, error: '' });

        try {
            if (currentReaction === nextReaction) {
                await removeCommentReaction(targetType, targetId);
                showReactionNotice(targetType, nextReaction, true);
            } else {
                await upsertCommentReaction(targetType, targetId, nextReaction);
                showReactionNotice(targetType, nextReaction);
            }

            await loadComments(tapeId);
        } catch (reactionError) {
            set({ error: getErrorMessage(reactionError, 'Failed to update reaction.') });
        } finally {
            set({ isReactionUpdating: false });
        }
    },
}));

export default useTapeFeedbackStore;
