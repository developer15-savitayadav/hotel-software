import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatDate, getStatusBadgeClass } from '@/lib/utils';

export default function HotelsIndex({ hotels, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [statusFilter, setStatusFilter] = useState(filters?.status || 'all');
    const [deleteModal, setDeleteModal] = useState({ show: false, hotel: null });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('hotels.index'), { search, status: statusFilter }, { preserveState: true });
    };

    const handleStatusFilter = (status) => {
        setStatusFilter(status);
        router.get(route('hotels.index'), { search, status }, { preserveState: true });
    };

    const handleDelete = () => {
        if (deleteModal.hotel) {
            router.delete(route('hotels.destroy', deleteModal.hotel.id), {
                onSuccess: () => setDeleteModal({ show: false, hotel: null }),
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Hotels" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Hotels</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage your hotel properties</p>
                    </div>
                    <Link href={route('hotels.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add Hotel
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Hotels</CardTitle>
                            <div className="flex gap-2">
                                <form onSubmit={handleSearch} className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Search hotels..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="block w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                    <Button type="submit" variant="secondary" size="sm">Search</Button>
                                </form>
                                <select
                                    value={statusFilter}
                                    onChange={(e) => handleStatusFilter(e.target.value)}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                >
                                    <option value="all">All Status</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="maintenance">Maintenance</option>
                                </select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hotel</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {hotels?.data?.map((hotel) => (
                                        <tr key={hotel.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    {hotel.logo ? (
                                                        <img src={hotel.logo} alt="" className="h-10 w-10 rounded-lg object-cover" />
                                                    ) : (
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                                                            {hotel.name.charAt(0)}
                                                        </div>
                                                    )}
                                                    <div>
                                                        <div className="font-medium text-gray-900">{hotel.name}</div>
                                                        <div className="text-xs text-gray-500">{hotel.slug}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {[hotel.city, hotel.country].filter(Boolean).join(', ') || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                <div>{hotel.contact_email || '-'}</div>
                                                <div className="text-xs">{hotel.contact_phone || ''}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={getStatusBadgeClass(hotel.status)}>{hotel.status}</Badge>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{formatDate(hotel.created_at)}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={route('hotels.edit', hotel.id)}>
                                                        <Button variant="ghost" size="sm">Edit</Button>
                                                    </Link>
                                                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setDeleteModal({ show: true, hotel })}>
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!hotels?.data || hotels.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <p className="text-sm text-gray-500">No hotels found.</p>
                                </div>
                            )}
                        </div>
                        {hotels?.links && (
                            <div className="mt-4">
                                <Pagination links={hotels.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, hotel: null })}
                onConfirm={handleDelete}
                title="Delete Hotel"
                message={`Are you sure you want to delete "${deleteModal.hotel?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
