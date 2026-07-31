import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, getStatusBadgeClass } from '@/lib/utils';

export default function SuppliersIndex({ suppliers, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [deleteModal, setDeleteModal] = useState({ show: false, supplier: null });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('suppliers.index'), { search }, { preserveState: true });
    };

    const handleDelete = () => {
        if (deleteModal.supplier) {
            router.delete(route('suppliers.destroy', deleteModal.supplier.id), {
                onSuccess: () => setDeleteModal({ show: false, supplier: null }),
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Suppliers" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Suppliers</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage your suppliers and vendors</p>
                    </div>
                    <Link href={route('suppliers.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add Supplier
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Suppliers</CardTitle>
                            <form onSubmit={handleSearch} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Search suppliers..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="block w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                                <Button type="submit" variant="secondary" size="sm">Search</Button>
                            </form>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact Person</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Credit Limit</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {suppliers?.data?.map((supplier) => (
                                        <tr key={supplier.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600 font-bold text-sm">
                                                        {supplier.name?.charAt(0)}
                                                    </div>
                                                    <Link href={route('suppliers.show', supplier.id)} className="text-sm font-semibold text-primary hover:underline">
                                                        {supplier.name}
                                                    </Link>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{supplier.contact_person || '-'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{supplier.email || '-'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{supplier.phone || '-'}</td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right whitespace-nowrap">
                                                {supplier.credit_limit ? formatCurrency(supplier.credit_limit) : '-'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={supplier.is_active ? 'success' : 'danger'}>
                                                    {supplier.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Link href={route('suppliers.show', supplier.id)}>
                                                        <Button variant="ghost" size="sm">View</Button>
                                                    </Link>
                                                    <Link href={route('suppliers.edit', supplier.id)}>
                                                        <Button variant="ghost" size="sm">Edit</Button>
                                                    </Link>
                                                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setDeleteModal({ show: true, supplier })}>
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!suppliers?.data || suppliers.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                    </svg>
                                    <p className="mt-2 text-sm text-gray-500">No suppliers found.</p>
                                </div>
                            )}
                        </div>
                        {suppliers?.links && (
                            <div className="mt-4">
                                <Pagination links={suppliers.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, supplier: null })}
                onConfirm={handleDelete}
                title="Delete Supplier"
                message={`Are you sure you want to delete "${deleteModal.supplier?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
