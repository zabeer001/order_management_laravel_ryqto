import React from 'react';

function OrderIndexHeader({ total }) {
    return (
        <section className="card bg-base-100 shadow-xl">
            <div className="card-body">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-3xl font-extrabold">Orders</h1>
                        <p className="mt-2 text-sm text-base-content/70">
                            {total} order{total === 1 ? '' : 's'} found.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default OrderIndexHeader;
