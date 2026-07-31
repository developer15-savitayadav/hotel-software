import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Badge from '@/Components/ui/Badge';
import StatCard from '@/Components/dashboard/StatCard';
import OccupancyRing from '@/Components/dashboard/OccupancyRing';
import RoomGrid from '@/Components/dashboard/RoomGrid';
import ActivityTimeline from '@/Components/dashboard/ActivityTimeline';
import ArrivalsDepartures from '@/Components/dashboard/ArrivalsDepartures';
import QuickActions from '@/Components/dashboard/QuickActions';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function Dashboard() {
    const { stats, hotel, auth, recentReservations, recentPayments, rooms, todayArrivals, todayDepartures } = usePage().props;
    const user = auth?.user;
    const isSuperAdmin = user?.roles?.includes('super-admin');

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="space-y-6">
                {/* Welcome Header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue via-accent-blue to-brand-blue p-8 text-white shadow-xl shadow-brand-blue/20">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                    <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5" />
                    <div className="absolute right-20 bottom-4 h-20 w-20 rounded-full bg-white/5" />

                    <div className="relative">
                        <h1 className="text-2xl font-bold">
                            Welcome back, {user?.name}
                        </h1>
                        <p className="mt-1 text-blue-200">
                            {isSuperAdmin
                                ? 'Overview of your hotel empire'
                                : `Here's what's happening at ${hotel?.name || 'your hotel'} today`
                            }
                        </p>
                        <div className="mt-4 flex items-center gap-4 text-sm text-blue-200">
                            <div className="flex items-center gap-1.5">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <QuickActions />

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Total Rooms"
                        value={stats?.total_rooms || 0}
                        subtitle={`${stats?.available_rooms || 0} available`}
                        color="indigo"
                        trend={5}
                        icon={
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                            </svg>
                        }
                    />
                    <StatCard
                        title="Occupied Rooms"
                        value={stats?.occupied_rooms || 0}
                        subtitle={`${stats?.total_rooms > 0 ? Math.round((stats?.occupied_rooms || 0) / stats.total_rooms * 100) : 0}% occupancy`}
                        color="emerald"
                        trend={12}
                        icon={
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                            </svg>
                        }
                    />
                    <StatCard
                        title="Today's Revenue"
                        value={formatCurrency(stats?.today_revenue || 0)}
                        subtitle={`${stats?.today_payments || 0} payments`}
                        color="amber"
                        trend={8}
                        icon={
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                            </svg>
                        }
                    />
                    <StatCard
                        title="Total Guests"
                        value={stats?.total_guests || 0}
                        subtitle={`${stats?.new_guests_today || 0} new today`}
                        color="rose"
                        trend={-2}
                        icon={
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                            </svg>
                        }
                    />
                </div>

                {/* Occupancy Ring + Room Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-1">
                        <CardHeader>
                            <CardTitle>Room Occupancy</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center">
                            <OccupancyRing
                                occupied={stats?.occupied_rooms || 0}
                                total={stats?.total_rooms || 0}
                            />
                            <div className="mt-6 grid w-full grid-cols-2 gap-4">
                                <div className="rounded-xl bg-emerald-50 p-3 text-center">
                                    <p className="text-2xl font-bold text-emerald-700">{stats?.available_rooms || 0}</p>
                                    <p className="text-xs text-emerald-600">Available</p>
                                </div>
                                <div className="rounded-xl bg-amber-50 p-3 text-center">
                                    <p className="text-2xl font-bold text-amber-700">{stats?.reserved_rooms || 0}</p>
                                    <p className="text-xs text-amber-600">Reserved</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Room Status Grid</CardTitle>
                            <Link href="/rooms" className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                                View all →
                            </Link>
                        </CardHeader>
                        <CardContent>
                            <RoomGrid rooms={rooms || []} />
                        </CardContent>
                    </Card>
                </div>

                {/* Arrivals & Departures */}
                <Card>
                    <CardContent className="py-6">
                        <ArrivalsDepartures
                            arrivals={todayArrivals || []}
                            departures={todayDepartures || []}
                        />
                    </CardContent>
                </Card>

                {/* Recent Activity + Recent Reservations */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ActivityTimeline
                                reservations={recentReservations || []}
                                payments={recentPayments || []}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Recent Bookings</CardTitle>
                            <Link href="/bookings" className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                                View all →
                            </Link>
                        </CardHeader>
                        <CardContent>
                            {(!recentReservations || recentReservations.length === 0) ? (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                    <p className="mt-3 text-sm text-gray-500">No recent bookings</p>
                                    <Link href="/bookings/create" className="mt-2 inline-flex text-sm font-medium text-indigo-600 hover:text-indigo-700">
                                        Create your first booking →
                                    </Link>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full">
                                        <thead>
                                            <tr className="border-b border-gray-100">
                                                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Guest</th>
                                                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Dates</th>
                                                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Amount</th>
                                                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {(recentReservations || []).map((booking) => (
                                                <tr key={booking.id} className="hover:bg-gray-50/50">
                                                    <td className="py-3 pr-4">
                                                        <Link href={`/bookings/${booking.id}`} className="group">
                                                            <p className="text-sm font-medium text-gray-900 group-hover:text-indigo-600">
                                                                {booking.guest?.first_name} {booking.guest?.last_name}
                                                            </p>
                                                            <p className="text-xs text-gray-400">{booking.reservation_number}</p>
                                                        </Link>
                                                    </td>
                                                    <td className="py-3 pr-4">
                                                        <p className="text-sm text-gray-700">{formatDate(booking.check_in_date)}</p>
                                                        <p className="text-xs text-gray-400">→ {formatDate(booking.check_out_date)}</p>
                                                    </td>
                                                    <td className="py-3 pr-4 text-sm font-medium text-gray-900">
                                                        {formatCurrency(booking.total_amount)}
                                                    </td>
                                                    <td className="py-3">
                                                        <Badge variant={
                                                            booking.status === 'checked-in' ? 'success' :
                                                            booking.status === 'confirmed' ? 'info' :
                                                            booking.status === 'cancelled' ? 'danger' :
                                                            booking.status === 'pending' ? 'warning' : 'default'
                                                        }>
                                                            {booking.status}
                                                        </Badge>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
