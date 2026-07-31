import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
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

export default function Leaves({ leaves, staffList }) {
    const [showForm, setShowForm] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        staff_id: '',
        type: 'casual',
        start_date: '',
        end_date: '',
        reason: '',
    });

    const leaveStatusColors = {
        approved: 'success',
        rejected: 'danger',
        pending: 'warning',
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('leaves.store'), {
            onSuccess: () => {
                reset();
                setShowForm(false);
            },
        });
    };

    const handleApprove = (id) => {
        router.post(route('leaves.approve', id));
    };

    const handleReject = (id) => {
        router.post(route('leaves.reject', id));
    };

    const handleDelete = () => {
        router.delete(route('leaves.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Staff Leaves" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Staff Leaves</h1>
                    <Button onClick={() => setShowForm(!showForm)}>
                        {showForm ? 'Cancel' : 'Apply Leave'}
                    </Button>
                </div>

                {showForm && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Apply for Leave</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
                                        <Label htmlFor="type">Leave Type *</Label>
                                        <Select
                                            id="type"
                                            value={data.type}
                                            onChange={(e) => setData('type', e.target.value)}
                                        >
                                            <option value="casual">Casual</option>
                                            <option value="sick">Sick</option>
                                            <option value="earned">Earned</option>
                                            <option value="unpaid">Unpaid</option>
                                            <option value="maternity">Maternity</option>
                                            <option value="paternity">Paternity</option>
                                        </Select>
                                        <InputError message={errors.type} />
                                    </div>

                                    <div>
                                        <Label htmlFor="start_date">Start Date *</Label>
                                        <Input
                                            id="start_date"
                                            type="date"
                                            value={data.start_date}
                                            onChange={(e) => setData('start_date', e.target.value)}
                                        />
                                        <InputError message={errors.start_date} />
                                    </div>

                                    <div>
                                        <Label htmlFor="end_date">End Date *</Label>
                                        <Input
                                            id="end_date"
                                            type="date"
                                            value={data.end_date}
                                            onChange={(e) => setData('end_date', e.target.value)}
                                        />
                                        <InputError message={errors.end_date} />
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="reason">Reason</Label>
                                    <textarea
                                        id="reason"
                                        value={data.reason}
                                        onChange={(e) => setData('reason', e.target.value)}
                                        rows={3}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                                        placeholder="Reason for leave..."
                                    />
                                    <InputError message={errors.reason} />
                                </div>

                                <div className="flex justify-end">
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Submitting...' : 'Submit Leave'}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <Card>
                    <CardHeader>
                        <CardTitle>Leave Records</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="px-4 py-3 font-medium">Staff</th>
                                        <th className="px-4 py-3 font-medium">Type</th>
                                        <th className="px-4 py-3 font-medium">Start</th>
                                        <th className="px-4 py-3 font-medium">End</th>
                                        <th className="px-4 py-3 font-medium">Days</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Reason</th>
                                        <th className="px-4 py-3 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {leaves.data.map((leave) => (
                                        <tr key={leave.id} className="border-b">
                                            <td className="px-4 py-3">
                                                {leave.staff?.first_name} {leave.staff?.last_name}
                                            </td>
                                            <td className="px-4 py-3 capitalize">{leave.type}</td>
                                            <td className="px-4 py-3">{formatDate(leave.start_date)}</td>
                                            <td className="px-4 py-3">{formatDate(leave.end_date)}</td>
                                            <td className="px-4 py-3">{leave.days}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant={leaveStatusColors[leave.status]}>
                                                    {leave.status}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3">
                                                <p className="max-w-[200px] truncate" title={leave.reason}>
                                                    {leave.reason || '\u2014'}
                                                </p>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    {leave.status === 'pending' && (
                                                        <>
                                                            <Button
                                                                variant="success"
                                                                size="sm"
                                                                onClick={() => handleApprove(leave.id)}
                                                            >
                                                                Approve
                                                            </Button>
                                                            <Button
                                                                variant="danger"
                                                                size="sm"
                                                                onClick={() => handleReject(leave.id)}
                                                            >
                                                                Reject
                                                            </Button>
                                                        </>
                                                    )}
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => setDeleteId(leave.id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {leaves.data.length === 0 && (
                                        <tr>
                                            <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                                                No leave records found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {leaves.links && <Pagination links={leaves.links} />}

                <ConfirmDialog
                    open={deleteId !== null}
                    onClose={() => setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Leave Record"
                    description="Are you sure you want to delete this leave record?"
                />
            </div>
        </AuthenticatedLayout>
    );
}
