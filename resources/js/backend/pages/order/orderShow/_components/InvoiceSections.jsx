import React from 'react';
import { badgeClass, formatDate, formatMoney, titleize } from '../_utils/orderShowFormatters';
import useOrderShowStore from '../_store/useOrderShowStore';
import DetailRow from './DetailRow';
import SectionTitle from './SectionTitle';

function EmptyPanel({ children }) {
    return <p className="rounded-lg border border-base-300 bg-base-200 p-4 text-sm text-base-content/70">{children}</p>;
}

function InvoiceSections() {
    const proformaInvoice = useOrderShowStore((state) => state.proformaInvoice);
    const invoice = useOrderShowStore((state) => state.invoice);
    const currency = useOrderShowStore((state) => state.currency);

    return (
        <section className="grid gap-6 lg:grid-cols-2">
            <div>
                <SectionTitle>Proforma Invoice</SectionTitle>
                {proformaInvoice ? (
                    <div className="grid gap-3">
                        <DetailRow label="PI Number" value={proformaInvoice.pi_number} />
                        <DetailRow label="PI Date" value={formatDate(proformaInvoice.pi_date)} />
                        <DetailRow label="Grand Total" value={formatMoney(proformaInvoice.grand_total, proformaInvoice.currency || currency)} />
                        <DetailRow label="Status" value={<span className={badgeClass(proformaInvoice.status)}>{titleize(proformaInvoice.status)}</span>} />
                    </div>
                ) : (
                    <EmptyPanel>No proforma invoice found.</EmptyPanel>
                )}
            </div>

            <div>
                <SectionTitle>Invoice</SectionTitle>
                {invoice ? (
                    <div className="grid gap-3">
                        <DetailRow label="Invoice Number" value={invoice.invoice_number} />
                        <DetailRow label="Invoice Date" value={formatDate(invoice.invoice_date)} />
                        <DetailRow label="Payable Amount" value={formatMoney(invoice.payable_amount, invoice.currency || currency)} />
                        <DetailRow label="Payment Status" value={<span className={badgeClass(invoice.payment_status)}>{titleize(invoice.payment_status)}</span>} />
                    </div>
                ) : (
                    <EmptyPanel>No invoice found.</EmptyPanel>
                )}
            </div>
        </section>
    );
}

export default InvoiceSections;
