import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Button from '@/Components/ui/Button';
import Avatar from '@/Components/ui/Avatar';
import InputError from '@/Components/InputError';

export default function EditProfile({ auth, mustVerifyEmail, status }) {
    const user = auth?.user;

    const { data, setData, patch, processing, errors } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitPassword = (e) => {
        e.preventDefault();
        passwordForm.put(route('profile.password'), {
            onFinish: () => passwordForm.reset('current_password', 'password', 'password_confirmation'),
        });
    };

    const avatarForm = useForm({
        avatar: null,
    });

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            avatarForm.setData('avatar', file);
            avatarForm.post(route('profile.avatar'), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Profile" />

            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Avatar */}
                    <Card>
                        <CardContent className="p-6">
                            <div className="text-center">
                                <Avatar
                                    src={user?.avatar_url}
                                    alt={user?.name}
                                    size="xl"
                                    fallback={user?.name?.charAt(0)}
                                    className="mx-auto"
                                />
                                <h3 className="mt-4 text-lg font-semibold text-gray-900">{user?.name}</h3>
                                <p className="text-sm text-gray-500">{user?.email}</p>
                                <div className="mt-2">
                                    {user?.roles?.map((role) => (
                                        <span key={role} className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary capitalize">
                                            {role.replace('-', ' ')}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-4">
                                    <label className="cursor-pointer rounded-lg border border-dashed border-gray-300 px-4 py-2 text-sm text-gray-600 hover:border-primary hover:text-primary">
                                        Change Photo
                                        <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                                    </label>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Profile Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Profile Information</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submit} className="space-y-4">
                                    <div>
                                        <Label htmlFor="name" required>Name</Label>
                                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                                        <InputError message={errors.name} />
                                    </div>
                                    <div>
                                        <Label htmlFor="email" required>Email</Label>
                                        <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} />
                                        <InputError message={errors.email} />
                                    </div>
                                    <div>
                                        <Label htmlFor="phone">Phone</Label>
                                        <Input id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} />
                                        <InputError message={errors.phone} />
                                    </div>
                                    <div className="flex justify-end">
                                        <Button type="submit" disabled={processing}>
                                            {processing ? 'Saving...' : 'Save Changes'}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Change Password</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submitPassword} className="space-y-4">
                                    <div>
                                        <Label htmlFor="current_password" required>Current Password</Label>
                                        <Input id="current_password" type="password" value={passwordForm.data.current_password} onChange={(e) => passwordForm.setData('current_password', e.target.value)} />
                                        <InputError message={passwordForm.errors.current_password} />
                                    </div>
                                    <div>
                                        <Label htmlFor="password" required>New Password</Label>
                                        <Input id="password" type="password" value={passwordForm.data.password} onChange={(e) => passwordForm.setData('password', e.target.value)} />
                                        <InputError message={passwordForm.errors.password} />
                                    </div>
                                    <div>
                                        <Label htmlFor="password_confirmation" required>Confirm Password</Label>
                                        <Input id="password_confirmation" type="password" value={passwordForm.data.password_confirmation} onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)} />
                                    </div>
                                    <div className="flex justify-end">
                                        <Button type="submit" disabled={passwordForm.processing}>
                                            {passwordForm.processing ? 'Updating...' : 'Update Password'}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
