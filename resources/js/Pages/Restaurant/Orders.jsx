import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import { formatCurrency, formatDateTime, getStatusBadgeClass } from '@/lib/utils';

const statusConfig = {
    pending: { variant: 'warning', label: 'Pending', color: 'bg-yellow-500' },
    confirmed: { variant: 'info', label: 'Confirmed', color: 'bg-blue-500' },
    preparing: { variant: 'info', label: 'Preparing', color: 'bg-blue-600' },
    ready: { variant: 'success', label: 'Ready', color: 'bg-green-500' },
    served: { variant: 'success', label: 'Served', color: 'bg-green-600' },
    completed: { variant: 'purple', label: 'Completed', color: 'bg-purple-500' },
    cancelled: { variant: 'danger', label: 'Cancelled', color: 'bg-red-500' },
};

const orderTypeConfig = {
    dine_in: { variant: 'info', label: 'Dine In', icon: 'M4 6h16M4 12h16m-7 6h7' },
    takeaway: { variant: 'warning', label: 'Takeaway', icon: 'M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z' },
    room_service: { variant: 'purple', label: 'Room Service', icon: 'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25' },
};

export default function RestaurantOrders({ orders }) {
    const [statusFilter, setStatusFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');

    const updateStatus = (order, newStatus) => {
        router.put(route('restaurant.orders.update-status', order.id), { status: newStatus }, { preserveState: true });
    };

    const filteredOrders = orders?.data?.filter(order => {
        if (statusFilter !== 'all' && order.status !== statusFilter) return false;
        if (typeFilter !== 'all' && order.order_type !== typeFilter) return false;
        return true;
    });

    return (
        <AuthenticatedLayout>
            <Head title="Restaurant Orders" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Restaurant Orders</h1>
                        <p className="mt-1 text-sm text-gray-600">Track and manage all restaurant orders</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('restaurant.kitchen')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
                                </svg>
                                Kitchen View
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    {Object.entries(statusConfig).slice(0, 4).map(([status, config]) => {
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
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Orders</CardTitle>
                            <div className="flex gap-2">
                                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                                    <option value="all">All Status</option>
                                    {Object.entries(statusConfig).map(([key, config]) => (
                                        <option key={key} value={key}>{config.label}</option>
                                    ))}
                                </select>
                                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                                    <option value="all">All Types</option>
                                    {Object.entries(orderTypeConfig).map(([key, config]) => (
                                        <option key={key} value={key}>{config.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order #</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Restaurant</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guest</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredOrders?.map((order) => (
                                        <tr key={order.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-semibold text-primary">#{order.order_number}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">{order.restaurant?.name || '-'}</td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {order.guest?.first_name} {order.guest?.last_name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={orderTypeConfig[order.order_type]?.variant || 'default'}>
                                                    {orderTypeConfig[order.order_type]?.label || order.order_type}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm text-gray-900">{order.order_items?.length || 0} items</span>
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
                                                    {order.status === 'pending' && (
                                                        <Button variant="ghost" size="sm" onClick={() => updateStatus(order, 'confirmed')}>Confirm</Button>
                                                    )}
                                                    {order.status === 'confirmed' && (
                                                        <Button variant="ghost" size="sm" onClick={() => updateStatus(order, 'preparing')}>Prepare</Button>
                                                    )}
                                                    {order.status === 'preparing' && (
                                                        <Button variant="ghost" size="sm" className="text-green-600" onClick={() => updateStatus(order, 'ready')}>Ready</Button>
                                                    )}
                                                    {order.status === 'ready' && (
                                                        <Button variant="ghost" size="sm" className="text-purple-600" onClick={() => updateStatus(order, 'served')}>Serve</Button>
                                                    )}
                                                    {order.status === 'served' && (
                                                        <Button variant="ghost" size="sm" className="text-purple-600" onClick={() => updateStatus(order, 'completed')}>Complete</Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!filteredOrders || filteredOrders.length === 0) && (
                                <div className="py-12 text-center">
                                    <p className="text-sm text-gray-500">No orders found.</p>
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
