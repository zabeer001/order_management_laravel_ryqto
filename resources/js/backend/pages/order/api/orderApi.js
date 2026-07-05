import { apiRequest } from '@/shared/apiClient';

function buildOrdersUrl(params = {}) {
    const query = new URLSearchParams();

    if (params.page) {
        query.set('page', String(params.page));
    }

    if (params.perPage) {
        query.set('per_page', String(params.perPage));
    }

    if (params.search) {
        query.set('search', params.search);
    }

    if (params.status && params.status !== 'all') {
        query.set('status', params.status);
    }

    if (params.deliveryStatus && params.deliveryStatus !== 'all') {
        query.set('delivery_status', params.deliveryStatus);
    }

    const queryString = query.toString();
    return queryString ? `/api/orders?${queryString}` : '/api/orders';
}

export function fetchOrders(params = {}) {
    return apiRequest(buildOrdersUrl(params), { method: 'GET', auth: true });
}

export function fetchOrder(orderId) {
    return apiRequest(`/api/orders/${orderId}`, { method: 'GET', auth: true });
}
