import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { formatDateTime } from '@/lib/utils';

function JsonDiff({ oldValues, newValues }) {
    const oldKeys = oldValues ? Object.keys(oldValues) : [];
    const newKeys = newValues ? Object.keys(newValues) : [];
    const allKeys = [...new Set([...oldKeys, ...newKeys])];

    if (allKeys.length === 0) {
        return <p className="text-gray-500 text-sm italic">No data available</p>;
    }

    return (
        <div className="space-y-1">
            {allKeys.map((key) => {
                const oldVal = oldValues?.[key];
                const newVal = newValues?.[key];
                const isAdded = oldVal === undefined && newVal !== undefined;
                const isRemoved = oldVal !== undefined && newVal === undefined;
                const isChanged = oldVal !== newVal && !isAdded && !isRemoved;

                let rowClass = '';
                if (isAdded) rowClass = 'bg-green-50 border-l-2 border-green-500';
                else if (isRemoved) rowClass = 'bg-red-50 border-l-2 border-red-500';
                else if (isChanged) rowClass = 'bg-yellow-50 border-l-2 border-yellow-500';

                const renderValue = (val) => {
                    if (val === null || val === undefined) return <span className="text-gray-400 italic">null</span>;
                    if (typeof val === 'object') return <code className="text-xs">{JSON.stringify(val)}</code>;
                    return String(val);
                };

                return (
                    <div key={key} className={`flex items-start gap-4 rounded p-2 ${rowClass}`}>
                        <span className="font-mono text-xs font-medium w-32 shrink-0 text-gray-700">{key}</span>
                        <div className="flex-1 grid grid-cols-2 gap-2 text-xs">
                            <div className="bg-red-50/50 rounded px-2 py-1">
                                {isRemoved ? <Badge variant="danger" className="text-[10px] mb-1">Removed</Badge> : null}
                                <span className="line-through text-red-600">{renderValue(oldVal)}</span>
                            </div>
                            <div className="bg-green-50/50 rounded px-2 py-1">
                                {isAdded ? <Badge variant="success" className="text-[10px] mb-1">Added</Badge> : null}
                                {isChanged ? <Badge variant="warning" className="text-[10px] mb-1">Changed</Badge> : null}
                                <span className="text-green-700">{renderValue(newVal)}</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default function Show({ log }) {
    const actionVariant = (action) => {
        if (action === 'created') return 'success';
        if (action === 'updated') return 'info';
        if (action === 'deleted') return 'danger';
        return 'default';
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Audit Log #${log.id}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Audit Log Detail</h1>
                    <Link href={route('audit.index')}>
                        <Button variant="secondary">Back to Audit Log</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">User</p>
                                    <p className="font-medium">{log.user?.name || 'System'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Action</p>
                                    <Badge variant={actionVariant(log.action)}>{log.action}</Badge>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Model Type</p>
                                    <p className="font-mono text-sm">{log.auditable_type ? log.auditable_type.split('\\').pop() : '—'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Model ID</p>
                                    <p className="font-mono text-sm">{log.auditable_id || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Description</p>
                                    <p className="text-sm">{log.description || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">IP Address</p>
                                    <p className="font-mono text-sm">{log.ip_address || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">User Agent</p>
                                    <p className="text-xs text-gray-600 break-all">{log.user_agent || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Timestamp</p>
                                    <p className="text-sm">{formatDateTime(log.created_at)}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Changes</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4 mb-4 text-xs font-medium text-gray-500 uppercase">
                                    <div>Old Value</div>
                                    <div>New Value</div>
                                </div>
                                <JsonDiff oldValues={log.old_values} newValues={log.new_values} />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
