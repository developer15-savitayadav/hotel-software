import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import Modal from '@/Components/ui/Modal';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';
import { formatCurrency } from '@/lib/utils';

export default function InventoryIndex({ items, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [deleteModal, setDeleteModal] = useState({ show: false, item: null });
    const [stockModal, setStockModal] = useState({ show: false, item: null, type: 'add' });
    const [stockQty, setStockQty] = useState('');
    const [stockNotes, setStockNotes] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('inventory.index'), { search }, { preserveState: true });
    };

    const handleDelete = () => {
        if (deleteModal.item) {
            router.delete(route('inventory.destroy', deleteModal.item.id), {
                onSuccess: () => setDeleteModal({ show: false, item: null }),
            });
        }
    };

    const handleStockSubmit = () => {
        const routeName = stockModal.type === 'add' ? 'inventory.add-stock' : 'inventory.remove-stock';
        router.post(route(routeName, stockModal.item.id), {
            quantity: stockQty,
            notes: stockNotes,
        }, {
            onSuccess: () => {
                setStockModal({ show: false, item: null, type: 'add' });
                setStockQty('');
                setStockNotes('');
            },
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Inventory" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage stock levels and inventory items</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('inventory.low-stock')}>
                            <Button variant="secondary">
                                <svg className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                                Low Stock
                            </Button>
                        </Link>
                        <Link href={route('inventory.create')}>
                            <Button>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                Add Item
                            </Button>
                        </Link>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Items</CardTitle>
                            <form onSubmit={handleSearch} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Search items..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="block w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                                <Button type="submit" variant="secondary" size="sm">Search</Button>
                            </form>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Min Stock</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {items?.data?.map((item) => {
                                        const isLow = item.current_stock <= item.minimum_stock;
                                        return (
                                            <tr key={item.id} className={`hover:bg-gray-50 transition-colors ${isLow ? 'bg-red-50/50' : ''}`}>
                                                <td className="px-6 py-4">
                                                    <Link href={route('inventory.show', item.id)} className="text-sm font-semibold text-primary hover:underline">
                                                        {item.name}
                                                    </Link>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500 font-mono">{item.sku || '-'}</td>
                                                <td className="px-6 py-4">
                                                    <Badge variant="info">{item.category || '-'}</Badge>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{item.supplier?.name || '-'}</td>
                                                <td className="px-6 py-4 text-sm font-semibold text-right whitespace-nowrap">
                                                    <span className={isLow ? 'text-red-600' : 'text-gray-900'}>{item.current_stock}</span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500 text-right whitespace-nowrap">{item.minimum_stock}</td>
                                                <td className="px-6 py-4">
                                                    <Badge variant={isLow ? 'danger' : 'success'}>
                                                        {isLow ? 'Low Stock' : 'In Stock'}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-1">
                                                        <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700" onClick={() => setStockModal({ show: true, item, type: 'add' })}>
                                                            + Add
                                                        </Button>
                                                        <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700" onClick={() => setStockModal({ show: true, item, type: 'remove' })}>
                                                            - Remove
                                                        </Button>
                                                        <Link href={route('inventory.edit', item.id)}>
                                                            <Button variant="ghost" size="sm">Edit</Button>
                                                        </Link>
                                                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setDeleteModal({ show: true, item })}>
                                                            Delete
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            {(!items?.data || items.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                    </svg>
                                    <p className="mt-2 text-sm text-gray-500">No inventory items found.</p>
                                </div>
                            )}
                        </div>
                        {items?.links && (
                            <div className="mt-4">
                                <Pagination links={items.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, item: null })}
                onConfirm={handleDelete}
                title="Delete Item"
                message={`Are you sure you want to delete "${deleteModal.item?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                danger
            />

            <Modal
                show={stockModal.show}
                onClose={() => {
                    setStockModal({ show: false, item: null, type: 'add' });
                    setStockQty('');
                    setStockNotes('');
                }}
                title={`${stockModal.type === 'add' ? 'Add' : 'Remove'} Stock - ${stockModal.item?.name || ''}`}
                maxWidth="sm"
            >
                <div className="space-y-4">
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
                            setStockModal({ show: false, item: null, type: 'add' });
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
