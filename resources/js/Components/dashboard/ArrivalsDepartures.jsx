import { formatDate } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import Badge from '@/Components/ui/Badge';

const statusVariant = {
    confirmed: 'info',
    pending: 'warning',
    'checked-in': 'success',
    'checked-out': 'default',
    cancelled: 'danger',
};

export default function ArrivalsDepartures({ arrivals = [], departures = [] }) {
    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Today's Arrivals */}
            <div>
                <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-lg shadow-sky-500/25">
                        <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900">Today's Arrivals</h3>
                        <p className="text-xs text-gray-500">{arrivals.length} guest{arrivals.length !== 1 ? 's' : ''} expected</p>
                    </div>
                </div>
                {arrivals.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center">
                        <p className="text-sm text-gray-400">No arrivals today</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {arrivals.map((booking) => (
                            <Link
                                key={booking.id}
                                href={`/bookings/${booking.id}`}
                                className="group flex items-center justify-between rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-all hover:border-sky-200 hover:shadow-md hover:shadow-sky-500/5"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sm font-bold text-sky-700 ring-1 ring-sky-200">
                                        {booking.guest?.first_name?.charAt(0)}{booking.guest?.last_name?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 group-hover:text-sky-700">
                                            {booking.guest?.first_name} {booking.guest?.last_name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {booking.rooms_count} room{booking.rooms_count > 1 ? 's' : ''} · {booking.adults} adult{booking.adults > 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </div>
                                <Badge variant={statusVariant[booking.status] || 'default'}>{booking.status}</Badge>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* Today's Departures */}
            <div>
                <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/25">
                        <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900">Today's Departures</h3>
                        <p className="text-xs text-gray-500">{departures.length} guest{departures.length !== 1 ? 's' : ''} departing</p>
                    </div>
                </div>
                {departures.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center">
                        <p className="text-sm text-gray-400">No departures today</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {departures.map((booking) => (
                            <Link
                                key={booking.id}
                                href={`/bookings/${booking.id}`}
                                className="group flex items-center justify-between rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-all hover:border-amber-200 hover:shadow-md hover:shadow-amber-500/5"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-sm font-bold text-amber-700 ring-1 ring-amber-200">
                                        {booking.guest?.first_name?.charAt(0)}{booking.guest?.last_name?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 group-hover:text-amber-700">
                                            {booking.guest?.first_name} {booking.guest?.last_name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Balance: ${(booking.total_amount - booking.paid_amount).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                                <Badge variant={statusVariant[booking.status] || 'default'}>{booking.status}</Badge>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
