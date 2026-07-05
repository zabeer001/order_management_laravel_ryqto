import React from 'react';
import { badgeClass, formatDate, formatMoney, formatNumber, titleize } from '../_utils/orderShowFormatters';
import useOrderShowStore from '../_store/useOrderShowStore';
import SectionTitle from './SectionTitle';
import SimpleList from './SimpleList';

function FulfillmentSections() {
    const deliveryChallans = useOrderShowStore((state) => state.deliveryChallans);
    const payments = useOrderShowStore((state) => state.payments);
    const currency = useOrderShowStore((state) => state.currency);

    return (
        <section className="grid gap-6 lg:grid-cols-2">
            <div>
                <SectionTitle>Delivery Challans</SectionTitle>
                <SimpleList
                    rows={deliveryChallans}
                    emptyText="No delivery challans found."
                    renderRow={(challan) => (
                        <div key={challan.id} className="rounded-lg border border-base-300 bg-base-200 p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-semibold">{challan.challan_number}</p>
                                <span className={badgeClass(challan.status)}>{titleize(challan.status)}</span>
                            </div>
                            <p className="mt-2 text-sm text-base-content/70">
                                {formatDate(challan.challan_date)} · Qty {formatNumber(challan.delivery_qty)}
                            </p>
                        </div>
                    )}
                />
            </div>

            <div>
                <SectionTitle>Payments</SectionTitle>
                <SimpleList
                    rows={payments}
                    emptyText="No payments found."
                    renderRow={(payment) => (
                        <div key={payment.id} className="rounded-lg border border-base-300 bg-base-200 p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-semibold">{formatMoney(payment.paid_amount, currency)}</p>
                                <span className="badge badge-outline">{titleize(payment.payment_method)}</span>
                            </div>
                            <p className="mt-2 text-sm text-base-content/70">
                                {formatDate(payment.payment_date)} · Ref: {payment.reference_number || '-'}
                            </p>
                        </div>
                    )}
                />
            </div>
        </section>
    );
}

export default FulfillmentSections;
