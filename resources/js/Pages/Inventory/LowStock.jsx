import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Modal from '@/Components/ui/Modal';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import { formatCurrency } from '@/lib/utils';

export default function LowStock({ items }) {
    const [stockModal, setStockModal] = useState({ show: false, item: null });
    const [stockQty, setStockQty] = useState('');
    const [stockNotes, setStockNotes] = useState('');

    const handleStockSubmit = () => {
        if (!stockModal.item) return;
        router.post(route('inventory.add-stock', stockModal.item.id), {
            quantity: stockQty,
            notes: stockNotes || 'Quick restock from low stock alert',
        }, {
            onSuccess: () => {
                setStockModal({ show: false, item: null });
                setStockQty('');
                setStockNotes('');
            },
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Low Stock Alert" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Low Stock Alert</h1>
                        <p className="mt-1 text-sm text-gray-600">Items that need restocking</p>
                    </div>
                    <Link href={route('inventory.index')}>
                        <Button variant="secondary">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                            </svg>
                            Back to Inventory
                        </Button>
                    </Link>
                </div>

                <div className="rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 via-orange-50 to-amber-50 p-6">
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 shadow-sm">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-red-800">
                                {items?.length ?? 0} Item{(items?.length ?? 0) !== 1 ? 's' : ''} Need Restocking
                            </h2>
                            <p className="text-sm text-red-600">These items have fallen below their minimum or reorder stock levels.</p>
                        </div>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Low Stock Items</CardTitle>
                            <Link href={route('inventory.index')}>
                                <Button variant="ghost" size="sm">View All Inventory</Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Current</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Minimum</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Reorder</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Deficit</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {items?.map((item) => {
                                        const deficit = item.minimum_stock - item.current_stock;
                                        return (
                                            <tr key={item.id} className="hover:bg-red-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-red-500">
                                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <Link href={route('inventory.show', item.id)} className="text-sm font-semibold text-primary hover:underline">{item.name}</Link>
                                                            {item.category && <p className="text-xs text-gray-400">{item.category}</p>}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500 font-mono">{item.sku || '-'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{item.supplier?.name || '-'}</td>
                                                <td className="px-6 py-4 text-sm font-bold text-red-600 text-right whitespace-nowrap">{item.current_stock} {item.unit}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500 text-right whitespace-nowrap">{item.minimum_stock}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500 text-right whitespace-nowrap">{item.reorder_point || '-'}</td>
                                                <td className="px-6 py-4 text-right whitespace-nowrap">
                                                    <Badge variant="danger">-{deficit > 0 ? deficit : 0}</Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button size="sm" onClick={() => setStockModal({ show: true, item })}>
                                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                                            </svg>
                                                            Restock
                                                        </Button>
                                                        <Link href={route('inventory.show', item.id)}>
                                                            <Button variant="ghost" size="sm">View</Button>
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            {(!items || items.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-green-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="mt-2 text-sm font-medium text-gray-900">All stocked up!</p>
                                    <p className="mt-1 text-sm text-gray-500">No items are currently below their stock levels.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Modal
                show={stockModal.show}
                onClose={() => {
                    setStockModal({ show: false, item: null });
                    setStockQty('');
                    setStockNotes('');
                }}
                title={`Restock - ${stockModal.item?.name || ''}`}
                maxWidth="sm"
            >
                <div className="space-y-4">
                    {stockModal.item && (
                        <div className="flex items-center gap-4 p-3 rounded-lg bg-gray-50">
                            <div className="text-center">
                                <p className="text-xs text-gray-500">Current</p>
                                <p className="text-lg font-bold text-red-600">{stockModal.item.current_stock}</p>
                            </div>
                            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                            <div className="text-center">
                                <p className="text-xs text-gray-500">Minimum</p>
                                <p className="text-lg font-bold text-gray-900">{stockModal.item.minimum_stock}</p>
                            </div>
                        </div>
                    )}
                    <div>
                        <Label htmlFor="stock_qty" required>Quantity to Add</Label>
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
                            placeholder="Restock reason..."
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" onClick={() => {
                            setStockModal({ show: false, item: null });
                            setStockQty('');
                            setStockNotes('');
                        }}>Cancel</Button>
                        <Button onClick={handleStockSubmit} disabled={!stockQty || parseInt(stockQty) <= 0}>
                            Add Stock
                        </Button>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
