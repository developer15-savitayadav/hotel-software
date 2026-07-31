import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { useState } from 'react';

export default function Index({ staff }) {
    const [deleteId, setDeleteId] = useState(null);

    const handleToggleStatus = (id) => {
        router.post(route('staff.toggle-status', id));
    };

    const handleDelete = () => {
        router.delete(route('staff.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Staff" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Staff</h1>
                    <Link href={route('staff.create')}>
                        <Button>Add Staff</Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>All Staff</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="px-4 py-3 font-medium">Employee ID</th>
                                        <th className="px-4 py-3 font-medium">Name</th>
                                        <th className="px-4 py-3 font-medium">Department</th>
                                        <th className="px-4 py-3 font-medium">Designation</th>
                                        <th className="px-4 py-3 font-medium">Phone</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {staff?.data?.map((s) => (
                                        <tr
                                            key={s.id}
                                            className="border-b hover:bg-gray-50/50 cursor-pointer transition-colors"
                                            onClick={() => router.get(route('staff.show', s.id))}
                                        >
                                            <td className="px-4 py-3 font-medium">
                                                {s.employee_id || `STF-${String(s.id).padStart(4, '0')}`}
                                            </td>
                                            <td className="px-4 py-3">
                                                {s.first_name} {s.last_name}
                                            </td>
                                            <td className="px-4 py-3 capitalize">{s.department}</td>
                                            <td className="px-4 py-3">{s.designation}</td>
                                            <td className="px-4 py-3">{s.phone || '—'}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant={s.is_active ? 'success' : 'danger'}>
                                                    {s.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center gap-2">
                                                    <Link href={route('staff.show', s.id)}>
                                                        <Button variant="ghost" size="sm">View</Button>
                                                    </Link>
                                                    <Link href={route('staff.edit', s.id)}>
                                                        <Button variant="secondary" size="sm">Edit</Button>
                                                    </Link>
                                                    <Button
                                                        variant={s.is_active ? 'warning' : 'success'}
                                                        size="sm"
                                                        onClick={() => handleToggleStatus(s.id)}
                                                    >
                                                        {s.is_active ? 'Deactivate' : 'Activate'}
                                                    </Button>
                                                    <Button
                                                        variant="danger"
                                                        size="sm"
                                                        onClick={() => setDeleteId(s.id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {(!staff?.data || staff.data.length === 0) && (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-12 text-center text-gray-500">
                                                <svg className="mx-auto h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                                </svg>
                                                <p className="mt-2">No staff members found.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {staff?.links && (
                    <div className="mt-4">
                        <Pagination links={staff.links} />
                    </div>
                )}

                <ConfirmDialog
                    show={deleteId !== null}
                    onClose={() => setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Staff Member"
                    message="Are you sure you want to delete this staff member? This action cannot be undone."
                />
            </div>
        </AuthenticatedLayout>
    );
}
