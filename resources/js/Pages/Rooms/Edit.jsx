import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function Edit({ room, roomTypes, buildings, floors }) {
    const { data, setData, put, processing, errors } = useForm({
        building_id: room.building_id || '',
        floor_id: room.floor_id || '',
        room_type_id: room.room_type_id || '',
        room_number: room.room_number || '',
        status: room.status || 'available',
        view_type: room.view_type || '',
        has_balcony: room.has_balcony || false,
        is_accessible: room.is_accessible || false,
        is_smoking: room.is_smoking || false,
        facilities: room.facilities || '',
        notes: room.notes || '',
        is_active: room.is_active ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('rooms.update', room.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Room ${room.room_number}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Edit Room {room.room_number}</h1>
                    <Link href={route('rooms.index')}>
                        <Button variant="secondary">Back to Rooms</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Room Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div>
                                    <Label htmlFor="building_id">Building</Label>
                                    <Select
                                        id="building_id"
                                        value={data.building_id}
                                        onChange={(e) => setData('building_id', e.target.value)}
                                    >
                                        <option value="">Select Building</option>
                                        {buildings.map((b) => (
                                            <option key={b.id} value={b.id}>{b.name}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.building_id} />
                                </div>

                                <div>
                                    <Label htmlFor="floor_id">Floor</Label>
                                    <Select
                                        id="floor_id"
                                        value={data.floor_id}
                                        onChange={(e) => setData('floor_id', e.target.value)}
                                    >
                                        <option value="">Select Floor</option>
                                        {floors.map((f) => (
                                            <option key={f.id} value={f.id}>{f.name}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.floor_id} />
                                </div>

                                <div>
                                    <Label htmlFor="room_type_id">Room Type *</Label>
                                    <Select
                                        id="room_type_id"
                                        value={data.room_type_id}
                                        onChange={(e) => setData('room_type_id', e.target.value)}
                                    >
                                        <option value="">Select Room Type</option>
                                        {roomTypes.map((rt) => (
                                            <option key={rt.id} value={rt.id}>{rt.name}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.room_type_id} />
                                </div>

                                <div>
                                    <Label htmlFor="room_number">Room Number *</Label>
                                    <Input
                                        id="room_number"
                                        value={data.room_number}
                                        onChange={(e) => setData('room_number', e.target.value)}
                                    />
                                    <InputError message={errors.room_number} />
                                </div>

                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <Select
                                        id="status"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                    >
                                        <option value="available">Available</option>
                                        <option value="dirty">Dirty</option>
                                        <option value="clean">Clean</option>
                                        <option value="maintenance">Maintenance</option>
                                        <option value="out-of-service">Out of Service</option>
                                    </Select>
                                    <InputError message={errors.status} />
                                </div>

                                <div>
                                    <Label htmlFor="view_type">View Type</Label>
                                    <Select
                                        id="view_type"
                                        value={data.view_type}
                                        onChange={(e) => setData('view_type', e.target.value)}
                                    >
                                        <option value="">Select View</option>
                                        <option value="garden">Garden</option>
                                        <option value="pool">Pool</option>
                                        <option value="city">City</option>
                                        <option value="mountain">Mountain</option>
                                        <option value="ocean">Ocean</option>
                                    </Select>
                                    <InputError message={errors.view_type} />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-6">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.has_balcony}
                                        onChange={(e) => setData('has_balcony', e.target.checked)}
                                        className="rounded border-gray-300"
                                    />
                                    <span className="text-sm">Has Balcony</span>
                                </label>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.is_accessible}
                                        onChange={(e) => setData('is_accessible', e.target.checked)}
                                        className="rounded border-gray-300"
                                    />
                                    <span className="text-sm">Accessible</span>
                                </label>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.is_smoking}
                                        onChange={(e) => setData('is_smoking', e.target.checked)}
                                        className="rounded border-gray-300"
                                    />
                                    <span className="text-sm">Smoking Allowed</span>
                                </label>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="rounded border-gray-300"
                                    />
                                    <span className="text-sm">Active</span>
                                </label>
                            </div>

                            <div>
                                <Label htmlFor="facilities">Facilities</Label>
                                <Input
                                    id="facilities"
                                    value={data.facilities}
                                    onChange={(e) => setData('facilities', e.target.value)}
                                    placeholder="e.g. Mini bar, TV, WiFi"
                                />
                                <InputError message={errors.facilities} />
                            </div>

                            <div>
                                <Label htmlFor="notes">Notes</Label>
                                <textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                                    placeholder="Additional notes..."
                                />
                                <InputError message={errors.notes} />
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Link href={route('rooms.index')}>
                                <Button type="button" variant="secondary">Cancel</Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Updating...' : 'Update Room'}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
