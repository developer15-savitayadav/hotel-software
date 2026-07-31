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

const dietaryBadgeClasses = {
    vegetarian: 'bg-green-100 text-green-800',
    vegan: 'bg-emerald-100 text-emerald-800',
    'gluten-free': 'bg-amber-100 text-amber-800',
};

export default function RestaurantMenu({ menuItems, categories }) {
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ show: false, item: null });
    const [categoryFilter, setCategoryFilter] = useState('all');

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        description: '',
        price: '',
        food_category_id: '',
        image: '',
        is_available: true,
        is_active: true,
        dietary_tags: [],
        preparation_time: '',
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
            description: item.description || '',
            price: item.price,
            food_category_id: item.food_category_id || '',
            image: item.image || '',
            is_available: item.is_available,
            is_active: item.is_active,
            dietary_tags: item.dietary_tags || [],
            preparation_time: item.preparation_time || '',
        });
        setShowModal(true);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingItem) {
            put(route('restaurant.menu.update', editingItem.id), {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        } else {
            post(route('restaurant.menu.store'), {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        }
    };

    const handleDelete = () => {
        if (deleteModal.item) {
            router.delete(route('restaurant.menu.destroy', deleteModal.item.id), {
                onSuccess: () => setDeleteModal({ show: false, item: null }),
            });
        }
    };

    const toggleAvailability = (item) => {
        put(route('restaurant.menu.update', item.id), { is_available: !item.is_available }, { preserveState: true });
    };

    const toggleDietaryTag = (tag) => {
        const currentTags = data.dietary_tags || [];
        if (currentTags.includes(tag)) {
            setData('dietary_tags', currentTags.filter(t => t !== tag));
        } else {
            setData('dietary_tags', [...currentTags, tag]);
        }
    };

    const filteredItems = menuItems?.filter(item => {
        if (categoryFilter !== 'all' && item.food_category_id != categoryFilter) return false;
        return true;
    });

    return (
        <AuthenticatedLayout>
            <Head title="Restaurant Menu" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage restaurant menu items and pricing</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add Menu Item
                    </Button>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2">
                    <Button variant={categoryFilter === 'all' ? 'primary' : 'secondary'} size="sm" onClick={() => setCategoryFilter('all')}>
                        All
                    </Button>
                    {categories?.map((cat) => (
                        <Button key={cat.id} variant={categoryFilter == cat.id ? 'primary' : 'secondary'} size="sm" onClick={() => setCategoryFilter(cat.id)}>
                            {cat.name}
                        </Button>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredItems?.map((item) => (
                        <Card key={item.id} className={`group relative overflow-hidden transition-all hover:shadow-lg ${!item.is_active ? 'opacity-50' : ''}`}>
                            {item.image ? (
                                <div className="relative h-40 overflow-hidden">
                                    <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                    <div className="absolute bottom-3 left-3 right-3">
                                        <p className="text-sm font-bold text-white">{item.name}</p>
                                    </div>
                                    <div className="absolute top-3 right-3">
                                        <Badge variant={item.is_available ? 'success' : 'danger'}>
                                            {item.is_available ? 'Available' : 'Unavailable'}
                                        </Badge>
                                    </div>
                                </div>
                            ) : (
                                <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                                    <svg className="h-16 w-16 text-primary/30" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 11-3-3l1.5-.75m0 0V9.5a2.25 2.25 0 012.25-2.25h1.5a2.25 2.25 0 012.25 2.25V18" />
                                    </svg>
                                    <div className="absolute top-3 right-3">
                                        <Badge variant={item.is_available ? 'success' : 'danger'}>
                                            {item.is_available ? 'Available' : 'Unavailable'}
                                        </Badge>
                                    </div>
                                </div>
                            )}
                            <CardContent className="space-y-3">
                                {item.image ? (
                                    <></>
                                ) : (
                                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                )}
                                {item.image && <></>}
                                <div className="flex items-center justify-between">
                                    <p className="text-lg font-bold text-primary">{formatCurrency(item.price)}</p>
                                    <Badge variant="default">{item.food_category?.name || 'Uncategorized'}</Badge>
                                </div>
                                {item.description && (
                                    <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
                                )}
                                {item.dietary_tags && item.dietary_tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        {item.dietary_tags.map((tag) => (
                                            <span key={tag} className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${dietaryBadgeClasses[tag] || 'bg-gray-100 text-gray-800'}`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {item.preparation_time && (
                                    <p className="text-xs text-gray-400">Prep: {item.preparation_time}</p>
                                )}
                            </CardContent>
                            <div className="border-t border-gray-100 px-4 py-3 flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => openEditModal(item)}>Edit</Button>
                                <Button variant="ghost" size="sm" onClick={() => toggleAvailability(item)}>
                                    {item.is_available ? 'Hide' : 'Show'}
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 ml-auto" onClick={() => setDeleteModal({ show: true, item })}>
                                    Delete
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>

                {(!filteredItems || filteredItems.length === 0) && (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 11-3-3l1.5-.75m0 0V9.5a2.25 2.25 0 012.25-2.25h1.5a2.25 2.25 0 012.25 2.25V18" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-500">No menu items found.</p>
                            <div className="mt-4">
                                <Button onClick={openCreateModal}>Add First Item</Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <Modal show={showModal} onClose={() => { setShowModal(false); reset(); }} title={editingItem ? 'Edit Menu Item' : 'Add Menu Item'} maxWidth="lg">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <Label htmlFor="name" required>Item Name</Label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="e.g., Grilled Salmon" />
                        <InputError message={errors.name} />
                    </div>
                    <div>
                        <Label htmlFor="description">Description</Label>
                        <textarea id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} rows={2} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Describe the dish..." />
                        <InputError message={errors.description} />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <Label htmlFor="price" required>Price</Label>
                            <Input id="price" type="number" step="0.01" value={data.price} onChange={(e) => setData('price', e.target.value)} placeholder="0.00" />
                            <InputError message={errors.price} />
                        </div>
                        <div>
                            <Label htmlFor="food_category_id">Category</Label>
                            <Select id="food_category_id" value={data.food_category_id} onChange={(e) => setData('food_category_id', e.target.value)}>
                                <option value="">Select Category</option>
                                {categories?.map((cat) => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </Select>
                            <InputError message={errors.food_category_id} />
                        </div>
                        <div>
                            <Label htmlFor="preparation_time">Prep Time</Label>
                            <Input id="preparation_time" value={data.preparation_time} onChange={(e) => setData('preparation_time', e.target.value)} placeholder="e.g., 15 min" />
                            <InputError message={errors.preparation_time} />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="image">Image URL</Label>
                        <Input id="image" value={data.image} onChange={(e) => setData('image', e.target.value)} placeholder="https://..." />
                        <InputError message={errors.image} />
                    </div>
                    <div>
                        <Label>Dietary Tags</Label>
                        <div className="flex gap-3 mt-1">
                            {['vegetarian', 'vegan', 'gluten-free'].map((tag) => (
                                <button key={tag} type="button" onClick={() => toggleDietaryTag(tag)} className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                                    (data.dietary_tags || []).includes(tag)
                                        ? dietaryBadgeClasses[tag]
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                }`}>
                                    {(data.dietary_tags || []).includes(tag) && (
                                        <svg className="mr-1 h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                    )}
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="is_available" checked={data.is_available} onChange={(e) => setData('is_available', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                            <Label htmlFor="is_available" className="mb-0">Available</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                            <Label htmlFor="is_active" className="mb-0">Active</Label>
                        </div>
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
                title="Delete Menu Item"
                message={`Are you sure you want to delete "${deleteModal.item?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
