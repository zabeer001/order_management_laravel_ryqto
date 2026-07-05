import React, { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { saveAuthRedirectIntent } from '@/shared/authRedirect';
import useAuth from '@/shared/hooks/useAuth';
import useTapeFeedbackStore from './useTapeFeedbackStore';
import TapeCommentForm from './utils/TapeCommentForm';
import TapeCommentList from './utils/TapeCommentList';
import TapeFeedbackHeader from './utils/TapeFeedbackHeader';

export default function TapeFeedbackSection({ tapeId, shouldFocus = false, shouldOpenReport = false }) {
    const { isAuthenticated } = useAuth();
    const {
        clearReactionNotice,
        error,
        isLoading,
        loadComments,
        message,
        reactionNotice,
        resetForTape,
    } = useTapeFeedbackStore();
    const sectionRef = useRef(null);

    useQuery({
        queryKey: ['tape-comments', tapeId],
        queryFn: async () => {
            resetForTape(tapeId);
            await loadComments(tapeId);
            return true;
        },
        enabled: Boolean(tapeId),
        retry: false,
        refetchOnWindowFocus: false,
    });

    useEffect(() => () => {
        clearReactionNotice();
    }, [clearReactionNotice]);

    useEffect(() => {
        if (!shouldFocus || !sectionRef.current) {
            return;
        }

        window.setTimeout(() => {
            sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }, [shouldFocus, tapeId]);

    const handleSignInToComment = () => {
        saveAuthRedirectIntent(tapeId, { comment: true });
        window.location.href = '/sign-in';
    };

    return (
        <section ref={sectionRef} className="rounded-xl border border-base-300 bg-base-100 p-3 sm:p-4">
            {reactionNotice ? (
                <div className="toast toast-top toast-center z-[80]">
                    <div className="alert alert-info min-h-0 py-2 text-sm shadow-lg">
                        <span>{reactionNotice}</span>
                    </div>
                </div>
            ) : null}

            <TapeFeedbackHeader
                isAuthenticated={isAuthenticated}
                isLoading={isLoading}
                previewTapeId={tapeId}
                shouldOpenReport={shouldOpenReport}
                onSignInToComment={handleSignInToComment}
            />

            <TapeCommentList />

            <div className="mt-2 space-y-2">
                {isAuthenticated ? (
                    <TapeCommentForm />
                ) : null}

                {message ? <div className="alert alert-success py-2 text-sm">{message}</div> : null}
                {error ? <div className="alert alert-error py-2 text-sm">{error}</div> : null}
            </div>
        </section>
    );
}
