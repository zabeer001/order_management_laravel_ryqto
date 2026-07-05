import React from 'react';
import Link from '@/shared/CachedLink';
import { ArrowLeft } from 'lucide-react';
import useOrderShowStore from '../_store/useOrderShowStore';

function OrderShowHeader() {
    const order = useOrderShowStore((state) => state.order);

    return (
        <section className="card bg-base-100 shadow-xl">
            <div className="card-body">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-3xl font-extrabold">{order?.order_number || 'Order Details'}</h1>
                        <p className="mt-2 text-sm text-base-content/70">
                            Customer: <span className="font-semibold">{order?.customer?.name || '-'}</span>
                        </p>
                    </div>
                    <Link href="/dashboard/order" className="btn btn-outline">
                        <ArrowLeft className="size-4" />
                        Back
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default OrderShowHeader;
