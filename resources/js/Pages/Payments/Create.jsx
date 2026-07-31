import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function CreatePayment({ guests, reservations, invoices }) {
    const { data, setData, post, processing, errors } = useForm({
        guest_id: '',
        reservation_id: '',
        invoice_id: '',
        folio_id: '',
        type: 'payment',
        method: 'cash',
        amount: '',
        transaction_id: '',
        card_last_four: '',
        notes: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('payments.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Record Payment" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Record Payment</h1>
                        <p className="mt-1 text-sm text-gray-600">Record a new payment or refund transaction</p>
                    </div>
                    <Link href={route('payments.index')}>
                        <Button variant="secondary">Back to Payments</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader><CardTitle>Transaction Details</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="type" required>Transaction Type</Label>
                                    <Select id="type" value={data.type} onChange={(e) => setData('type', e.target.value)}>
                                        <option value="payment">Payment</option>
                                        <option value="refund">Refund</option>
                                    </Select>
                                    <InputError message={errors.type} />
                                </div>
                                <div>
                                    <Label htmlFor="amount" required>Amount</Label>
                                    <Input id="amount" type="number" step="0.01" min="0" value={data.amount} onChange={(e) => setData('amount', e.target.value)} placeholder="0.00" />
                                    <InputError message={errors.amount} />
                                </div>
                                <div>
                                    <Label htmlFor="method" required>Payment Method</Label>
                                    <Select id="method" value={data.method} onChange={(e) => setData('method', e.target.value)}>
                                        <option value="cash">Cash</option>
                                        <option value="card">Credit/Debit Card</option>
                                        <option value="bank_transfer">Bank Transfer</option>
                                        <option value="cheque">Cheque</option>
                                        <option value="online">Online Payment</option>
                                    </Select>
                                    <InputError message={errors.method} />
                                </div>
                                <div>
                                    <Label htmlFor="transaction_id">Transaction ID</Label>
                                    <Input id="transaction_id" value={data.transaction_id} onChange={(e) => setData('transaction_id', e.target.value)} placeholder="External reference number" />
                                    <InputError message={errors.transaction_id} />
                                </div>
                                {(data.method === 'card' || data.method === 'online') && (
                                    <div>
                                        <Label htmlFor="card_last_four">Card Last 4 Digits</Label>
                                        <Input id="card_last_four" maxLength={4} value={data.card_last_four} onChange={(e) => setData('card_last_four', e.target.value)} placeholder="****" />
                                        <InputError message={errors.card_last_four} />
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Guest & Reservation</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="guest_id" required>Guest</Label>
                                    <Select id="guest_id" value={data.guest_id} onChange={(e) => setData('guest_id', e.target.value)}>
                                        <option value="">Select a guest</option>
                                        {guests?.map((guest) => (
                                            <option key={guest.id} value={guest.id}>{guest.name} ({guest.email})</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.guest_id} />
                                </div>
                                <div>
                                    <Label htmlFor="reservation_id">Reservation</Label>
                                    <Select id="reservation_id" value={data.reservation_id} onChange={(e) => setData('reservation_id', e.target.value)}>
                                        <option value="">Select a reservation (optional)</option>
                                        {reservations?.map((res) => (
                                            <option key={res.id} value={res.id}>Reservation #{res.id} - {res.guest?.name || 'N/A'}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.reservation_id} />
                                </div>
                                <div>
                                    <Label htmlFor="invoice_id">Invoice</Label>
                                    <Select id="invoice_id" value={data.invoice_id} onChange={(e) => setData('invoice_id', e.target.value)}>
                                        <option value="">Select an invoice (optional)</option>
                                        {invoices?.map((inv) => (
                                            <option key={inv.id} value={inv.id}>Invoice #{inv.invoice_number || inv.id}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.invoice_id} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Additional Information</CardTitle></CardHeader>
                        <CardContent>
                            <div>
                                <Label htmlFor="notes">Notes</Label>
                                <textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Additional notes about this transaction" />
                                <InputError message={errors.notes} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('payments.index')}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Recording...' : 'Record Payment'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
