import { apiRequest } from '@/shared/apiClient';

export async function fetchCollectionStatus(tapeId) {
    const payload = await apiRequest(`/api/collections/${tapeId}`, {
        auth: true,
    });

    return Boolean(payload?.data?.is_in_collection);
}

export async function addTapeToCollection(tapeId) {
    const payload = await apiRequest('/api/collections', {
        method: 'POST',
        auth: true,
        body: { tape_id: tapeId },
    });

    return payload?.data ?? null;
}

export async function removeTapeFromCollection(tapeId) {
    const payload = await apiRequest(`/api/collections/${tapeId}`, {
        method: 'DELETE',
        auth: true,
    });

    return payload?.data ?? null;
}
