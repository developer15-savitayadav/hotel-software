import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import Pagination from '@/Components/ui/Pagination';
import { formatDateTime } from '@/lib/utils';
import { useState } from 'react';

export default function Index({ logs }) {
    const [filterAction, setFilterAction] = useState('');

    const handleFilter = (action) => {
        setFilterAction(action);
        const params = {};
        if (action) params.action = action;
        router.get(route('audit.index'), params, { preserveState: true });
    };

    const actionVariant = (action) => {
        if (action === 'created') return 'success';
        if (action === 'updated') return 'info';
        if (action === 'deleted') return 'danger';
        return 'default';
    };

    return (
        <AuthenticatedLayout>
            <Head title="Audit Log" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Audit Log</h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-64">
                        <Label>Filter by Action</Label>
                        <Select value={filterAction} onChange={(e) => handleFilter(e.target.value)}>
                            <option value="">All Actions</option>
                            <option value="created">Created</option>
                            <option value="updated">Updated</option>
                            <option value="deleted">Deleted</option>
                        </Select>
                    </div>
                </div>

                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50">
                                    <th className="px-4 py-3 text-left font-medium">Timestamp</th>
                                    <th className="px-4 py-3 text-left font-medium">User</th>
                                    <th className="px-4 py-3 text-left font-medium">Action</th>
                                    <th className="px-4 py-3 text-left font-medium">Model Type</th>
                                    <th className="px-4 py-3 text-left font-medium">Description</th>
                                    <th className="px-4 py-3 text-left font-medium">IP Address</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                                            No audit logs found.
                                        </td>
                                    </tr>
                                ) : (
                                    logs.data.map((log) => (
                                        <Link
                                            key={log.id}
                                            href={route('audit.show', log.id)}
                                            as="tr"
                                            className="border-b hover:bg-gray-50 cursor-pointer"
                                        >
                                            <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                                                {formatDateTime(log.created_at)}
                                            </td>
                                            <td className="px-4 py-3">{log.user?.name || 'System'}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant={actionVariant(log.action)}>
                                                    {log.action}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {log.auditable_type ? log.auditable_type.split('\\').pop() : '—'}
                                            </td>
                                            <td className="px-4 py-3 max-w-xs truncate">{log.description || '—'}</td>
                                            <td className="px-4 py-3 font-mono text-xs text-gray-500">{log.ip_address || '—'}</td>
                                        </Link>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>

                <Pagination links={logs.links} />
            </div>
        </AuthenticatedLayout>
    );
}
