import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import Modal from '@/Components/ui/Modal';
import { formatDate, formatDateTime } from '@/lib/utils';

const statusColors = {
    pending: 'bg-yellow-500',
    in_progress: 'bg-blue-500',
    completed: 'bg-green-500',
    inspected: 'bg-purple-500',
};

const statusLabels = {
    pending: 'Pending',
    in_progress: 'In Progress',
    completed: 'Completed',
    inspected: 'Inspected',
};

const priorityColors = {
    low: 'border-l-gray-400',
    medium: 'border-l-blue-500',
    high: 'border-l-amber-500',
    urgent: 'border-l-red-500',
};

export default function HousekeepingDashboard({ statusCounts, priorityCounts, roomsNeedingAttention }) {
    const [showQuickCreate, setShowQuickCreate] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        room_id: '',
        task_type: 'general_cleaning',
        priority: 'medium',
        notes: '',
    });

    const handleQuickCreate = (e) => {
        e.preventDefault();
        post(route('housekeeping.store'), {
            onSuccess: () => {
                reset();
                setShowQuickCreate(false);
            },
        });
    };

    const createTaskForRoom = (room) => {
        setSelectedRoom(room);
        setData('room_id', room.id);
        setShowQuickCreate(true);
    };

    const totalTasks = Object.values(statusCounts || {}).reduce((sum, count) => sum + count, 0);

    return (
        <AuthenticatedLayout>
            <Head title="Housekeeping Dashboard" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Housekeeping Dashboard</h1>
                        <p className="mt-1 text-sm text-gray-600">Overview of cleaning operations</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('housekeeping.index')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                                </svg>
                                All Tasks
                            </Button>
                        </Link>
                        <Button onClick={() => setShowQuickCreate(true)}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Quick Task
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <Card className="relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                        <CardContent className="relative py-5">
                            <p className="text-sm font-medium text-gray-500">Total Tasks</p>
                            <p className="mt-2 text-3xl font-bold text-gray-900">{totalTasks}</p>
                        </CardContent>
                    </Card>
                    {Object.entries(statusCounts || {}).map(([status, count]) => (
                        <Card key={status} className="relative overflow-hidden">
                            <div className={`absolute inset-0 bg-gradient-to-br ${
                                status === 'pending' ? 'from-yellow-500/5 to-transparent' :
                                status === 'in_progress' ? 'from-blue-500/5 to-transparent' :
                                status === 'completed' ? 'from-green-500/5 to-transparent' :
                                'from-purple-500/5 to-transparent'
                            }`} />
                            <CardContent className="relative py-5">
                                <div className="flex items-center gap-3">
                                    <div className={`h-3 w-3 rounded-full ${statusColors[status]}`} />
                                    <p className="text-sm font-medium text-gray-500">{statusLabels[status]}</p>
                                </div>
                                <p className="mt-2 text-3xl font-bold text-gray-900">{count}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Priority Breakdown</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {['urgent', 'high', 'medium', 'low'].map((priority) => {
                                    const count = priorityCounts?.[priority] || 0;
                                    const percentage = totalTasks > 0 ? (count / totalTasks) * 100 : 0;
                                    return (
                                        <div key={priority} className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Badge variant={priority === 'urgent' ? 'danger' : priority === 'high' ? 'warning' : priority === 'medium' ? 'info' : 'default'}>
                                                        {priority.charAt(0).toUpperCase() + priority.slice(1)}
                                                    </Badge>
                                                    <span className="text-sm text-gray-500">{count} tasks</span>
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">{Math.round(percentage)}%</span>
                                            </div>
                                            <div className="h-2 w-full rounded-full bg-gray-100">
                                                <div
                                                    className={`h-2 rounded-full transition-all ${
                                                        priority === 'urgent' ? 'bg-red-500' :
                                                        priority === 'high' ? 'bg-amber-500' :
                                                        priority === 'medium' ? 'bg-blue-500' :
                                                        'bg-gray-400'
                                                    }`}
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Rooms Needing Attention</CardTitle>
                                <Badge variant="danger">{roomsNeedingAttention?.length || 0}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3 max-h-80 overflow-y-auto">
                                {roomsNeedingAttention?.map((room) => (
                                    <div key={room.id} className={`flex items-center justify-between rounded-xl border-l-4 bg-gray-50 p-4 ${priorityColors[room.priority || 'medium']}`}>
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sm font-bold text-gray-700 shadow-sm">
                                                {room.room_number}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">Room {room.room_number}</p>
                                                <p className="text-xs text-gray-500">{room.room_type?.name || 'Standard'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant={room.task_status === 'pending' ? 'warning' : 'info'}>
                                                {room.task_status?.replace(/_/g, ' ') || 'Needs Attention'}
                                            </Badge>
                                            <Button variant="ghost" size="sm" onClick={() => createTaskForRoom(room)}>
                                                + Task
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                {(!roomsNeedingAttention || roomsNeedingAttention.length === 0) && (
                                    <div className="py-8 text-center">
                                        <svg className="mx-auto h-12 w-12 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <p className="mt-2 text-sm text-gray-500">All rooms are in good condition</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Modal show={showQuickCreate} onClose={() => { setShowQuickCreate(false); setSelectedRoom(null); reset(); }} title="Quick Task Creation" maxWidth="md">
                <form onSubmit={handleQuickCreate} className="space-y-4">
                    <div>
                        <Label htmlFor="room_id" required>Room</Label>
                        <Input id="room_id" value={selectedRoom ? `Room ${selectedRoom.room_number} (ID: ${selectedRoom.id})` : ''} readOnly className="bg-gray-50" />
                        <input type="hidden" value={data.room_id} />
                        <InputError message={errors.room_id} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="task_type" required>Task Type</Label>
                            <Select id="task_type" value={data.task_type} onChange={(e) => setData('task_type', e.target.value)}>
                                <option value="general_cleaning">General Cleaning</option>
                                <option value="deep_cleaning">Deep Cleaning</option>
                                <option value="turndown_service">Turndown Service</option>
                                <option value="laundry_pickup">Laundry Pickup</option>
                                <option value="minibar_restock">Minibar Restock</option>
                                <option value="maintenance_check">Maintenance Check</option>
                                <option value="amenity_restock">Amenity Restock</option>
                                <option value="inspection">Inspection</option>
                            </Select>
                            <InputError message={errors.task_type} />
                        </div>
                        <div>
                            <Label htmlFor="priority" required>Priority</Label>
                            <Select id="priority" value={data.priority} onChange={(e) => setData('priority', e.target.value)}>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="urgent">Urgent</option>
                            </Select>
                            <InputError message={errors.priority} />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="notes">Notes</Label>
                        <textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={2} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Quick note..." />
                        <InputError message={errors.notes} />
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button variant="secondary" type="button" onClick={() => { setShowQuickCreate(false); setSelectedRoom(null); reset(); }}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Creating...' : 'Create Task'}</Button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
