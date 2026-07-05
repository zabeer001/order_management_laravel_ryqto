import React, { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import { fetchOrder } from '../api/orderApi';
import CustomerDetailsSection from './_components/CustomerDetailsSection';
import FulfillmentSections from './_components/FulfillmentSections';
import InvoiceSections from './_components/InvoiceSections';
import OrderDetailsSection from './_components/OrderDetailsSection';
import OrderItemsSection from './_components/OrderItemsSection';
import OrderShowHeader from './_components/OrderShowHeader';
import OrderSummaryCards from './_components/OrderSummaryCards';
import useOrderShowStore from './_store/useOrderShowStore';

function OrderShowPage() {
    const { orderId } = usePage().props;
    const order = useOrderShowStore((state) => state.order);
    const setOrderPayload = useOrderShowStore((state) => state.setOrderPayload);
    const resetOrderShow = useOrderShowStore((state) => state.resetOrderShow);
    const orderQuery = useQuery({
        queryKey: ['order-show', orderId],
        queryFn: () => fetchOrder(orderId),
        enabled: Boolean(orderId),
        retry: false,
        refetchOnWindowFocus: false,
    });

    useEffect(() => {
        if (orderQuery.data?.data) {
            setOrderPayload(orderQuery.data.data);
        }
    }, [orderQuery.data, setOrderPayload]);

    useEffect(() => () => resetOrderShow(), [resetOrderShow]);

    const isLoading = orderQuery.isLoading || orderQuery.isFetching;
    const error = orderQuery.error?.message || '';

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <OrderShowHeader />

            <section className="card bg-base-100 shadow-xl">
                <div className="card-body">
                    {isLoading ? <p className="text-sm text-base-content/70">Loading order...</p> : null}
                    {error ? <div className="alert alert-error py-2 text-sm">{error}</div> : null}

                    {!isLoading && !error && order ? (
                        <div className="space-y-6">
                            <OrderSummaryCards />
                            <OrderDetailsSection />
                            <CustomerDetailsSection />
                            <OrderItemsSection />
                            <InvoiceSections />
                            <FulfillmentSections />
                        </div>
                    ) : null}
                </div>
            </section>
        </div>
    );
}

export default OrderShowPage;
