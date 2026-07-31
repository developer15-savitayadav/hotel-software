import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function EditHotel({ hotel }) {
    const { data, setData, put, processing, errors } = useForm({
        name: hotel.name || '',
        description: hotel.description || '',
        status: hotel.status || 'active',
        contact_email: hotel.contact_email || '',
        contact_phone: hotel.contact_phone || '',
        website: hotel.website || '',
        address_line_1: hotel.address_line_1 || '',
        address_line_2: hotel.address_line_2 || '',
        city: hotel.city || '',
        state: hotel.state || '',
        country: hotel.country || '',
        zip_code: hotel.zip_code || '',
        currency: hotel.currency || 'USD',
        timezone: hotel.timezone || 'UTC',
        tax_rate: hotel.tax_rate || '0',
        tax_name: hotel.tax_name || 'Tax',
        is_active: hotel.is_active ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('hotels.update', hotel.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit ${hotel.name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Edit Hotel</h1>
                        <p className="mt-1 text-sm text-gray-600">Update hotel information</p>
                    </div>
                    <Link href={route('hotels.index')}><Button variant="secondary">Back to Hotels</Button></Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader><CardTitle>Basic Information</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <Label htmlFor="name" required>Hotel Name</Label>
                                    <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="description">Description</Label>
                                    <textarea id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                </div>
                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <Select id="status" value={data.status} onChange={(e) => setData('status', e.target.value)}>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="maintenance">Maintenance</option>
                                    </Select>
                                </div>
                                <div className="flex items-center gap-2 pt-6">
                                    <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <Label htmlFor="is_active">Active</Label>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Contact Details</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div><Label htmlFor="contact_email">Contact Email</Label><Input id="contact_email" type="email" value={data.contact_email} onChange={(e) => setData('contact_email', e.target.value)} /></div>
                                <div><Label htmlFor="contact_phone">Contact Phone</Label><Input id="contact_phone" value={data.contact_phone} onChange={(e) => setData('contact_phone', e.target.value)} /></div>
                                <div><Label htmlFor="website">Website</Label><Input id="website" value={data.website} onChange={(e) => setData('website', e.target.value)} placeholder="https://" /></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Address</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2"><Label htmlFor="address_line_1">Address Line 1</Label><Input id="address_line_1" value={data.address_line_1} onChange={(e) => setData('address_line_1', e.target.value)} /></div>
                                <div className="sm:col-span-2"><Label htmlFor="address_line_2">Address Line 2</Label><Input id="address_line_2" value={data.address_line_2} onChange={(e) => setData('address_line_2', e.target.value)} /></div>
                                <div><Label htmlFor="city">City</Label><Input id="city" value={data.city} onChange={(e) => setData('city', e.target.value)} /></div>
                                <div><Label htmlFor="state">State</Label><Input id="state" value={data.state} onChange={(e) => setData('state', e.target.value)} /></div>
                                <div><Label htmlFor="country">Country</Label><Input id="country" value={data.country} onChange={(e) => setData('country', e.target.value)} /></div>
                                <div><Label htmlFor="zip_code">Zip Code</Label><Input id="zip_code" value={data.zip_code} onChange={(e) => setData('zip_code', e.target.value)} /></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Billing & Tax</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div><Label htmlFor="currency">Currency</Label><Select id="currency" value={data.currency} onChange={(e) => setData('currency', e.target.value)}><option value="USD">USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option><option value="INR">INR</option><option value="AED">AED</option></Select></div>
                                <div><Label htmlFor="timezone">Timezone</Label><Select id="timezone" value={data.timezone} onChange={(e) => setData('timezone', e.target.value)}><option value="UTC">UTC</option><option value="America/New_York">Eastern</option><option value="Europe/London">London</option><option value="Asia/Dubai">Dubai</option><option value="Asia/Kolkata">India</option></Select></div>
                                <div><Label htmlFor="tax_rate">Tax Rate (%)</Label><Input id="tax_rate" type="number" step="0.01" value={data.tax_rate} onChange={(e) => setData('tax_rate', e.target.value)} /></div>
                                <div><Label htmlFor="tax_name">Tax Name</Label><Input id="tax_name" value={data.tax_name} onChange={(e) => setData('tax_name', e.target.value)} /></div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('hotels.index')}><Button variant="secondary" type="button">Cancel</Button></Link>
                        <Button type="submit" disabled={processing}>{processing ? 'Updating...' : 'Update Hotel'}</Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
