import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Modal from '@/Components/ui/Modal';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import { formatCurrency, formatDateTime } from '@/lib/utils';

export default function ShowInventoryItem({ item }) {
    const [stockModal, setStockModal] = useState({ show: false, type: 'add' });
    const [stockQty, setStockQty] = useState('');
    const [stockNotes, setStockNotes] = useState('');

    const isLow = item.current_stock <= item.minimum_stock;
    const stockPercentage = item.maximum_stock ? Math.min((item.current_stock / item.maximum_stock) * 100, 100) : null;

    const handleStockSubmit = () => {
        const routeName = stockModal.type === 'add' ? 'inventory.add-stock' : 'inventory.remove-stock';
        router.post(route(routeName, item.id), {
            quantity: stockQty,
            notes: stockNotes,
        }, {
            onSuccess: () => {
                setStockModal({ show: false, type: 'add' });
                setStockQty('');
                setStockNotes('');
            },
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Item - ${item.name}`} />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white text-xl font-bold shadow-lg ${isLow ? 'bg-gradient-to-br from-red-500 to-orange-600' : 'bg-gradient-to-br from-emerald-500 to-teal-600'}`}>
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                            </svg>
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold text-gray-900">{item.name}</h1>
                                <Badge variant={isLow ? 'danger' : 'success'}>
                                    {isLow ? 'Low Stock' : 'In Stock'}
                                </Badge>
                            </div>
                            <p className="mt-1 text-sm text-gray-600">
                                {item.sku && <span className="font-mono">SKU: {item.sku}</span>}
                                {item.category && <span className="ml-2">| {item.category}</span>}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button className="bg-green-600 hover:bg-green-500" onClick={() => setStockModal({ show: true, type: 'add' })}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add Stock
                        </Button>
                        <Button variant="danger" onClick={() => setStockModal({ show: true, type: 'remove' })}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                            </svg>
                            Remove Stock
                        </Button>
                        <Link href={route('inventory.edit', item.id)}>
                            <Button variant="secondary">Edit</Button>
                        </Link>
                        <Link href={route('inventory.index')}>
                            <Button variant="ghost">Back</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Item Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <span className="text-sm text-gray-500">Supplier</span>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {item.supplier ? (
                                            <Link href={route('suppliers.show', item.supplier.id)} className="text-primary hover:underline">{item.supplier.name}</Link>
                                        ) : '-'}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Unit</span>
                                    <p className="mt-1 font-medium text-gray-900 capitalize">{item.unit || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Cost Price</span>
                                    <p className="mt-1 font-medium text-gray-900">{item.cost_price ? formatCurrency(item.cost_price) : '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Category</span>
                                    <p className="mt-1">{item.category ? <Badge variant="info">{item.category}</Badge> : '-'}</p>
                                </div>
                            </div>
                            {item.description && (
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <span className="text-sm text-gray-500">Description</span>
                                    <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{item.description}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Stock Level</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="text-center">
                                    <p className={`text-4xl font-bold ${isLow ? 'text-red-600' : 'text-emerald-600'}`}>{item.current_stock}</p>
                                    <p className="text-sm text-gray-500 mt-1">units in stock</p>
                                </div>
                                {stockPercentage !== null && (
                                    <div>
                                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                                            <span>Stock Level</span>
                                            <span>{Math.round(stockPercentage)}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                                            <div
                                                className={`h-2.5 rounded-full transition-all ${isLow ? 'bg-red-500' : 'bg-emerald-500'}`}
                                                style={{ width: `${stockPercentage}%` }}
                                            />
                                        </div>
                                    </div>
                                )}
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Minimum</span>
                                        <span className="font-medium">{item.minimum_stock}</span>
                                    </div>
                                    {item.maximum_stock && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Maximum</span>
                                            <span className="font-medium">{item.maximum_stock}</span>
                                        </div>
                                    )}
                                    {item.reorder_point && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Reorder Point</span>
                                            <span className="font-medium">{item.reorder_point}</span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {item.stock_movements && item.stock_movements.length > 0 && (
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Recent Stock Movements</CardTitle>
                                <span className="text-sm text-gray-500">{item.stock_movements.length} records</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reference</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">By</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {item.stock_movements.map((movement) => (
                                            <tr key={movement.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{formatDateTime(movement.created_at)}</td>
                                                <td className="px-6 py-4">
                                                    <Badge variant={movement.type === 'in' ? 'success' : 'danger'}>
                                                        {movement.type === 'in' ? 'Stock In' : 'Stock Out'}
                                                    </Badge>
                                                </td>
                                                <td className={`px-6 py-4 text-sm font-semibold text-right whitespace-nowrap ${movement.type === 'in' ? 'text-green-600' : 'text-red-600'}`}>
                                                    {movement.type === 'in' ? '+' : '-'}{movement.quantity}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{movement.reference || '-'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500 max-w-[200px] truncate">{movement.notes || '-'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{movement.user?.name || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <Modal
                show={stockModal.show}
                onClose={() => {
                    setStockModal({ show: false, type: 'add' });
                    setStockQty('');
                    setStockNotes('');
                }}
                title={`${stockModal.type === 'add' ? 'Add' : 'Remove'} Stock - ${item.name}`}
                maxWidth="sm"
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-50">
                        <span className="text-sm text-gray-500">Current Stock:</span>
                        <span className="font-bold text-gray-900">{item.current_stock} {item.unit}</span>
                    </div>
                    <div>
                        <Label htmlFor="stock_qty" required>Quantity</Label>
                        <Input
                            id="stock_qty"
                            type="number"
                            min="1"
                            value={stockQty}
                            onChange={(e) => setStockQty(e.target.value)}
                            placeholder="Enter quantity"
                        />
                    </div>
                    <div>
                        <Label htmlFor="stock_notes">Notes</Label>
                        <textarea
                            id="stock_notes"
                            value={stockNotes}
                            onChange={(e) => setStockNotes(e.target.value)}
                            rows={2}
                            className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            placeholder="Optional notes..."
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" onClick={() => {
                            setStockModal({ show: false, type: 'add' });
                            setStockQty('');
                            setStockNotes('');
                        }}>Cancel</Button>
                        <Button variant={stockModal.type === 'add' ? 'primary' : 'danger'} onClick={handleStockSubmit} disabled={!stockQty || parseInt(stockQty) <= 0}>
                            {stockModal.type === 'add' ? 'Add Stock' : 'Remove Stock'}
                        </Button>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
