import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';

export default function EditUser({ editingUser, roles, hotels }) {
    const { data, setData, put, processing, errors } = useForm({
        name: editingUser.name || '',
        email: editingUser.email || '',
        password: '',
        password_confirmation: '',
        phone: editingUser.phone || '',
        is_active: editingUser.is_active ?? true,
        roles: editingUser.roles || [],
        hotels: editingUser.hotels || [],
    });

    const toggleRole = (id) => {
        setData('roles', data.roles.includes(id) ? data.roles.filter((r) => r !== id) : [...data.roles, id]);
    };

    const toggleHotel = (id) => {
        setData('hotels', data.hotels.includes(id) ? data.hotels.filter((h) => h !== id) : [...data.hotels, id]);
    };

    const submit = (e) => {
        e.preventDefault();
        put(`/admin/users/${editingUser.id}`);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit ${editingUser.name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Edit User</h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Updating <span className="font-semibold text-indigo-600">{editingUser.name}</span>
                        </p>
                    </div>
                    <Link href={route('users.index')}>
                        <Button variant="secondary">Back to Users</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Account Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="name" required>Full Name</Label>
                                    <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                                    <InputError message={errors.name} />
                                </div>
                                <div>
                                    <Label htmlFor="email" required>Email</Label>
                                    <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} />
                                    <InputError message={errors.email} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="password">New Password</Label>
                                    <Input id="password" type="password" value={data.password} onChange={(e) => setData('password', e.target.value)} placeholder="Leave blank to keep current" />
                                    <InputError message={errors.password} />
                                </div>
                                <div>
                                    <Label htmlFor="password_confirmation">Confirm New Password</Label>
                                    <Input id="password_confirmation" type="password" value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} />
                                    <InputError message={errors.phone} />
                                </div>
                                <div>
                                    <Label htmlFor="is_active">Status</Label>
                                    <select
                                        id="is_active"
                                        value={data.is_active ? '1' : '0'}
                                        onChange={(e) => setData('is_active', e.target.value === '1')}
                                        className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    >
                                        <option value="1">Active</option>
                                        <option value="0">Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Role Assignment</CardTitle>
                                <span className="text-sm text-gray-500">{data.roles.length} selected</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {errors.roles && <p className="mb-3 text-sm text-red-600">{errors.roles}</p>}
                            {roles?.length > 0 ? (
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {roles.map((role) => (
                                        <label
                                            key={role.id}
                                            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                                                data.roles.includes(role.id)
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={data.roles.includes(role.id)}
                                                onChange={() => toggleRole(role.id)}
                                                className="rounded border-gray-300 text-primary focus:ring-primary"
                                            />
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{role.name}</p>
                                                {role.description && (
                                                    <p className="text-xs text-gray-500">{role.description}</p>
                                                )}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">No roles available.</p>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Hotel Access</CardTitle>
                                <span className="text-sm text-gray-500">{data.hotels.length} selected</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {errors.hotels && <p className="mb-3 text-sm text-red-600">{errors.hotels}</p>}
                            {hotels?.length > 0 ? (
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {hotels.map((hotel) => (
                                        <label
                                            key={hotel.id}
                                            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                                                data.hotels.includes(hotel.id)
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={data.hotels.includes(hotel.id)}
                                                onChange={() => toggleHotel(hotel.id)}
                                                className="rounded border-gray-300 text-primary focus:ring-primary"
                                            />
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{hotel.name}</p>
                                                {hotel.city && (
                                                    <p className="text-xs text-gray-500">{hotel.city}, {hotel.country}</p>
                                                )}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">No hotels available.</p>
                            )}
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('users.index')}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update User'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
