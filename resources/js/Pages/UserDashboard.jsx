import { Head, Link, usePage } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { useState } from 'react';

const mockUpcomingStay = {
    id: 1,
    hotelName: 'The Grand Luxe Resort',
    location: 'Bali, Indonesia',
    checkIn: '2026-08-15',
    checkOut: '2026-08-20',
    roomType: 'Deluxe Ocean View',
    status: 'confirmed',
    totalAmount: '$1,250.00',
    reservationNumber: 'LS-2026-0842',
};

const mockBookings = [
    {
        id: 3,
        hotelName: 'The Grand Luxe Resort',
        location: 'Bali, Indonesia',
        checkIn: '2026-08-15',
        checkOut: '2026-08-20',
        status: 'confirmed',
        totalAmount: '$1,250.00',
        reservationNumber: 'LS-2026-0842',
    },
    {
        id: 2,
        hotelName: 'Marina Bay Suites',
        location: 'Singapore',
        checkIn: '2026-07-10',
        checkOut: '2026-07-13',
        status: 'checked-in',
        totalAmount: '$890.00',
        reservationNumber: 'LS-2026-0715',
    },
    {
        id: 1,
        hotelName: 'Alpine Lodge & Spa',
        location: 'Swiss Alps',
        checkIn: '2026-06-01',
        checkOut: '2026-06-05',
        status: 'checked-out',
        totalAmount: '$720.00',
        reservationNumber: 'LS-2026-0601',
    },
];

const mockRecommendedHotels = [
    {
        id: 101,
        name: 'The Royal Orchid',
        location: 'Bangkok, Thailand',
        rating: 4.8,
        price: '$245/night',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
    },
    {
        id: 102,
        name: 'Mediterranean Palace',
        location: 'Santorini, Greece',
        rating: 4.9,
        price: '$380/night',
        image: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=400&h=300&fit=crop',
    },
    {
        id: 103,
        name: 'Sakura Retreat',
        location: 'Kyoto, Japan',
        rating: 4.7,
        price: '$195/night',
        image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop',
    },
];

const statusColors = {
    confirmed: 'bg-green-100 text-green-800',
    'checked-in': 'bg-blue-100 text-blue-800',
    'checked-out': 'bg-gray-100 text-gray-800',
    pending: 'bg-amber-100 text-amber-800',
    cancelled: 'bg-red-100 text-red-800',
};

const statusLabels = {
    confirmed: 'Confirmed',
    'checked-in': 'Checked In',
    'checked-out': 'Checked Out',
    pending: 'Pending',
    cancelled: 'Cancelled',
};

