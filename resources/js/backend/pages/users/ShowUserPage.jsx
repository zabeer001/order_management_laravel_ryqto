import React from 'react';
import { usePage } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import Link from '@/shared/CachedLink';
import useAuth from '../../../shared/hooks/useAuth';
import { fetchUser } from './api/userApi';

function formatDateTime(value) {
    if (!value) {
        return 'Never';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Never';
    }

    return date.toLocaleString();
}

function ShowUserPage() {
    const { userId } = usePage().props;
    const { role: userRole } = useAuth();
    const canAccessUsers = ['admin', 'superadmin'].includes(userRole.toLowerCase());
    const userQuery = useQuery({
        queryKey: ['backend-user', userId],
        queryFn: () => fetchUser(userId),
        enabled: canAccessUsers && Boolean(userId),
        retry: false,
        refetchOnWindowFocus: false,
    });

    if (!canAccessUsers) {
        window.location.replace('/dashboard/unauthorized');
        return null;
    }

    const user = userQuery.data?.data || null;
    const isLoading = userQuery.isLoading || userQuery.isFetching;
    const error = userQuery.error?.message || '';

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <section className="card bg-base-100 shadow-xl">
                <div className="card-body">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h1 className="text-3xl font-extrabold">User Details</h1>
                            <p className="mt-2 text-sm text-base-content/70">
                                Review this user record. Signed in as: <span className="font-semibold uppercase">{userRole}</span>
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Link href="/dashboard/users" className="btn btn-outline">Back</Link>
                            <Link href={`/dashboard/users/${userId}/collections`} className="btn btn-secondary btn-outline">Collections</Link>
                            <Link href={`/dashboard/tapes?user_id=${userId}`} className="btn btn-success btn-outline">Catalog Entries</Link>
                            <Link href={`/dashboard/users/${userId}/edit`} className="btn btn-info btn-outline">Edit</Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="card bg-base-100 shadow-xl">
                <div className="card-body">
                    {isLoading ? <p className="text-sm text-base-content/70">Loading user...</p> : null}
                    {error ? <div className="alert alert-error py-2 text-sm">{error}</div> : null}

                    {!isLoading && !error && user ? (
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="stats border border-base-300 bg-base-200">
                                <div className="stat">
                                    <div className="stat-title">User ID</div>
                                    <div className="stat-value text-2xl">{user.id}</div>
                                </div>
                            </div>
                            <div className="stats border border-base-300 bg-base-200">
                                <div className="stat">
                                    <div className="stat-title">Role</div>
                                    <div className="stat-value text-2xl uppercase">{user.role || 'user'}</div>
                                </div>
                            </div>
                            <div className="stats border border-base-300 bg-base-200">
                                <div className="stat">
                                    <div className="stat-title">Status</div>
                                    <div className="stat-value text-2xl">
                                        {user.is_frozen ? 'Frozen' : 'Active'}
                                    </div>
                                </div>
                            </div>
                            <div className="stats border border-base-300 bg-base-200">
                                <div className="stat">
                                    <div className="stat-title">Name</div>
                                    <div className="stat-value text-2xl">{user.name}</div>
                                </div>
                            </div>
                            <div className="stats border border-base-300 bg-base-200">
                                <div className="stat">
                                    <div className="stat-title">Email</div>
                                    <div className="stat-value text-2xl">{user.email}</div>
                                </div>
                            </div>
                            <div className="stats border border-base-300 bg-base-200">
                                <div className="stat">
                                    <div className="stat-title">Collection Items</div>
                                    <div className="stat-value text-2xl">{user.collection_items_count || 0}</div>
                                </div>
                            </div>
                            <div className="stats border border-base-300 bg-base-200">
                                <div className="stat">
                                    <div className="stat-title">Catalog Entries</div>
                                    <div className="stat-value text-2xl">{user.catalog_entries_count || 0}</div>
                                </div>
                            </div>
                            <div className="stats border border-base-300 bg-base-200 md:col-span-2">
                                <div className="stat">
                                    <div className="stat-title">Created</div>
                                    <div className="stat-value text-2xl">
                                        {formatDateTime(user.created_at)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>
            </section>
        </div>
    );
}

export default ShowUserPage;
