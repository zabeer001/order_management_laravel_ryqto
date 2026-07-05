import useHomePageStore from '@/frontend/pages/home/_store/useHomePageStore';
import { saveAuthRedirectIntent } from '@/shared/authRedirect';
import useAuth from '@/shared/hooks/useAuth';
import React from 'react';
import CollectionButton from './_components/CollectionButton';
import NavigationButton from './_components/NavigationButton';
import { useCollectionButtonState } from './utils/useCollectionButtonState';
import { usePreviewTapeNavigation } from './utils/usePreviewTapeNavigation';

export default function TapeNavigation({ previewTapeId, enableKeyboardNavigation = true }) {
    const openTapePreview = useHomePageStore((state) => state.openTapePreview);
    const setPreviewError = useHomePageStore((state) => state.setPreviewError);
    const { isAuthenticated } = useAuth();
    const { handleNext, handlePrevious } = usePreviewTapeNavigation({
        enableKeyboardNavigation,
        openTapePreview,
        previewTapeId,
        setPreviewError,
    });
    const {
        handleToggleCollection,
        isCheckingCollection,
        isInCollection,
        isUpdatingCollection,
    } = useCollectionButtonState({
        isAuthenticated,
        tapeId: previewTapeId,
        initialIsInCollection: false,
        onError: setPreviewError,
        shouldLoadCollectionStatus: true,
    });

    const handleCollectionClick = () => {
        if (!isAuthenticated) {
            saveAuthRedirectIntent(previewTapeId);
            window.location.href = '/sign-in';
            return;
        }

        handleToggleCollection();
    };
    
    return (
        <div className="flex gap-3 pt-[30px]">
            <CollectionButton
                isAuthenticated={isAuthenticated}
                isCheckingCollection={isCheckingCollection}
                isInCollection={isInCollection}
                isUpdatingCollection={isUpdatingCollection}
                onClick={handleCollectionClick}
            />
            <NavigationButton onClick={handlePrevious}>
                Previous
            </NavigationButton>
            <NavigationButton onClick={handleNext}>
                Next
            </NavigationButton>
        </div>
    )
}
