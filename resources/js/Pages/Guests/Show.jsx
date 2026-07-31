import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

export default function ShowGuest({ guest }) {
    const [confirmAction, setConfirmAction] = useState(null);

    const handleToggleVip = () => {
        setConfirmAction('vip');
    };

    const handleToggleBlacklist = () => {
        setConfirmAction('blacklist');
    };

    const handleConfirm = () => {
        if (confirmAction === 'vip') {
            router.post(route('guests.toggle-vip', guest.id), {}, {
                onSuccess: () => setConfirmAction(null),
            });
        } else if (confirmAction === 'blacklist') {
            router.post(route('guests.toggle-blacklist', guest.id), {}, {
                onSuccess: () => setConfirmAction(null),
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Guest ${guest.first_name} ${guest.last_name}`} />
            <div className="space-y-6">
                {/* Profile Header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue to-accent-blue p-6 text-white shadow-xl">
                    <div className="absolute inset-0 bg-white/5" />
                    <div className="relative">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-2xl font-bold shadow-lg">
                                    {guest.first_name?.charAt(0)}{guest.last_name?.charAt(0)}
                                </div>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h1 className="text-2xl font-bold">{guest.first_name} {guest.last_name}</h1>
                                        {guest.is_vip && <Badge variant="purple">VIP</Badge>}
                                        {guest.is_blacklisted && <Badge variant="danger">Blacklisted</Badge>}
                                    </div>
                                    <p className="mt-1 text-sm text-white/80">
                                        {guest.email || 'No email on file'}
                                        {guest.phone && ` | ${guest.phone}`}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Link href={route('guests.edit', guest.id)}>
                                    <Button variant="secondary" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                        </svg>
                                        Edit
                                    </Button>
                                </Link>
                                <Button
                                    variant="secondary"
                                    className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                                    onClick={handleToggleVip}
                                >
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                                    </svg>
                                    {guest.is_vip ? 'Remove VIP' : 'Make VIP'}
                                </Button>
                                <Button
                                    variant="secondary"
                                    className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                                    onClick={handleToggleBlacklist}
                                >
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                                    </svg>
                                    {guest.is_blacklisted ? 'Remove Blacklist' : 'Blacklist'}
                                </Button>
                                <Link href={route('guests.index')}>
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

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Personal Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100">
                                    <svg className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                    </svg>
                                </div>
                                <CardTitle>Personal Information</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Full Name</span>
                                    <p className="text-sm font-semibold text-gray-900">{guest.first_name} {guest.last_name}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Date of Birth</span>
                                    <p className="text-sm text-gray-900">{formatDate(guest.date_of_birth) || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Gender</span>
                                    <p className="text-sm text-gray-900 capitalize">{guest.gender || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Nationality</span>
                                    <p className="text-sm text-gray-900">{guest.nationality || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Company</span>
                                    <p className="text-sm text-gray-900">{guest.company_name || '-'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact & Address */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                                    <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                    </svg>
                                </div>
                                <CardTitle>Contact & Address</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Email</span>
                                    <p className="text-sm text-gray-900">{guest.email || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Phone</span>
                                    <p className="text-sm text-gray-900">{guest.phone || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">Alt. Phone</span>
                                    <p className="text-sm text-gray-900">{guest.alternative_phone || '-'}</p>
                                </div>
                            </div>
                            <hr className="my-2" />
                            <div>
                                <span className="text-xs font-medium text-gray-500">Address</span>
                                <p className="text-sm text-gray-900">
                                    {[guest.address, guest.city, guest.state, guest.country, guest.zip_code].filter(Boolean).join(', ') || '-'}
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="text-xs font-medium text-gray-500">ID Type</span>
                                    <p className="text-sm text-gray-900 capitalize">{guest.id_type?.replace('_', ' ') || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium text-gray-500">ID Number</span>
                                    <p className="text-sm text-gray-900">{guest.id_number || '-'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Stay History */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                                    <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                </div>
                                <CardTitle>Stay History</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {guest.reservations?.length > 0 ? (
                                <div className="space-y-3">
                                    {guest.reservations.slice(0, 5).map((reservation) => (
                                        <div key={reservation.id} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                                            <div>
                                                <p className="text-sm font-semibold text-gray-900">{reservation.reservation_number}</p>
                                                <p className="text-xs text-gray-500">
                                                    {formatDate(reservation.check_in_date)} - {formatDate(reservation.check_out_date)}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-bold text-gray-900">{formatCurrency(reservation.total_amount)}</p>
                                                <Badge variant={reservation.status === 'checked-in' ? 'success' : reservation.status === 'cancelled' ? 'danger' : 'info'}>
                                                    {reservation.status?.replace('-', ' ')}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500 text-center py-4">No stay history yet.</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Financial */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
                                    <svg className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                                    </svg>
                                </div>
                                <CardTitle>Financial Summary</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-xl bg-gray-50 px-4 py-3 text-center">
                                    <p className="text-xs font-medium text-gray-500">Total Stays</p>
                                    <p className="text-xl font-bold text-gray-900">{guest.reservations?.length || 0}</p>
                                </div>
                                <div className="rounded-xl bg-gray-50 px-4 py-3 text-center">
                                    <p className="text-xs font-medium text-gray-500">Total Spent</p>
                                    <p className="text-xl font-bold text-emerald-600">
                                        {formatCurrency(guest.reservations?.reduce((sum, r) => sum + (parseFloat(r.total_amount) || 0), 0) || 0)}
                                    </p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-xl bg-gray-50 px-4 py-3 text-center">
                                    <p className="text-xs font-medium text-gray-500">Folios</p>
                                    <p className="text-xl font-bold text-gray-900">{guest.folios?.length || 0}</p>
                                </div>
                                <div className="rounded-xl bg-gray-50 px-4 py-3 text-center">
                                    <p className="text-xs font-medium text-gray-500">Reviews</p>
                                    <p className="text-xl font-bold text-gray-900">{guest.reviews?.length || 0}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Reviews */}
                    {guest.reviews?.length > 0 && (
                        <Card className="lg:col-span-2">
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-100">
                                        <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                                        </svg>
                                    </div>
                                    <CardTitle>Reviews</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {guest.reviews.map((review) => (
                                        <div key={review.id} className="rounded-xl border border-gray-100 bg-gray-50/50 p-4">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex items-center gap-0.5">
                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <svg
                                                                key={star}
                                                                className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                                                fill="currentColor"
                                                                viewBox="0 0 20 20"
                                                            >
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                        ))}
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-900">{review.rating}/5</span>
                                                </div>
                                                <span className="text-xs text-gray-500">{formatDateTime(review.created_at)}</span>
                                            </div>
                                            {review.comment && (
                                                <p className="mt-2 text-sm text-gray-600">{review.comment}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Notes */}
                {guest.notes && (
                    <Card>
                        <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-700 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">{guest.notes}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
            <ConfirmDialog
                show={confirmAction !== null}
                onClose={() => setConfirmAction(null)}
                onConfirm={handleConfirm}
                title={confirmAction === 'vip' ? (guest.is_vip ? 'Remove VIP Status' : 'Mark as VIP') : (guest.is_blacklisted ? 'Remove from Blacklist' : 'Blacklist Guest')}
                message={confirmAction === 'vip'
                    ? `Are you sure you want to ${guest.is_vip ? 'remove VIP status from' : 'mark'} ${guest.first_name} ${guest.last_name} as VIP?`
                    : `Are you sure you want to ${guest.is_blacklisted ? 'remove' : 'add'} ${guest.first_name} ${guest.last_name} ${guest.is_blacklisted ? 'from' : 'to'} the blacklist?`
                }
                confirmText={confirmAction === 'vip' ? (guest.is_vip ? 'Remove VIP' : 'Make VIP') : (guest.is_blacklisted ? 'Remove Blacklist' : 'Blacklist')}
                danger={confirmAction === 'blacklist' && !guest.is_blacklisted}
            />
        </AuthenticatedLayout>
    );
}
