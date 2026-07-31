import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function PaymentReceipt() {
    const { payment } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Payment Receipt" />
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="bg-gradient-to-r from-brand-blue to-accent-blue p-8 text-white text-center">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold">Payment Successful</h1>
                        <p className="text-blue-200 mt-1">Receipt #{payment.id}</p>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-xs text-muted uppercase tracking-wider font-medium">Amount</p>
                                <p className="text-lg font-bold text-charcoal mt-1">{formatCurrency(payment.amount)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted uppercase tracking-wider font-medium">Status</p>
                                <span className="inline-flex items-center mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success capitalize">{payment.status}</span>
                            </div>
                            <div>
                                <p className="text-xs text-muted uppercase tracking-wider font-medium">Date</p>
                                <p className="text-sm text-charcoal mt-1">{formatDate(payment.created_at)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted uppercase tracking-wider font-medium">Method</p>
                                <p className="text-sm text-charcoal mt-1 capitalize">{payment.payment_method?.replace(/_/g, ' ')}</p>
                            </div>
                        </div>
                        {payment.guest && (
                            <div className="border-t border-gray-100 pt-6">
                                <p className="text-xs text-muted uppercase tracking-wider font-medium mb-2">Guest</p>
                                <p className="text-sm text-charcoal">{payment.guest.first_name} {payment.guest.last_name}</p>
                                <p className="text-sm text-muted">{payment.guest.email}</p>
                            </div>
                        )}
                        {payment.reservation && (
                            <div className="border-t border-gray-100 pt-6">
                                <p className="text-xs text-muted uppercase tracking-wider font-medium mb-2">Reservation</p>
                                <p className="text-sm text-charcoal">#{payment.reservation.id}</p>
                                <p className="text-sm text-muted">{formatDate(payment.reservation.check_in_date)} - {formatDate(payment.reservation.check_out_date)}</p>
                            </div>
                        )}
                        {payment.invoice && (
                            <div className="border-t border-gray-100 pt-6 flex justify-between items-center">
                                <p className="text-xs text-muted uppercase tracking-wider font-medium">Invoice</p>
                                <span className="text-sm font-medium text-brand-blue">#{payment.invoice.invoice_number || payment.invoice.id}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}