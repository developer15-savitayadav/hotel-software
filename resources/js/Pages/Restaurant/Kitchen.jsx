import { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Select from '@/Components/ui/Select';
import { formatCurrency, formatDateTime } from '@/lib/utils';

const statusColumns = [
    { key: 'pending', label: 'Pending', color: 'from-yellow-500 to-amber-500', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' },
    { key: 'in_progress', label: 'In Progress', color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
    { key: 'ready', label: 'Ready', color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
];

function OrderAgeTimer({ createdAt }) {
    const [age, setAge] = useState('');

    useEffect(() => {
        const updateAge = () => {
            const now = new Date();
            const created = new Date(createdAt);
            const diffMs = now - created;
            const minutes = Math.floor(diffMs / 60000);
            const hours = Math.floor(minutes / 60);
            if (hours > 0) {
                setAge(`${hours}h ${minutes % 60}m`);
            } else {
                setAge(`${minutes}m`);
            }
        };
        updateAge();
        const interval = setInterval(updateAge, 60000);
        return () => clearInterval(interval);
    }, [createdAt]);

    const totalMinutes = Math.floor((new Date() - new Date(createdAt)) / 60000);
    let colorClass = 'text-gray-500';
    if (totalMinutes > 30) colorClass = 'text-red-600 font-bold';
    else if (totalMinutes > 15) colorClass = 'text-amber-600 font-semibold';

    return (
        <div className={`flex items-center gap-1 text-xs ${colorClass}`}>
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {age}
        </div>
    );
}

function OrderCard({ order, onStatusUpdate }) {
    const orderTypeLabels = {
        dine_in: 'Dine In',
        takeaway: 'Takeaway',
        room_service: 'Room Service',
    };

    const orderTypeColors = {
        dine_in: 'bg-blue-100 text-blue-800',
        takeaway: 'bg-amber-100 text-amber-800',
        room_service: 'bg-purple-100 text-purple-800',
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all">
            <div className="border-b border-gray-100 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-primary">#{order.order_number}</span>
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${orderTypeColors[order.order_type] || 'bg-gray-100 text-gray-800'}`}>
                        {orderTypeLabels[order.order_type] || order.order_type}
                    </span>
                </div>
                <OrderAgeTimer createdAt={order.created_at} />
            </div>
            <div className="px-4 py-3 space-y-2">
                {order.restaurant?.name && (
                    <p className="text-xs text-gray-500">{order.restaurant.name}</p>
                )}
                {order.guest && (
                    <p className="text-sm font-medium text-gray-900">
                        {order.guest.first_name} {order.guest.last_name}
                    </p>
                )}
                <div className="space-y-1">
                    {order.order_items?.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs">
                            <span className="text-gray-600">
                                {item.quantity}x {item.menu_item?.name}
                            </span>
                            {item.special_instructions && (
                                <span className="text-amber-600 italic" title={item.special_instructions}>!</span>
                            )}
                        </div>
                    ))}
                </div>
                <div className="border-t border-gray-100 pt-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-900">{formatCurrency(order.total_amount)}</span>
                </div>
            </div>
            <div className="border-t border-gray-100 px-4 py-2 flex gap-1">
                {order.status === 'pending' && (
                    <Button variant="ghost" size="sm" className="flex-1 text-xs" onClick={() => onStatusUpdate(order.id, 'in_progress')}>
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                        Start
                    </Button>
                )}
                {order.status === 'in_progress' && (
                    <Button variant="ghost" size="sm" className="flex-1 text-xs text-green-600" onClick={() => onStatusUpdate(order.id, 'ready')}>
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        Ready
                    </Button>
                )}
                {order.status === 'ready' && (
                    <Button variant="ghost" size="sm" className="flex-1 text-xs text-purple-600" onClick={() => onStatusUpdate(order.id, 'served')}>
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                        </svg>
                        Deliver
                    </Button>
                )}
            </div>
        </div>
    );
}

export default function RestaurantKitchen({ orders, restaurants }) {
    const [restaurantFilter, setRestaurantFilter] = useState('all');

    const handleStatusUpdate = (orderId, newStatus) => {
        router.put(route('restaurant.orders.update-status', orderId), { status: newStatus }, { preserveState: true });
    };

    const filteredOrders = orders?.filter(order => {
        if (restaurantFilter !== 'all' && order.restaurant_id != restaurantFilter) return false;
        return ['pending', 'in_progress', 'ready'].includes(order.status);
    });

    const getOrdersByStatus = (status) => {
        return filteredOrders?.filter(order => order.status === status) || [];
    };

    return (
        <AuthenticatedLayout>
            <Head title="Kitchen Display" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Kitchen Display</h1>
                        <p className="mt-1 text-sm text-gray-600">Real-time order management for the kitchen</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Select value={restaurantFilter} onChange={(e) => setRestaurantFilter(e.target.value)} className="w-48">
                            <option value="all">All Restaurants</option>
                            {restaurants?.map((r) => (
                                <option key={r.id} value={r.id}>{r.name}</option>
                            ))}
                        </Select>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                            Live
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {statusColumns.map((column) => {
                        const columnOrders = getOrdersByStatus(column.key);
                        return (
                            <div key={column.key} className="space-y-4">
                                <div className={`rounded-xl ${column.bgColor} px-4 py-3 border ${column.borderColor}`}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${column.color}`} />
                                            <h3 className="font-semibold text-gray-900">{column.label}</h3>
                                        </div>
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-gray-700 shadow-sm">
                                            {columnOrders.length}
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    {columnOrders.map((order) => (
                                        <OrderCard
                                            key={order.id}
                                            order={order}
                                            onStatusUpdate={handleStatusUpdate}
                                        />
                                    ))}
                                    {columnOrders.length === 0 && (
                                        <div className="rounded-xl border-2 border-dashed border-gray-200 py-8 text-center">
                                            <p className="text-sm text-gray-400">No orders</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
