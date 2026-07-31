import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDateTime } from '@/lib/utils';

const methodBadge = {
    cash: 'success',
    card: 'info',
    bank_transfer: 'purple',
    cheque: 'warning',
    online: 'info',
};

export default function ShowPayment({ payment }) {
    const [refundConfirm, setRefundConfirm] = useState(false);

    const canRefund = payment.type === 'payment' && payment.status === 'completed';

    const handleRefund = () => {
        router.post(route('payments.refund', payment.id), {}, {
            onSuccess: () => setRefundConfirm(false),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Payment #${payment.id}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">Payment #{payment.id}</h1>
                            <Badge variant={
                                payment.status === 'completed' ? 'success' :
                                payment.status === 'pending' ? 'warning' :
                                payment.status === 'failed' ? 'danger' : 'info'
                            }>
                                {payment.status}
                            </Badge>
                            <Badge variant={payment.type === 'refund' ? 'danger' : 'success'}>
                                {payment.type}
                            </Badge>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">Recorded on {formatDateTime(payment.created_at)}</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('payments.index')}>
                            <Button variant="ghost">Back</Button>
                        </Link>
                        {canRefund && (
                            <Button variant="danger" onClick={() => setRefundConfirm(true)}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                                </svg>
                                Refund
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader><CardTitle>Payment Details</CardTitle></CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <div>
                                            <span className="text-xs text-gray-500">Amount</span>
                                            <p className={`text-2xl font-bold ${payment.type === 'refund' ? 'text-red-600' : 'text-green-600'}`}>
                                                {payment.type === 'refund' ? '-' : '+'}{formatCurrency(payment.amount)}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500">Type</span>
                                            <p className="font-medium capitalize">{payment.type}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500">Method</span>
                                            <p className="font-medium capitalize">{payment.method?.replace('_', ' ')}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div>
                                            <span className="text-xs text-gray-500">Transaction ID</span>
                                            <p className="font-medium font-mono text-sm">{payment.transaction_id || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500">Card Last 4</span>
                                            <p className="font-medium">{payment.card_last_four || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500">Recorded At</span>
                                            <p className="font-medium">{formatDateTime(payment.created_at)}</p>
                                        </div>
                                    </div>
                                </div>
                                {payment.notes && (
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <span className="text-xs text-gray-500">Notes</span>
                                        <p className="mt-1 text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{payment.notes}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {payment.gateway_logs?.length > 0 && (
                            <Card>
                                <CardHeader><CardTitle>Gateway Logs</CardTitle></CardHeader>
                                <CardContent>
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Timestamp</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Details</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {payment.gateway_logs.map((log) => (
                                                    <tr key={log.id} className="hover:bg-gray-50">
                                                        <td className="px-4 py-3 text-sm text-gray-500 font-mono">{formatDateTime(log.created_at)}</td>
                                                        <td className="px-4 py-3 text-sm font-medium">{log.event}</td>
                                                        <td className="px-4 py-3">
                                                            <Badge variant={log.status === 'success' ? 'success' : log.status === 'error' ? 'danger' : 'warning'}>
                                                                {log.status}
                                                            </Badge>
                                                        </td>
                                                        <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">
                                                            {log.details ? JSON.stringify(log.details) : '-'}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader><CardTitle>Guest</CardTitle></CardHeader>
                            <CardContent>
                                {payment.guest ? (
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                            {payment.guest.name?.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{payment.guest.name}</p>
                                            <p className="text-xs text-gray-500">{payment.guest.email}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">No guest associated</p>
                                )}
                            </CardContent>
                        </Card>

                        {payment.reservation && (
                            <Card>
                                <CardHeader><CardTitle>Reservation</CardTitle></CardHeader>
                                <CardContent>
                                    <Link href={route('bookings.show', payment.reservation.id)} className="text-primary hover:underline font-medium">
                                        Reservation #{payment.reservation.id}
                                    </Link>
                                    {payment.reservation.room && (
                                        <p className="text-sm text-gray-500 mt-1">Room: {payment.reservation.room.number}</p>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {payment.invoice && (
                            <Card>
                                <CardHeader><CardTitle>Invoice</CardTitle></CardHeader>
                                <CardContent>
                                    <Link href={route('invoices.show', payment.invoice.id)} className="text-primary hover:underline font-medium">
                                        Invoice #{payment.invoice.invoice_number || payment.invoice.id}
                                    </Link>
                                    <p className="text-sm text-gray-500 mt-1">Total: {formatCurrency(payment.invoice.total_amount)}</p>
                                </CardContent>
                            </Card>
                        )}

                        <Card>
                            <CardHeader><CardTitle>Receipt</CardTitle></CardHeader>
                            <CardContent>
                                <Button variant="secondary" className="w-full" as="a" href={route('payments.receipt', payment.id)} target="_blank">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                    </svg>
                                    Download Receipt
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            <ConfirmDialog
                show={refundConfirm}
                onClose={() => setRefundConfirm(false)}
                onConfirm={handleRefund}
                title="Process Refund"
                message={`Are you sure you want to refund ${formatCurrency(payment.amount)} for this payment? This action cannot be undone.`}
                confirmText="Process Refund"
                danger
            />
        </AuthenticatedLayout>
    );
}
