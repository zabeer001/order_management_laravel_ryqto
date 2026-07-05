import { useCallback } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useHomePageStore from '@/frontend/pages/home/_store/useHomePageStore';
import {
    addTapeToCollection,
    fetchCollectionStatus,
    removeTapeFromCollection,
} from './collectionApi';

export function useCollectionButtonState({
    isAuthenticated,
    tapeId,
    initialIsInCollection = false,
    onError,
    shouldLoadCollectionStatus = false,
}) {
    const queryClient = useQueryClient();
    const setTapeCollectionStatus = useHomePageStore((state) => state.setTapeCollectionStatus);
    const collectionStatusQueryKey = ['collection-status', tapeId];

    const collectionStatusQuery = useQuery({
        queryKey: collectionStatusQueryKey,
        queryFn: () => fetchCollectionStatus(tapeId),
        enabled: Boolean(isAuthenticated && tapeId && shouldLoadCollectionStatus),
        initialData: Boolean(initialIsInCollection),
        retry: false,
        refetchOnWindowFocus: false,
    });

    const isInCollection = Boolean(collectionStatusQuery.data);

    const collectionMutation = useMutation({
        mutationFn: async () => {
            if (isInCollection) {
                await removeTapeFromCollection(tapeId);
                return false;
            }

            const payload = await addTapeToCollection(tapeId);
            return payload?.is_in_collection ?? true;
        },
        onSuccess: (nextStatus) => {
            queryClient.setQueryData(collectionStatusQueryKey, nextStatus);
            setTapeCollectionStatus(tapeId, nextStatus);
            onError?.('');
        },
        onError: (error) => {
            onError?.(
                error?.message ||
                    (isInCollection
                        ? 'Failed to remove tape from collection.'
                        : 'Failed to add tape to collection.')
            );
        },
    });

    const handleToggleCollection = useCallback(async () => {
        if (!tapeId || collectionMutation.isPending) {
            return;
        }

        collectionMutation.mutate();
    }, [collectionMutation, tapeId]);

    return {
        handleToggleCollection,
        isCheckingCollection: collectionStatusQuery.isFetching,
        isInCollection,
        isUpdatingCollection: collectionMutation.isPending,
    };
}
