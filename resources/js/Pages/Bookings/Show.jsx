import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDate, formatDateTime, getStatusBadgeClass } from '@/lib/utils';

export default function ShowBooking({ booking }) {
    const [cancelModal, setCancelModal] = useState(false);

    const canCancel = ['pending', 'confirmed'].includes(booking.status);

    const handleCancel = () => {
        router.post(route('bookings.cancel', booking.id), {}, {
            onSuccess: () => setCancelModal(false),
        });
    };

    const nights = Math.max(1, Math.ceil(
        (new Date(booking.check_out_date) - new Date(booking.check_in_date)) / (1000 * 60 * 60 * 24)
    ));

    const statusColors = {
        pending: 'from-amber-500 to-orange-500',
        confirmed: 'from-blue-500 to-indigo-500',
        'checked-in': 'from-emerald-500 to-green-500',
        'checked-out': 'from-gray-400 to-gray-500',
        cancelled: 'from-red-500 to-rose-500',
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Booking ${booking.reservation_number}`} />
            <div className="space-y-6">
                {/* Gradient Header */}
                <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${statusColors[booking.status] || 'from-indigo-600 to-purple-600'} p-6 text-white shadow-xl`}>
                    <div className="absolute inset-0 bg-white/5" />
                    <div className="relative">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-3">
                                    <h1 className="text-2xl font-bold">{booking.reservation_number}</h1>
                                    <Badge variant={getStatusBadgeClass(booking.status)}>
                                        {booking.status?.replace('-', ' ')}
                                    </Badge>
                                </div>
                                <p className="mt-1 text-sm text-white/80">
                                    Created {booking.created_at && formatDateTime(booking.created_at)}
                                    {booking.created_by?.name && ` by ${booking.created_by.name}`}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Link href={route('bookings.edit', booking.id)}>
                                    <Button variant="secondary" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                        </svg>
                                        Edit
                                    </Button>
                                </Link>
                                {canCancel && (
                                    <Button
                                        variant="secondary"
                                        className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                                        onClick={() => setCancelModal(true)}
                                    >
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        Cancel
                                    </Button>
                                )}
                                <Link href={route('bookings.index')}>
                                    <Button variant="secondary" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                                        </svg>
                                        Back
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Guest Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100">
                                    <svg className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                    </svg>
                                </div>
                                <CardTitle>Guest Information</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div>
                                <span className="text-xs font-medium text-gray-500">Name</span>
                                <p className="text-sm font-semibold text-gray-900">{booking.guest?.full_name || booking.guest?.name || '-'}</p>
                            </div>
                            <div>
                                <span className="text-xs font-medium text-gray-500">Email</span>
                                <p className="text-sm text-gray-900">{booking.guest?.email || '-'}</p>
                            </div>
                            <div>
                                <span className="text-xs font-medium text-gray-500">Phone</span>
                                <p className="text-sm text-gray-900">{booking.guest?.phone || '-'}</p>
                            </div>
                            {booking.reservation_guests?.length > 0 && (
                                <>
                                    <hr className="my-2" />
                                    <div>
                                        <span className="text-xs font-medium text-gray-500">Additional Guests</span>
                                        {booking.reservation_guests.map((rg, idx) => (
                                            <p key={idx} className="text-sm text-gray-700">{rg.guest?.full_name || rg.guest?.name}</p>
                                        ))}
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>

                    {/* Stay Details */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                                    <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                </div>
                                <CardTitle>Stay Details</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Check-in</span>
                                    <p className="text-sm font-semibold text-gray-900">{formatDate(booking.check_in_date)}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Check-out</span>
                                    <p className="text-sm font-semibold text-gray-900">{formatDate(booking.check_out_date)}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Duration</span>
                                    <p className="text-sm font-semibold text-gray-900">{nights} {nights === 1 ? 'night' : 'nights'}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Guests</span>
                                    <p className="text-sm font-semibold text-gray-900">{booking.adults} adult{booking.adults !== 1 ? 's' : ''}{booking.children > 0 ? `, ${booking.children} child${booking.children !== 1 ? 'ren' : ''}` : ''}</p>
                                </div>
                            </div>
                            <div>
                                <span className="text-xs font-medium text-gray-500">Booking Source</span>
                                <p className="text-sm font-semibold text-gray-900 capitalize">{booking.booking_source?.replace('-', ' ') || 'Direct'}</p>
                            </div>
                            {booking.rate_plan && (
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Rate Plan</span>
                                    <p className="text-sm font-semibold text-gray-900">{booking.rate_plan.name}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Room Details */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                                    <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0H21m-3.75 0H21" />
                                    </svg>
                                </div>
                                <CardTitle>Room Details</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {booking.reservation_rooms?.map((rr, idx) => (
                                    <div key={idx} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">{rr.room_type?.name || 'Room'}</p>
                                            {rr.room && <p className="text-xs text-gray-500">Room #{rr.room.room_number}</p>}
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-gray-900">{formatCurrency(rr.rate_per_night)}</p>
                                            <p className="text-xs text-gray-500">per night</p>
                                        </div>
                                    </div>
                                ))}
                                {(!booking.reservation_rooms || booking.reservation_rooms.length === 0) && (
                                    <p className="text-sm text-gray-500">No room details available.</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Payment Summary */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
                                <svg className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                                </svg>
                            </div>
                            <CardTitle>Payment Summary</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4">
                            <div>
                                <p className="text-sm text-gray-500">Total Amount</p>
                                <p className="text-2xl font-bold text-gray-900">{formatCurrency(booking.total_amount)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500">Amount Paid</p>
                                <p className="text-xl font-bold text-emerald-600">{formatCurrency(booking.paid_amount || 0)}</p>
                            </div>
                            {(booking.total_amount - (booking.paid_amount || 0)) > 0 && (
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Balance Due</p>
                                    <p className="text-xl font-bold text-red-600">{formatCurrency(booking.total_amount - (booking.paid_amount || 0))}</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Notes */}
                {(booking.special_requests || booking.internal_notes) && (
                    <Card>
                        <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            {booking.special_requests && (
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Special Requests</span>
                                    <p className="mt-1 text-sm text-gray-700 bg-amber-50 rounded-lg px-4 py-2 border border-amber-100">
                                        {booking.special_requests}
                                    </p>
                                </div>
                            )}
                            {booking.internal_notes && (
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Internal Notes</span>
                                    <p className="mt-1 text-sm text-gray-700 bg-gray-50 rounded-lg px-4 py-2 border border-gray-100">
                                        {booking.internal_notes}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}

                {/* Timeline */}
                <Card>
                    <CardHeader><CardTitle>Booking Timeline</CardTitle></CardHeader>
                    <CardContent>
                        <div className="relative ml-3 border-l-2 border-gray-200 space-y-6 pb-2">
                            {booking.created_at && (
                                <div className="relative">
                                    <div className="absolute -left-[25px] flex h-4 w-4 items-center justify-center rounded-full bg-indigo-100 ring-4 ring-white">
                                        <div className="h-2 w-2 rounded-full bg-indigo-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">Booking Created</p>
                                        <p className="text-xs text-gray-500">{formatDateTime(booking.created_at)}</p>
                                        {booking.created_by?.name && (
                                            <p className="text-xs text-gray-400">by {booking.created_by.name}</p>
                                        )}
                                    </div>
                                </div>
                            )}
                            {booking.confirmed_at && (
                                <div className="relative">
                                    <div className="absolute -left-[25px] flex h-4 w-4 items-center justify-center rounded-full bg-blue-100 ring-4 ring-white">
                                        <div className="h-2 w-2 rounded-full bg-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">Booking Confirmed</p>
                                        <p className="text-xs text-gray-500">{formatDateTime(booking.confirmed_at)}</p>
                                    </div>
                                </div>
                            )}
                            {booking.checked_in_at && (
                                <div className="relative">
                                    <div className="absolute -left-[25px] flex h-4 w-4 items-center justify-center rounded-full bg-green-100 ring-4 ring-white">
                                        <div className="h-2 w-2 rounded-full bg-green-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">Checked In</p>
                                        <p className="text-xs text-gray-500">{formatDateTime(booking.checked_in_at)}</p>
                                    </div>
                                </div>
                            )}
                            {booking.checked_out_at && (
                                <div className="relative">
                                    <div className="absolute -left-[25px] flex h-4 w-4 items-center justify-center rounded-full bg-gray-100 ring-4 ring-white">
                                        <div className="h-2 w-2 rounded-full bg-gray-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">Checked Out</p>
                                        <p className="text-xs text-gray-500">{formatDateTime(booking.checked_out_at)}</p>
                                    </div>
                                </div>
                            )}
                            {booking.cancelled_at && (
                                <div className="relative">
                                    <div className="absolute -left-[25px] flex h-4 w-4 items-center justify-center rounded-full bg-red-100 ring-4 ring-white">
                                        <div className="h-2 w-2 rounded-full bg-red-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">Booking Cancelled</p>
                                        <p className="text-xs text-gray-500">{formatDateTime(booking.cancelled_at)}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                show={cancelModal}
                onClose={() => setCancelModal(false)}
                onConfirm={handleCancel}
                title="Cancel Booking"
                message={`Are you sure you want to cancel reservation "${booking.reservation_number}"? This action cannot be undone.`}
                confirmText="Cancel Booking"
                danger
            />
        </AuthenticatedLayout>
    );
}
