import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function HotelSettings({ hotel }) {
    const { data, setData, put, processing, errors } = useForm({
        settings: {
            checkin_time: hotel.settings?.checkin_time || '14:00',
            checkout_time: hotel.settings?.checkout_time || '11:00',
            currency: hotel.settings?.currency || hotel.currency || 'USD',
            tax_rate: hotel.settings?.tax_rate || hotel.tax_rate || '0',
            timezone: hotel.settings?.timezone || hotel.timezone || 'UTC',
            default_language: hotel.settings?.default_language || 'en',
            invoice_prefix: hotel.settings?.invoice_prefix || 'INV',
            booking_prefix: hotel.settings?.booking_prefix || 'BK',
        },
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('hotels.settings.update', hotel.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`${hotel.name} Settings`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Hotel Settings</h1>
                        <p className="mt-1 text-sm text-gray-600">{hotel.name} — operational settings & preferences</p>
                    </div>
                    <Link href={route('hotels.show', hotel.id)}>
                        <Button variant="secondary">Back to Hotel</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Check-in / Check-out</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="checkin_time">Default Check-in Time</Label>
                                    <Input
                                        id="checkin_time"
                                        type="time"
                                        value={data.settings.checkin_time}
                                        onChange={(e) => setData('settings.checkin_time', e.target.value)}
                                    />
                                    <InputError message={errors['settings.checkin_time']} />
                                </div>
                                <div>
                                    <Label htmlFor="checkout_time">Default Check-out Time</Label>
                                    <Input
                                        id="checkout_time"
                                        type="time"
                                        value={data.settings.checkout_time}
                                        onChange={(e) => setData('settings.checkout_time', e.target.value)}
                                    />
                                    <InputError message={errors['settings.checkout_time']} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Regional</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="settings.timezone">Timezone</Label>
                                    <Select
                                        id="settings.timezone"
                                        value={data.settings.timezone}
                                        onChange={(e) => setData('settings.timezone', e.target.value)}
                                    >
                                        <option value="UTC">UTC</option>
                                        <option value="America/New_York">Eastern Time</option>
                                        <option value="America/Chicago">Central Time</option>
                                        <option value="America/Denver">Mountain Time</option>
                                        <option value="America/Los_Angeles">Pacific Time</option>
                                        <option value="Europe/London">London</option>
                                        <option value="Europe/Paris">Paris</option>
                                        <option value="Asia/Dubai">Dubai</option>
                                        <option value="Asia/Kolkata">India</option>
                                        <option value="Asia/Shanghai">Shanghai</option>
                                        <option value="Asia/Tokyo">Tokyo</option>
                                    </Select>
                                    <InputError message={errors['settings.timezone']} />
                                </div>
                                <div>
                                    <Label htmlFor="settings.currency">Currency</Label>
                                    <Select
                                        id="settings.currency"
                                        value={data.settings.currency}
                                        onChange={(e) => setData('settings.currency', e.target.value)}
                                    >
                                        <option value="USD">USD - US Dollar</option>
                                        <option value="EUR">EUR - Euro</option>
                                        <option value="GBP">GBP - British Pound</option>
                                        <option value="INR">INR - Indian Rupee</option>
                                        <option value="AED">AED - UAE Dirham</option>
                                    </Select>
                                    <InputError message={errors['settings.currency']} />
                                </div>
                                <div>
                                    <Label htmlFor="settings.default_language">Default Language</Label>
                                    <Select
                                        id="settings.default_language"
                                        value={data.settings.default_language}
                                        onChange={(e) => setData('settings.default_language', e.target.value)}
                                    >
                                        <option value="en">English</option>
                                        <option value="ar">Arabic</option>
                                        <option value="hi">Hindi</option>
                                        <option value="fr">French</option>
                                        <option value="de">German</option>
                                        <option value="es">Spanish</option>
                                    </Select>
                                    <InputError message={errors['settings.default_language']} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Billing & Invoicing</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="settings.tax_rate">Tax Rate (%)</Label>
                                    <Input
                                        id="settings.tax_rate"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        max="100"
                                        value={data.settings.tax_rate}
                                        onChange={(e) => setData('settings.tax_rate', e.target.value)}
                                    />
                                    <InputError message={errors['settings.tax_rate']} />
                                </div>
                                <div>
                                    <Label htmlFor="settings.invoice_prefix">Invoice Prefix</Label>
                                    <Input
                                        id="settings.invoice_prefix"
                                        value={data.settings.invoice_prefix}
                                        onChange={(e) => setData('settings.invoice_prefix', e.target.value)}
                                        placeholder="INV"
                                    />
                                    <InputError message={errors['settings.invoice_prefix']} />
                                </div>
                                <div>
                                    <Label htmlFor="settings.booking_prefix">Booking Prefix</Label>
                                    <Input
                                        id="settings.booking_prefix"
                                        value={data.settings.booking_prefix}
                                        onChange={(e) => setData('settings.booking_prefix', e.target.value)}
                                        placeholder="BK"
                                    />
                                    <InputError message={errors['settings.booking_prefix']} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('hotels.show', hotel.id)}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Save Settings'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
