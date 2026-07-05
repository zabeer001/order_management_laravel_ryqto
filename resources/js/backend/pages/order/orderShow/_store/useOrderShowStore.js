import { create } from 'zustand';

const emptyState = {
    order: null,
    sections: {},
    items: [],
    deliveryChallans: [],
    payments: [],
    proformaInvoice: null,
    invoice: null,
    deliveryProgress: {},
    paymentSummary: {},
    currency: 'BDT',
};

function normalizeOrderPayload(payload = {}) {
    const order = payload.order || null;
    const sections = payload.sections || {};
    const proformaInvoice = sections.proforma_invoice || null;
    const invoice = sections.invoice || null;

    return {
        order,
        sections,
        items: Array.isArray(sections.order_items) ? sections.order_items : [],
        deliveryChallans: Array.isArray(sections.delivery_challans) ? sections.delivery_challans : [],
        payments: Array.isArray(sections.payments) ? sections.payments : [],
        proformaInvoice,
        invoice,
        deliveryProgress: payload.delivery_progress || {},
        paymentSummary: payload.payment_summary || {},
        currency: order?.currency || invoice?.currency || proformaInvoice?.currency || 'BDT',
    };
}

const useOrderShowStore = create((set) => ({
    ...emptyState,
    setOrderPayload: (payload) => set(normalizeOrderPayload(payload)),
    resetOrderShow: () => set(emptyState),
}));

export default useOrderShowStore;
