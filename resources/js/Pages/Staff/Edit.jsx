import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function Edit({ staff }) {
    const { data, setData, put, processing, errors } = useForm({
        first_name: staff.first_name || '',
        last_name: staff.last_name || '',
        email: staff.email || '',
        phone: staff.phone || '',
        department: staff.department || '',
        designation: staff.designation || '',
        salary: staff.salary || '',
        joining_date: staff.joining_date || '',
        emergency_contact_name: staff.emergency_contact_name || '',
        emergency_contact_phone: staff.emergency_contact_phone || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('staff.update', staff.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Staff - ${staff.first_name} ${staff.last_name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        Edit Staff - {staff.first_name} {staff.last_name}
                    </h1>
                    <Link href={route('staff.index')}>
                        <Button variant="secondary">Back to Staff</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <Label htmlFor="first_name">First Name *</Label>
                                    <Input
                                        id="first_name"
                                        value={data.first_name}
                                        onChange={(e) => setData('first_name', e.target.value)}
                                    />
                                    <InputError message={errors.first_name} />
                                </div>

                                <div>
                                    <Label htmlFor="last_name">Last Name *</Label>
                                    <Input
                                        id="last_name"
                                        value={data.last_name}
                                        onChange={(e) => setData('last_name', e.target.value)}
                                    />
                                    <InputError message={errors.last_name} />
                                </div>

                                <div>
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                    />
                                    <InputError message={errors.phone} />
                                </div>
                            </div>
                        </CardContent>

                        <CardHeader>
                            <CardTitle>Employment Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <Label htmlFor="department">Department *</Label>
                                    <Select
                                        id="department"
                                        value={data.department}
                                        onChange={(e) => setData('department', e.target.value)}
                                    >
                                        <option value="">Select Department</option>
                                        <option value="housekeeping">Housekeeping</option>
                                        <option value="kitchen">Kitchen</option>
                                        <option value="front_office">Front Office</option>
                                        <option value="maintenance">Maintenance</option>
                                        <option value="admin">Admin</option>
                                        <option value="management">Management</option>
                                        <option value="security">Security</option>
                                    </Select>
                                    <InputError message={errors.department} />
                                </div>

                                <div>
                                    <Label htmlFor="designation">Designation *</Label>
                                    <Input
                                        id="designation"
                                        value={data.designation}
                                        onChange={(e) => setData('designation', e.target.value)}
                                        placeholder="e.g. Manager, Supervisor, Attendant"
                                    />
                                    <InputError message={errors.designation} />
                                </div>

                                <div>
                                    <Label htmlFor="salary">Salary</Label>
                                    <Input
                                        id="salary"
                                        type="number"
                                        value={data.salary}
                                        onChange={(e) => setData('salary', e.target.value)}
                                    />
                                    <InputError message={errors.salary} />
                                </div>

                                <div>
                                    <Label htmlFor="joining_date">Joining Date</Label>
                                    <Input
                                        id="joining_date"
                                        type="date"
                                        value={data.joining_date}
                                        onChange={(e) => setData('joining_date', e.target.value)}
                                    />
                                    <InputError message={errors.joining_date} />
                                </div>
                            </div>
                        </CardContent>

                        <CardHeader>
                            <CardTitle>Emergency Contact</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <Label htmlFor="emergency_contact_name">Contact Name</Label>
                                    <Input
                                        id="emergency_contact_name"
                                        value={data.emergency_contact_name}
                                        onChange={(e) => setData('emergency_contact_name', e.target.value)}
                                    />
                                    <InputError message={errors.emergency_contact_name} />
                                </div>

                                <div>
                                    <Label htmlFor="emergency_contact_phone">Contact Phone</Label>
                                    <Input
                                        id="emergency_contact_phone"
                                        value={data.emergency_contact_phone}
                                        onChange={(e) => setData('emergency_contact_phone', e.target.value)}
                                    />
                                    <InputError message={errors.emergency_contact_phone} />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Link href={route('staff.index')}>
                                <Button type="button" variant="secondary">Cancel</Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Updating...' : 'Update Staff'}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
