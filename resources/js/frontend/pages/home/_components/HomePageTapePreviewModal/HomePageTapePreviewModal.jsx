import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  clearPreviewCommentFocusInUrl,
  shouldFocusPreviewCommentFromUrl,
  shouldOpenPreviewReportFromUrl,
} from "@/shared/authRedirect";
import useHomePageStore from "../../_store/useHomePageStore";
import PreviewHeader from "./_compoennts/PreviewHeader";
import PreviewImageGallery from "./_compoennts/PreviewImageGallery";
import PreviewDetailsTable from "./_compoennts/PreviewDetailsTable";
import PreviewZoomOverlay from "./_compoennts/PreviewZoomOverlay";
import { PreviewErrorState, PreviewLoadingState } from "./_compoennts/PreviewStatus";
import TapeFeedbackSection from "./_compoennts/tapeFeedback/TapeFeedbackSection";
import {
  buildImageItems,
  buildPreviewDetails,
  getTapeTitle,
  isTruthyFlag,
} from "./_compoennts/previewUtils";

export default function HomePageTapePreviewModal() {
  const [zoomedImageIndex, setZoomedImageIndex] = useState(null);
  const [shouldFocusComment, setShouldFocusComment] = useState(false);
  const [shouldOpenReport, setShouldOpenReport] = useState(false);
  const isPreviewOpen = useHomePageStore((state) => state.isPreviewOpen);
  const previewTapeId = useHomePageStore((state) => state.previewTapeId);
  const previewTape = useHomePageStore((state) => state.previewTape);
  const previewLoading = useHomePageStore((state) => state.previewLoading);
  const previewError = useHomePageStore((state) => state.previewError);
  const closeTapePreview = useHomePageStore((state) => state.closeTapePreview);
  const retryTapePreview = useHomePageStore((state) => state.retryTapePreview);

  const handleClosePreview = useCallback(() => {
    setZoomedImageIndex(null);
    closeTapePreview();
  }, [closeTapePreview]);

  const tapeTitle = getTapeTitle(previewTape, previewTapeId);
  const previewTapeDisplayId = previewTape?.tape_id || previewTapeId;
  const details = useMemo(() => buildPreviewDetails(previewTape), [previewTape]);
  const imageItems = useMemo(() => buildImageItems(previewTape), [previewTape]);
  const qaTone = isTruthyFlag(previewTape?.qa_checked) ? "success" : "warning";
  const qaLabel = isTruthyFlag(previewTape?.qa_checked) ? "Yes" : "No";
  const hasPreviewData = Boolean(previewTape);
  const canNavigateZoom = imageItems.length > 1;
  const zoomedImageSrc =
    zoomedImageIndex !== null && imageItems[zoomedImageIndex]
      ? imageItems[zoomedImageIndex].src
      : null;

  const handlePrevZoom = () => {
    if (!canNavigateZoom || zoomedImageIndex === null) {
      return;
    }

    setZoomedImageIndex((prevIndex) => {
      if (prevIndex === null) {
        return prevIndex;
      }
      return (prevIndex - 1 + imageItems.length) % imageItems.length;
    });
  };

  const handleNextZoom = () => {
    if (!canNavigateZoom || zoomedImageIndex === null) {
      return;
    }

    setZoomedImageIndex((prevIndex) => {
      if (prevIndex === null) {
        return prevIndex;
      }
      return (prevIndex + 1) % imageItems.length;
    });
  };

  useEffect(() => {
    if (!isPreviewOpen) {
      return undefined;
    }

    const handleEscapeKey = (event) => {
      if (event.key !== "Escape") {
        return;
      }

      if (zoomedImageIndex !== null) {
        setZoomedImageIndex(null);
        return;
      }

      handleClosePreview();
    };

    window.addEventListener("keydown", handleEscapeKey);
    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, [handleClosePreview, isPreviewOpen, zoomedImageIndex]);

  useEffect(() => {
    if (!isPreviewOpen) {
      setShouldFocusComment(false);
      setShouldOpenReport(false);
      return;
    }

    if (!previewTapeId) {
      setShouldFocusComment(false);
      setShouldOpenReport(false);
      return;
    }

    setShouldFocusComment(shouldFocusPreviewCommentFromUrl());
    setShouldOpenReport(shouldOpenPreviewReportFromUrl());
    clearPreviewCommentFocusInUrl();
  }, [isPreviewOpen, previewTapeId]);

  if (!isPreviewOpen) {
    return null;
  }

  const handleDialogBackdropMouseDown = (event) => {
    if (event.target === event.currentTarget) {
      handleClosePreview();
    }
  };

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-[200] bg-base-300/45 backdrop-blur-sm"
        onClick={handleClosePreview}
        aria-label="Close preview"
      />

      <div
        className="fixed inset-0 z-[210] overflow-y-auto p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        onMouseDown={handleDialogBackdropMouseDown}
      >
        <div
          className="mx-auto w-full max-w-6xl rounded-[1.75rem] border border-base-300 bg-base-100 shadow-2xl"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <PreviewHeader
            tapeTitle={tapeTitle}
            previewTapeId={previewTapeId}
            previewTapeDisplayId={previewTapeDisplayId}
            onClose={handleClosePreview}
            enableTapeKeyboardNavigation={zoomedImageIndex === null}
          />

          <div className="max-h-[80vh] overflow-y-auto p-4 sm:p-6">
            {previewLoading && !hasPreviewData ? <PreviewLoadingState /> : null}

            {!hasPreviewData && previewError ? (
              <PreviewErrorState error={previewError} onRetry={retryTapePreview} />
            ) : null}

            {hasPreviewData ? (
              <div className="space-y-6">
                <PreviewImageGallery
                  imageItems={imageItems}
                  onImageClick={(index) => setZoomedImageIndex(index)}
                />
                <PreviewDetailsTable details={details} qaTone={qaTone} qaLabel={qaLabel} />
                <TapeFeedbackSection
                  tapeId={previewTapeId}
                  shouldFocus={shouldFocusComment}
                  shouldOpenReport={shouldOpenReport}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <PreviewZoomOverlay
        imageSrc={zoomedImageSrc}
        onClose={() => setZoomedImageIndex(null)}
        onPrev={handlePrevZoom}
        onNext={handleNextZoom}
        canNavigate={canNavigateZoom}
        currentIndex={zoomedImageIndex}
        totalCount={imageItems.length}
      />
    </>
  );
}
