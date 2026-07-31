import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';
import Modal from '@/Components/ui/Modal';
import { formatCurrency, formatDateTime, formatDate } from '@/lib/utils';

export default function ShowBooking({ booking }) {
    const [paymentModal, setPaymentModal] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        amount: '',
        method: 'cash',
        transaction_id: '',
        notes: '',
    });

    const statusTimeline = [
        { key: 'pending', label: 'Pending', done: true },
        { key: 'confirmed', label: 'Confirmed', done: ['confirmed', 'checked-in', 'completed'].includes(booking.status) },
        { key: 'checked-in', label: 'Checked In', done: ['checked-in', 'completed'].includes(booking.status) },
        { key: 'completed', label: 'Completed', done: booking.status === 'completed' },
    ];

    if (booking.status === 'cancelled') {
        statusTimeline.splice(0, statusTimeline.length, { key: 'cancelled', label: 'Cancelled', done: true });
    }

    const handleAddPayment = (e) => {
        e.preventDefault();
        post(route('banquet.bookings.payment', booking.id), {
            onSuccess: () => { setPaymentModal(false); reset(); },
        });
    };

    const handleStatusUpdate = (status) => {
        router.patch(route('banquet.bookings.update-status', booking.id), { status }, { preserveState: true });
    };

    const balanceDue = booking.total_amount - (booking.payments?.reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0);

    return (
        <AuthenticatedLayout>
            <Head title={`Booking: ${booking.event_name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">{booking.event_name}</h1>
                            <Badge variant={
                                booking.status === 'confirmed' ? 'info' :
                                booking.status === 'completed' ? 'success' :
                                booking.status === 'cancelled' ? 'danger' :
                                booking.status === 'checked-in' ? 'success' : 'warning'
                            } className="text-sm">
                                {booking.status}
                            </Badge>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">Booking #{booking.id} &middot; {booking.hall?.name}</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('banquet.bookings')}>
                            <Button variant="ghost">Back</Button>
                        </Link>
                        {balanceDue > 0 && booking.status !== 'cancelled' && (
                            <Button onClick={() => { reset(); setData('amount', balanceDue); setPaymentModal(true); }}>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                                </svg>
                                Add Payment
                            </Button>
                        )}
                    </div>
                </div>

                {booking.status === 'cancelled' && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-4">
                        <div className="flex items-center gap-2">
                            <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                            <span className="text-sm font-medium text-red-800">This booking has been cancelled</span>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader><CardTitle>Event Information</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-xs text-gray-500">Event Type</span>
                                        <p className="font-medium capitalize">{booking.event_type}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-500">Guests</span>
                                        <p className="font-medium">{booking.guests_count}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-500">Start</span>
                                        <p className="font-medium">{formatDate(booking.start_date)} at {booking.start_time}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-500">End</span>
                                        <p className="font-medium">{formatDate(booking.end_date)} at {booking.end_time}</p>
                                    </div>
                                </div>
                                {booking.notes && (
                                    <div>
                                        <span className="text-xs text-gray-500">Notes</span>
                                        <p className="mt-1 text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{booking.notes}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader><CardTitle>Contact Details</CardTitle></CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <span className="text-xs text-gray-500">Name</span>
                                        <p className="font-medium">{booking.contact_name}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-500">Email</span>
                                        <p className="font-medium">{booking.contact_email}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-500">Phone</span>
                                        <p className="font-medium">{booking.contact_phone || '-'}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader><CardTitle>Payment History</CardTitle></CardHeader>
                            <CardContent>
                                {booking.payments?.length > 0 ? (
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Transaction ID</th>
                                                    <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {booking.payments.map((payment) => (
                                                    <tr key={payment.id}>
                                                        <td className="px-4 py-3 text-sm text-gray-500">{formatDateTime(payment.created_at)}</td>
                                                        <td className="px-4 py-3 text-sm capitalize">{payment.method?.replace('_', ' ')}</td>
                                                        <td className="px-4 py-3 text-sm text-gray-500">{payment.transaction_id || '-'}</td>
                                                        <td className="px-4 py-3 text-sm font-medium text-green-600 text-right">{formatCurrency(payment.amount)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500 text-center py-4">No payments recorded yet.</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader><CardTitle>Hall Details</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                <div className="bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-xl p-4">
                                    <h4 className="font-semibold text-gray-900">{booking.hall?.name}</h4>
                                    <div className="mt-2 space-y-1 text-sm text-gray-600">
                                        <p>Capacity: {booking.hall?.capacity} guests</p>
                                        <p>Rate: {formatCurrency(booking.hall?.price_per_hour)}/hour</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader><CardTitle>Payment Summary</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Total Amount</span>
                                    <span className="font-medium">{formatCurrency(booking.total_amount)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Deposit</span>
                                    <span className="font-medium text-green-600">{formatCurrency(booking.deposit_amount || 0)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Payments Made</span>
                                    <span className="font-medium text-green-600">{formatCurrency(booking.payments?.reduce((s, p) => s + parseFloat(p.amount), 0) || 0)}</span>
                                </div>
                                <hr />
                                <div className="flex justify-between">
                                    <span className="font-medium text-gray-900">Balance Due</span>
                                    <span className={`font-bold ${balanceDue > 0 ? 'text-red-600' : 'text-green-600'}`}>{formatCurrency(balanceDue)}</span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader><CardTitle>Status Timeline</CardTitle></CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {statusTimeline.map((step, idx) => (
                                        <div key={step.key} className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full flex-shrink-0 ${step.done ? 'bg-green-500' : 'bg-gray-300'}`} />
                                            <span className={`text-sm ${step.done ? 'font-medium text-gray-900' : 'text-gray-400'}`}>
                                                {step.label}
                                            </span>
                                            {idx === statusTimeline.findIndex(s => s.key === booking.status) && (
                                                <Badge variant="info" className="ml-auto text-xs">Current</Badge>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                            <Card>
                                <CardHeader><CardTitle>Actions</CardTitle></CardHeader>
                                <CardContent className="space-y-2">
                                    {booking.status === 'pending' && (
                                        <Button variant="secondary" className="w-full" onClick={() => handleStatusUpdate('confirmed')}>
                                            Confirm Booking
                                        </Button>
                                    )}
                                    {booking.status === 'confirmed' && (
                                        <Button variant="secondary" className="w-full" onClick={() => handleStatusUpdate('checked-in')}>
                                            Check In
                                        </Button>
                                    )}
                                    {booking.status === 'checked-in' && (
                                        <Button variant="secondary" className="w-full" onClick={() => handleStatusUpdate('completed')}>
                                            Mark Completed
                                        </Button>
                                    )}
                                    <Button variant="ghost" className="w-full text-red-600 hover:text-red-700" onClick={() => handleStatusUpdate('cancelled')}>
                                        Cancel Booking
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>

            <Modal show={paymentModal} onClose={() => setPaymentModal(false)} title="Add Payment" maxWidth="md">
                <form onSubmit={handleAddPayment} className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-sm text-gray-600">Balance Due: <span className="font-medium text-red-600">{formatCurrency(balanceDue)}</span></p>
                    </div>
                    <div>
                        <Label htmlFor="amount" required>Amount</Label>
                        <Input id="amount" type="number" step="0.01" value={data.amount} onChange={(e) => setData('amount', e.target.value)} />
                        <InputError message={errors.amount} />
                    </div>
                    <div>
                        <Label htmlFor="method" required>Method</Label>
                        <select id="method" value={data.method} onChange={(e) => setData('method', e.target.value)} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                            <option value="cash">Cash</option>
                            <option value="card">Card</option>
                            <option value="bank_transfer">Bank Transfer</option>
                            <option value="cheque">Cheque</option>
                            <option value="online">Online</option>
                        </select>
                        <InputError message={errors.method} />
                    </div>
                    <div>
                        <Label htmlFor="transaction_id">Transaction ID</Label>
                        <Input id="transaction_id" value={data.transaction_id} onChange={(e) => setData('transaction_id', e.target.value)} placeholder="Optional" />
                        <InputError message={errors.transaction_id} />
                    </div>
                    <div>
                        <Label htmlFor="notes">Notes</Label>
                        <textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={2} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                        <InputError message={errors.notes} />
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button type="button" variant="secondary" onClick={() => setPaymentModal(false)}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Processing...' : 'Add Payment'}</Button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
