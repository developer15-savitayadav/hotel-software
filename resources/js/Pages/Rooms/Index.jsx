import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { useState } from 'react';

export default function Index({ rooms, filters }) {
    const [statusFilter, setStatusFilter] = useState(filters?.status || '');
    const [deleteId, setDeleteId] = useState(null);

    const handleStatusFilter = (status) => {
        setStatusFilter(status);
        router.get(route('rooms.index'), { status }, { preserveState: true });
    };

    const statusColors = {
        available: 'success',
        occupied: 'warning',
        dirty: 'danger',
        reserved: 'info',
        maintenance: 'danger',
    };

    const handleDelete = () => {
        router.delete(route('rooms.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Rooms" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Rooms</h1>
                    <Link href={route('rooms.create')}>
                        <Button>Add Room</Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Rooms</CardTitle>
                            <select
                                value={statusFilter}
                                onChange={(e) => handleStatusFilter(e.target.value)}
                                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            >
                                <option value="">All Status</option>
                                <option value="available">Available</option>
                                <option value="occupied">Occupied</option>
                                <option value="dirty">Dirty</option>
                                <option value="reserved">Reserved</option>
                                <option value="maintenance">Maintenance</option>
                            </select>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="px-4 py-3 font-medium">Room #</th>
                                        <th className="px-4 py-3 font-medium">Type</th>
                                        <th className="px-4 py-3 font-medium">Building</th>
                                        <th className="px-4 py-3 font-medium">Floor</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rooms?.data?.map((room) => (
                                        <tr
                                            key={room.id}
                                            className="border-b hover:bg-gray-50/50 cursor-pointer transition-colors"
                                            onClick={() => router.get(route('rooms.show', room.id))}
                                        >
                                            <td className="px-4 py-3 font-medium">{room.room_number}</td>
                                            <td className="px-4 py-3">{room.roomType?.name}</td>
                                            <td className="px-4 py-3">{room.building?.name}</td>
                                            <td className="px-4 py-3">{room.floor?.name}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant={statusColors[room.status]}>
                                                    {room.status}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center gap-2">
                                                    <Link href={route('rooms.show', room.id)}>
                                                        <Button variant="ghost" size="sm">View</Button>
                                                    </Link>
                                                    <Link href={route('rooms.edit', room.id)}>
                                                        <Button variant="secondary" size="sm">Edit</Button>
                                                    </Link>
                                                    <Button
                                                        variant="danger"
                                                        size="sm"
                                                        onClick={() => setDeleteId(room.id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {(!rooms?.data || rooms.data.length === 0) && (
                                        <tr>
                                            <td colSpan="6" className="px-4 py-12 text-center text-gray-500">
                                                <svg className="mx-auto h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
                                                </svg>
                                                <p className="mt-2">No rooms found.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {rooms?.links && (
                    <div className="mt-4">
                        <Pagination links={rooms.links} />
                    </div>
                )}

                <ConfirmDialog
                    show={deleteId !== null}
                    onClose={() => setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Room"
                    message="Are you sure you want to delete this room? This action cannot be undone."
                />
            </div>
        </AuthenticatedLayout>
    );
}
