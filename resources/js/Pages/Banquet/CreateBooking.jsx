import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function CreateBooking({ halls }) {
    const { data, setData, post, processing, errors } = useForm({
        banquet_hall_id: '',
        event_name: '',
        event_type: 'wedding',
        contact_name: '',
        contact_email: '',
        contact_phone: '',
        start_date: '',
        end_date: '',
        start_time: '',
        end_time: '',
        guests_count: '',
        total_amount: '',
        deposit_amount: '',
        notes: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('banquet.bookings.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Create Banquet Booking" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">New Banquet Booking</h1>
                        <p className="mt-1 text-sm text-gray-600">Book a banquet hall for an event</p>
                    </div>
                    <Link href={route('banquet.bookings')}>
                        <Button variant="secondary">Back to Bookings</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Event Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="banquet_hall_id" required>Banquet Hall</Label>
                                    <Select id="banquet_hall_id" value={data.banquet_hall_id} onChange={(e) => setData('banquet_hall_id', e.target.value)}>
                                        <option value="">Select a hall</option>
                                        {halls?.map((hall) => (
                                            <option key={hall.id} value={hall.id}>{hall.name} (Capacity: {hall.capacity})</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.banquet_hall_id} />
                                </div>
                                <div>
                                    <Label htmlFor="event_type" required>Event Type</Label>
                                    <Select id="event_type" value={data.event_type} onChange={(e) => setData('event_type', e.target.value)}>
                                        <option value="wedding">Wedding</option>
                                        <option value="corporate">Corporate Event</option>
                                        <option value="birthday">Birthday Party</option>
                                        <option value="conference">Conference</option>
                                        <option value="gala">Gala Dinner</option>
                                        <option value="exhibition">Exhibition</option>
                                        <option value="other">Other</option>
                                    </Select>
                                    <InputError message={errors.event_type} />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="event_name" required>Event Name</Label>
                                    <Input id="event_name" value={data.event_name} onChange={(e) => setData('event_name', e.target.value)} placeholder="e.g. Smith-Johnson Wedding Reception" />
                                    <InputError message={errors.event_name} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="contact_name" required>Contact Name</Label>
                                    <Input id="contact_name" value={data.contact_name} onChange={(e) => setData('contact_name', e.target.value)} placeholder="Full name" />
                                    <InputError message={errors.contact_name} />
                                </div>
                                <div>
                                    <Label htmlFor="contact_email" required>Email</Label>
                                    <Input id="contact_email" type="email" value={data.contact_email} onChange={(e) => setData('contact_email', e.target.value)} placeholder="email@example.com" />
                                    <InputError message={errors.contact_email} />
                                </div>
                                <div>
                                    <Label htmlFor="contact_phone">Phone</Label>
                                    <Input id="contact_phone" value={data.contact_phone} onChange={(e) => setData('contact_phone', e.target.value)} placeholder="+1 (555) 000-0000" />
                                    <InputError message={errors.contact_phone} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Schedule</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                                <div>
                                    <Label htmlFor="start_date" required>Start Date</Label>
                                    <Input id="start_date" type="date" value={data.start_date} onChange={(e) => setData('start_date', e.target.value)} />
                                    <InputError message={errors.start_date} />
                                </div>
                                <div>
                                    <Label htmlFor="end_date" required>End Date</Label>
                                    <Input id="end_date" type="date" value={data.end_date} onChange={(e) => setData('end_date', e.target.value)} />
                                    <InputError message={errors.end_date} />
                                </div>
                                <div>
                                    <Label htmlFor="start_time" required>Start Time</Label>
                                    <Input id="start_time" type="time" value={data.start_time} onChange={(e) => setData('start_time', e.target.value)} />
                                    <InputError message={errors.start_time} />
                                </div>
                                <div>
                                    <Label htmlFor="end_time" required>End Time</Label>
                                    <Input id="end_time" type="time" value={data.end_time} onChange={(e) => setData('end_time', e.target.value)} />
                                    <InputError message={errors.end_time} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Guests & Payment</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="guests_count" required>Number of Guests</Label>
                                    <Input id="guests_count" type="number" value={data.guests_count} onChange={(e) => setData('guests_count', e.target.value)} placeholder="0" />
                                    <InputError message={errors.guests_count} />
                                </div>
                                <div>
                                    <Label htmlFor="total_amount" required>Total Amount</Label>
                                    <Input id="total_amount" type="number" step="0.01" value={data.total_amount} onChange={(e) => setData('total_amount', e.target.value)} placeholder="0.00" />
                                    <InputError message={errors.total_amount} />
                                </div>
                                <div>
                                    <Label htmlFor="deposit_amount">Deposit Amount</Label>
                                    <Input id="deposit_amount" type="number" step="0.01" value={data.deposit_amount} onChange={(e) => setData('deposit_amount', e.target.value)} placeholder="0.00" />
                                    <InputError message={errors.deposit_amount} />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="notes">Notes</Label>
                                <textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Special requirements, dietary needs, setup instructions..." />
                                <InputError message={errors.notes} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('banquet.bookings')}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creating...' : 'Create Booking'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
