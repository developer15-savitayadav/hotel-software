import { Head, Link, router } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Card, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { formatCurrency, formatDateTime } from '@/lib/utils';

function SuccessAnimation() {
    return (
        <div className="mx-auto flex h-32 w-32 items-center justify-center">
            <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-green-400/30" />
                <div className="absolute inset-2 animate-pulse rounded-full bg-green-300/20" />
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-xl shadow-green-200/50">
                    <svg className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                </div>
                <div className="absolute -right-2 -top-2">
                    <svg className="h-8 w-8 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                </div>
                <div className="absolute -left-3 bottom-0">
                    <svg className="h-6 w-6 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

function DetailRow({ label, value }) {
    return (
        <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
            <span className="text-sm text-gray-500">{label}</span>
            <span className="text-sm font-semibold text-gray-900">{value}</span>
        </div>
    );
}

function NextStepCard({ icon, title, description, action, onAction }) {
    return (
        <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:shadow-sm transition-all">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
            </div>
            <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
                <p className="mt-0.5 text-xs text-gray-500">{description}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onAction}>
                {action}
            </Button>
        </div>
    );
}

export default function PaymentSuccess({ payment, booking }) {
    const handleDownloadReceipt = () => {
        router.get(route('payments.receipt', payment?.id));
    };

    const handleReturnToDashboard = () => {
        router.get(route('user.dashboard'));
    };

    const handleViewBooking = () => {
        router.get(route('user.bookings'));
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: 'Luxury Hotel Booking',
                text: `I just booked my stay at ${booking?.hotel?.name || 'our luxury hotel'}!`,
                url: window.location.href,
            });
        }
    };

    const transactionId = payment?.transaction_id || 'TXN-' + Math.random().toString(36).toUpperCase().slice(2, 12);
    const hotelName = booking?.hotel?.name || payment?.booking?.hotel?.name || 'Luxury Hotel';

    return (
        <UserDashboardLayout>
            <Head title="Payment Successful" />

            <div className="mx-auto max-w-2xl space-y-6">
                <Card className="overflow-hidden">
                    <div className="bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 p-8 text-center text-white">
                        <SuccessAnimation />
                        <h1 className="mt-4 text-3xl font-bold tracking-tight">Payment Successful!</h1>
                        <p className="mt-1 text-green-100">Your payment has been processed and confirmed</p>
                        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Thank you for choosing {hotelName}
                        </p>
                    </div>

                    <CardContent className="pt-6 space-y-6">
                        <div className="rounded-xl bg-gray-50 border border-gray-200 p-6">
                            <h3 className="text-sm font-semibold text-gray-900 mb-1">Transaction Details</h3>
                            <p className="text-xs text-gray-500 mb-4">A summary of your completed payment transaction</p>

                            <div className="space-y-0">
                                <DetailRow label="Transaction ID" value={
                                    <span className="font-mono text-xs tracking-wider">{transactionId}</span>
                                } />
                                <DetailRow label="Amount Paid" value={
                                    <span className="text-lg font-bold text-green-600">{formatCurrency(payment?.amount || 0)}</span>
                                } />
                                <DetailRow label="Payment Method" value={
                                    <span className="flex items-center gap-1.5">
                                        <Badge variant="success">
                                            {payment?.payment_method === 'credit_card' ? 'Credit Card' :
                                             payment?.payment_method === 'paypal' ? 'PayPal' :
                                             payment?.payment_method === 'bank_transfer' ? 'Bank Transfer' :
                                             payment?.payment_method || 'Credit Card'}
                                        </Badge>
                                    </span>
                                } />
                                <DetailRow label="Date & Time" value={formatDateTime(payment?.created_at) || formatDateTime(new Date().toISOString())} />
                                <DetailRow label="Status" value={
                                    <Badge variant="success">Completed</Badge>
                                } />
                                <DetailRow label="Booking Reference" value={payment?.booking?.reservation_number || booking?.reservation_number || 'N/A'} />
                                <DetailRow label="Hotel" value={hotelName} />
                            </div>
                        </div>

                        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                            <div className="flex items-start gap-3">
                                <svg className="h-5 w-5 mt-0.5 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 01-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 001.183 1.981l6.478 3.488m8.839 2.51l-4.66-2.51m0 0l-1.023-.55a2.25 2.25 0 00-2.134 0l-1.022.55m0 0l-4.661 2.51m16.5 1.615a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V8.844a2.25 2.25 0 011.183-1.981l7.5-4.039a2.25 2.25 0 012.134 0l7.5 4.039a2.25 2.25 0 011.183 1.98V19.5z" />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-blue-800">Receipt Sent</p>
                                    <p className="mt-1 text-xs text-blue-700">
                                        A receipt has been sent to your registered email address. You can also download it below.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 mb-3">What's Next?</h3>
                            <div className="space-y-3">
                                <NextStepCard
                                    icon="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                                    title="View Your Booking"
                                    description="Check your reservation details, modify dates, or add extras"
                                    action="View"
                                    onAction={handleViewBooking}
                                />
                                <NextStepCard
                                    icon="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    title="Complete Online Check-in"
                                    description="Skip the front desk and check in from anywhere before your arrival"
                                    action="Check-in"
                                    onAction={() => router.get(route('user.check-in', booking?.id))}
                                />
                                <NextStepCard
                                    icon="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
                                    title="Share Your Experience"
                                    description="Tell your friends about your upcoming stay at {hotelName}"
                                    action="Share"
                                    onAction={handleShare}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                            <Button variant="secondary" onClick={handleDownloadReceipt}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                                </svg>
                                Download Receipt
                            </Button>
                            <Button variant="primary" onClick={handleReturnToDashboard}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                                </svg>
                                Return to Dashboard
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </UserDashboardLayout>
    );
}
