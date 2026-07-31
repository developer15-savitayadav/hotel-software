import { useState, useMemo } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import EmptyState from '@/Components/ui/EmptyState';
import { formatCurrency, formatDate, getStatusBadgeClass } from '@/lib/utils';

const tabs = [
    { key: 'all', label: 'All' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
];

const statusBorderColors = {
    pending: 'border-l-amber-500',
    confirmed: 'border-l-blue-500',
    'checked-in': 'border-l-emerald-500',
    'checked-out': 'border-l-gray-400',
    cancelled: 'border-l-red-500',
};

function formatStatusLabel(status) {
    if (!status) return '';
    return status.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function getNights(checkIn, checkOut) {
    return Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)));
}

function BookingRow({ booking }) {
    const nights = getNights(booking.check_in_date, booking.check_out_date);

    return (
        <div className={`rounded-xl border border-l-[5px] border-gray-200 bg-white shadow-sm ${statusBorderColors[booking.status] || 'border-l-gray-300'}`}>
            <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-gray-900">
                                {booking.reservation_number}
                            </span>
                            <Badge variant={getStatusBadgeClass(booking.status)}>
                                {formatStatusLabel(booking.status)}
                            </Badge>
                        </div>

                        {booking.hotel && (
                            <p className="mt-1 text-xs text-gray-500">
                                {booking.hotel.name}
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
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Room</p>
                                <p className="text-sm text-gray-700">{booking.room?.roomType?.name || 'N/A'}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Nights</p>
                                <p className="text-sm text-gray-700">{nights} night{nights !== 1 ? 's' : ''}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                        <p className="text-lg font-bold text-gray-900">{formatCurrency(booking.total_amount)}</p>
                        {booking.paid_amount > 0 && (
                            <p className="text-xs text-gray-500">{formatCurrency(booking.paid_amount)} paid</p>
                        )}
                        {booking.balance > 0 && (
                            <p className="text-xs font-medium text-amber-600">{formatCurrency(booking.balance)} due</p>
                        )}
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
                    <Link href={route('bookings.show', booking.id)}>
                        <Button variant="secondary" size="sm">
                            View Details
                        </Button>
                    </Link>

                    {['pending', 'confirmed'].includes(booking.status) && (
                        <Link href={route('user.check-in', booking.id)}>
                            <Button variant="success" size="sm">
                                Check-in
                            </Button>
                        </Link>
                    )}

                    {booking.status === 'checked-out' && (
                        <Link href={route('user.invoice', booking.id)}>
                            <Button variant="secondary" size="sm">
                                Download Invoice
                            </Button>
                        </Link>
                    )}

                    {booking.status === 'checked-out' && (
                        <Link href={route('user.bookings')}>
                            <Button variant="warning" size="sm">
                                Rate Stay
                            </Button>
                        </Link>
                    )}

                    {booking.status === 'cancelled' && (
                        <Link href={route('public.rooms')}>
                            <Button variant="primary" size="sm">
                                Book Again
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function BookingHistory({ reservations }) {
    const [activeTab, setActiveTab] = useState('all');
    const [search, setSearch] = useState('');

    const data = reservations?.data || [];
    const meta = reservations?.meta || {};
    const links = reservations?.links || [];

    const filteredReservations = useMemo(() => {
        let filtered = [...data];

        if (search.trim()) {
            const q = search.toLowerCase();
            filtered = filtered.filter((r) =>
                r.reservation_number?.toLowerCase().includes(q)
            );
        }

        switch (activeTab) {
            case 'upcoming':
                filtered = filtered.filter((r) => ['pending', 'confirmed', 'checked-in'].includes(r.status));
                break;
            case 'completed':
                filtered = filtered.filter((r) => r.status === 'checked-out');
                break;
            case 'cancelled':
                filtered = filtered.filter((r) => r.status === 'cancelled');
                break;
            default:
                break;
        }

        return filtered;
    }, [data, activeTab, search]);

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const handlePageChange = (url) => {
        router.get(url);
    };

    return (
        <UserDashboardLayout>
            <Head title="My Booking History" />

            <div className="space-y-6">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue to-indigo-600 p-6 text-white shadow-xl">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
                    <div className="relative">
                        <h1 className="text-2xl font-bold">My Booking History</h1>
                        <p className="mt-1 text-blue-200">View and manage all your reservations in one place</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-2 overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                                    activeTab === tab.key
                                        ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20'
                                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-72">
                        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <input
                            type="text"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Search by reservation number..."
                            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                        />
                    </div>
                </div>

                {filteredReservations.length === 0 ? (
                    <Card>
                        <CardContent>
                            <EmptyState
                                title={
                                    search
                                        ? 'No reservations match your search'
                                        : activeTab === 'all'
                                            ? 'No bookings yet'
                                            : `No ${activeTab} bookings`
                                }
                                description={
                                    search
                                        ? 'Try a different reservation number or clear the search'
                                        : 'Start planning your next getaway by browsing our luxury rooms and suites.'
                                }
                                action="Book a New Stay"
                                onAction={() => router.get(route('public.rooms'))}
                                icon={
                                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                }
                            />
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="space-y-4">
                            {filteredReservations.map((booking) => (
                                <BookingRow key={booking.id} booking={booking} />
                            ))}
                        </div>

                        {links.length > 3 && (
                            <Pagination links={links} onPageChange={handlePageChange} />
                        )}

                        <div className="text-center">
                            <Link href={route('public.rooms')}>
                                <Button variant="primary">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                    Book a New Stay
                                </Button>
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </UserDashboardLayout>
    );
}
