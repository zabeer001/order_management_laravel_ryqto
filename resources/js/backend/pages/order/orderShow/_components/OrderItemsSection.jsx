import React from 'react';
import OrderItemsTable from './OrderItemsTable';
import SectionTitle from './SectionTitle';

function OrderItemsSection() {
    return (
        <section>
            <SectionTitle>Order Items</SectionTitle>
            <OrderItemsTable />
        </section>
    );
}

export default OrderItemsSection;
