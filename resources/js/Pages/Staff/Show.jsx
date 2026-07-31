import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { formatDate } from '@/lib/utils';
import { useState } from 'react';

export default function Show({ staff }) {
    const [activeTab, setActiveTab] = useState('overview');

    const tabs = ['overview', 'attendance', 'leaves'];

    const statusColors = {
        present: 'success',
        absent: 'danger',
        late: 'warning',
        half_day: 'info',
        leave: 'purple',
    };

    const leaveStatusColors = {
        approved: 'success',
        rejected: 'danger',
        pending: 'warning',
    };

    return (
        <AuthenticatedLayout>
            <Head title={`${staff.first_name} ${staff.last_name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Staff Profile</h1>
                    <div className="flex gap-2">
                        <Link href={route('staff.edit', staff.id)}>
                            <Button variant="secondary">Edit Staff</Button>
                        </Link>
                        <Link href={route('staff.index')}>
                            <Button variant="ghost">Back to Staff</Button>
                        </Link>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                    <div className="flex items-center gap-6">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold">
                            {staff.first_name?.[0]}{staff.last_name?.[0]}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">{staff.first_name} {staff.last_name}</h2>
                            <p className="text-white/80">{staff.designation}</p>
                            <p className="text-white/60 capitalize">{staff.department?.replace('_', ' ')}</p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-2 border-b">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`border-b-2 px-4 py-3 text-sm font-medium capitalize transition ${
                                activeTab === tab
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'overview' && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div>
                                    <p className="text-sm text-gray-500">Employee ID</p>
                                    <p className="font-medium">
                                        {staff.employee_id || `STF-${String(staff.id).padStart(4, '0')}`}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <p className="font-medium">{staff.email || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <p className="font-medium">{staff.phone || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Department</p>
                                    <p className="font-medium capitalize">
                                        {staff.department?.replace('_', ' ')}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Designation</p>
                                    <p className="font-medium">{staff.designation}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Salary</p>
                                    <p className="font-medium">
                                        {staff.salary ? `$${Number(staff.salary).toLocaleString()}` : '—'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Joining Date</p>
                                    <p className="font-medium">
                                        {staff.joining_date ? formatDate(staff.joining_date) : '—'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Status</p>
                                    <Badge variant={staff.is_active ? 'success' : 'danger'}>
                                        {staff.is_active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Emergency Contact</p>
                                    <p className="font-medium">
                                        {staff.emergency_contact_name
                                            ? `${staff.emergency_contact_name} (${staff.emergency_contact_phone})`
                                            : '—'}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {activeTab === 'attendance' && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Attendance Records</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="px-4 py-3 font-medium">Date</th>
                                            <th className="px-4 py-3 font-medium">Check In</th>
                                            <th className="px-4 py-3 font-medium">Check Out</th>
                                            <th className="px-4 py-3 font-medium">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {staff.attendances?.length > 0 ? (
                                            staff.attendances.map((a) => (
                                                <tr key={a.id} className="border-b">
                                                    <td className="px-4 py-3">{formatDate(a.date)}</td>
                                                    <td className="px-4 py-3">{a.check_in || '—'}</td>
                                                    <td className="px-4 py-3">{a.check_out || '—'}</td>
                                                    <td className="px-4 py-3">
                                                        <Badge variant={statusColors[a.status]}>
                                                            {a.status}
                                                        </Badge>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="px-4 py-8 text-center text-gray-500">
                                                    No attendance records found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {activeTab === 'leaves' && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Leave Records</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="px-4 py-3 font-medium">Type</th>
                                            <th className="px-4 py-3 font-medium">Start</th>
                                            <th className="px-4 py-3 font-medium">End</th>
                                            <th className="px-4 py-3 font-medium">Days</th>
                                            <th className="px-4 py-3 font-medium">Status</th>
                                            <th className="px-4 py-3 font-medium">Reason</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {staff.leaves?.length > 0 ? (
                                            staff.leaves.map((l) => (
                                                <tr key={l.id} className="border-b">
                                                    <td className="px-4 py-3 capitalize">{l.type}</td>
                                                    <td className="px-4 py-3">{formatDate(l.start_date)}</td>
                                                    <td className="px-4 py-3">{formatDate(l.end_date)}</td>
                                                    <td className="px-4 py-3">{l.days}</td>
                                                    <td className="px-4 py-3">
                                                        <Badge variant={leaveStatusColors[l.status]}>
                                                            {l.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-4 py-3">{l.reason || '—'}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                                                    No leave records found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
