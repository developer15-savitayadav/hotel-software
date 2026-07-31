import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import Modal from '@/Components/ui/Modal';
import { formatCurrency } from '@/lib/utils';

export default function Halls({ halls }) {
    const [deleteModal, setDeleteModal] = useState({ show: false, hall: null });
    const [editModal, setEditModal] = useState({ show: false, hall: null });
    const [addModal, setAddModal] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        capacity: '',
        price_per_hour: '',
        description: '',
        status: 'active',
    });

    const openAddModal = () => {
        reset();
        setAddModal(true);
    };

    const openEditModal = (hall) => {
        setData({
            name: hall.name,
            capacity: hall.capacity,
            price_per_hour: hall.price_per_hour,
            description: hall.description || '',
            status: hall.status || 'active',
        });
        setEditModal({ show: true, hall });
    };

    const handleAdd = (e) => {
        e.preventDefault();
        post(route('banquet.halls.store'), {
            onSuccess: () => { setAddModal(false); reset(); },
        });
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        put(route('banquet.halls.update', editModal.hall.id), {
            onSuccess: () => { setEditModal({ show: false, hall: null }); reset(); },
        });
    };

    const handleDelete = () => {
        if (deleteModal.hall) {
            router.delete(route('banquet.halls.destroy', deleteModal.hall.id), {
                onSuccess: () => setDeleteModal({ show: false, hall: null }),
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Banquet Halls" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Banquet Halls</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage your banquet venues and event spaces</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('banquet.bookings')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                                Bookings
                            </Button>
                        </Link>
                        <Link href={route('banquet.calendar')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                                Calendar
                            </Button>
                        </Link>
                        <Button onClick={openAddModal}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add Hall
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {halls?.map((hall) => (
                        <Card key={hall.id} className="relative overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-purple-600" />
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">{hall.name}</h3>
                                        <Badge variant={hall.status === 'active' ? 'success' : 'danger'} className="mt-1">
                                            {hall.status || 'Active'}
                                        </Badge>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-primary">{formatCurrency(hall.price_per_hour)}</p>
                                        <p className="text-xs text-gray-500">per hour</p>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-4">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                        </svg>
                                        Capacity: <span className="font-medium">{hall.capacity} guests</span>
                                    </div>
                                    {hall.description && (
                                        <p className="text-sm text-gray-500 line-clamp-2">{hall.description}</p>
                                    )}
                                </div>

                                <div className="flex gap-2 pt-2 border-t border-gray-100">
                                    <Button variant="secondary" size="sm" onClick={() => openEditModal(hall)} className="flex-1">
                                        Edit
                                    </Button>
                                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setDeleteModal({ show: true, hall })}>
                                        Delete
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {(!halls || halls.length === 0) && (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008v-.008z" />
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No banquet halls</h3>
                            <p className="mt-1 text-sm text-gray-500">Get started by adding your first banquet hall.</p>
                            <div className="mt-4">
                                <Button onClick={openAddModal}>Add Hall</Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <Modal show={addModal} onClose={() => setAddModal(false)} title="Add New Hall" maxWidth="lg">
                <form onSubmit={handleAdd} className="space-y-4">
                    <div>
                        <Label htmlFor="add-name" required>Hall Name</Label>
                        <Input id="add-name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="e.g. Grand Ballroom" />
                        <InputError message={errors.name} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="add-capacity" required>Capacity</Label>
                            <Input id="add-capacity" type="number" value={data.capacity} onChange={(e) => setData('capacity', e.target.value)} placeholder="Max guests" />
                            <InputError message={errors.capacity} />
                        </div>
                        <div>
                            <Label htmlFor="add-price_per_hour" required>Price per Hour</Label>
                            <Input id="add-price_per_hour" type="number" step="0.01" value={data.price_per_hour} onChange={(e) => setData('price_per_hour', e.target.value)} placeholder="0.00" />
                            <InputError message={errors.price_per_hour} />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="add-description">Description</Label>
                        <textarea id="add-description" value={data.description} onChange={(e) => setData('description', e.target.value)} rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Describe the hall amenities and features" />
                        <InputError message={errors.description} />
                    </div>
                    <div>
                        <Label htmlFor="add-status">Status</Label>
                        <select id="add-status" value={data.status} onChange={(e) => setData('status', e.target.value)} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                        <InputError message={errors.status} />
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button type="button" variant="secondary" onClick={() => setAddModal(false)}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Creating...' : 'Create Hall'}</Button>
                    </div>
                </form>
            </Modal>

            <Modal show={editModal.show} onClose={() => setEditModal({ show: false, hall: null })} title="Edit Hall" maxWidth="lg">
                <form onSubmit={handleUpdate} className="space-y-4">
                    <div>
                        <Label htmlFor="edit-name" required>Hall Name</Label>
                        <Input id="edit-name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="e.g. Grand Ballroom" />
                        <InputError message={errors.name} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="edit-capacity" required>Capacity</Label>
                            <Input id="edit-capacity" type="number" value={data.capacity} onChange={(e) => setData('capacity', e.target.value)} placeholder="Max guests" />
                            <InputError message={errors.capacity} />
                        </div>
                        <div>
                            <Label htmlFor="edit-price_per_hour" required>Price per Hour</Label>
                            <Input id="edit-price_per_hour" type="number" step="0.01" value={data.price_per_hour} onChange={(e) => setData('price_per_hour', e.target.value)} placeholder="0.00" />
                            <InputError message={errors.price_per_hour} />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="edit-description">Description</Label>
                        <textarea id="edit-description" value={data.description} onChange={(e) => setData('description', e.target.value)} rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Describe the hall amenities and features" />
                        <InputError message={errors.description} />
                    </div>
                    <div>
                        <Label htmlFor="edit-status">Status</Label>
                        <select id="edit-status" value={data.status} onChange={(e) => setData('status', e.target.value)} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                        <InputError message={errors.status} />
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button type="button" variant="secondary" onClick={() => setEditModal({ show: false, hall: null })}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Updating...' : 'Update Hall'}</Button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, hall: null })}
                onConfirm={handleDelete}
                title="Delete Hall"
                message={`Are you sure you want to delete "${deleteModal.hall?.name}"? This will also remove all associated bookings. This action cannot be undone.`}
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
