import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatDate } from '@/lib/utils';
import { useState } from 'react';

export default function Attendance({ attendances, staffList }) {
    const [showForm, setShowForm] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        staff_id: '',
        date: '',
        check_in: '',
        check_out: '',
        status: 'present',
        notes: '',
    });

    const statusColors = {
        present: 'success',
        absent: 'danger',
        late: 'warning',
        half_day: 'info',
        leave: 'purple',
    };

    const bulkForm = useForm({
        staff_ids: [],
        date: new Date().toISOString().split('T')[0],
        status: 'present',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('attendance.store'), {
            onSuccess: () => {
                reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = () => {
        router.delete(route('attendance.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    const handleBulkSubmit = (e) => {
        e.preventDefault();
        bulkForm.post(route('attendance.bulk'), {
            onSuccess: () => bulkForm.reset('staff_ids'),
        });
    };

    const toggleStaffId = (id) => {
        const current = bulkForm.data.staff_ids;
        if (current.includes(id)) {
            bulkForm.setData('staff_ids', current.filter((sid) => sid !== id));
        } else {
            bulkForm.setData('staff_ids', [...current, id]);
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Staff Attendance" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Staff Attendance</h1>
                    <div className="flex gap-2">
                        <Button variant="secondary" onClick={() => setShowForm(!showForm)}>
                            {showForm ? 'Cancel' : 'Add Attendance'}
                        </Button>
                    </div>
                </div>

                {showForm && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Mark Attendance</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                                    <div>
                                        <Label htmlFor="staff_id">Staff Member *</Label>
                                        <Select
                                            id="staff_id"
                                            value={data.staff_id}
                                            onChange={(e) => setData('staff_id', e.target.value)}
                                        >
                                            <option value="">Select Staff</option>
                                            {staffList.map((s) => (
                                                <option key={s.id} value={s.id}>
                                                    {s.first_name} {s.last_name}
                                                </option>
                                            ))}
                                        </Select>
                                        <InputError message={errors.staff_id} />
                                    </div>

                                    <div>
                                        <Label htmlFor="date">Date *</Label>
                                        <Input
                                            id="date"
                                            type="date"
                                            value={data.date}
                                            onChange={(e) => setData('date', e.target.value)}
                                        />
                                        <InputError message={errors.date} />
                                    </div>

                                    <div>
                                        <Label htmlFor="check_in">Check In</Label>
                                        <Input
                                            id="check_in"
                                            type="time"
                                            value={data.check_in}
                                            onChange={(e) => setData('check_in', e.target.value)}
                                        />
                                        <InputError message={errors.check_in} />
                                    </div>

                                    <div>
                                        <Label htmlFor="check_out">Check Out</Label>
                                        <Input
                                            id="check_out"
                                            type="time"
                                            value={data.check_out}
                                            onChange={(e) => setData('check_out', e.target.value)}
                                        />
                                        <InputError message={errors.check_out} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div>
                                        <Label htmlFor="status">Status *</Label>
                                        <Select
                                            id="status"
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                        >
                                            <option value="present">Present</option>
                                            <option value="absent">Absent</option>
                                            <option value="late">Late</option>
                                            <option value="half_day">Half Day</option>
                                            <option value="leave">Leave</option>
                                        </Select>
                                        <InputError message={errors.status} />
                                    </div>

                                    <div>
                                        <Label htmlFor="notes">Notes</Label>
                                        <Input
                                            id="notes"
                                            value={data.notes}
                                            onChange={(e) => setData('notes', e.target.value)}
                                        />
                                        <InputError message={errors.notes} />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Saving...' : 'Save Attendance'}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <Card>
                    <CardHeader>
                        <CardTitle>Bulk Mark Attendance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleBulkSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                <div>
                                    <Label htmlFor="bulk_date">Date *</Label>
                                    <Input
                                        id="bulk_date"
                                        type="date"
                                        value={bulkForm.data.date}
                                        onChange={(e) => bulkForm.setData('date', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="bulk_status">Status *</Label>
                                    <Select
                                        id="bulk_status"
                                        value={bulkForm.data.status}
                                        onChange={(e) => bulkForm.setData('status', e.target.value)}
                                    >
                                        <option value="present">Present</option>
                                        <option value="absent">Absent</option>
                                        <option value="late">Late</option>
                                        <option value="half_day">Half Day</option>
                                        <option value="leave">Leave</option>
                                    </Select>
                                </div>
                                <div className="flex items-end">
                                    <Button type="submit" disabled={bulkForm.processing}>
                                        {bulkForm.processing ? 'Saving...' : 'Mark Selected'}
                                    </Button>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {staffList.map((s) => (
                                    <label
                                        key={s.id}
                                        className={`cursor-pointer rounded-md border px-3 py-2 text-sm transition ${
                                            bulkForm.data.staff_ids.includes(s.id)
                                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                                : 'border-gray-200 hover:bg-gray-50'
                                        }`}
                                    >
                                        <input
                                            type="checkbox"
                                            className="mr-2"
                                            checked={bulkForm.data.staff_ids.includes(s.id)}
                                            onChange={() => toggleStaffId(s.id)}
                                        />
                                        {s.first_name} {s.last_name}
                                    </label>
                                ))}
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Attendance Records</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="px-4 py-3 font-medium">Staff Name</th>
                                        <th className="px-4 py-3 font-medium">Date</th>
                                        <th className="px-4 py-3 font-medium">Check In</th>
                                        <th className="px-4 py-3 font-medium">Check Out</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {attendances.data.map((a) => (
                                        <tr key={a.id} className="border-b">
                                            <td className="px-4 py-3">
                                                {a.staff?.first_name} {a.staff?.last_name}
                                            </td>
                                            <td className="px-4 py-3">{formatDate(a.date)}</td>
                                            <td className="px-4 py-3">{a.check_in || '—'}</td>
                                            <td className="px-4 py-3">{a.check_out || '—'}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant={statusColors[a.status]}>{a.status}</Badge>
                                            </td>
                                            <td className="px-4 py-3">
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => setDeleteId(a.id)}
                                                >
                                                    Delete
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                    {attendances.data.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                                                No attendance records found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {attendances.links && <Pagination links={attendances.links} />}

                <ConfirmDialog
                    open={deleteId !== null}
                    onClose={() => setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Attendance Record"
                    description="Are you sure you want to delete this attendance record?"
                />
            </div>
        </AuthenticatedLayout>
    );
}
