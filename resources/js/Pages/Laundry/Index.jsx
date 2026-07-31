import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDateTime, getStatusBadgeClass } from '@/lib/utils';

const statusConfig = {
    pending: { variant: 'warning', label: 'Pending', color: 'bg-yellow-500' },
    processing: { variant: 'info', label: 'Processing', color: 'bg-blue-500' },
    ready: { variant: 'success', label: 'Ready', color: 'bg-green-500' },
    delivered: { variant: 'purple', label: 'Delivered', color: 'bg-purple-500' },
    cancelled: { variant: 'danger', label: 'Cancelled', color: 'bg-red-500' },
};

export default function LaundryIndex({ orders }) {
    const [deleteModal, setDeleteModal] = useState({ show: false, order: null });

    const updateStatus = (order, newStatus) => {
        router.put(route('laundry.update-status', order.id), { status: newStatus }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Laundry Orders" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Laundry Orders</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage guest laundry and dry cleaning orders</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('laundry.items')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                                </svg>
                                Laundry Items
                            </Button>
                        </Link>
                        <Link href={route('laundry.create')}>
                            <Button>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                New Order
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
                    {Object.entries(statusConfig).map(([status, config]) => {
                        const count = orders?.data?.filter(o => o.status === status).length || 0;
                        return (
                            <Card key={status} className="relative overflow-hidden">
                                <div className={`absolute top-0 left-0 h-1 w-full ${config.color}`} />
                                <CardContent className="py-4">
                                    <p className="text-sm font-medium text-gray-500">{config.label}</p>
                                    <p className="mt-1 text-2xl font-bold text-gray-900">{count}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>All Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order #</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guest</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {orders?.data?.map((order) => (
                                        <tr key={order.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-semibold text-primary">#{order.order_number}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{order.guest_stay?.guest?.first_name} {order.guest_stay?.guest?.last_name}</div>
                                                <div className="text-xs text-gray-500">Check-in: {order.guest_stay?.check_in_date}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {order.guest_stay?.room?.room_number || '-'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant="default">{order.laundry_order_items?.length || 0} items</Badge>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                {formatCurrency(order.total_amount)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={statusConfig[order.status]?.variant || 'default'}>
                                                    {statusConfig[order.status]?.label || order.status}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {formatDateTime(order.created_at)}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Link href={route('laundry.show', order.id)}>
                                                        <Button variant="ghost" size="sm">View</Button>
                                                    </Link>
                                                    {order.status === 'pending' && (
                                                        <Button variant="ghost" size="sm" onClick={() => updateStatus(order, 'processing')}>
                                                            Process
                                                        </Button>
                                                    )}
                                                    {order.status === 'processing' && (
                                                        <Button variant="ghost" size="sm" className="text-green-600" onClick={() => updateStatus(order, 'ready')}>
                                                            Ready
                                                        </Button>
                                                    )}
                                                    {order.status === 'ready' && (
                                                        <Button variant="ghost" size="sm" className="text-purple-600" onClick={() => updateStatus(order, 'delivered')}>
                                                            Deliver
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!orders?.data || orders.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                    </svg>
                                    <p className="mt-2 text-sm text-gray-500">No laundry orders found.</p>
                                    <div className="mt-4">
                                        <Link href={route('laundry.create')}>
                                            <Button>Create First Order</Button>
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                        {orders?.links && (
                            <div className="mt-4">
                                <Pagination links={orders.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
