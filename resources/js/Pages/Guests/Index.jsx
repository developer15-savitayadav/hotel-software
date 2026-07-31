import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';

export default function GuestsIndex({ guests, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [deleteModal, setDeleteModal] = useState({ show: false, guest: null });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('guests.index'), { search }, { preserveState: true });
    };

    const handleDelete = () => {
        if (deleteModal.guest) {
            router.delete(route('guests.destroy', deleteModal.guest.id), {
                onSuccess: () => setDeleteModal({ show: false, guest: null }),
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Guests" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Guests</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage guest profiles and records</p>
                    </div>
                    <Link href={route('guests.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add Guest
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Guests</CardTitle>
                            <form onSubmit={handleSearch} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Search by name, email, phone..."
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
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {guests?.data?.map((guest) => (
                                        <tr key={guest.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-xs font-bold text-white shadow-sm">
                                                        {guest.first_name?.charAt(0)}{guest.last_name?.charAt(0)}
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {guest.first_name} {guest.last_name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{guest.email || '-'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{guest.phone || '-'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{guest.company_name || '-'}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    {guest.is_vip && (
                                                        <Badge variant="purple">VIP</Badge>
                                                    )}
                                                    {guest.is_blacklisted && (
                                                        <Badge variant="danger">Blacklisted</Badge>
                                                    )}
                                                    {!guest.is_vip && !guest.is_blacklisted && (
                                                        <Badge variant="default">Regular</Badge>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={route('guests.show', guest.id)}>
                                                        <Button variant="ghost" size="sm">View</Button>
                                                    </Link>
                                                    <Link href={route('guests.edit', guest.id)}>
                                                        <Button variant="ghost" size="sm">Edit</Button>
                                                    </Link>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-red-600 hover:text-red-700"
                                                        onClick={() => setDeleteModal({ show: true, guest })}
                                                    >
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!guests?.data || guests.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                    </svg>
                                    <p className="mt-3 text-sm text-gray-500">No guests found.</p>
                                </div>
                            )}
                        </div>
                        {guests?.links && (
                            <div className="mt-4">
                                <Pagination links={guests.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, guest: null })}
                onConfirm={handleDelete}
                title="Delete Guest"
                message={`Are you sure you want to delete "${deleteModal.guest?.first_name} ${deleteModal.guest?.last_name}"? This action cannot be undone.`}
                confirmText="Delete Guest"
                danger
            />
        </AuthenticatedLayout>
    );
}
