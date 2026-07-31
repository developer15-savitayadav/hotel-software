import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import Modal from '@/Components/ui/Modal';
import { formatCurrency, formatDate, getStatusBadgeClass } from '@/lib/utils';

export default function BookingsIndex({ bookings, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [statusFilter, setStatusFilter] = useState(filters?.status || 'all');
    const [cancelModal, setCancelModal] = useState({ show: false, booking: null, reason: '' });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('bookings.index'), { search, status: statusFilter }, { preserveState: true });
    };

    const handleStatusFilter = (status) => {
        setStatusFilter(status);
        router.get(route('bookings.index'), { search, status }, { preserveState: true });
    };

    const handleCancel = () => {
        if (cancelModal.booking) {
            router.post(route('bookings.cancel', cancelModal.booking.id), {
                cancellation_reason: cancelModal.reason,
            }, {
                onSuccess: () => setCancelModal({ show: false, booking: null, reason: '' }),
            });
        }
    };

    const canCancel = (booking) => {
        return ['pending', 'confirmed'].includes(booking.status);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Bookings" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Bookings</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage reservations</p>
                    </div>
                    <Link href={route('bookings.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            New Booking
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Bookings</CardTitle>
                            <div className="flex gap-2">
                                <form onSubmit={handleSearch} className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Search by guest or reservation #..."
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
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="checked-in">Checked In</option>
                                    <option value="checked-out">Checked Out</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reservation #</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-in</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-out</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {bookings?.data?.map((booking) => (
                                        <tr
                                            key={booking.id}
                                            className="hover:bg-gray-50 cursor-pointer transition-colors"
                                            onClick={() => router.get(route('bookings.show', booking.id))}
                                        >
                                            <td className="px-6 py-4">
                                                <span className="font-mono text-sm font-semibold text-indigo-600">
                                                    {booking.reservation_number}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{booking.guest?.full_name || booking.guest?.name}</div>
                                                <div className="text-xs text-gray-500">{booking.guest?.email}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {booking.reservation_rooms?.[0]?.room_type?.name || '-'}
                                                {booking.reservation_rooms?.length > 1 && (
                                                    <span className="ml-1 text-xs text-gray-400">+{booking.reservation_rooms.length - 1}</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{formatDate(booking.check_in_date)}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{formatDate(booking.check_out_date)}</td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{formatCurrency(booking.total_amount)}</td>
                                            <td className="px-6 py-4">
                                                <Badge variant={getStatusBadgeClass(booking.status)}>
                                                    {booking.status?.replace('-', ' ')}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={route('bookings.show', booking.id)}>
                                                        <Button variant="ghost" size="sm">View</Button>
                                                    </Link>
                                                    {canCancel(booking) && (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-red-600 hover:text-red-700"
                                                            onClick={() => setCancelModal({ show: true, booking })}
                                                        >
                                                            Cancel
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!bookings?.data || bookings.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                    <p className="mt-3 text-sm text-gray-500">No bookings found.</p>
                                </div>
                            )}
                        </div>
                        {bookings?.links && (
                            <div className="mt-4">
                                <Pagination links={bookings.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Modal
                show={cancelModal.show}
                onClose={() => setCancelModal({ show: false, booking: null, reason: '' })}
                title="Cancel Booking"
                maxWidth="sm"
            >
                <p className="text-sm text-gray-600 mb-3">
                    Are you sure you want to cancel reservation <strong>{cancelModal.booking?.reservation_number}</strong>?
                </p>
                <textarea
                    placeholder="Please provide a reason for cancellation..."
                    value={cancelModal.reason}
                    onChange={(e) => setCancelModal({ ...cancelModal, reason: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    rows={3}
                />
                <div className="mt-6 flex justify-end gap-3">
                    <Button variant="secondary" onClick={() => setCancelModal({ show: false, booking: null, reason: '' })}>
                        Keep Booking
                    </Button>
                    <Button
                        variant="danger"
                        onClick={handleCancel}
                        disabled={!cancelModal.reason.trim()}
                    >
                        Cancel Booking
                    </Button>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
