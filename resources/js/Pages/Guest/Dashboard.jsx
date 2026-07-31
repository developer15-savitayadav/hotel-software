import { useState, useMemo } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDate, getStatusBadgeClass } from '@/lib/utils';

const statusBorderColors = {
    pending: 'border-l-amber-500',
    confirmed: 'border-l-blue-500',
    'checked-in': 'border-l-emerald-500',
    'checked-out': 'border-l-gray-400',
    cancelled: 'border-l-red-500',
};

const upcomingStatuses = ['pending', 'confirmed', 'checked-in'];
const pastStatuses = ['checked-out', 'cancelled'];

function formatStatusLabel(status) {
    if (!status) return '';
    return status
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

function StatCard({ label, value, icon }) {
    return (
        <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                {icon}
            </div>
            <div>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-blue-200">{label}</p>
            </div>
        </div>
    );
}

function QuickActionCard({ title, description, href, icon, onClick }) {
    const content = (
        <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-gray-300 cursor-pointer">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">
                        {title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">{description}</p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {icon}
                </div>
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Get started</span>
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
            </div>
        </div>
    );

    if (onClick) {
        return <button type="button" onClick={onClick} className="w-full text-left">{content}</button>;
    }

    return <Link href={href}>{content}</Link>;
}

function StatusBorderCard({ status, children, className = '' }) {
    const borderClass = statusBorderColors[status] || 'border-l-gray-300';
    return (
        <div className={`rounded-xl border border-l-[5px] border-gray-200 bg-white shadow-sm ${borderClass} ${className}`}>
            {children}
        </div>
    );
}

function BookingCard({ booking, onCancel, onCheckin }) {
    const nights = Math.max(1, Math.ceil(
        (new Date(booking.check_out_date) - new Date(booking.check_in_date)) / (1000 * 60 * 60 * 24)
    ));

    const canCancel = ['pending', 'confirmed'].includes(booking.status);
    const canCheckin = booking.status === 'confirmed';

    return (
        <StatusBorderCard status={booking.status}>
            <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <Link
                                href={route('user.bookings')}
                                className="text-sm font-semibold text-gray-900 hover:text-primary transition-colors truncate"
                            >
                                {booking.reservation_number}
                            </Link>
                            <Badge variant={getStatusBadgeClass(booking.status)}>
                                {formatStatusLabel(booking.status)}
                            </Badge>
                        </div>

                        {booking.room && (
                            <p className="mt-1.5 text-xs text-gray-500">
                                Room {booking.room.room_number}
                                {booking.room.roomType && ` - ${booking.room.roomType.name}`}
                            </p>
                        )}

                        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Check-in</p>
                                <p className="text-sm text-gray-700">{formatDate(booking.check_in_date)}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Check-out</p>
                                <p className="text-sm text-gray-700">{formatDate(booking.check_out_date)}</p>
                            </div>
                            {booking.guest && (
                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Guest</p>
                                    <p className="text-sm text-gray-700">
                                        {booking.guest.first_name} {booking.guest.last_name}
                                    </p>
                                </div>
                            )}
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Nights</p>
                                <p className="text-sm text-gray-700">{nights} night{nights !== 1 ? 's' : ''}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                        <p className="text-lg font-bold text-gray-900">{formatCurrency(booking.total_amount)}</p>
                        {booking.paid_amount > 0 && (
                            <p className="text-xs text-gray-500">
                                {formatCurrency(booking.paid_amount)} paid
                            </p>
                        )}
                        {booking.balance > 0 && (
                            <p className="text-xs font-medium text-amber-600">
                                {formatCurrency(booking.balance)} due
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
                    <Link href={route('user.bookings')}>
                        <Button variant="secondary" size="sm">
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                            </svg>
                            Modify
                        </Button>
                    </Link>

                    {canCancel && (
                        <Button variant="danger" size="sm" onClick={() => onCancel(booking)}>
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Cancel
                        </Button>
                    )}

                    {canCheckin && (
                        <Link href={route('user.check-in', booking.id)}>
                            <Button variant="success" size="sm">
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Check-in
                            </Button>
                        </Link>
                    )}

                    {booking.status === 'checked-in' && (
                        <Link href={route('user.check-out', booking.id)}>
                            <Button variant="warning" size="sm">
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M3 9l3-3m0 0l3 3M6 6v12" />
                                </svg>
                                Check-out
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        </StatusBorderCard>
    );
}

function PastBookingCard({ booking }) {
    const nights = Math.max(1, Math.ceil(
        (new Date(booking.check_out_date) - new Date(booking.check_in_date)) / (1000 * 60 * 60 * 24)
    ));

    return (
        <StatusBorderCard status={booking.status}>
            <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <Link
                                href={route('user.bookings')}
                                className="text-sm font-semibold text-gray-900 hover:text-primary transition-colors truncate"
                            >
                                {booking.reservation_number}
                            </Link>
                            <Badge variant={getStatusBadgeClass(booking.status)}>
                                {formatStatusLabel(booking.status)}
                            </Badge>
                        </div>

                        {booking.room && (
                            <p className="mt-1.5 text-xs text-gray-500">
                                Room {booking.room.room_number}
                                {booking.room.roomType && ` - ${booking.room.roomType.name}`}
                            </p>
                        )}

                        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Check-in</p>
                                <p className="text-sm text-gray-700">{formatDate(booking.check_in_date)}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Check-out</p>
                                <p className="text-sm text-gray-700">{formatDate(booking.check_out_date)}</p>
                            </div>
                            {booking.guest && (
                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Guest</p>
                                    <p className="text-sm text-gray-700">
                                        {booking.guest.first_name} {booking.guest.last_name}
                                    </p>
                                </div>
                            )}
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Nights</p>
                                <p className="text-sm text-gray-700">{nights} night{nights !== 1 ? 's' : ''}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                        <p className="text-lg font-bold text-gray-900">{formatCurrency(booking.total_amount)}</p>
                        {booking.paid_amount > 0 && (
                            <p className="text-xs text-gray-500">
                                {formatCurrency(booking.paid_amount)} paid
                            </p>
                        )}
                        {booking.status === 'checked-out' && (
                            <Badge variant="success">Completed</Badge>
                        )}
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
                    {booking.status === 'checked-out' && (
                        <>
                            <Link href={route('user.invoice', booking.id)}>
                                <Button variant="secondary" size="sm">
                                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                                    </svg>
                                    Download Invoice
                                </Button>
                            </Link>
                            <Link href={route('user.bookings')}>
                                <Button variant="warning" size="sm">
                                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                                    </svg>
                                    Rate Stay
                                </Button>
                            </Link>
                            <Link href={route('public.rooms')}>
                                <Button variant="primary" size="sm">
                                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                    Re-book
                                </Button>
                            </Link>
                        </>
                    )}

                    {booking.status === 'cancelled' && (
                        <Link href={route('public.rooms')}>
                            <Button variant="primary" size="sm">
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                Book Again
                            </Button>
                        </Link>
                    )}

                    <Link href={route('user.bookings')}>
                        <Button variant="ghost" size="sm">
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            View Details
                        </Button>
                    </Link>
                </div>
            </div>
        </StatusBorderCard>
    );
}

export default function Dashboard({ reservations, guest }) {
    const [cancelTarget, setCancelTarget] = useState(null);
    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const [isCancelling, setIsCancelling] = useState(false);

    const activeReservations = useMemo(() => {
        return (reservations || []).filter((r) => upcomingStatuses.includes(r.status));
    }, [reservations]);

    const pastReservations = useMemo(() => {
        return (reservations || []).filter((r) => pastStatuses.includes(r.status));
    }, [reservations]);

    const upcomingStays = useMemo(() => {
        return activeReservations.filter((r) => r.status === 'confirmed' || r.status === 'pending');
    }, [activeReservations]);

    const checkedInStays = useMemo(() => {
        return activeReservations.filter((r) => r.status === 'checked-in');
    }, [activeReservations]);

    const totalSpent = useMemo(() => {
        return pastReservations.reduce((sum, r) => sum + Number(r.total_amount || 0), 0);
    }, [pastReservations]);

    const handleCancelClick = (booking) => {
        setCancelTarget(booking);
        setCancelModalOpen(true);
    };

    const handleCancelConfirm = () => {
        if (!cancelTarget) return;
        setIsCancelling(true);
        router.post(route('user.bookings.cancel', cancelTarget.id), {}, {
            onSuccess: () => {
                setCancelModalOpen(false);
                setCancelTarget(null);
                setIsCancelling(false);
            },
            onError: () => {
                setIsCancelling(false);
            },
            onFinish: () => {
                setIsCancelling(false);
            },
        });
    };

    const handleCancelClose = () => {
        if (isCancelling) return;
        setCancelModalOpen(false);
        setCancelTarget(null);
    };

    const guestName = guest
        ? `${guest.first_name || ''} ${guest.last_name || ''}`.trim() || 'Guest'
        : 'Guest';

    return (
        <UserDashboardLayout>
            <Head title="Guest Dashboard" />

            <div className="space-y-8">
                {/* Welcome Banner */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 p-8 text-white shadow-xl shadow-indigo-200">
                    <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/5" />
                    <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-white/5" />
                    <div className="absolute right-1/3 top-2 h-16 w-16 rounded-full bg-white/5" />
                    <div className="absolute bottom-6 right-10 h-8 w-8 rounded-full bg-white/5" />

                    <div className="relative">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight">
                                    Welcome, {guestName}
                                </h1>
                                <p className="mt-1.5 text-indigo-200">
                                    Manage your bookings, check in, and explore our services — all in one place.
                                </p>
                            </div>
                            {guest && (
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-2xl font-bold text-white shadow-inner">
                                    {guestName.charAt(0).toUpperCase()}
                                </div>
                            )}
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            <StatCard
                                label="Total Bookings"
                                value={reservations?.length || 0}
                                icon={
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                }
                            />
                            <StatCard
                                label="Upcoming Stays"
                                value={upcomingStays.length}
                                icon={
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                    </svg>
                                }
                            />
                            <StatCard
                                label="Current Stay"
                                value={checkedInStays.length > 0 ? checkedInStays.length : 0}
                                icon={
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                }
                            />
                            <StatCard
                                label="Total Spent"
                                value={formatCurrency(totalSpent)}
                                icon={
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                                    </svg>
                                }
                            />
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div>
                    <h2 className="mb-4 text-lg font-semibold text-gray-900">Quick Actions</h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        <QuickActionCard
                            title="Book a Room"
                            description="Search available rooms and make a new reservation"
                            href={route('public.rooms')}
                            icon={
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
                                </svg>
                            }
                        />
                        <QuickActionCard
                            title="Online Check-in"
                            description="Skip the front desk and check in from anywhere"
                            href={route('user.bookings')}
                            icon={
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            }
                        />
                        <QuickActionCard
                            title="Online Check-out"
                            description="Quick and easy checkout from the comfort of your room"
                            href={route('user.bookings')}
                            icon={
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M3 9l3-3m0 0l3 3M6 6v12" />
                                </svg>
                            }
                        />
                        <QuickActionCard
                            title="Request Service"
                            description="Order room service, housekeeping, or concierge assistance"
                            href={route('public.facilities')}
                            icon={
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                </svg>
                            }
                        />
                        <QuickActionCard
                            title="Extend Stay"
                            description="Need more nights? Extend your current reservation"
                            href={route('public.rooms')}
                            icon={
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            }
                        />
                    </div>
                </div>

                {/* Upcoming Bookings */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Upcoming Bookings
                            {activeReservations.length > 0 && (
                                <span className="ml-2 text-sm font-normal text-gray-500">
                                    ({activeReservations.length} {activeReservations.length === 1 ? 'booking' : 'bookings'})
                                </span>
                            )}
                        </h2>
                        <Link
                            href={route('user.bookings')}
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                        >
                            View all →
                        </Link>
                    </div>

                    {activeReservations.length === 0 ? (
                        <Card>
                            <CardContent>
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                    <h3 className="mt-3 text-sm font-semibold text-gray-900">No upcoming bookings</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Start planning your next stay by browsing our available rooms.
                                    </p>
                                    <div className="mt-6">
                                        <Link href={route('public.rooms')}>
                                            <Button variant="primary">
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                                </svg>
                                                Book a Room
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {activeReservations.map((booking) => (
                                <BookingCard
                                    key={booking.id}
                                    booking={booking}
                                    onCancel={handleCancelClick}
                                    onCheckin={() => router.visit(route('user.check-in', booking.id))}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Past Bookings */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Past Bookings
                            {pastReservations.length > 0 && (
                                <span className="ml-2 text-sm font-normal text-gray-500">
                                    ({pastReservations.length} {pastReservations.length === 1 ? 'booking' : 'bookings'})
                                </span>
                            )}
                        </h2>
                        <Link
                            href={route('user.bookings')}
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                        >
                            View all →
                        </Link>
                    </div>

                    {pastReservations.length === 0 ? (
                        <Card>
                            <CardContent>
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <h3 className="mt-3 text-sm font-semibold text-gray-900">No past bookings</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Your completed and cancelled bookings will appear here.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {pastReservations.slice(0, 5).map((booking) => (
                                <PastBookingCard key={booking.id} booking={booking} />
                            ))}
                            {pastReservations.length > 5 && (
                                <div className="text-center">
                                    <Link href={route('user.bookings')}>
                                        <Button variant="secondary">
                                            View all {pastReservations.length} past bookings
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Quick Links */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Links</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                            <Link
                                href={route('user.dashboard')}
                                className="group flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-indigo-200 hover:bg-indigo-50/30"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 group-hover:bg-indigo-200 transition-colors">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                                    </svg>
                                </div>
                                <span className="text-xs font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">Dashboard</span>
                            </Link>

                            <Link
                                href={route('profile.edit')}
                                className="group flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-indigo-200 hover:bg-indigo-50/30"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 group-hover:bg-indigo-200 transition-colors">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                    </svg>
                                </div>
                                <span className="text-xs font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">Profile Settings</span>
                            </Link>

                            <Link
                                href={route('user.bookings')}
                                className="group flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-indigo-200 hover:bg-indigo-50/30"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 group-hover:bg-indigo-200 transition-colors">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                </div>
                                <span className="text-xs font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">All Bookings</span>
                            </Link>

                            <Link
                                href={route('public.contact')}
                                className="group flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-indigo-200 hover:bg-indigo-50/30"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 group-hover:bg-indigo-200 transition-colors">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                                    </svg>
                                </div>
                                <span className="text-xs font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">Contact Support</span>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Cancel Confirmation Dialog */}
            <ConfirmDialog
                show={cancelModalOpen}
                onClose={handleCancelClose}
                onConfirm={handleCancelConfirm}
                title="Cancel Booking"
                message={
                    cancelTarget
                        ? `Are you sure you want to cancel booking ${cancelTarget.reservation_number}? This action cannot be undone.`
                        : 'Are you sure you want to cancel this booking? This action cannot be undone.'
                }
                confirmText={isCancelling ? 'Cancelling...' : 'Yes, Cancel Booking'}
                cancelText="Keep Booking"
                danger
            />
        </UserDashboardLayout>
    );
}
