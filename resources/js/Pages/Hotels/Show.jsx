import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatDate, getStatusBadgeClass, formatCurrency } from '@/lib/utils';
import { useState, useRef } from 'react';

export default function ShowHotel({ hotel, roomCount, staffCount, guestCount, reservationCount }) {
    const [deleteImage, setDeleteImage] = useState({ show: false, image: null });
    const [showManagerForm, setShowManagerForm] = useState(false);
    const fileInputRef = useRef(null);

    const { data: imageData, setData: setImageData, post: postImage, processing: imageProcessing, errors: imageErrors, reset: resetImage } = useForm({
        images: [],
    });

    const { data: managerData, setData: setManagerData, post: postManager, processing: managerProcessing, errors: managerErrors, reset: resetManager } = useForm({
        user_id: '',
    });

    const handleUploadImages = (e) => {
        setImageData('images', Array.from(e.target.files));
    };

    const submitImages = (e) => {
        e.preventDefault();
        postImage(route('hotels.images', hotel.id), {
            onSuccess: () => {
                resetImage();
                if (fileInputRef.current) fileInputRef.current.value = '';
            },
        });
    };

    const handleDeleteImage = () => {
        if (deleteImage.image) {
            router.delete(route('hotels.images.delete', [hotel.id, deleteImage.image.id]), {
                onSuccess: () => setDeleteImage({ show: false, image: null }),
            });
        }
    };

    const submitManager = (e) => {
        e.preventDefault();
        postManager(route('hotels.assign-manager', hotel.id), {
            onSuccess: () => {
                resetManager();
                setShowManagerForm(false);
            },
        });
    };

    const removeManager = (userId) => {
        router.delete(route('hotels.remove-manager', [hotel.id, userId]));
    };

    const stats = [
        { label: 'Rooms', value: roomCount, color: 'bg-blue-500' },
        { label: 'Staff', value: staffCount, color: 'bg-green-500' },
        { label: 'Guests', value: guestCount, color: 'bg-purple-500' },
        { label: 'Reservations', value: reservationCount, color: 'bg-amber-500' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title={hotel.name} />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                        {hotel.logo ? (
                            <img src={hotel.logo} alt="" className="h-14 w-14 rounded-xl object-cover" />
                        ) : (
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-xl">
                                {hotel.name.charAt(0)}
                            </div>
                        )}
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold text-gray-900">{hotel.name}</h1>
                                <Badge variant={getStatusBadgeClass(hotel.status)}>{hotel.status}</Badge>
                                {!hotel.is_active && <Badge variant="danger">Inactive</Badge>}
                            </div>
                            <p className="mt-0.5 text-sm text-gray-500">
                                {[hotel.city, hotel.state, hotel.country].filter(Boolean).join(', ') || 'No location set'}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href={route('hotels.settings', hotel.id)}>
                            <Button variant="secondary" size="sm">Settings</Button>
                        </Link>
                        <Link href={route('hotels.edit', hotel.id)}>
                            <Button size="sm">Edit Hotel</Button>
                        </Link>
                        <Link href={route('hotels.index')}>
                            <Button variant="ghost" size="sm">Back</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((s) => (
                        <Card key={s.label}>
                            <CardContent className="p-5">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center`}>
                                        <span className="text-white font-bold text-sm">{s.value}</span>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">{s.label}</p>
                                        <p className="text-xl font-bold text-gray-900">{s.value}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center gap-3">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                </svg>
                                <div>
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="text-sm font-medium text-gray-900">{hotel.contact_email || '-'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                                <div>
                                    <p className="text-xs text-gray-500">Phone</p>
                                    <p className="text-sm font-medium text-gray-900">{hotel.contact_phone || '-'}</p>
                                </div>
                            </div>
                            {hotel.website && (
                                <div className="flex items-center gap-3">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                                    </svg>
                                    <div>
                                        <p className="text-xs text-gray-500">Website</p>
                                        <a href={hotel.website} target="_blank" rel="noreferrer" className="text-sm font-medium text-primary hover:underline">{hotel.website}</a>
                                    </div>
                                </div>
                            )}
                            <div className="flex items-center gap-3">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                                <div>
                                    <p className="text-xs text-gray-500">Address</p>
                                    <p className="text-sm font-medium text-gray-900">
                                        {[hotel.address_line_1, hotel.address_line_2, hotel.city, hotel.state, hotel.country, hotel.zip_code].filter(Boolean).join(', ') || '-'}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Billing & Tax</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Currency</span>
                                <span className="text-sm font-medium text-gray-900">{hotel.currency}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Timezone</span>
                                <span className="text-sm font-medium text-gray-900">{hotel.timezone}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Tax Rate</span>
                                <span className="text-sm font-medium text-gray-900">{hotel.tax_rate}%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Tax Name</span>
                                <span className="text-sm font-medium text-gray-900">{hotel.tax_name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Service Charge</span>
                                <span className="text-sm font-medium text-gray-900">{hotel.service_charge_rate}%</span>
                            </div>
                            {hotel.resortGroup && (
                                <div className="flex justify-between border-t border-gray-100 pt-3">
                                    <span className="text-sm text-gray-500">Resort Group</span>
                                    <span className="text-sm font-medium text-gray-900">{hotel.resortGroup.name}</span>
                                </div>
                            )}
                            {hotel.creator && (
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Created By</span>
                                    <span className="text-sm font-medium text-gray-900">{hotel.creator.name}</span>
                                </div>
                            )}
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Created</span>
                                <span className="text-sm font-medium text-gray-900">{formatDate(hotel.created_at)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Buildings</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {hotel.buildings?.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {hotel.buildings.map((building) => (
                                    <div key={building.id} className="rounded-lg border border-gray-200 p-4 hover:border-primary/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                                                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{building.name}</p>
                                                <p className="text-xs text-gray-500">{building.description || 'No description'}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 py-4 text-center">No buildings added yet.</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Recent Rooms</CardTitle>
                            <span className="text-sm text-gray-500">{roomCount} total</span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {hotel.rooms?.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Floor</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {hotel.rooms.slice(0, 10).map((room) => (
                                            <tr key={room.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 text-sm font-medium text-gray-900">{room.room_number}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500">{room.roomType?.name || '-'}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500">{room.floor?.name || '-'}</td>
                                                <td className="px-4 py-3">
                                                    <Badge variant={getStatusBadgeClass(room.status)}>{room.status}</Badge>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 py-4 text-center">No rooms added yet.</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Managers</CardTitle>
                            <Button size="sm" variant="secondary" onClick={() => setShowManagerForm(!showManagerForm)}>
                                {showManagerForm ? 'Cancel' : '+ Add Manager'}
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {showManagerForm && (
                            <form onSubmit={submitManager} className="mb-4 flex gap-3 items-end">
                                <div className="flex-1">
                                    <Label htmlFor="user_id">User ID</Label>
                                    <Input id="user_id" type="number" value={managerData.user_id} onChange={(e) => setManagerData('user_id', e.target.value)} placeholder="Enter user ID" />
                                    <InputError message={managerErrors.user_id} />
                                </div>
                                <Button type="submit" size="sm" disabled={managerProcessing}>{managerProcessing ? 'Assigning...' : 'Assign'}</Button>
                            </form>
                        )}
                        {hotel.users?.length > 0 ? (
                            <div className="space-y-2">
                                {hotel.users.map((user) => (
                                    <div key={user.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
                                                {user.name?.charAt(0) || '?'}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant={user.pivot?.is_primary ? 'success' : 'default'}>
                                                {user.pivot?.is_primary ? 'Primary' : 'Manager'}
                                            </Badge>
                                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => removeManager(user.id)}>
                                                Remove
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 py-4 text-center">No managers assigned.</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Images</CardTitle>
                            <form onSubmit={submitImages} className="flex items-center gap-2">
                                <input ref={fileInputRef} type="file" multiple accept="image/*" onChange={handleUploadImages} className="text-sm text-gray-500 file:mr-3 file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-white hover:file:bg-primary/90" />
                                <Button type="submit" size="sm" disabled={imageProcessing || !imageData.images.length}>
                                    {imageProcessing ? 'Uploading...' : 'Upload'}
                                </Button>
                            </form>
                        </div>
                        <InputError message={imageErrors.images} />
                    </CardHeader>
                    <CardContent>
                        {hotel.images?.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                {hotel.images.map((image) => (
                                    <div key={image.id} className="relative group">
                                        <img src={`/storage/${image.path}`} alt={image.original_name} className="w-full h-32 rounded-lg object-cover" />
                                        <button
                                            onClick={() => setDeleteImage({ show: true, image })}
                                            className="absolute top-2 right-2 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 py-4 text-center">No images uploaded.</p>
                        )}
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                show={deleteImage.show}
                onClose={() => setDeleteImage({ show: false, image: null })}
                onConfirm={handleDeleteImage}
                title="Delete Image"
                message="Are you sure you want to delete this image? This action cannot be undone."
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
