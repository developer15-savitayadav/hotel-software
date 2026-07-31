import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import Modal from '@/Components/ui/Modal';
import { formatDateTime, getStatusBadgeClass } from '@/lib/utils';

const priorityConfig = {
    low: { variant: 'default', label: 'Low' },
    medium: { variant: 'info', label: 'Medium' },
    high: { variant: 'warning', label: 'High' },
    urgent: { variant: 'danger', label: 'Urgent' },
};

const statusConfig = {
    pending: { variant: 'warning', label: 'Pending' },
    in_progress: { variant: 'info', label: 'In Progress' },
    completed: { variant: 'success', label: 'Completed' },
    inspected: { variant: 'purple', label: 'Inspected' },
};

const taskTypes = [
    'general_cleaning',
    'deep_cleaning',
    'turndown_service',
    'laundry_pickup',
    'minibar_restock',
    'maintenance_check',
    'amenity_restock',
    'inspection',
];

export default function HousekeepingIndex({ tasks, staff, rooms }) {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState({ show: false, task: null });
    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');

    const { data, setData, post, processing, errors, reset } = useForm({
        room_id: '',
        staff_id: '',
        task_type: 'general_cleaning',
        priority: 'medium',
        status: 'pending',
        notes: '',
        scheduled_at: '',
    });

    const handleCreate = (e) => {
        e.preventDefault();
        post(route('housekeeping.store'), {
            onSuccess: () => {
                reset();
                setShowCreateModal(false);
            },
        });
    };

    const handleDelete = () => {
        if (deleteModal.task) {
            router.delete(route('housekeeping.destroy', deleteModal.task.id), {
                onSuccess: () => setDeleteModal({ show: false, task: null }),
            });
        }
    };

    const updateStatus = (task, newStatus) => {
        router.put(route('housekeeping.update', task.id), { status: newStatus }, { preserveState: true });
    };

    const filteredTasks = tasks?.data?.filter((task) => {
        if (statusFilter !== 'all' && task.status !== statusFilter) return false;
        if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
        return true;
    });

    return (
        <AuthenticatedLayout>
            <Head title="Housekeeping" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Housekeeping</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage room cleaning tasks and schedules</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('housekeeping.dashboard')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                                </svg>
                                Dashboard
                            </Button>
                        </Link>
                        <Button onClick={() => setShowCreateModal(true)}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add Task
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    {Object.entries(statusConfig).map(([key, config]) => (
                        <Card key={key} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter(key)}>
                            <CardContent className="flex items-center gap-4 py-4">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                    statusFilter === key ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'
                                }`}>
                                    <span className="text-lg font-bold">{tasks?.data?.filter(t => t.status === key).length || 0}</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{config.label}</p>
                                    <p className="text-xs text-gray-500">tasks</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>Tasks</CardTitle>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-40">
                                    <option value="all">All Status</option>
                                    {Object.entries(statusConfig).map(([key, config]) => (
                                        <option key={key} value={key}>{config.label}</option>
                                    ))}
                                </Select>
                                <Select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="w-40">
                                    <option value="all">All Priority</option>
                                    {Object.entries(priorityConfig).map(([key, config]) => (
                                        <option key={key} value={key}>{config.label}</option>
                                    ))}
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Task Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned To</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Scheduled</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredTasks?.map((task) => (
                                        <tr key={task.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900">{task.room?.room_number || '-'}</div>
                                                <div className="text-xs text-gray-500">{task.room?.room_type?.name || ''}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm text-gray-900 capitalize">{task.task_type?.replace(/_/g, ' ')}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-900">{task.staff?.name || 'Unassigned'}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={priorityConfig[task.priority]?.variant || 'default'}>
                                                    {priorityConfig[task.priority]?.label || task.priority}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={statusConfig[task.status]?.variant || 'default'}>
                                                    {statusConfig[task.status]?.label || task.status}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {formatDateTime(task.scheduled_at)}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    {task.status === 'pending' && (
                                                        <Button variant="ghost" size="sm" onClick={() => updateStatus(task, 'in_progress')}>
                                                            Start
                                                        </Button>
                                                    )}
                                                    {task.status === 'in_progress' && (
                                                        <Button variant="ghost" size="sm" onClick={() => updateStatus(task, 'completed')}>
                                                            Complete
                                                        </Button>
                                                    )}
                                                    {task.status === 'completed' && (
                                                        <Button variant="ghost" size="sm" className="text-purple-600" onClick={() => updateStatus(task, 'inspected')}>
                                                            Inspect
                                                        </Button>
                                                    )}
                                                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setDeleteModal({ show: true, task })}>
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!filteredTasks || filteredTasks.length === 0) && (
                                <div className="py-12 text-center">
                                    <p className="text-sm text-gray-500">No tasks found.</p>
                                </div>
                            )}
                        </div>
                        {tasks?.links && (
                            <div className="mt-4">
                                <Pagination links={tasks.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Modal show={showCreateModal} onClose={() => { setShowCreateModal(false); reset(); }} title="Create Housekeeping Task" maxWidth="lg">
                <form onSubmit={handleCreate} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <Label htmlFor="room_id" required>Room</Label>
                            <Select id="room_id" value={data.room_id} onChange={(e) => setData('room_id', e.target.value)} error={errors.room_id}>
                                <option value="">Select Room</option>
                                {rooms?.map((room) => (
                                    <option key={room.id} value={room.id}>Room {room.room_number}</option>
                                ))}
                            </Select>
                            <InputError message={errors.room_id} />
                        </div>
                        <div>
                            <Label htmlFor="staff_id">Assign To</Label>
                            <Select id="staff_id" value={data.staff_id} onChange={(e) => setData('staff_id', e.target.value)} error={errors.staff_id}>
                                <option value="">Select Staff</option>
                                {staff?.map((s) => (
                                    <option key={s.id} value={s.id}>{s.name}</option>
                                ))}
                            </Select>
                            <InputError message={errors.staff_id} />
                        </div>
                        <div>
                            <Label htmlFor="task_type" required>Task Type</Label>
                            <Select id="task_type" value={data.task_type} onChange={(e) => setData('task_type', e.target.value)}>
                                {taskTypes.map((type) => (
                                    <option key={type} value={type}>{type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
                                ))}
                            </Select>
                            <InputError message={errors.task_type} />
                        </div>
                        <div>
                            <Label htmlFor="priority" required>Priority</Label>
                            <Select id="priority" value={data.priority} onChange={(e) => setData('priority', e.target.value)}>
                                {Object.entries(priorityConfig).map(([key, config]) => (
                                    <option key={key} value={key}>{config.label}</option>
                                ))}
                            </Select>
                            <InputError message={errors.priority} />
                        </div>
                        <div>
                            <Label htmlFor="scheduled_at">Scheduled At</Label>
                            <Input id="scheduled_at" type="datetime-local" value={data.scheduled_at} onChange={(e) => setData('scheduled_at', e.target.value)} />
                            <InputError message={errors.scheduled_at} />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="notes">Notes</Label>
                        <textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Additional notes..." />
                        <InputError message={errors.notes} />
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button variant="secondary" type="button" onClick={() => { setShowCreateModal(false); reset(); }}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Creating...' : 'Create Task'}</Button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, task: null })}
                onConfirm={handleDelete}
                title="Delete Task"
                message="Are you sure you want to delete this housekeeping task? This action cannot be undone."
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
