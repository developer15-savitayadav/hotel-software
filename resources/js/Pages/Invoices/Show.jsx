import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

const statusVariant = {
    paid: 'success',
    pending: 'warning',
    overdue: 'danger',
    partial: 'info',
    cancelled: 'danger',
};

export default function ShowInvoice({ invoice }) {
    const [actionConfirm, setActionConfirm] = useState({ show: false, action: '', message: '' });

    const paid = parseFloat(invoice.paid_amount || 0);
    const total = parseFloat(invoice.total_amount || 0);
    const due = total - paid;

    const handleAction = (action) => {
        router.patch(route('invoices.update-status', invoice.id), { status: action }, {
            onSuccess: () => setActionConfirm({ show: false, action: '', message: '' }),
        });
    };

    const openAction = (action, message) => {
        setActionConfirm({ show: true, action, message });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Invoice #${invoice.invoice_number || invoice.id}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">Invoice #{invoice.invoice_number || invoice.id}</h1>
                            <Badge variant={statusVariant[invoice.status] || 'default'}>{invoice.status}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">Created {formatDate(invoice.created_at)} &middot; Due {formatDate(invoice.due_date)}</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('invoices.index')}>
                            <Button variant="ghost">Back</Button>
                        </Link>
                        {invoice.status !== 'paid' && invoice.status !== 'cancelled' && (
                            <>
                                <Link href={route('invoices.edit', invoice.id)}>
                                    <Button variant="secondary">Edit</Button>
                                </Link>
                                {due > 0 && (
                                    <Button onClick={() => openAction('paid', 'Mark this invoice as paid?')}>
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Mark Paid
                                    </Button>
                                )}
                                <Button variant="danger" onClick={() => openAction('overdue', 'Mark this invoice as overdue?')}>
                                    Mark Overdue
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card>
                            <CardContent className="p-8">
                                <div className="flex items-start justify-between mb-8">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">INVOICE</h2>
                                        <p className="text-sm text-gray-500">#{invoice.invoice_number || invoice.id}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-500">Issue Date</p>
                                        <p className="font-medium">{formatDate(invoice.created_at)}</p>
                                        <p className="text-sm text-gray-500 mt-1">Due Date</p>
                                        <p className="font-medium">{formatDate(invoice.due_date)}</p>
                                    </div>
                                </div>

                                <div className="mb-8 p-4 bg-gray-50 rounded-xl">
                                    <p className="text-xs text-gray-500 uppercase font-medium mb-1">Bill To</p>
                                    <p className="font-semibold text-gray-900">{invoice.guest?.name || 'N/A'}</p>
                                    {invoice.guest?.email && <p className="text-sm text-gray-600">{invoice.guest.email}</p>}
                                    {invoice.guest?.phone && <p className="text-sm text-gray-600">{invoice.guest.phone}</p>}
                                </div>

                                <div className="overflow-x-auto mb-6">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Qty</th>
                                                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Unit Price</th>
                                                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {invoice.items?.map((item, idx) => (
                                                <tr key={idx} className="hover:bg-gray-50">
                                                    <td className="px-4 py-3 text-sm text-gray-900">{item.description}</td>
                                                    <td className="px-4 py-3 text-sm text-gray-500 capitalize">{item.type}</td>
                                                    <td className="px-4 py-3 text-sm text-gray-900 text-center">{item.quantity}</td>
                                                    <td className="px-4 py-3 text-sm text-gray-900 text-right">{formatCurrency(item.unit_price)}</td>
                                                    <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">{formatCurrency(item.total_amount)}</td>
                                                </tr>
                                            ))}
                                            {(!invoice.items || invoice.items.length === 0) && (
                                                <tr>
                                                    <td colSpan={5} className="px-4 py-6 text-center text-sm text-gray-500">No items</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="flex justify-end">
                                    <div className="w-72 space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Subtotal</span>
                                            <span className="font-medium">{formatCurrency(invoice.subtotal)}</span>
                                        </div>
                                        {parseFloat(invoice.tax_amount || 0) > 0 && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500">Tax</span>
                                                <span className="font-medium">{formatCurrency(invoice.tax_amount)}</span>
                                            </div>
                                        )}
                                        {parseFloat(invoice.discount_amount || 0) > 0 && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500">Discount</span>
                                                <span className="font-medium text-red-600">-{formatCurrency(invoice.discount_amount)}</span>
                                            </div>
                                        )}
                                        <hr />
                                        <div className="flex justify-between">
                                            <span className="font-bold text-gray-900">Total</span>
                                            <span className="font-bold text-lg">{formatCurrency(total)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-green-600">Paid</span>
                                            <span className="font-medium text-green-600">{formatCurrency(paid)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-red-600">Balance Due</span>
                                            <span className="font-bold text-red-600">{formatCurrency(due)}</span>
                                        </div>
                                    </div>
                                </div>

                                {invoice.notes && (
                                    <div className="mt-6 pt-6 border-t border-gray-200">
                                        <p className="text-xs text-gray-500 uppercase font-medium mb-1">Notes</p>
                                        <p className="text-sm text-gray-700">{invoice.notes}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader><CardTitle>Payment History</CardTitle></CardHeader>
                            <CardContent>
                                {invoice.payments?.length > 0 ? (
                                    <div className="space-y-3">
                                        {invoice.payments.map((payment) => (
                                            <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">{formatCurrency(payment.amount)}</p>
                                                    <p className="text-xs text-gray-500">{payment.method?.replace('_', ' ')} &middot; {formatDateTime(payment.created_at)}</p>
                                                </div>
                                                <Badge variant={payment.status === 'completed' ? 'success' : 'warning'}>
                                                    {payment.status}
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500 text-center py-4">No payments recorded.</p>
                                )}
                            </CardContent>
                        </Card>

                        {invoice.reservation && (
                            <Card>
                                <CardHeader><CardTitle>Reservation</CardTitle></CardHeader>
                                <CardContent>
                                    <Link href={route('bookings.show', invoice.reservation.id)} className="text-primary hover:underline font-medium">
                                        Reservation #{invoice.reservation.id}
                                    </Link>
                                    {invoice.reservation.room && (
                                        <p className="text-sm text-gray-500 mt-1">Room: {invoice.reservation.room.number}</p>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        <Card>
                            <CardHeader><CardTitle>Summary</CardTitle></CardHeader>
                            <CardContent className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Status</span>
                                    <Badge variant={statusVariant[invoice.status]}>{invoice.status}</Badge>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Total</span>
                                    <span className="font-medium">{formatCurrency(total)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Paid</span>
                                    <span className="font-medium text-green-600">{formatCurrency(paid)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Due</span>
                                    <span className={`font-bold ${due > 0 ? 'text-red-600' : 'text-green-600'}`}>{formatCurrency(due)}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            <ConfirmDialog
                show={actionConfirm.show}
                onClose={() => setActionConfirm({ show: false, action: '', message: '' })}
                onConfirm={() => handleAction(actionConfirm.action)}
                title={`Update Status`}
                message={actionConfirm.message}
                confirmText="Confirm"
                danger={actionConfirm.action === 'overdue'}
            />
        </AuthenticatedLayout>
    );
}
