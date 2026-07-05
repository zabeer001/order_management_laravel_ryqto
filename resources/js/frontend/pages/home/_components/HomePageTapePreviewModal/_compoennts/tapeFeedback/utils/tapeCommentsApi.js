import { apiRequest } from '@/shared/apiClient';

export async function fetchTapeComments(tapeId) {
    return apiRequest(`/api/tapes/${tapeId}/comments`);
}

export async function createTapeComment(tapeId, payload) {
    return apiRequest(`/api/tapes/${tapeId}/comments`, {
        method: 'POST',
        auth: true,
        body: payload,
    });
}

export async function createTapeCommentReply(commentId, payload) {
    return apiRequest(`/api/tape-comments/${commentId}/replies`, {
        method: 'POST',
        auth: true,
        body: payload,
    });
}

export async function upsertCommentReaction(targetType, targetId, reaction) {
    return apiRequest('/api/comment-reactions', {
        method: 'PUT',
        auth: true,
        body: {
            target_type: targetType,
            target_id: targetId,
            reaction,
        },
    });
}

export async function removeCommentReaction(targetType, targetId) {
    return apiRequest('/api/comment-reactions', {
        method: 'DELETE',
        auth: true,
        body: {
            target_type: targetType,
            target_id: targetId,
        },
    });
}

export async function fetchMentionUsers(search = '') {
    const query = new URLSearchParams();

    if (search.trim()) {
        query.set('search', search.trim());
    }

    const suffix = query.toString() ? `?${query.toString()}` : '';

    return apiRequest(`/api/comment-mentions/users${suffix}`, {
        auth: true,
    });
}
