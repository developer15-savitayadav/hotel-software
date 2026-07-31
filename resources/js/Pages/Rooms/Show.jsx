import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import { formatDate } from '@/lib/utils';

export default function Show({ room }) {
    const { data, setData, post, processing, errors } = useForm({
        status: room.status,
    });

    const statusColors = {
        available: 'success',
        occupied: 'warning',
        dirty: 'danger',
        clean: 'info',
        maintenance: 'danger',
    };

    const handleStatusUpdate = (e) => {
        e.preventDefault();
        post(route('rooms.update-status', room.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Room ${room.room_number}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Room {room.room_number}</h1>
                    <div className="flex gap-2">
                        <Link href={route('rooms.edit', room.id)}>
                            <Button variant="secondary">Edit Room</Button>
                        </Link>
                        <Link href={route('rooms.index')}>
                            <Button variant="ghost">Back to Rooms</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Room Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500">Room Number</p>
                                    <p className="font-medium">{room.room_number}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Type</p>
                                    <p className="font-medium">{room.roomType?.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Status</p>
                                    <Badge variant={statusColors[room.status]}>{room.status}</Badge>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Building</p>
                                    <p className="font-medium">{room.building?.name || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Floor</p>
                                    <p className="font-medium">{room.floor?.name || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">View Type</p>
                                    <p className="font-medium">{room.view_type || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Has Balcony</p>
                                    <p className="font-medium">{room.has_balcony ? 'Yes' : 'No'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Accessible</p>
                                    <p className="font-medium">{room.is_accessible ? 'Yes' : 'No'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Smoking</p>
                                    <p className="font-medium">{room.is_smoking ? 'Yes' : 'No'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Active</p>
                                    <Badge variant={room.is_active ? 'success' : 'secondary'}>
                                        {room.is_active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </div>
                            </div>
                            {room.facilities && (
                                <div>
                                    <p className="text-sm text-gray-500">Facilities</p>
                                    <p className="font-medium">{room.facilities}</p>
                                </div>
                            )}
                            {room.notes && (
                                <div>
                                    <p className="text-sm text-gray-500">Notes</p>
                                    <p className="font-medium">{room.notes}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Status Update</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleStatusUpdate} className="flex items-end gap-4">
                                    <div className="flex-1">
                                        <Select
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                        >
                                            <option value="available">Available</option>
                                            <option value="occupied">Occupied</option>
                                            <option value="dirty">Dirty</option>
                                            <option value="clean">Clean</option>
                                            <option value="maintenance">Maintenance</option>
                                        </Select>
                                        <InputError message={errors.status} />
                                    </div>
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Updating...' : 'Update'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {room.beds && room.beds.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Beds</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        {room.beds.map((bed) => (
                                            <div key={bed.id} className="flex items-center justify-between rounded-md border p-3">
                                                <div>
                                                    <p className="font-medium">{bed.bed_type?.name || bed.type}</p>
                                                    <p className="text-sm text-gray-500">Status: {bed.status}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

                {room.images && room.images.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Images</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                                {room.images.map((image) => (
                                    <div key={image.id} className="overflow-hidden rounded-lg border">
                                        <img
                                            src={image.url}
                                            alt={image.alt || `Room ${room.room_number}`}
                                            className="h-40 w-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
