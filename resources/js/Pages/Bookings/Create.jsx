import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function CreateBooking({ guests, roomTypes, ratePlans }) {
    const [step, setStep] = useState(1);

    const { data, setData, post, processing, errors } = useForm({
        guest_id: '',
        rate_plan_id: '',
        booking_source: 'direct',
        check_in_date: '',
        check_out_date: '',
        adults: 1,
        children: 0,
        rooms: [{ room_type_id: '', rate_per_night: '' }],
        special_requests: '',
        internal_notes: '',
    });

    const addRoom = () => {
        setData('rooms', [...data.rooms, { room_type_id: '', rate_per_night: '' }]);
    };

    const removeRoom = (index) => {
        if (data.rooms.length > 1) {
            setData('rooms', data.rooms.filter((_, i) => i !== index));
        }
    };

    const updateRoom = (index, field, value) => {
        const updated = [...data.rooms];
        updated[index][field] = value;
        setData('rooms', updated);
    };

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('bookings.store'));
    };

    const steps = [
        { number: 1, name: 'Select Guest', icon: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z' },
        { number: 2, name: 'Select Dates', icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5' },
        { number: 3, name: 'Select Rooms', icon: 'M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0H21m-3.75 0H21' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Create Booking" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Create Booking</h1>
                        <p className="mt-1 text-sm text-gray-600">Create a new reservation</p>
                    </div>
                    <Link href={route('bookings.index')}>
                        <Button variant="secondary">Back to Bookings</Button>
                    </Link>
                </div>

                {/* Step Indicator */}
                <div className="flex items-center justify-center">
                    <nav className="flex items-center gap-4">
                        {steps.map((s, index) => (
                            <div key={s.number} className="flex items-center">
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (s.number < step) setStep(s.number);
                                    }}
                                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                                        step === s.number
                                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                                            : step > s.number
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-gray-100 text-gray-500'
                                    } ${s.number < step ? 'cursor-pointer hover:bg-green-200' : ''}`}
                                >
                                    {step > s.number ? (
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                    ) : (
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-current text-[10px] font-bold"
                                            style={step === s.number ? { background: 'rgba(255,255,255,0.2)' } : {}}>
                                            {s.number}
                                        </span>
                                    )}
                                    <span className="hidden sm:inline">{s.name}</span>
                                </button>
                                {index < steps.length - 1 && (
                                    <div className={`mx-2 h-0.5 w-12 ${step > s.number ? 'bg-green-300' : 'bg-gray-200'}`} />
                                )}
                            </div>
                        ))}
                    </nav>
                </div>

                <form onSubmit={submit}>
                    {/* Step 1: Guest Selection */}
                    {step === 1 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Select Guest</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label htmlFor="guest_id" required>Guest</Label>
                                    <Select id="guest_id" value={data.guest_id} onChange={(e) => setData('guest_id', e.target.value)}>
                                        <option value="">Select a guest</option>
                                        {guests?.map((guest) => (
                                            <option key={guest.id} value={guest.id}>
                                                {guest.full_name || guest.name} {guest.email ? `(${guest.email})` : ''}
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
                                <div>
                                    <Label htmlFor="booking_source">Booking Source</Label>
                                    <Select id="booking_source" value={data.booking_source} onChange={(e) => setData('booking_source', e.target.value)}>
                                        <option value="direct">Direct</option>
                                        <option value="website">Website</option>
                                        <option value="phone">Phone</option>
                                        <option value="email">Email</option>
                                        <option value="ota">OTA (Online Travel Agency)</option>
                                        <option value="walk-in">Walk-in</option>
                                    </Select>
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-end">
                                <Button type="button" onClick={nextStep} disabled={!data.guest_id}>
                                    Next: Select Dates
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </Button>
                            </CardFooter>
                        </Card>
                    )}

                    {/* Step 2: Dates */}
                    {step === 2 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Select Dates & Guests</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                                </div>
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
                            <CardFooter className="flex justify-between">
                                <Button type="button" variant="secondary" onClick={prevStep}>
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                    </svg>
                                    Back
                                </Button>
                                <Button type="button" onClick={nextStep} disabled={!data.check_in_date || !data.check_out_date}>
                                    Next: Select Rooms
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </Button>
                            </CardFooter>
                        </Card>
                    )}

                    {/* Step 3: Rooms */}
                    {step === 3 && (
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>Select Rooms</CardTitle>
                                    <Button type="button" variant="secondary" size="sm" onClick={addRoom}>
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                        </svg>
                                        Add Room
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {data.rooms.map((room, index) => (
                                    <div key={index} className="rounded-xl border border-gray-200 bg-gray-50/50 p-4 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-semibold text-gray-700">Room {index + 1}</h4>
                                            {data.rooms.length > 1 && (
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-red-600 hover:text-red-700"
                                                    onClick={() => removeRoom(index)}
                                                >
                                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                                    </svg>
                                                    Remove
                                                </Button>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div>
                                                <Label htmlFor={`room_type_${index}`} required>Room Type</Label>
                                                <Select
                                                    id={`room_type_${index}`}
                                                    value={room.room_type_id}
                                                    onChange={(e) => updateRoom(index, 'room_type_id', e.target.value)}
                                                >
                                                    <option value="">Select room type</option>
                                                    {roomTypes?.map((type) => (
                                                        <option key={type.id} value={type.id}>{type.name}</option>
                                                    ))}
                                                </Select>
                                                <InputError message={errors[`rooms.${index}.room_type_id`]} />
                                            </div>
                                            <div>
                                                <Label htmlFor={`rate_${index}`} required>Rate per Night</Label>
                                                <Input
                                                    id={`rate_${index}`}
                                                    type="number"
                                                    step="0.01"
                                                    min="0"
                                                    value={room.rate_per_night}
                                                    onChange={(e) => updateRoom(index, 'rate_per_night', e.target.value)}
                                                    placeholder="0.00"
                                                />
                                                <InputError message={errors[`rooms.${index}.rate_per_night`]} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button type="button" variant="secondary" onClick={prevStep}>
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                    </svg>
                                    Back
                                </Button>
                                <div className="flex gap-3">
                                    <Link href={route('bookings.index')}>
                                        <Button type="button" variant="secondary">Cancel</Button>
                                    </Link>
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Creating...' : 'Create Booking'}
                                    </Button>
                                </div>
                            </CardFooter>
                        </Card>
                    )}
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