export default function UserDashboard() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const [activeSection, setActiveSection] = useState('bookings');

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <UserDashboardLayout title="Dashboard">
            <Head title="User Dashboard" />

            <div className="space-y-6">
                {/* Welcome Card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue via-accent-blue to-brand-blue p-8 text-white shadow-xl shadow-brand-blue/20">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                    <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5" />
                    <div className="absolute right-20 bottom-4 h-20 w-20 rounded-full bg-white/5" />

                    <div className="relative">
                        <h1 className="text-2xl font-bold">
                            Welcome back, {user?.name?.split(' ')[0] || 'Guest'}
                        </h1>
                        <p className="mt-1 text-blue-200">
                            {mockUpcomingStay ? `Your upcoming stay at ${mockUpcomingStay.hotelName} starts in a few days` : 'Ready for your next luxury getaway?'}
                        </p>
                        <div className="mt-4 flex items-center gap-4 text-sm text-blue-200">
                            <div className="flex items-center gap-1.5">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                                Rewards Member
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div>
                    <h2 className="mb-4 text-lg font-semibold text-charcoal">Quick Actions</h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <Link href={route('public.rooms')} className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-gray-300">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold text-charcoal group-hover:text-brand-blue transition-colors">Book Now</h3>
                                    <p className="mt-1 text-xs text-muted">Search available rooms and make a reservation</p>
                                </div>
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                        <Link href={route('user.bookings')} className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-gray-300">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold text-charcoal group-hover:text-brand-blue transition-colors">View Bookings</h3>
                                    <p className="mt-1 text-xs text-muted">Manage your upcoming and past reservations</p>
                                </div>
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                        <Link href={route('profile.edit')} className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-gray-300">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold text-charcoal group-hover:text-brand-blue transition-colors">Manage Profile</h3>
                                    <p className="mt-1 text-xs text-muted">Update your details, preferences, and settings</p>
                                </div>
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Upcoming Stay + Reward Points Row */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Upcoming Stay */}
                    {mockUpcomingStay && (
                        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold text-charcoal">Upcoming Stay</h2>
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusColors[mockUpcomingStay.status]}`}>
                                    {statusLabels[mockUpcomingStay.status]}
                                </span>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <img
                                    src={mockRecommendedHotels[0]?.image}
                                    alt={mockUpcomingStay.hotelName}
                                    className="h-32 w-full sm:w-48 rounded-xl object-cover"
                                />
                                <div className="flex-1">
                                    <h3 className="font-display text-xl font-bold text-charcoal">{mockUpcomingStay.hotelName}</h3>
                                    <p className="mt-1 text-sm text-muted flex items-center gap-1">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                        </svg>
                                        {mockUpcomingStay.location}
                                    </p>
                                    <div className="mt-3 grid grid-cols-2 gap-3">
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Check-in</p>
                                            <p className="text-sm font-medium text-charcoal">{formatDate(mockUpcomingStay.checkIn)}</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Check-out</p>
                                            <p className="text-sm font-medium text-charcoal">{formatDate(mockUpcomingStay.checkOut)}</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Room</p>
                                            <p className="text-sm text-charcoal">{mockUpcomingStay.roomType}</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Total</p>
                                            <p className="text-sm font-semibold text-charcoal">{mockUpcomingStay.totalAmount}</p>
                                        </div>
                                    </div>
                                    <Link href={route('user.bookings')} className="mt-3 inline-flex text-sm font-medium text-brand-blue hover:text-accent-blue transition-colors">
                                        View booking details →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Reward Points */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-sage/20 text-gold-sage">
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted uppercase tracking-wider">Reward Points</p>
                            </div>
                        </div>
                        <p className="font-display text-3xl font-bold text-charcoal">2,450</p>
                        <p className="mt-1 text-xs text-muted">Current balance</p>
                        <div className="mt-4 rounded-full bg-gray-100 h-2 overflow-hidden">
                            <div className="h-full rounded-full bg-gold-sage" style={{ width: '72%' }}></div>
                        </div>
                        <p className="mt-2 text-xs text-muted">72% to next tier — 3,500 points</p>
                        <Link href="#" className="mt-3 inline-flex text-sm font-medium text-brand-blue hover:text-accent-blue transition-colors">
                            View rewards →
                        </Link>
                    </div>
                </div>

                {/* Latest Bookings */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-charcoal">Latest Bookings</h2>
                        <Link href={route('user.bookings')} className="text-sm font-medium text-brand-blue hover:text-accent-blue transition-colors">
                            View all →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="pb-3 pr-4 text-left text-xs font-medium uppercase tracking-wider text-muted">Reservation</th>
                                    <th className="pb-3 pr-4 text-left text-xs font-medium uppercase tracking-wider text-muted">Hotel</th>
                                    <th className="pb-3 pr-4 text-left text-xs font-medium uppercase tracking-wider text-muted">Dates</th>
                                    <th className="pb-3 pr-4 text-left text-xs font-medium uppercase tracking-wider text-muted">Amount</th>
                                    <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {mockBookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-cream/50 transition-colors">
                                        <td className="py-3 pr-4">
                                            <Link href={`#`} className="group">
                                                <p className="text-sm font-medium text-charcoal group-hover:text-brand-blue transition-colors">
                                                    {booking.reservationNumber}
                                                </p>
                                            </Link>
                                        </td>
                                        <td className="py-3 pr-4">
                                            <p className="text-sm text-charcoal">{booking.hotelName}</p>
                                            <p className="text-xs text-muted">{booking.location}</p>
                                        </td>
                                        <td className="py-3 pr-4">
                                            <p className="text-sm text-charcoal">{formatDate(booking.checkIn)}</p>
                                            <p className="text-xs text-muted">→ {formatDate(booking.checkOut)}</p>
                                        </td>
                                        <td className="py-3 pr-4 text-sm font-medium text-charcoal">{booking.totalAmount}</td>
                                        <td className="py-3">
                                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[booking.status]}`}>
                                                {statusLabels[booking.status]}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recommended Hotels */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-charcoal">Recommended Hotels</h2>
                        <Link href={route('public.hotels')} className="text-sm font-medium text-brand-blue hover:text-accent-blue transition-colors">
                            Browse all →
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {mockRecommendedHotels.map((hotel) => (
                            <Link key={hotel.id} href={`#`} className="group block">
                                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all hover:shadow-md hover:border-gray-300">
                                    <div className="relative h-40">
                                        <img
                                            src={hotel.image}
                                            alt={hotel.name}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                                        <div className="absolute bottom-3 left-3 right-3">
                                            <h3 className="font-display text-lg font-bold text-white">{hotel.name}</h3>
                                            <p className="text-sm text-white/80 flex items-center gap-1">
                                                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                                {hotel.rating}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <p className="text-sm text-muted flex items-center gap-1">
                                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                            </svg>
                                            {hotel.location}
                                        </p>
                                        <div className="mt-2 flex items-center justify-between">
                                            <p className="text-sm font-semibold text-charcoal">{hotel.price}</p>
                                            <span className="text-xs font-medium text-brand-blue opacity-0 group-hover:opacity-100 transition-opacity">View details →</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </UserDashboardLayout>
    );
}