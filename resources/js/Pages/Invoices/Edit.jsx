import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import { formatCurrency } from '@/lib/utils';

export default function EditInvoice({ invoice }) {
    const { data, setData, put, processing, errors } = useForm({
        guest_id: invoice.guest_id || '',
        reservation_id: invoice.reservation_id || '',
        folio_id: invoice.folio_id || '',
        subtotal: invoice.subtotal || '',
        tax_amount: invoice.tax_amount || '',
        discount_amount: invoice.discount_amount || '',
        total_amount: invoice.total_amount || '',
        due_date: invoice.due_date || '',
        notes: invoice.notes || '',
        items: invoice.items?.length > 0
            ? invoice.items.map((item) => ({
                id: item.id,
                description: item.description || '',
                type: item.type || 'service',
                quantity: item.quantity || 1,
                unit_price: item.unit_price || '',
                total_amount: item.total_amount || '',
            }))
            : [{ description: '', type: 'service', quantity: 1, unit_price: '', total_amount: '' }],
    });

    const addItem = () => {
        setData('items', [...data.items, { description: '', type: 'service', quantity: 1, unit_price: '', total_amount: '' }]);
    };

    const removeItem = (index) => {
        if (data.items.length <= 1) return;
        const updated = data.items.filter((_, i) => i !== index);
        setData('items', updated);
    };

    const updateItem = (index, field, value) => {
        const updated = [...data.items];
        updated[index] = { ...updated[index], [field]: value };
        if (field === 'quantity' || field === 'unit_price') {
            const qty = parseFloat(field === 'quantity' ? value : updated[index].quantity) || 0;
            const price = parseFloat(field === 'unit_price' ? value : updated[index].unit_price) || 0;
            updated[index].total_amount = (qty * price).toFixed(2);
        }
        setData('items', updated);
    };

    const calculateTotals = () => {
        const subtotal = data.items.reduce((sum, item) => sum + (parseFloat(item.total_amount) || 0), 0);
        const tax = parseFloat(data.tax_amount) || 0;
        const discount = parseFloat(data.discount_amount) || 0;
        return {
            subtotal,
            total: subtotal + tax - discount,
        };
    };

    const submit = (e) => {
        e.preventDefault();
        const totals = calculateTotals();
        setData('subtotal', totals.subtotal);
        setData('total_amount', totals.total);
        put(route('invoices.update', invoice.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Invoice #${invoice.invoice_number || invoice.id}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Edit Invoice #{invoice.invoice_number || invoice.id}</h1>
                        <p className="mt-1 text-sm text-gray-600">Update invoice details and line items</p>
                    </div>
                    <Link href={route('invoices.show', invoice.id)}>
                        <Button variant="secondary">Back to Invoice</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader><CardTitle>Invoice Details</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="guest_id" required>Guest</Label>
                                    <Select id="guest_id" value={data.guest_id} onChange={(e) => setData('guest_id', e.target.value)}>
                                        <option value="">Select a guest</option>
                                        {invoice.guest && (
                                            <option value={invoice.guest.id}>{invoice.guest.name}</option>
                                        )}
                                    </Select>
                                    <InputError message={errors.guest_id} />
                                </div>
                                <div>
                                    <Label htmlFor="reservation_id">Reservation</Label>
                                    <Select id="reservation_id" value={data.reservation_id} onChange={(e) => setData('reservation_id', e.target.value)}>
                                        <option value="">Select (optional)</option>
                                        {invoice.reservation && (
                                            <option value={invoice.reservation.id}>Reservation #{invoice.reservation.id}</option>
                                        )}
                                    </Select>
                                    <InputError message={errors.reservation_id} />
                                </div>
                                <div>
                                    <Label htmlFor="due_date" required>Due Date</Label>
                                    <Input id="due_date" type="date" value={data.due_date} onChange={(e) => setData('due_date', e.target.value)} />
                                    <InputError message={errors.due_date} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Invoice Items</CardTitle>
                                <Button type="button" variant="secondary" size="sm" onClick={addItem}>
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                    Add Item
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.items.map((item, index) => (
                                <div key={index} className="bg-gray-50 rounded-xl p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-gray-700">Item #{index + 1}</span>
                                        {data.items.length > 1 && (
                                            <Button type="button" variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => removeItem(index)}>
                                                Remove
                                            </Button>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
                                        <div className="sm:col-span-2">
                                            <Label required>Description</Label>
                                            <Input value={item.description} onChange={(e) => updateItem(index, 'description', e.target.value)} placeholder="Item description" />
                                        </div>
                                        <div>
                                            <Label required>Type</Label>
                                            <Select value={item.type} onChange={(e) => updateItem(index, 'type', e.target.value)}>
                                                <option value="service">Service</option>
                                                <option value="room">Room</option>
                                                <option value="food">Food & Beverage</option>
                                                <option value="minibar">Minibar</option>
                                                <option value="other">Other</option>
                                            </Select>
                                        </div>
                                        <div>
                                            <Label required>Qty</Label>
                                            <Input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', e.target.value)} />
                                        </div>
                                        <div>
                                            <Label required>Unit Price</Label>
                                            <Input type="number" step="0.01" value={item.unit_price} onChange={(e) => updateItem(index, 'unit_price', e.target.value)} placeholder="0.00" />
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-sm text-gray-500">Line Total: </span>
                                        <span className="text-sm font-semibold text-gray-900">{formatCurrency(item.total_amount || 0)}</span>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Totals</CardTitle></CardHeader>
                        <CardContent>
                            <div className="max-w-xs ml-auto space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span className="font-medium">{formatCurrency(calculateTotals().subtotal)}</span>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <Label className="mb-0">Tax Amount</Label>
                                    </div>
                                    <Input type="number" step="0.01" value={data.tax_amount} onChange={(e) => setData('tax_amount', e.target.value)} placeholder="0.00" />
                                    <InputError message={errors.tax_amount} />
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <Label className="mb-0">Discount</Label>
                                    </div>
                                    <Input type="number" step="0.01" value={data.discount_amount} onChange={(e) => setData('discount_amount', e.target.value)} placeholder="0.00" />
                                    <InputError message={errors.discount_amount} />
                                </div>
                                <hr />
                                <div className="flex justify-between">
                                    <span className="font-bold text-gray-900">Total</span>
                                    <span className="font-bold text-lg text-primary">{formatCurrency(calculateTotals().total)}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardContent>
                            <div>
                                <Label htmlFor="notes">Notes</Label>
                                <textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Additional notes for this invoice" />
                                <InputError message={errors.notes} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('invoices.show', invoice.id)}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>{processing ? 'Updating...' : 'Update Invoice'}</Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
