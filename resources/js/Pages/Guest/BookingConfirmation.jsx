import { Head, Link, router } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

function CheckmarkAnimation() {
    return (
        <div className="mx-auto flex h-24 w-24 items-center justify-center">
            <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-green-400/30" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-200">
                    <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

function DetailRow({ label, value }) {
    return (
        <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
            <span className="text-sm text-gray-500">{label}</span>
            <span className="text-sm font-semibold text-gray-900">{value}</span>
        </div>
    );
}

export default function BookingConfirmation({ booking }) {
    const room = booking?.room || {};
    const roomType = room.roomType || {};
    const hotel = booking?.hotel || {};
    const nights = Math.max(1, Math.ceil(
        (new Date(booking?.check_out_date) - new Date(booking?.check_in_date)) / (1000 * 60 * 60 * 24)
    ));
    const guestName = booking?.guest
        ? `${booking.guest.first_name || ''} ${booking.guest.last_name || ''}`.trim() || 'Valued Guest'
        : 'Valued Guest';

    const handleDownloadInvoice = () => {
        router.get(route('user.invoice', booking?.id));
    };

    const handleViewBookings = () => {
        router.get(route('user.bookings'));
    };

    const handleBookAnother = () => {
        router.get(route('public.rooms'));
    };

    return (
        <UserDashboardLayout>
            <Head title="Booking Confirmed" />

            <div className="mx-auto max-w-3xl space-y-6">
                <Card className="overflow-hidden">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-center text-white">
                        <div className="relative">
                            <CheckmarkAnimation />
                            <h1 className="mt-4 text-3xl font-bold tracking-tight">Booking Confirmed!</h1>
                            <p className="mt-1 text-green-100">Your reservation has been successfully confirmed</p>
                        </div>
                    </div>

                    <CardContent className="pt-6 space-y-6">
                        <div className="text-center">
                            <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">Booking Reference</p>
                            <p className="text-2xl font-bold tracking-wider text-brand-blue">
                                {booking?.reservation_number || 'N/A'}
                            </p>
                        </div>

                        <div className="rounded-xl bg-gradient-to-r from-brand-blue/5 to-accent-blue/5 border border-brand-blue/20 p-6">
                            <h3 className="text-sm font-semibold text-gray-900 mb-4">Reservation Details</h3>
                            <div className="space-y-1">
                                <DetailRow label="Hotel" value={hotel.name || 'Luxury Hotel'} />
                                <DetailRow label="Room Type" value={roomType.name || 'Deluxe Room'} />
                                <DetailRow label="Room Number" value={room.room_number || 'TBA at check-in'} />
                                <DetailRow label="Check-in" value={formatDate(booking?.check_in_date)} />
                                <DetailRow label="Check-out" value={formatDate(booking?.check_out_date)} />
                                <DetailRow label="Nights" value={`${nights} night${nights !== 1 ? 's' : ''}`} />
                                <DetailRow label="Guests" value={String(booking?.guests || 2)} />
                                <DetailRow label="Guest Name" value={guestName} />
                            </div>
                        </div>

                        <div className="rounded-xl bg-gray-50 border border-gray-200 p-6">
                            <h3 className="text-sm font-semibold text-gray-900 mb-4">Payment Summary</h3>
                            <div className="space-y-1">
                                <DetailRow label="Subtotal" value={formatCurrency(booking?.total_amount || 0)} />
                                <DetailRow label="Taxes & Fees" value={formatCurrency(booking?.tax_amount || 0)} />
                                {booking?.discount_amount > 0 && (
                                    <DetailRow label="Discount" value={`-${formatCurrency(booking.discount_amount)}`} />
                                )}
                                <DetailRow label="Total Paid" value={formatCurrency(booking?.paid_amount || booking?.total_amount || 0)} />
                                <DetailRow label="Payment Method" value={booking?.payment_method || 'Credit Card'} />
                                <DetailRow label="Status" value={
                                    <Badge variant="success">Paid</Badge>
                                } />
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6">
                            <svg className="h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
                            </svg>
                            <p className="mt-2 text-sm font-medium text-gray-500">QR Code for Check-in</p>
                            <p className="text-xs text-gray-400">Present this at the front desk for express check-in</p>
                        </div>

                        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                            <div className="flex items-start gap-3">
                                <svg className="h-5 w-5 mt-0.5 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 01-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 001.183 1.981l6.478 3.488m8.839 2.51l-4.66-2.51m0 0l-1.023-.55a2.25 2.25 0 00-2.134 0l-1.022.55m0 0l-4.661 2.51m16.5 1.615a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V8.844a2.25 2.25 0 011.183-1.981l7.5-4.039a2.25 2.25 0 012.134 0l7.5 4.039a2.25 2.25 0 011.183 1.98V19.5z" />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-amber-800">Email Confirmation Sent</p>
                                    <p className="mt-1 text-xs text-amber-700">
                                        A detailed confirmation email with your booking details has been sent to your registered email address.
                                        Please check your inbox and spam folder.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                            <div className="flex items-start gap-3">
                                <svg className="h-5 w-5 mt-0.5 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-gray-700">Need Help?</p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Contact the hotel directly at <span className="font-medium">{hotel.phone || '+1 (800) 123-4567'}</span> or
                                        email <span className="font-medium">{hotel.email || 'concierge@luxuryhotel.com'}</span>.
                                        Our front desk is available 24/7 to assist you.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                            <Button variant="secondary" onClick={handleDownloadInvoice}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                                </svg>
                                Download Invoice
                            </Button>
                            <Button variant="secondary" onClick={handleViewBookings}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                                View My Bookings
                            </Button>
                            <Button variant="primary" onClick={handleBookAnother}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                Book Another Stay
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </UserDashboardLayout>
    );
}
