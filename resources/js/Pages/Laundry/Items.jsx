import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import Modal from '@/Components/ui/Modal';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency } from '@/lib/utils';

const categories = ['general', 'dry_cleaning', 'pressing', 'specialty'];

export default function LaundryItems({ laundryItems }) {
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ show: false, item: null });
    const [categoryFilter, setCategoryFilter] = useState('all');

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        category: 'general',
        price: '',
        description: '',
        estimated_processing_time: '',
        is_active: true,
    });

    const openCreateModal = () => {
        setEditingItem(null);
        reset();
        setShowModal(true);
    };

    const openEditModal = (item) => {
        setEditingItem(item);
        setData({
            name: item.name,
            category: item.category,
            price: item.price,
            description: item.description || '',
            estimated_processing_time: item.estimated_processing_time || '',
            is_active: item.is_active,
        });
        setShowModal(true);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingItem) {
            put(route('laundry.items.update', editingItem.id), {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        } else {
            post(route('laundry.items.store'), {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        }
    };

    const handleDelete = () => {
        if (deleteModal.item) {
            router.delete(route('laundry.items.destroy', deleteModal.item.id), {
                onSuccess: () => setDeleteModal({ show: false, item: null }),
            });
        }
    };

    const toggleActive = (item) => {
        put(route('laundry.items.update', item.id), { is_active: !item.is_active }, { preserveState: true });
    };

    const filteredItems = laundryItems?.filter(item => {
        if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
        return true;
    });

    const groupedByCategory = filteredItems?.reduce((groups, item) => {
        const cat = item.category || 'general';
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push(item);
        return groups;
    }, {});

    return (
        <AuthenticatedLayout>
            <Head title="Laundry Items" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Laundry Items</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage laundry service items and pricing</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add Item
                    </Button>
                </div>

                <div className="flex gap-2 flex-wrap">
                    <Button variant={categoryFilter === 'all' ? 'primary' : 'secondary'} size="sm" onClick={() => setCategoryFilter('all')}>
                        All ({laundryItems?.length || 0})
                    </Button>
                    {categories.map((cat) => (
                        <Button key={cat} variant={categoryFilter === cat ? 'primary' : 'secondary'} size="sm" onClick={() => setCategoryFilter(cat)}>
                            {cat.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} ({laundryItems?.filter(i => i.category === cat).length || 0})
                        </Button>
                    ))}
                </div>

                {Object.entries(groupedByCategory || {}).map(([category, items]) => (
                    <Card key={category}>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="capitalize">{category.replace(/_/g, ' ')}</CardTitle>
                                <Badge variant="default">{items.length} items</Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {items.map((item) => (
                                    <div key={item.id} className={`relative rounded-xl border p-4 transition-all hover:shadow-md ${item.is_active ? 'border-gray-200 bg-white' : 'border-gray-200 bg-gray-50 opacity-60'}`}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{item.name}</h4>
                                                <p className="mt-1 text-lg font-bold text-primary">{formatCurrency(item.price)}</p>
                                                {item.description && (
                                                    <p className="mt-1 text-xs text-gray-500 line-clamp-2">{item.description}</p>
                                                )}
                                                <div className="mt-3 flex flex-wrap gap-2">
                                                    <Badge variant="default">{item.category}</Badge>
                                                    {item.estimated_processing_time && (
                                                        <Badge variant="info">{item.estimated_processing_time}</Badge>
                                                    )}
                                                </div>
                                            </div>
                                            <Badge variant={item.is_active ? 'success' : 'danger'}>
                                                {item.is_active ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </div>
                                        <div className="mt-4 flex gap-2 border-t border-gray-100 pt-3">
                                            <Button variant="ghost" size="sm" onClick={() => openEditModal(item)}>Edit</Button>
                                            <Button variant="ghost" size="sm" onClick={() => toggleActive(item)}>
                                                {item.is_active ? 'Deactivate' : 'Activate'}
                                            </Button>
                                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setDeleteModal({ show: true, item })}>
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {(!filteredItems || filteredItems.length === 0) && (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-500">No laundry items found.</p>
                            <div className="mt-4">
                                <Button onClick={openCreateModal}>Add First Item</Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <Modal show={showModal} onClose={() => { setShowModal(false); reset(); }} title={editingItem ? 'Edit Laundry Item' : 'Add Laundry Item'} maxWidth="md">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <Label htmlFor="name" required>Item Name</Label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="e.g., Dress Shirt, Silk Blouse" />
                        <InputError message={errors.name} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="category" required>Category</Label>
                            <Select id="category" value={data.category} onChange={(e) => setData('category', e.target.value)}>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
                                ))}
                            </Select>
                            <InputError message={errors.category} />
                        </div>
                        <div>
                            <Label htmlFor="price" required>Price</Label>
                            <Input id="price" type="number" step="0.01" value={data.price} onChange={(e) => setData('price', e.target.value)} placeholder="0.00" />
                            <InputError message={errors.price} />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="estimated_processing_time">Processing Time</Label>
                        <Input id="estimated_processing_time" value={data.estimated_processing_time} onChange={(e) => setData('estimated_processing_time', e.target.value)} placeholder="e.g., 24 hours, 2-3 days" />
                        <InputError message={errors.estimated_processing_time} />
                    </div>
                    <div>
                        <Label htmlFor="description">Description</Label>
                        <textarea id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} rows={2} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Optional description..." />
                        <InputError message={errors.description} />
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                        <Label htmlFor="is_active" className="mb-0">Active (available for orders)</Label>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button variant="secondary" type="button" onClick={() => { setShowModal(false); reset(); }}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Saving...' : editingItem ? 'Update Item' : 'Create Item'}</Button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, item: null })}
                onConfirm={handleDelete}
                title="Delete Item"
                message={`Are you sure you want to delete "${deleteModal.item?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
