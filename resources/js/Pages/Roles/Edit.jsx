import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';

export default function EditRole({ role, permissions }) {
    const { data, setData, put, processing, errors } = useForm({
        name: role.name || '',
        description: role.description || '',
        permissions: role.permissions?.map(p => p.id) || [],
    });

    const [expandedModules, setExpandedModules] = useState(
        Object.keys(permissions || {}).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    );

    const toggleModule = (module) => setExpandedModules(prev => ({ ...prev, [module]: !prev[module] }));

    const toggleAllInModule = (module, modulePermissions) => {
        const ids = modulePermissions.map(p => p.id);
        const allSelected = ids.every(id => data.permissions.includes(id));
        if (allSelected) {
            setData('permissions', data.permissions.filter(id => !ids.includes(id)));
        } else {
            setData('permissions', [...new Set([...data.permissions, ...ids])]);
        }
    };

    const togglePermission = (id) => {
        setData('permissions', data.permissions.includes(id) ? data.permissions.filter(p => p !== id) : [...data.permissions, id]);
    };

    const submit = (e) => { e.preventDefault(); put(route('roles.update', role.id)); };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit ${role.name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div><h1 className="text-2xl font-bold text-gray-900">Edit Role</h1><p className="mt-1 text-sm text-gray-600">Update role information and permissions</p></div>
                    <Link href={route('roles.index')}><Button variant="secondary">Back to Roles</Button></Link>
                </div>
                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader><CardTitle>Role Information</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="name" required>Role Name</Label>
                                <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} disabled={role.is_system} />
                                <InputError message={errors.name} />
                                {role.is_system && <p className="mt-1 text-xs text-gray-500">System roles cannot be renamed.</p>}
                            </div>
                            <div><Label htmlFor="description">Description</Label><Input id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} /></div>
                        </CardContent>
                    </Card>
                    <Card className="mb-6">
                        <CardHeader><div className="flex items-center justify-between"><CardTitle>Permissions</CardTitle><span className="text-sm text-gray-500">{data.permissions.length} selected</span></div></CardHeader>
                        <CardContent className="space-y-4">
                            {errors.permissions && <p className="text-sm text-red-600">{errors.permissions}</p>}
                            {Object.entries(permissions || {}).map(([module, perms]) => {
                                const ids = perms.map(p => p.id);
                                const allSelected = ids.every(id => data.permissions.includes(id));
                                const someSelected = ids.some(id => data.permissions.includes(id));
                                return (
                                    <div key={module} className="rounded-lg border border-gray-200">
                                        <div className="flex items-center justify-between bg-gray-50 px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <button type="button" onClick={() => toggleModule(module)} className="text-gray-400 hover:text-gray-600">
                                                    <svg className={`h-4 w-4 transition-transform ${expandedModules[module] ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                                                </button>
                                                <h4 className="font-medium text-gray-900 capitalize">{module}</h4>
                                                <span className="text-xs text-gray-400">({ids.filter(id => data.permissions.includes(id)).length}/{ids.length})</span>
                                            </div>
                                            <label className="flex items-center gap-2">
                                                <input type="checkbox" checked={allSelected} ref={(el) => { if (el) el.indeterminate = someSelected && !allSelected; }} onChange={() => toggleAllInModule(module, perms)} className="rounded border-gray-300 text-primary focus:ring-primary" />
                                                <span className="text-xs text-gray-500">Select All</span>
                                            </label>
                                        </div>
                                        {expandedModules[module] && (
                                            <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2">
                                                {perms.map((perm) => (
                                                    <label key={perm.id} className="flex items-center gap-2">
                                                        <input type="checkbox" checked={data.permissions.includes(perm.id)} onChange={() => togglePermission(perm.id)} className="rounded border-gray-300 text-primary focus:ring-primary" />
                                                        <span className="text-sm text-gray-700">{perm.name}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                    <div className="flex justify-end gap-3">
                        <Link href={route('roles.index')}><Button variant="secondary" type="button">Cancel</Button></Link>
                        <Button type="submit" disabled={processing}>{processing ? 'Updating...' : 'Update Role'}</Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
