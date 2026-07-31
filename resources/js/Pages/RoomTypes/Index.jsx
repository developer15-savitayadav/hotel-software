import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency } from '@/lib/utils';

export default function RoomTypesIndex({ roomTypes }) {
    const [deleteModal, setDeleteModal] = useState({ show: false, roomType: null });

    const handleToggleStatus = (roomType) => {
        router.post(route('room-types.toggle-status', roomType.id));
    };

    const handleDelete = () => {
        if (deleteModal.roomType) {
            router.delete(route('room-types.destroy', deleteModal.roomType.id), {
                onSuccess: () => setDeleteModal({ show: false, roomType: null }),
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Room Types" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Room Types</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage your room categories and configurations</p>
                    </div>
                    <Link href={route('room-types.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add Room Type
                        </Button>
                    </Link>
                </div>

                {roomTypes && roomTypes.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {roomTypes.map((roomType) => (
                            <Card key={roomType.id} className="relative overflow-hidden">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <CardTitle>{roomType.name}</CardTitle>
                                        <Badge variant={roomType.is_active !== false ? 'success' : 'danger'}>
                                            {roomType.is_active !== false ? 'Active' : 'Inactive'}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="rounded-xl bg-gray-50 px-3 py-2 text-center">
                                            <p className="text-xs font-medium text-gray-500">Base Rate</p>
                                            <p className="text-lg font-bold text-gray-900">{formatCurrency(roomType.base_price)}</p>
                                        </div>
                                        <div className="rounded-xl bg-gray-50 px-3 py-2 text-center">
                                            <p className="text-xs font-medium text-gray-500">Max Occupancy</p>
                                            <p className="text-lg font-bold text-gray-900">{roomType.capacity}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-xs font-medium text-gray-500">Bed Count</span>
                                            <p className="text-gray-900 font-semibold">{roomType.bed_count || '-'}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-medium text-gray-500">Size</span>
                                            <p className="text-gray-900 font-semibold">{roomType.room_size ? `${roomType.room_size} sq ft` : '-'}</p>
                                        </div>
                                    </div>
                                    {roomType.bed_type && (
                                        <div>
                                            <span className="text-xs font-medium text-gray-500">Bed Type</span>
                                            <p className="text-sm text-gray-900">{roomType.bed_type}</p>
                                        </div>
                                    )}
                                    {roomType.amenities && (
                                        <div>
                                            <span className="text-xs font-medium text-gray-500">Amenities</span>
                                            <div className="mt-1 flex flex-wrap gap-1">
                                                {(Array.isArray(roomType.amenities)
                                                    ? roomType.amenities
                                                    : roomType.amenities.split(',').map((a) => a.trim())
                                                ).slice(0, 4).map((amenity, idx) => (
                                                    <Badge key={idx} variant="default">{amenity}</Badge>
                                                ))}
                                                {(Array.isArray(roomType.amenities)
                                                    ? roomType.amenities.length
                                                    : roomType.amenities.split(',').length
                                                ) > 4 && (
                                                    <Badge variant="default">+{(
                                                        (Array.isArray(roomType.amenities) ? roomType.amenities.length : roomType.amenities.split(',').length) - 4
                                                    )} more</Badge>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex gap-2 pt-2 border-t border-gray-100">
                                        <Link href={route('room-types.edit', roomType.id)} className="flex-1">
                                            <Button variant="secondary" size="sm" className="w-full">
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                                                </svg>
                                                Edit
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            onClick={() => handleToggleStatus(roomType)}
                                        >
                                            {roomType.is_active !== false ? (
                                                <>
                                                    <svg className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                                                    </svg>
                                                    Deactivate
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    Activate
                                                </>
                                            )}
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-red-600 hover:text-red-700"
                                            onClick={() => setDeleteModal({ show: true, roomType })}
                                        >
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                            </svg>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0H21m-3.75 0H21" />
                            </svg>
                            <p className="mt-3 text-sm text-gray-500">No room types found.</p>
                            <Link href={route('room-types.create')} className="mt-4 inline-block">
                                <Button>Create Room Type</Button>
                            </Link>
                        </CardContent>
                    </Card>
                )}
            </div>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, roomType: null })}
                onConfirm={handleDelete}
                title="Delete Room Type"
                message={`Are you sure you want to delete "${deleteModal.roomType?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
