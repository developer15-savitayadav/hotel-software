import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ShowSupplier({ supplier }) {
    return (
        <AuthenticatedLayout>
            <Head title={`Supplier - ${supplier.name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-xl font-bold shadow-lg">
                            {supplier.name?.charAt(0)}
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold text-gray-900">{supplier.name}</h1>
                                <Badge variant={supplier.is_active ? 'success' : 'danger'}>
                                    {supplier.is_active ? 'Active' : 'Inactive'}
                                </Badge>
                            </div>
                            <p className="mt-1 text-sm text-gray-600">Supplier Profile</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('suppliers.edit', supplier.id)}>
                            <Button variant="secondary">Edit</Button>
                        </Link>
                        <Link href={route('suppliers.index')}>
                            <Button variant="ghost">Back</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <span className="text-sm text-gray-500">Contact Person</span>
                                    <p className="mt-1 font-medium text-gray-900">{supplier.contact_person || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Email</span>
                                    <p className="mt-1 font-medium text-gray-900">{supplier.email || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Phone</span>
                                    <p className="mt-1 font-medium text-gray-900">{supplier.phone || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Credit Limit</span>
                                    <p className="mt-1 font-medium text-gray-900">{supplier.credit_limit ? formatCurrency(supplier.credit_limit) : '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Payment Terms</span>
                                    <p className="mt-1 font-medium text-gray-900">{supplier.payment_terms_days ? `${supplier.payment_terms_days} days` : '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Created</span>
                                    <p className="mt-1 font-medium text-gray-900">{formatDate(supplier.created_at)}</p>
                                </div>
                            </div>
                            {supplier.address && (
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <span className="text-sm text-gray-500">Address</span>
                                    <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{supplier.address}</p>
                                </div>
                            )}
                            {supplier.notes && (
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <span className="text-sm text-gray-500">Notes</span>
                                    <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{supplier.notes}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Stats</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                                    <span className="text-sm text-gray-500">Purchase Orders</span>
                                    <span className="text-lg font-bold text-gray-900">{supplier.purchase_orders_count ?? supplier.purchaseOrders?.length ?? 0}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                                    <span className="text-sm text-gray-500">Inventory Items</span>
                                    <span className="text-lg font-bold text-gray-900">{supplier.inventory_items_count ?? supplier.inventoryItems?.length ?? 0}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                                    <span className="text-sm text-gray-500">Total Spent</span>
                                    <span className="text-lg font-bold text-gray-900">{formatCurrency(supplier.total_spent ?? 0)}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {supplier.purchaseOrders && supplier.purchaseOrders.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Purchase Orders</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PO Number</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {supplier.purchaseOrders.map((po) => (
                                            <tr key={po.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm font-medium text-primary">{po.po_number}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{formatDate(po.order_date)}</td>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">{formatCurrency(po.total_amount)}</td>
                                                <td className="px-6 py-4"><Badge variant={po.status === 'received' ? 'success' : po.status === 'pending' ? 'warning' : 'info'}>{po.status}</Badge></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {supplier.inventoryItems && supplier.inventoryItems.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Inventory Items from this Supplier</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Cost Price</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {supplier.inventoryItems.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.name}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{item.sku || '-'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-900 text-right">
                                                    <Badge variant={item.current_stock <= item.minimum_stock ? 'danger' : 'success'}>
                                                        {item.current_stock}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-900 text-right">{formatCurrency(item.cost_price)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
