import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';

export default function CreateSupplier() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        address: '',
        contact_person: '',
        credit_limit: '',
        payment_terms_days: '',
        notes: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('suppliers.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Create Supplier" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Create Supplier</h1>
                        <p className="mt-1 text-sm text-gray-600">Add a new supplier or vendor</p>
                    </div>
                    <Link href={route('suppliers.index')}>
                        <Button variant="secondary">Back to Suppliers</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Supplier Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <Label htmlFor="name" required>Supplier Name</Label>
                                    <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Enter supplier name" />
                                    <InputError message={errors.name} />
                                </div>
                                <div>
                                    <Label htmlFor="contact_person">Contact Person</Label>
                                    <Input id="contact_person" value={data.contact_person} onChange={(e) => setData('contact_person', e.target.value)} placeholder="Primary contact name" />
                                    <InputError message={errors.contact_person} />
                                </div>
                                <div>
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} placeholder="supplier@example.com" />
                                    <InputError message={errors.email} />
                                </div>
                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} placeholder="+1 (555) 000-0000" />
                                    <InputError message={errors.phone} />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="address">Address</Label>
                                    <textarea
                                        id="address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        rows={3}
                                        className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                        placeholder="Full address"
                                    />
                                    <InputError message={errors.address} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Payment Terms</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="credit_limit">Credit Limit</Label>
                                    <Input id="credit_limit" type="number" step="0.01" min="0" value={data.credit_limit} onChange={(e) => setData('credit_limit', e.target.value)} placeholder="0.00" />
                                    <InputError message={errors.credit_limit} />
                                </div>
                                <div>
                                    <Label htmlFor="payment_terms_days">Payment Terms (Days)</Label>
                                    <Input id="payment_terms_days" type="number" min="0" value={data.payment_terms_days} onChange={(e) => setData('payment_terms_days', e.target.value)} placeholder="e.g. 30" />
                                    <InputError message={errors.payment_terms_days} />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="notes">Notes</Label>
                                <textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={3}
                                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    placeholder="Additional notes about this supplier..."
                                />
                                <InputError message={errors.notes} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('suppliers.index')}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creating...' : 'Create Supplier'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
