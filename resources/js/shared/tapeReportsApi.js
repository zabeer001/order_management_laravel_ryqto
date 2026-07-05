import { apiRequest } from './apiClient';

export function createTapeReport(tapeId, description) {
    return apiRequest(`/api/tapes/${tapeId}/reports`, {
        method: 'POST',
        auth: true,
        body: { description },
    });
}

export function fetchTapeReports(params = {}) {
    const query = new URLSearchParams();

    if (params.email) {
        query.set('email', params.email);
    }

    if (params.tape_db_id) {
        query.set('tape_db_id', params.tape_db_id);
    }

    if (params.tape_id) {
        query.set('tape_id', params.tape_id);
    }

    if (params.tape_name) {
        query.set('tape_name', params.tape_name);
    }

    if (params.status && params.status !== 'all') {
        query.set('status', params.status);
    }

    if (params.page) {
        query.set('page', String(params.page));
    }

    if (params.per_page) {
        query.set('per_page', String(params.per_page));
    }

    const suffix = query.toString() ? `?${query.toString()}` : '';

    return apiRequest(`/api/tape-reports${suffix}`, { auth: true });
}

export function fetchTapeReport(reportId) {
    return apiRequest(`/api/tape-reports/${reportId}`, { auth: true });
}

export function updateTapeReportStatus(reportId, status) {
    return apiRequest(`/api/tape-reports/${reportId}`, {
        method: 'PATCH',
        auth: true,
        body: { status },
    });
}

export function deleteTapeReport(reportId) {
    return apiRequest(`/api/tape-reports/${reportId}`, {
        method: 'DELETE',
        auth: true,
    });
}
