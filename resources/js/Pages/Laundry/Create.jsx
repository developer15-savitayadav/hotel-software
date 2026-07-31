import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import { formatCurrency } from '@/lib/utils';

export default function LaundryCreate({ laundryItems, guestStays }) {
    const { data, setData, post, processing, errors } = useForm({
        guest_stay_id: '',
        room_id: '',
        notes: '',
        items: [{ laundry_item_id: '', quantity: 1, unit_price: '', special_instructions: '' }],
    });

    const addItem = () => {
        setData('items', [
            ...data.items,
            { laundry_item_id: '', quantity: 1, unit_price: '', special_instructions: '' },
        ]);
    };

    const removeItem = (index) => {
        if (data.items.length <= 1) return;
        setData('items', data.items.filter((_, i) => i !== index));
    };

    const updateItem = (index, field, value) => {
        const updated = [...data.items];
        updated[index][field] = value;

        if (field === 'laundry_item_id') {
            const selectedItem = laundryItems?.find(item => item.id == value);
            if (selectedItem) {
                updated[index].unit_price = selectedItem.price;
            }
        }

        setData('items', updated);
    };

    const handleGuestStayChange = (guestStayId) => {
        const selectedStay = guestStays?.find(s => s.id == guestStayId);
        setData('guest_stay_id', guestStayId);
        setData('room_id', selectedStay?.room_id || '');
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('laundry.store'));
    };

    const calculateTotal = () => {
        return data.items.reduce((sum, item) => {
            return sum + (parseFloat(item.unit_price || 0) * parseInt(item.quantity || 0));
        }, 0);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Create Laundry Order" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Create Laundry Order</h1>
                        <p className="mt-1 text-sm text-gray-600">Submit a new laundry or dry cleaning request</p>
                    </div>
                    <Link href={route('laundry.index')}>
                        <Button variant="secondary">Back to Orders</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Guest & Room</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="guest_stay_id" required>Guest Stay</Label>
                                    <Select id="guest_stay_id" value={data.guest_stay_id} onChange={(e) => handleGuestStayChange(e.target.value)}>
                                        <option value="">Select Guest Stay</option>
                                        {guestStays?.map((stay) => (
                                            <option key={stay.id} value={stay.id}>
                                                {stay.guest?.first_name} {stay.guest?.last_name} - Room {stay.room?.room_number}
                                            </option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.guest_stay_id} />
                                </div>
                                <div>
                                    <Label htmlFor="room_id" required>Room</Label>
                                    <Input id="room_id" value={guestStays?.find(s => s.id == data.guest_stay_id)?.room?.room_number || ''} readOnly placeholder="Auto-filled from guest stay" className="bg-gray-50" />
                                    <input type="hidden" value={data.room_id} />
                                    <InputError message={errors.room_id} />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="notes">Order Notes</Label>
                                <textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={2} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Any special requests or notes..." />
                                <InputError message={errors.notes} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Order Items</CardTitle>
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
                                <div key={index} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-4">
                                            <div>
                                                <Label required>Item</Label>
                                                <Select value={item.laundry_item_id} onChange={(e) => updateItem(index, 'laundry_item_id', e.target.value)}>
                                                    <option value="">Select Item</option>
                                                    {laundryItems?.filter(i => i.is_active).map((li) => (
                                                        <option key={li.id} value={li.id}>{li.name} ({li.category})</option>
                                                    ))}
                                                </Select>
                                                <InputError message={errors[`items.${index}.laundry_item_id`]} />
                                            </div>
                                            <div>
                                                <Label required>Quantity</Label>
                                                <Input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', e.target.value)} />
                                                <InputError message={errors[`items.${index}.quantity`]} />
                                            </div>
                                            <div>
                                                <Label>Unit Price</Label>
                                                <Input type="number" step="0.01" value={item.unit_price} onChange={(e) => updateItem(index, 'unit_price', e.target.value)} />
                                                <InputError message={errors[`items.${index}.unit_price`]} />
                                            </div>
                                            <div>
                                                <Label>Subtotal</Label>
                                                <div className="flex h-9 items-center rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-900">
                                                    {formatCurrency(parseFloat(item.unit_price || 0) * parseInt(item.quantity || 0))}
                                                </div>
                                            </div>
                                        </div>
                                        <button type="button" onClick={() => removeItem(index)} className="mt-6 rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors" disabled={data.items.length <= 1}>
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="mt-3">
                                        <Label>Special Instructions</Label>
                                        <Input value={item.special_instructions} onChange={(e) => updateItem(index, 'special_instructions', e.target.value)} placeholder="e.g., delicate wash, extra starch, stain treatment..." />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                        <CardFooter>
                            <div className="flex w-full items-center justify-between">
                                <p className="text-sm text-gray-500">{data.items.length} item(s) in this order</p>
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Estimated Total</p>
                                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(calculateTotal())}</p>
                                </div>
                            </div>
                        </CardFooter>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('laundry.index')}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creating...' : 'Create Order'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
