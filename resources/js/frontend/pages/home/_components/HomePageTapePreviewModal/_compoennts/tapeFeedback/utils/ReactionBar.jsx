import React from 'react';
import { Heart, ThumbsUp } from 'lucide-react';
import { saveAuthRedirectIntent } from '@/shared/authRedirect';
import useAuth from '@/shared/hooks/useAuth';
import useTapeFeedbackStore from '../useTapeFeedbackStore';
import { REACTION_OPTIONS } from './tapeFeedbackConstants';

const REACTION_STYLES = {
    like: 'bg-[#1877f2] text-white',
    love: 'bg-[#f33e58] text-white',
    angry: 'bg-[#f7b125] text-[#7a3a00]',
    laugh: 'bg-[#f7b125] text-[#7a3a00]',
};

function ReactionIcon({ reaction }) {
    if (reaction === 'like') {
        return <ThumbsUp className="size-3 fill-current" aria-hidden="true" />;
    }

    if (reaction === 'love') {
        return <Heart className="size-3 fill-current" aria-hidden="true" />;
    }

    if (reaction === 'angry') {
        return (
            <svg className="size-3.5" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.18" />
                <path d="M5.2 7.4 8.1 8.6M14.8 7.4l-2.9 1.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <circle cx="7.4" cy="10" r="1" fill="currentColor" />
                <circle cx="12.6" cy="10" r="1" fill="currentColor" />
                <path d="M7.1 14.2c1.8-1.1 3.9-1.1 5.8 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            </svg>
        );
    }

    return (
        <svg className="size-3.5" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.18" />
            <path d="M5.9 7.8c.9.9 2 .9 2.9 0M11.2 7.8c.9.9 2 .9 2.9 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <path d="M6.6 11.5c1.7 2.8 5.1 2.8 6.8 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            <path d="M15.4 10.6c1 1.6.8 2.8-.3 3.2-1.1-.7-1.1-1.8.3-3.2Z" fill="#45aaf2" />
        </svg>
    );
}

export default function ReactionBar({
    counts = {},
    targetId,
    targetType,
    viewerReaction,
}) {
    const { isAuthenticated } = useAuth();
    const { isReactionUpdating, react, tapeId } = useTapeFeedbackStore();

    const requireSignIn = () => {
        saveAuthRedirectIntent(tapeId, { comment: true });
        window.location.href = '/sign-in';
    };

    const handleClick = (reaction) => {
        if (!isAuthenticated) {
            requireSignIn();
            return;
        }

        react(targetType, targetId, viewerReaction, reaction);
    };

    return (
        <div className="flex flex-wrap gap-1">
            {REACTION_OPTIONS.map((option) => {
                const isActive = viewerReaction === option.value;
                const count = Number(counts?.[option.value] || 0);
                const iconClassName = REACTION_STYLES[option.value] || REACTION_STYLES.like;

                return (
                    <button
                        key={option.value}
                        type="button"
                        className={`btn btn-xs h-6 min-h-6 rounded-full border border-base-300 bg-base-100 px-1.5 text-[11px] text-base-content shadow-sm hover:bg-base-200 ${
                            isActive ? 'ring-2 ring-primary/40' : ''
                        }`}
                        disabled={isAuthenticated && isReactionUpdating}
                        aria-label={option.label}
                        title={option.label}
                        onClick={() => handleClick(option.value)}
                    >
                        <span className={`grid size-4 place-items-center rounded-full ${iconClassName}`}>
                            <ReactionIcon reaction={option.value} />
                        </span>
                        {count ? <span className="font-normal opacity-80">{count}</span> : null}
                    </button>
                );
            })}
        </div>
    );
}
