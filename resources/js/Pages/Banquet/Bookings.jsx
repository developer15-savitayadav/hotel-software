import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';
import Pagination from '@/Components/ui/Pagination';
import Modal from '@/Components/ui/Modal';
import { formatCurrency, formatDateTime } from '@/lib/utils';

export default function Bookings({ bookings }) {
    const [paymentModal, setPaymentModal] = useState({ show: false, booking: null });

    const { data, setData, post, processing, errors, reset } = useForm({
        amount: '',
        method: 'cash',
        transaction_id: '',
        notes: '',
    });

    const handleStatusUpdate = (booking, status) => {
        router.patch(route('banquet.bookings.update-status', booking.id), { status }, { preserveState: true });
    };

    const openPaymentModal = (booking) => {
        reset();
        setData('amount', booking.balance_due || booking.total_amount);
        setPaymentModal({ show: true, booking });
    };

    const handleAddPayment = (e) => {
        e.preventDefault();
        post(route('banquet.bookings.payment', paymentModal.booking.id), {
            onSuccess: () => { setPaymentModal({ show: false, booking: null }); reset(); },
        });
    };

    const statusActions = (booking) => {
        const actions = [];
        if (booking.status === 'pending') {
            actions.push({ label: 'Confirm', status: 'confirmed', variant: 'success' });
            actions.push({ label: 'Cancel', status: 'cancelled', variant: 'danger' });
        } else if (booking.status === 'confirmed') {
            actions.push({ label: 'Check In', status: 'checked-in', variant: 'info' });
            actions.push({ label: 'Cancel', status: 'cancelled', variant: 'danger' });
        } else if (booking.status === 'checked-in') {
            actions.push({ label: 'Complete', status: 'completed', variant: 'success' });
        }
        return actions;
    };

    return (
        <AuthenticatedLayout>
            <Head title="Banquet Bookings" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Banquet Bookings</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage event bookings and reservations</p>
                    </div>
                    <Link href={route('banquet.bookings.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            New Booking
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>All Bookings</CardTitle>
                            <Link href={route('banquet.calendar')}>
                                <Button variant="secondary" size="sm">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                    Calendar View
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hall</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date/Time</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guests</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {bookings?.data?.map((booking) => (
                                        <tr key={booking.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <Link href={route('banquet.bookings.show', booking.id)} className="font-medium text-primary hover:underline">
                                                    {booking.event_name}
                                                </Link>
                                                <div className="text-xs text-gray-500 capitalize">{booking.event_type}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">{booking.hall?.name}</td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{booking.contact_name}</div>
                                                <div className="text-xs text-gray-500">{booking.contact_email}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                <div>{formatDateTime(booking.start_date)}</div>
                                                <div className="text-xs">{booking.start_time} - {booking.end_time}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">{booking.guests_count}</td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{formatCurrency(booking.total_amount)}</div>
                                                {booking.deposit_amount > 0 && (
                                                    <div className="text-xs text-green-600">Deposit: {formatCurrency(booking.deposit_amount)}</div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={
                                                    booking.status === 'confirmed' ? 'info' :
                                                    booking.status === 'completed' ? 'success' :
                                                    booking.status === 'cancelled' ? 'danger' :
                                                    booking.status === 'checked-in' ? 'success' : 'warning'
                                                }>
                                                    {booking.status}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-1 flex-wrap">
                                                    {statusActions(booking).map((action) => (
                                                        <Button key={action.status} variant="ghost" size="sm" className={`text-xs ${action.variant === 'danger' ? 'text-red-600 hover:text-red-700' : action.variant === 'success' ? 'text-green-600 hover:text-green-700' : 'text-blue-600 hover:text-blue-700'}`} onClick={() => handleStatusUpdate(booking, action.status)}>
                                                            {action.label}
                                                        </Button>
                                                    ))}
                                                    {booking.balance_due > 0 && (
                                                        <Button variant="ghost" size="sm" className="text-xs text-purple-600 hover:text-purple-700" onClick={() => openPaymentModal(booking)}>
                                                            Pay
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!bookings?.data || bookings.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <p className="text-sm text-gray-500">No bookings found.</p>
                                </div>
                            )}
                        </div>
                        {bookings?.links && (
                            <div className="mt-4">
                                <Pagination links={bookings.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Modal show={paymentModal.show} onClose={() => setPaymentModal({ show: false, booking: null })} title="Add Payment" maxWidth="md">
                <form onSubmit={handleAddPayment} className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-sm text-gray-600">Booking: <span className="font-medium text-gray-900">{paymentModal.booking?.event_name}</span></p>
                        <p className="text-sm text-gray-600">Balance Due: <span className="font-medium text-red-600">{formatCurrency(paymentModal.booking?.balance_due)}</span></p>
                    </div>
                    <div>
                        <Label htmlFor="payment-amount" required>Amount</Label>
                        <Input id="payment-amount" type="number" step="0.01" value={data.amount} onChange={(e) => setData('amount', e.target.value)} />
                        <InputError message={errors.amount} />
                    </div>
                    <div>
                        <Label htmlFor="payment-method" required>Method</Label>
                        <select id="payment-method" value={data.method} onChange={(e) => setData('method', e.target.value)} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                            <option value="cash">Cash</option>
                            <option value="card">Card</option>
                            <option value="bank_transfer">Bank Transfer</option>
                            <option value="cheque">Cheque</option>
                            <option value="online">Online</option>
                        </select>
                        <InputError message={errors.method} />
                    </div>
                    <div>
                        <Label htmlFor="payment-transaction_id">Transaction ID</Label>
                        <Input id="payment-transaction_id" value={data.transaction_id} onChange={(e) => setData('transaction_id', e.target.value)} placeholder="Optional" />
                        <InputError message={errors.transaction_id} />
                    </div>
                    <div>
                        <Label htmlFor="payment-notes">Notes</Label>
                        <textarea id="payment-notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={2} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                        <InputError message={errors.notes} />
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button type="button" variant="secondary" onClick={() => setPaymentModal({ show: false, booking: null })}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Processing...' : 'Add Payment'}</Button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
