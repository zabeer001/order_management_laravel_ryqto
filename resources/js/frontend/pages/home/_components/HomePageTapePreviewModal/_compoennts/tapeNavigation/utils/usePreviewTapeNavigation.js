import { useCallback, useEffect } from 'react';
import { handleNextTape } from './nextTapeHandler';
import { handlePreviousTape } from './previousTapeHandler';

export function usePreviewTapeNavigation({
    enableKeyboardNavigation = true,
    openTapePreview,
    previewTapeId,
    setPreviewError,
}) {
    const handlePrevious = useCallback(async () => {
        await handlePreviousTape({ previewTapeId, setPreviewError, openTapePreview });
    }, [openTapePreview, previewTapeId, setPreviewError]);

    const handleNext = useCallback(async () => {
        await handleNextTape({ previewTapeId, setPreviewError, openTapePreview });
    }, [openTapePreview, previewTapeId, setPreviewError]);

    useEffect(() => {
        if (!enableKeyboardNavigation) {
            return undefined;
        }

        const handleKeyboardNavigation = (event) => {
            const target = event.target;
            const tagName = target?.tagName?.toLowerCase?.() || '';
            const isTypingContext =
                target?.isContentEditable ||
                tagName === 'input' ||
                tagName === 'textarea' ||
                tagName === 'select';

            if (isTypingContext) {
                return;
            }

            const isPreviousKey =
                event.key === 'ArrowLeft' ||
                event.key === '<' ||
                (event.code === 'Comma' && event.shiftKey);
            const isNextKey =
                event.key === 'ArrowRight' ||
                event.key === '>' ||
                (event.code === 'Period' && event.shiftKey);

            if (!isPreviousKey && !isNextKey) {
                return;
            }

            event.preventDefault();

            if (isPreviousKey) {
                handlePrevious();
                return;
            }

            handleNext();
        };

        window.addEventListener('keydown', handleKeyboardNavigation);

        return () => {
            window.removeEventListener('keydown', handleKeyboardNavigation);
        };
    }, [enableKeyboardNavigation, handleNext, handlePrevious]);

    return {
        handleNext,
        handlePrevious,
    };
}
