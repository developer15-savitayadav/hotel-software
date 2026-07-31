import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { formatCurrency, formatDateTime, formatDate } from '@/lib/utils';

const statusSteps = [
    { key: 'pending', label: 'Pending', icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z' },
    { key: 'processing', label: 'Processing', icon: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182' },
    { key: 'ready', label: 'Ready', icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { key: 'delivered', label: 'Delivered', icon: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12' },
];

const statusConfig = {
    pending: { variant: 'warning', label: 'Pending' },
    processing: { variant: 'info', label: 'Processing' },
    ready: { variant: 'success', label: 'Ready' },
    delivered: { variant: 'purple', label: 'Delivered' },
    cancelled: { variant: 'danger', label: 'Cancelled' },
};

export default function LaundryShow({ laundryOrder }) {
    const order = laundryOrder;
    const currentStepIndex = statusSteps.findIndex(s => s.key === order.status);

    const updateStatus = (newStatus) => {
        router.put(route('laundry.update-status', order.id), { status: newStatus }, { preserveState: true });
    };

    const nextStatus = () => {
        if (currentStepIndex < statusSteps.length - 1) {
            return statusSteps[currentStepIndex + 1].key;
        }
        return null;
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Laundry Order #${order.order_number}`} />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <Link href={route('laundry.index')} className="text-gray-400 hover:text-gray-600">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                </svg>
                            </Link>
                            <h1 className="text-2xl font-bold text-gray-900">Order #{order.order_number}</h1>
                            <Badge variant={statusConfig[order.status]?.variant || 'default'}>
                                {statusConfig[order.status]?.label || order.status}
                            </Badge>
                        </div>
                        <p className="mt-1 text-sm text-gray-600 ml-8">Created {formatDateTime(order.created_at)}</p>
                    </div>
                    <div className="flex gap-2">
                        {nextStatus() && (
                            <Button onClick={() => updateStatus(nextStatus())}>
                                Mark as {statusConfig[nextStatus()]?.label}
                            </Button>
                        )}
                        {order.status === 'pending' && (
                            <Button variant="danger" onClick={() => updateStatus('cancelled')}>Cancel Order</Button>
                        )}
                    </div>
                </div>

                <Card>
                    <CardContent className="py-6">
                        <div className="relative">
                            <div className="absolute left-0 top-4 h-0.5 w-full bg-gray-200">
                                <div className="h-full bg-primary transition-all" style={{ width: `${currentStepIndex >= 0 ? (currentStepIndex / (statusSteps.length - 1)) * 100 : 0}%` }} />
                            </div>
                            <div className="relative flex justify-between">
                                {statusSteps.map((step, index) => {
                                    const isCompleted = index <= currentStepIndex;
                                    const isCurrent = index === currentStepIndex;
                                    return (
                                        <div key={step.key} className="flex flex-col items-center">
                                            <div className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${
                                                isCompleted
                                                    ? 'border-primary bg-primary text-white'
                                                    : 'border-gray-300 bg-white text-gray-400'
                                            } ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}>
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d={step.icon} />
                                                </svg>
                                            </div>
                                            <span className={`mt-2 text-xs font-medium ${isCompleted ? 'text-primary' : 'text-gray-400'}`}>
                                                {step.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-1">
                        <CardHeader>
                            <CardTitle>Order Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase">Guest</p>
                                <p className="text-sm font-medium text-gray-900">{order.guest_stay?.guest?.first_name} {order.guest_stay?.guest?.last_name}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase">Room</p>
                                <p className="text-sm font-medium text-gray-900">Room {order.guest_stay?.room?.room_number}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase">Check-in Date</p>
                                <p className="text-sm text-gray-900">{formatDate(order.guest_stay?.check_in_date)}</p>
                            </div>
                            {order.notes && (
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase">Notes</p>
                                    <p className="text-sm text-gray-900">{order.notes}</p>
                                </div>
                            )}
                            <div className="border-t border-gray-200 pt-4">
                                <p className="text-xs font-medium text-gray-500 uppercase">Total Amount</p>
                                <p className="text-2xl font-bold text-gray-900">{formatCurrency(order.total_amount)}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Order Items</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Qty</th>
                                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Unit Price</th>
                                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {order.laundry_order_items?.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3">
                                                    <p className="text-sm font-medium text-gray-900">{item.laundry_item?.name}</p>
                                                    {item.special_instructions && (
                                                        <p className="text-xs text-gray-500 mt-1 italic">"{item.special_instructions}"</p>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <Badge variant="default">{item.laundry_item?.category}</Badge>
                                                </td>
                                                <td className="px-4 py-3 text-center text-sm text-gray-900">{item.quantity}</td>
                                                <td className="px-4 py-3 text-right text-sm text-gray-900">{formatCurrency(item.unit_price)}</td>
                                                <td className="px-4 py-3 text-right text-sm font-medium text-gray-900">{formatCurrency(item.subtotal)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="bg-gray-50">
                                        <tr>
                                            <td colSpan="4" className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Total</td>
                                            <td className="px-4 py-3 text-right text-sm font-bold text-primary">{formatCurrency(order.total_amount)}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
