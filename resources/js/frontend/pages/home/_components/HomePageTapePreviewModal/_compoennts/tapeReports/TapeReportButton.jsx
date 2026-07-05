import React, { useMemo, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Flag } from 'lucide-react';
import { saveAuthRedirectIntent } from '@/shared/authRedirect';
import useAuth from '@/shared/hooks/useAuth';
import { createTapeReport } from '@/shared/tapeReportsApi';

export default function TapeReportButton({ previewTapeId, shouldOpenReport = false }) {
    const { isAuthenticated } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [description, setDescription] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const trimmedDescription = useMemo(() => description.trim(), [description]);

    const resetModal = () => {
        setDescription('');
        setMessage('');
        setError('');
    };

    const openModal = () => {
        if (!previewTapeId) {
            return;
        }

        if (!isAuthenticated) {
            saveAuthRedirectIntent(previewTapeId, { report: true });
            window.location.href = '/sign-in';
            return;
        }

        resetModal();
        setIsOpen(true);
    };

    const closeModal = () => {
        if (reportMutation.isPending) {
            return;
        }

        setIsOpen(false);
        resetModal();
    };

    const reportMutation = useMutation({
        mutationFn: () => createTapeReport(previewTapeId, trimmedDescription),
        onSuccess: (payload) => {
            setMessage(payload?.message || 'Report submitted.');
            setDescription('');
            window.setTimeout(() => {
                setIsOpen(false);
                setMessage('');
            }, 700);
        },
        onError: (submitError) => {
            const validationError = Object.values(submitError?.payload?.errors || {})?.[0]?.[0];
            setError(validationError || submitError?.message || 'Failed to submit report.');
        },
    });

    const isSubmitting = reportMutation.isPending;

    useQuery({
        queryKey: ['open-tape-report-modal', previewTapeId, shouldOpenReport, isAuthenticated],
        queryFn: () => {
            openModal();
            return true;
        },
        enabled: Boolean(shouldOpenReport && previewTapeId),
        retry: false,
        staleTime: Infinity,
    });

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!trimmedDescription || isSubmitting) {
            return;
        }

        setMessage('');
        setError('');
        reportMutation.mutate();
    };

    return (
        <>
            <button
                type="button"
                className="btn btn-sm btn-circle self-start border border-base-300/80 bg-base-100/90 hover:bg-base-200/70"
                aria-label="Report issue"
                title="Report issue"
                onClick={openModal}
            >
                <Flag size={16} />
            </button>

            {isOpen ? (
                <div className="fixed inset-0 z-[260] flex items-center justify-center bg-base-300/55 p-4 backdrop-blur-sm">
                    <form
                        className="w-full max-w-lg rounded-xl border border-base-300 bg-base-100 p-4 shadow-2xl"
                        onSubmit={handleSubmit}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <h3 className="text-base font-black">Report issue</h3>
                                <p className="text-xs text-base-content/60">Tell the editors what looks wrong.</p>
                            </div>
                            <button
                                type="button"
                                className="btn btn-xs btn-circle btn-ghost"
                                aria-label="Close report form"
                                onClick={closeModal}
                            >
                                x
                            </button>
                        </div>

                        <textarea
                            className="textarea textarea-bordered mt-3 min-h-28 w-full resize-y text-sm leading-5"
                            value={description}
                            maxLength={1000}
                            placeholder="Describe the issue"
                            disabled={isSubmitting}
                            onChange={(event) => setDescription(event.target.value)}
                        />

                        <div className="mt-2 flex items-center justify-between gap-3">
                            <span className="text-xs text-base-content/50">{trimmedDescription.length}/1000</span>
                            <div className="flex gap-2">
                                <button type="button" className="btn btn-sm btn-ghost" disabled={isSubmitting} onClick={closeModal}>
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-sm btn-neutral text-neutral-content"
                                    disabled={!trimmedDescription || isSubmitting}
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit'}
                                </button>
                            </div>
                        </div>

                        {message ? <div className="alert alert-success mt-3 py-2 text-sm">{message}</div> : null}
                        {error ? <div className="alert alert-error mt-3 py-2 text-sm">{error}</div> : null}
                    </form>
                </div>
            ) : null}
        </>
    );
}
