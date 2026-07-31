import { useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import { formatDate } from '@/lib/utils';

const STATUS_COLORS = {
    confirmed: { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-700', dot: 'bg-blue-500' },
    'checked-in': { bg: 'bg-emerald-100', border: 'border-emerald-300', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    'checked-out': { bg: 'bg-gray-100', border: 'border-gray-300', text: 'text-gray-600', dot: 'bg-gray-400' },
    cancelled: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-500', dot: 'bg-red-400' },
    pending: { bg: 'bg-amber-100', border: 'border-amber-300', text: 'text-amber-700', dot: 'bg-amber-500' },
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
    return new Date(year, month, 1).getDay();
}

export default function Calendar({ bookings }) {
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const goToToday = () => {
        setCurrentMonth(today.getMonth());
        setCurrentYear(today.getFullYear());
    };

    const monthName = new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const calendarDays = useMemo(() => {
        const days = [];
        for (let i = 0; i < firstDay; i++) {
            days.push({ day: null, bookings: [] });
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const dayBookings = (bookings || []).filter((b) => {
                const checkIn = b.check_in_date?.split('T')[0];
                const checkOut = b.check_out_date?.split('T')[0];
                return dateStr >= checkIn && dateStr < checkOut;
            });
            days.push({ day: d, bookings: dayBookings, isToday: d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear() });
        }
        return days;
    }, [bookings, currentYear, currentMonth, firstDay, daysInMonth]);

    return (
        <AuthenticatedLayout>
            <Head title="Bookings Calendar" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Bookings Calendar</h1>
                        <p className="mt-1 text-sm text-gray-600">Visual overview of reservations</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="secondary" size="sm" onClick={goToToday}>Today</Button>
                        <Button variant="ghost" size="sm" onClick={prevMonth}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                        </Button>
                        <span className="flex items-center px-3 text-sm font-semibold text-gray-900">{monthName}</span>
                        <Button variant="ghost" size="sm" onClick={nextMonth}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        </Button>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-4">
                    {Object.entries(STATUS_COLORS).map(([status, colors]) => (
                        <div key={status} className="flex items-center gap-1.5">
                            <div className={`h-2.5 w-2.5 rounded-full ${colors.dot}`} />
                            <span className="text-xs font-medium text-gray-600 capitalize">{status.replace('-', ' ')}</span>
                        </div>
                    ))}
                </div>

                <Card>
                    <CardContent className="p-0">
                        <div className="grid grid-cols-7">
                            {WEEKDAYS.map((day) => (
                                <div key={day} className="border-b border-r border-gray-200 bg-gray-50 px-2 py-2.5 text-center">
                                    <span className="text-xs font-semibold text-gray-500 uppercase">{day}</span>
                                </div>
                            ))}
                            {calendarDays.map((cell, idx) => (
                                <div
                                    key={idx}
                                    className={`min-h-[100px] border-b border-r border-gray-200 p-1.5 ${
                                        !cell.day ? 'bg-gray-50/50' : cell.isToday ? 'bg-indigo-50/30' : ''
                                    }`}
                                >
                                    {cell.day && (
                                        <>
                                            <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                                                cell.isToday
                                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                                                    : 'text-gray-700'
                                            }`}>
                                                {cell.day}
                                            </span>
                                            <div className="mt-1 space-y-0.5">
                                                {cell.bookings.slice(0, 3).map((booking) => {
                                                    const colors = STATUS_COLORS[booking.status] || STATUS_COLORS.pending;
                                                    return (
                                                        <button
                                                            key={booking.id}
                                                            onClick={() => router.get(route('bookings.show', booking.id))}
                                                            className={`block w-full rounded px-1.5 py-0.5 text-left text-[10px] font-medium leading-tight transition-all hover:scale-[1.02] hover:shadow-sm ${colors.bg} ${colors.text} border ${colors.border}`}
                                                            title={`${booking.guest?.full_name || booking.guest?.name} - ${booking.reservation_number}`}
                                                        >
                                                            <div className="flex items-center gap-1 truncate">
                                                                <div className={`h-1.5 w-1.5 shrink-0 rounded-full ${colors.dot}`} />
                                                                <span className="truncate">{booking.guest?.full_name || booking.guest?.name || 'Guest'}</span>
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                                {cell.bookings.length > 3 && (
                                                    <div className="px-1.5 text-[10px] text-gray-500">
                                                        +{cell.bookings.length - 3} more
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
