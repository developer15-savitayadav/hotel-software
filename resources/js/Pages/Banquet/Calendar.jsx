import { useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const statusColors = {
    pending: 'bg-yellow-100 border-yellow-400 text-yellow-800',
    confirmed: 'bg-blue-100 border-blue-400 text-blue-800',
    'checked-in': 'bg-green-100 border-green-400 text-green-800',
    completed: 'bg-gray-100 border-gray-400 text-gray-600',
    cancelled: 'bg-red-100 border-red-400 text-red-800',
};

export default function Calendar({ bookings }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedBooking, setSelectedBooking] = useState(null);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    const calendarDays = useMemo(() => {
        const days = [];
        for (let i = 0; i < firstDay; i++) {
            days.push({ day: null, bookings: [] });
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const dayBookings = bookings?.filter((b) => {
                const start = b.start?.split('T')[0];
                const end = b.end?.split('T')[0];
                return dateStr >= start && dateStr <= end;
            }) || [];
            days.push({ day: d, bookings: dayBookings, dateStr });
        }
        return days;
    }, [year, month, firstDay, daysInMonth, bookings]);

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
    const goToToday = () => setCurrentDate(new Date());

    return (
        <AuthenticatedLayout>
            <Head title="Banquet Calendar" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Banquet Calendar</h1>
                        <p className="mt-1 text-sm text-gray-600">View all banquet bookings on a calendar</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('banquet.bookings')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                                </svg>
                                List View
                            </Button>
                        </Link>
                        <Link href={route('banquet.bookings.create')}>
                            <Button>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                New Booking
                            </Button>
                        </Link>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Button variant="ghost" size="icon" onClick={prevMonth}>
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                    </svg>
                                </Button>
                                <h2 className="text-xl font-bold text-gray-900">{MONTHS[month]} {year}</h2>
                                <Button variant="ghost" size="icon" onClick={nextMonth}>
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </Button>
                            </div>
                            <Button variant="secondary" size="sm" onClick={goToToday}>Today</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-xl overflow-hidden">
                            {DAYS.map((day) => (
                                <div key={day} className="bg-gray-50 px-2 py-3 text-center text-xs font-semibold text-gray-500 uppercase">
                                    {day}
                                </div>
                            ))}
                            {calendarDays.map((cell, idx) => {
                                const isToday = cell.dateStr === `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
                                return (
                                    <div
                                        key={idx}
                                        className={`bg-white min-h-[100px] p-2 ${!cell.day ? 'bg-gray-50/50' : ''} ${isToday ? 'ring-2 ring-primary ring-inset' : ''}`}
                                    >
                                        {cell.day && (
                                            <>
                                                <span className={`text-sm font-medium ${isToday ? 'bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center' : 'text-gray-700'}`}>
                                                    {cell.day}
                                                </span>
                                                <div className="mt-1 space-y-1">
                                                    {cell.bookings.slice(0, 3).map((booking) => (
                                                        <button
                                                            key={booking.id}
                                                            onClick={() => setSelectedBooking(booking)}
                                                            className={`w-full text-left text-xs px-2 py-1 rounded border-l-2 truncate ${statusColors[booking.status] || 'bg-gray-100 border-gray-300 text-gray-700'}`}
                                                        >
                                                            {booking.title}
                                                        </button>
                                                    ))}
                                                    {cell.bookings.length > 3 && (
                                                        <span className="text-xs text-gray-400 px-2">+{cell.bookings.length - 3} more</span>
                                                    )}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-4 flex flex-wrap gap-3">
                            {Object.entries(statusColors).map(([status, cls]) => (
                                <div key={status} className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-sm border-l-2 ${cls}`} />
                                    <span className="text-xs text-gray-600 capitalize">{status.replace('-', ' ')}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {selectedBooking && (
                    <div className="fixed inset-0 z-50 overflow-y-auto" onClick={() => setSelectedBooking(null)}>
                        <div className="flex min-h-full items-center justify-center px-4">
                            <div className="fixed inset-0 bg-gray-500 bg-opacity-75" />
                            <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{selectedBooking.title}</h3>
                                        <p className="text-sm text-gray-500">{selectedBooking.hall}</p>
                                    </div>
                                    <Badge variant={
                                        selectedBooking.status === 'confirmed' ? 'info' :
                                        selectedBooking.status === 'completed' ? 'success' :
                                        selectedBooking.status === 'cancelled' ? 'danger' : 'warning'
                                    }>
                                        {selectedBooking.status}
                                    </Badge>
                                </div>
                                <div className="space-y-2 text-sm text-gray-600 mb-4">
                                    <p><span className="font-medium text-gray-900">Start:</span> {selectedBooking.start}</p>
                                    <p><span className="font-medium text-gray-900">End:</span> {selectedBooking.end}</p>
                                </div>
                                <div className="flex gap-2">
                                    <Link href={route('banquet.bookings.show', selectedBooking.id)} className="flex-1">
                                        <Button className="w-full" size="sm">View Details</Button>
                                    </Link>
                                    <Button variant="secondary" size="sm" onClick={() => setSelectedBooking(null)}>Close</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
