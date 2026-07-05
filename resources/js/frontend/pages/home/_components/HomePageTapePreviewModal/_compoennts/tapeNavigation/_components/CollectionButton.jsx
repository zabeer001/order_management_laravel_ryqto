import React from 'react';

export default function CollectionButton({
    isAuthenticated,
    isCheckingCollection,
    isInCollection,
    isUpdatingCollection,
    onClick,
}) {
    return (
        <button
            type="button"
            className={`btn btn-sm join-item rounded-full border px-4 ${
                isInCollection
                    ? 'border-success/30 bg-success text-success-content hover:bg-success'
                    : 'border-0 bg-base-content text-base-100 hover:bg-base-content/90'
            }`}
            onClick={onClick}
            disabled={isAuthenticated && (isCheckingCollection || isUpdatingCollection)}
        >
            {!isAuthenticated
                ? 'Add to Collection'
                : isCheckingCollection
                ? 'Checking...'
                : isUpdatingCollection
                    ? isInCollection
                        ? 'Removing...'
                        : 'Adding...'
                    : isInCollection
                        ? 'In Collection ✓'
                        : 'Add to Collection'}
        </button>
    );
}
