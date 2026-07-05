import React, { useMemo, useState } from 'react';
import useTapeFeedbackStore from '../useTapeFeedbackStore';
import MentionInput from './MentionInput';

export default function TapeReplyForm({ commentId }) {
    const { isReplySubmitting, setActiveReplyCommentId, submitReply } = useTapeFeedbackStore();
    const [reply, setReply] = useState('');
    const [mentionUsers, setMentionUsers] = useState([]);
    const trimmedReply = useMemo(() => reply.trim(), [reply]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!trimmedReply || isReplySubmitting) {
            return;
        }

        const didSubmit = await submitReply(commentId, {
            reply: trimmedReply,
            mention_user_ids: mentionUsers.map((user) => user.id),
        });

        if (didSubmit) {
            setReply('');
            setMentionUsers([]);
        }
    };

    return (
        <form className="mt-2 space-y-1.5 rounded-lg bg-base-200/50 p-2" onSubmit={handleSubmit}>
            <MentionInput
                value={reply}
                placeholder="Write a reply"
                minHeightClassName="min-h-14"
                selectedUsers={mentionUsers}
                onChange={setMentionUsers}
                onValueChange={setReply}
            />
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-base-content/50">{trimmedReply.length}/1000</span>
                <div className="flex gap-2">
                    <button type="button" className="btn btn-xs btn-ghost" onClick={() => setActiveReplyCommentId(null)}>
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-xs btn-neutral text-neutral-content" disabled={!trimmedReply || isReplySubmitting}>
                        {isReplySubmitting ? 'Replying...' : 'Reply'}
                    </button>
                </div>
            </div>
        </form>
    );
}
