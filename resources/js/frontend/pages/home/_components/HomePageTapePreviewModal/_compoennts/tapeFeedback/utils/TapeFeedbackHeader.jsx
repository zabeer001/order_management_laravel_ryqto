import React from 'react';
import TapeReportButton from '../../tapeReports/TapeReportButton';

export default function TapeFeedbackHeader({
    isAuthenticated,
    isLoading,
    previewTapeId,
    shouldOpenReport,
    onSignInToComment,
}) {
    return (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h4 className="text-sm font-black">Tape Discussion</h4>
                <p className="text-[11px] text-base-content/60">Share a note or detail about this tape.</p>
            </div>
            <div className="flex items-center gap-2">
                <TapeReportButton previewTapeId={previewTapeId} shouldOpenReport={shouldOpenReport} />
                {isLoading ? <span className="loading loading-spinner loading-sm text-base-content/50" /> : null}
                {!isAuthenticated ? (
                    <button type="button" className="btn btn-xs btn-neutral text-neutral-content" onClick={onSignInToComment}>
                        Sign in to comment
                    </button>
                ) : null}
            </div>
        </div>
    );
}
