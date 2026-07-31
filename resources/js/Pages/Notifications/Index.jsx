import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatDateTime } from '@/lib/utils';
import { useState } from 'react';

export default function Index({ notifications }) {
    const [showCompose, setShowCompose] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        type: 'info',
        title: '',
        message: '',
        user_id: '',
    });

    const handleMarkAllRead = () => {
        router.post(route('notifications.mark-all-read'));
    };

    const handleCompose = (e) => {
        e.preventDefault();
        post(route('notifications.store'), {
            onSuccess: () => { reset(); setShowCompose(false); },
        });
    };

    const handleDelete = () => {
        router.delete(route('notifications.destroy', deletingId), {
            onSuccess: () => setDeletingId(null),
        });
    };

    const typeIcon = (type) => {
        const icons = {
            info: 'ℹ️',
            success: '✅',
            warning: '⚠️',
            error: '❌',
            booking: '📋',
            payment: '💰',
            maintenance: '🔧',
        };
        return icons[type] || '🔔';
    };

    const typeVariant = (type) => {
        if (type === 'error') return 'danger';
        if (type === 'warning') return 'warning';
        if (type === 'success') return 'success';
        if (type === 'payment') return 'success';
        if (type === 'maintenance') return 'warning';
        return 'info';
    };

    return (
        <AuthenticatedLayout>
            <Head title="Notifications" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Notifications</h1>
                    <div className="flex gap-2">
                        <Button variant="secondary" onClick={handleMarkAllRead}>
                            Mark All Read
                        </Button>
                        <Button onClick={() => setShowCompose(!showCompose)}>
                            Compose
                        </Button>
                    </div>
                </div>

                {showCompose && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Compose Notification</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleCompose} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label>Type</Label>
                                        <Select value={data.type} onChange={(e) => setData('type', e.target.value)}>
                                            <option value="info">Info</option>
                                            <option value="success">Success</option>
                                            <option value="warning">Warning</option>
                                            <option value="error">Error</option>
                                            <option value="booking">Booking</option>
                                            <option value="payment">Payment</option>
                                            <option value="maintenance">Maintenance</option>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label>Title *</Label>
                                        <Input value={data.title} onChange={(e) => setData('title', e.target.value)} placeholder="Notification title" />
                                        <InputError message={errors.title} />
                                    </div>
                                    <div>
                                        <Label>User ID (leave empty for all)</Label>
                                        <Input type="number" value={data.user_id} onChange={(e) => setData('user_id', e.target.value)} placeholder="Leave blank for all users" />
                                        <InputError message={errors.user_id} />
                                    </div>
                                </div>
                                <div>
                                    <Label>Message</Label>
                                    <textarea
                                        className="w-full rounded-md border border-gray-300 p-2 text-sm"
                                        rows={3}
                                        value={data.message}
                                        onChange={(e) => setData('message', e.target.value)}
                                        placeholder="Notification message..."
                                    />
                                    <InputError message={errors.message} />
                                </div>
                                <div className="flex gap-2">
                                    <Button type="submit" disabled={processing}>Send Notification</Button>
                                    <Button type="button" variant="secondary" onClick={() => { setShowCompose(false); reset(); }}>Cancel</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <div className="space-y-2">
                    {notifications.data.length === 0 ? (
                        <Card>
                            <CardContent className="py-12 text-center text-gray-500">
                                No notifications found.
                            </CardContent>
                        </Card>
                    ) : (
                        notifications.data.map((notification) => (
                            <Card key={notification.id} className={!notification.read_at ? 'border-l-4 border-blue-500 bg-blue-50/30' : ''}>
                                <CardContent className="py-4">
                                    <div className="flex items-start gap-4">
                                        <div className="text-2xl">{typeIcon(notification.type)}</div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <h3 className={`font-medium ${!notification.read_at ? 'font-bold' : ''}`}>
                                                    {notification.title}
                                                </h3>
                                                <Badge variant={typeVariant(notification.type)}>{notification.type}</Badge>
                                                {!notification.read_at && (
                                                    <Badge variant="info">New</Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                                            <p className="text-xs text-gray-400 mt-2">{formatDateTime(notification.created_at)}</p>
                                        </div>
                                        <div className="flex gap-1">
                                            <Button size="sm" variant="danger" onClick={() => setDeletingId(notification.id)}>
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>

                <Pagination links={notifications.links} />
            </div>

            <ConfirmDialog
                isOpen={!!deletingId}
                onClose={() => setDeletingId(null)}
                onConfirm={handleDelete}
                title="Delete Notification"
                message="Are you sure you want to delete this notification?"
                confirmText="Delete"
                variant="danger"
            />
        </AuthenticatedLayout>
    );
}
