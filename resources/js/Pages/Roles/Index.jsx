import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';

export default function RolesIndex({ roles }) {
    const [deleteModal, setDeleteModal] = useState({ show: false, role: null });

    const handleDelete = () => {
        if (deleteModal.role) {
            router.delete(route('roles.destroy', deleteModal.role.id), {
                onSuccess: () => setDeleteModal({ show: false, role: null }),
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Roles & Permissions" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Roles & Permissions</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage system roles and their permissions</p>
                    </div>
                    <Link href={route('roles.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Create Role
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {roles?.map((role) => (
                        <Card key={role.id} className="relative overflow-hidden">
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                                            {role.is_system && <Badge variant="info">System</Badge>}
                                        </div>
                                        {role.description && <p className="mt-1 text-sm text-gray-500">{role.description}</p>}
                                        <div className="mt-3 flex items-center gap-2">
                                            <span className="text-xs text-gray-400">Permissions:</span>
                                            <Badge variant="purple">{role.permissions_count || 0}</Badge>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 flex gap-2">
                                    <Link href={route('roles.edit', role.id)}>
                                        <Button variant="secondary" size="sm">Edit</Button>
                                    </Link>
                                    {!role.is_system && (
                                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setDeleteModal({ show: true, role })}>
                                            Delete
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {(!roles || roles.length === 0) && (
                    <Card><CardContent className="py-12 text-center"><p className="text-sm text-gray-500">No roles found.</p></CardContent></Card>
                )}
            </div>

            <ConfirmDialog show={deleteModal.show} onClose={() => setDeleteModal({ show: false, role: null })} onConfirm={handleDelete} title="Delete Role" message={`Are you sure you want to delete "${deleteModal.role?.name}"? This action cannot be undone.`} confirmText="Delete" danger />
        </AuthenticatedLayout>
    );
}
