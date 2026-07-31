import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Card, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';

function ErrorAnimation() {
    return (
        <div className="mx-auto flex h-32 w-32 items-center justify-center">
            <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-red-400/30" />
                <div className="absolute inset-2 animate-pulse rounded-full bg-red-300/20" />
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-rose-500 shadow-xl shadow-red-200/50">
                    <svg className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </div>
                <div className="absolute -right-2 -top-2">
                    <svg className="h-8 w-8 text-red-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </div>
                <div className="absolute -left-3 bottom-0">
                    <svg className="h-6 w-6 text-red-200" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

export default function PaymentFailed({ error, payment }) {
    const [isRetrying, setIsRetrying] = useState(false);

    const errorMessage = error?.message
        || payment?.error_message
        || 'We were unable to process your payment. This could be due to insufficient funds, an incorrect card number, or a temporary issue with the payment gateway.';

    const handleTryAgain = () => {
        setIsRetrying(true);
        setTimeout(() => {
            setIsRetrying(false);
            router.get(route('user.bookings'));
        }, 1000);
    };

    const handleContactSupport = () => {
        router.get(route('public.contact'));
    };

    const handleReturnToDashboard = () => {
        router.get(route('user.dashboard'));
    };

    const suggestedActions = [
        {
            icon: 'M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M3 9l3-3m0 0l3 3M6 6v12',
            title: 'Try Again',
            description: 'Attempt the payment once more with the same method',
        },
        {
            icon: 'M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z',
            title: 'Use a Different Card',
            description: 'Try a different credit or debit card for the payment',
        },
        {
            icon: 'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155',
            title: 'Contact Support',
            description: 'Speak with our support team for assistance',
        },
    ];

    return (
        <UserDashboardLayout>
            <Head title="Payment Failed" />

            <div className="mx-auto max-w-2xl space-y-6">
                <Card className="overflow-hidden">
                    <div className="bg-gradient-to-br from-red-500 via-rose-500 to-red-600 p-8 text-center text-white">
                        <ErrorAnimation />
                        <h1 className="mt-4 text-3xl font-bold tracking-tight">Payment Failed</h1>
                        <p className="mt-1 text-red-100">We encountered an issue processing your payment</p>
                    </div>

                    <CardContent className="pt-6 space-y-6">
                        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                            <div className="flex items-start gap-3">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100">
                                    <svg className="h-4 w-4 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-red-800">Error Details</p>
                                    <p className="mt-1 text-sm text-red-700">{errorMessage}</p>
                                </div>
                            </div>
                        </div>

                        {payment?.attempt_number > 0 && (
                            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-500">Payment Attempt</span>
                                    <span className="font-medium text-gray-900">#{payment.attempt_number}</span>
                                </div>
                                {payment?.failed_at && (
                                    <div className="flex items-center justify-between text-sm mt-2">
                                        <span className="text-gray-500">Attempted At</span>
                                        <span className="font-medium text-gray-900">{new Date(payment.failed_at).toLocaleString()}</span>
                                    </div>
                                )}
                            </div>
                        )}

                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 mb-3">Suggested Actions</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {suggestedActions.map((action) => (
                                    <div key={action.title} className="rounded-xl border border-gray-200 bg-white p-4 text-center hover:border-gray-300 hover:shadow-sm transition-all">
                                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d={action.icon} />
                                            </svg>
                                        </div>
                                        <h4 className="mt-2 text-sm font-semibold text-gray-900">{action.title}</h4>
                                        <p className="mt-0.5 text-xs text-gray-500">{action.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                            <div className="flex items-start gap-3">
                                <svg className="h-5 w-5 mt-0.5 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-gray-700">Need Immediate Assistance?</p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Our billing support team is available 24/7. Call us at{' '}
                                        <span className="font-medium text-gray-700">+1 (800) 123-4567</span>{' '}
                                        or email <span className="font-medium text-gray-700">billing@luxuryhotel.com</span>.
                                        We typically respond within 15 minutes.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                            <Button variant="danger" onClick={handleTryAgain} disabled={isRetrying}>
                                {isRetrying ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Retrying...
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                                        </svg>
                                        Try Again
                                    </span>
                                )}
                            </Button>
                            <Button variant="secondary" onClick={handleContactSupport}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                                </svg>
                                Contact Support
                            </Button>
                            <Button variant="ghost" onClick={handleReturnToDashboard}>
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
