import React from 'react';
import { saveAuthRedirectIntent } from '@/shared/authRedirect';
import useAuth from '@/shared/hooks/useAuth';
import useTapeFeedbackStore from '../useTapeFeedbackStore';
import ReactionBar from './ReactionBar';
import TapeReplyForm from './TapeReplyForm';
import { TARGET_COMMENT, TARGET_REPLY } from './tapeFeedbackConstants';
import { formatDateTime } from './tapeFeedbackUtils';

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function MentionedText({ mentions = [], text = '' }) {
    const mentionAliases = mentions
        .map((mention) => mention.user)
        .filter((user) => user?.name)
        .flatMap((user) => {
            const firstName = user.name.trim().split(/\s+/)[0];

            return [
                { label: user.name, user },
                firstName && firstName !== user.name ? { label: firstName, user } : null,
            ].filter(Boolean);
        })
        .sort((firstAlias, secondAlias) => secondAlias.label.length - firstAlias.label.length);

    if (!mentionAliases.length || !text) {
        return text;
    }

    const mentionByLabel = new Map(mentionAliases.map((alias) => [alias.label, alias.user]));
    const mentionPattern = mentionAliases.map((alias) => escapeRegExp(alias.label)).join('|');
    const mentionRegex = new RegExp(`@(${mentionPattern})(?=\\s|$|[.,!?;:])`, 'g');
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = mentionRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push(text.slice(lastIndex, match.index));
        }

        const mentionedUser = mentionByLabel.get(match[1]);

        parts.push(
            <button
                key={`${mentionedUser.id}-${match.index}`}
                type="button"
                className="mx-0.5 inline-flex rounded-full bg-primary px-1.5 py-0.5 text-xs font-semibold leading-none text-primary-content align-baseline"
                title={`Mentioned ${mentionedUser.name}`}
            >
                @{match[1]}
            </button>
        );

        lastIndex = mentionRegex.lastIndex;
    }

    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }

    return parts;
}

function TapeReplyItem({ item }) {
    return (
        <article className="rounded-md border border-base-300 bg-base-100/70 p-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-sm font-semibold">{item.user?.name || 'User'}</span>
                <time className="text-[11px] text-base-content/50">{formatDateTime(item.created_at)}</time>
            </div>
            <p className="mt-1 whitespace-pre-wrap text-sm leading-5 text-base-content/80">
                <MentionedText mentions={item.mentions} text={item.reply} />
            </p>
            <div className="mt-2">
                <ReactionBar
                    counts={item.reaction_counts}
                    targetId={item.id}
                    targetType={TARGET_REPLY}
                    viewerReaction={item.viewer_reaction}
                />
            </div>
        </article>
    );
}

function TapeCommentItem({ item }) {
    const { isAuthenticated } = useAuth();
    const { activeReplyCommentId, setActiveReplyCommentId, tapeId } = useTapeFeedbackStore();

    const requireSignIn = () => {
        saveAuthRedirectIntent(tapeId, { comment: true });
        window.location.href = '/sign-in';
    };

    return (
        <article className="rounded-lg border border-base-300 p-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-sm font-semibold">{item.user?.name || 'User'}</span>
                </div>
                <time className="text-[11px] text-base-content/50">{formatDateTime(item.created_at)}</time>
            </div>
            <p className="mt-1 whitespace-pre-wrap text-sm leading-5 text-base-content/80">
                <MentionedText mentions={item.mentions} text={item.comment} />
            </p>

            <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                <ReactionBar
                    counts={item.reaction_counts}
                    targetId={item.id}
                    targetType={TARGET_COMMENT}
                    viewerReaction={item.viewer_reaction}
                />
                <button
                    type="button"
                    className="btn btn-xs btn-ghost self-start"
                    onClick={() => (isAuthenticated ? setActiveReplyCommentId(item.id) : requireSignIn())}
                >
                    Reply
                </button>
            </div>

            {activeReplyCommentId === item.id ? (
                <TapeReplyForm commentId={item.id} />
            ) : null}

            {Array.isArray(item.replies) && item.replies.length ? (
                <div className="mt-2 space-y-1.5 border-l border-base-300 pl-2">
                    {item.replies.map((reply) => (
                        <TapeReplyItem
                            key={reply.id}
                            item={reply}
                        />
                    ))}
                </div>
            ) : null}
        </article>
    );
}

export default function TapeCommentList() {
    const { comments, error, isLoading } = useTapeFeedbackStore();

    return (
        <div className="space-y-2">
            {!isLoading && comments.length === 0 && !error ? (
                <p className="rounded-lg border border-dashed border-base-300 p-3 text-center text-sm text-base-content/60">
                    No comments yet.
                </p>
            ) : null}

            {comments.map((item) => (
                <TapeCommentItem
                    key={item.id}
                    item={item}
                />
            ))}
        </div>
    );
}
