import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import { formatDate } from '@/lib/utils';

export default function EditBooking({ booking, guests, roomTypes, ratePlans }) {
    const { data, setData, put, processing, errors } = useForm({
        guest_id: booking.guest_id || '',
        rate_plan_id: booking.rate_plan_id || '',
        check_in_date: booking.check_in_date || '',
        check_out_date: booking.check_out_date || '',
        adults: booking.adults || 1,
        children: booking.children || 0,
        special_requests: booking.special_requests || '',
        internal_notes: booking.internal_notes || '',
        status: booking.status || 'pending',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('bookings.update', booking.id));
    };

    const nights = data.check_in_date && data.check_out_date
        ? Math.max(1, Math.ceil((new Date(data.check_out_date) - new Date(data.check_in_date)) / (1000 * 60 * 60 * 24)))
        : 0;

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Booking ${booking.reservation_number}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Edit Booking</h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Reservation <span className="font-mono font-semibold text-indigo-600">{booking.reservation_number}</span>
                        </p>
                    </div>
                    <Link href={route('bookings.show', booking.id)}>
                        <Button variant="secondary">Back to Booking</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader><CardTitle>Guest & Rate</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="guest_id" required>Guest</Label>
                                    <Select id="guest_id" value={data.guest_id} onChange={(e) => setData('guest_id', e.target.value)}>
                                        <option value="">Select a guest</option>
                                        {guests?.map((guest) => (
                                            <option key={guest.id} value={guest.id}>
                                                {guest.full_name || guest.name}
                                            </option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.guest_id} />
                                </div>
                                <div>
                                    <Label htmlFor="rate_plan_id">Rate Plan</Label>
                                    <Select id="rate_plan_id" value={data.rate_plan_id} onChange={(e) => setData('rate_plan_id', e.target.value)}>
                                        <option value="">Select a rate plan</option>
                                        {ratePlans?.map((plan) => (
                                            <option key={plan.id} value={plan.id}>{plan.name}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.rate_plan_id} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Stay Details</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="check_in_date" required>Check-in Date</Label>
                                    <Input
                                        id="check_in_date"
                                        type="date"
                                        value={data.check_in_date}
                                        onChange={(e) => setData('check_in_date', e.target.value)}
                                    />
                                    <InputError message={errors.check_in_date} />
                                </div>
                                <div>
                                    <Label htmlFor="check_out_date" required>Check-out Date</Label>
                                    <Input
                                        id="check_out_date"
                                        type="date"
                                        value={data.check_out_date}
                                        onChange={(e) => setData('check_out_date', e.target.value)}
                                        min={data.check_in_date}
                                    />
                                    <InputError message={errors.check_out_date} />
                                </div>
                                <div className="flex items-end">
                                    {nights > 0 && (
                                        <span className="mb-2 text-sm font-medium text-gray-600">
                                            {nights} {nights === 1 ? 'night' : 'nights'}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="adults" required>Adults</Label>
                                    <Input
                                        id="adults"
                                        type="number"
                                        min="1"
                                        value={data.adults}
                                        onChange={(e) => setData('adults', parseInt(e.target.value) || 1)}
                                    />
                                    <InputError message={errors.adults} />
                                </div>
                                <div>
                                    <Label htmlFor="children">Children</Label>
                                    <Input
                                        id="children"
                                        type="number"
                                        min="0"
                                        value={data.children}
                                        onChange={(e) => setData('children', parseInt(e.target.value) || 0)}
                                    />
                                    <InputError message={errors.children} />
                                </div>
                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <Select id="status" value={data.status} onChange={(e) => setData('status', e.target.value)}>
                                        <option value="pending">Pending</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="checked-in">Checked In</option>
                                        <option value="checked-out">Checked Out</option>
                                        <option value="cancelled">Cancelled</option>
                                    </Select>
                                    <InputError message={errors.status} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader><CardTitle>Additional Information</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="special_requests">Special Requests</Label>
                                <textarea
                                    id="special_requests"
                                    value={data.special_requests}
                                    onChange={(e) => setData('special_requests', e.target.value)}
                                    rows={3}
                                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    placeholder="Any special requests or notes..."
                                />
                            </div>
                            <div>
                                <Label htmlFor="internal_notes">Internal Notes</Label>
                                <textarea
                                    id="internal_notes"
                                    value={data.internal_notes}
                                    onChange={(e) => setData('internal_notes', e.target.value)}
                                    rows={2}
                                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    placeholder="Internal notes (not visible to guest)"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('bookings.show', booking.id)}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update Booking'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
