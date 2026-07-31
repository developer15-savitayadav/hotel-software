import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';
import Modal from '@/Components/ui/Modal';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { cn } from '@/lib/utils';

const categoryIcons = [
    'M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 11-3-3l1.5-.75m0 0V9.5a2.25 2.25 0 012.25-2.25h1.5a2.25 2.25 0 012.25 2.25V18',
    'M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z',
    'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z',
];

export default function RestaurantCategories({ categories }) {
    const [showModal, setShowModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ show: false, category: null });

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        slug: '',
        description: '',
        sort_order: 0,
        is_active: true,
    });

    const openCreateModal = () => {
        setEditingCategory(null);
        reset();
        setShowModal(true);
    };

    const openEditModal = (category) => {
        setEditingCategory(category);
        setData({
            name: category.name,
            slug: category.slug || '',
            description: category.description || '',
            sort_order: category.sort_order || 0,
            is_active: category.is_active,
        });
        setShowModal(true);
    };

    const generateSlug = (name) => {
        return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    };

    const handleNameChange = (e) => {
        const name = e.target.value;
        setData('name', name);
        if (!editingCategory || data.slug === generateSlug(editingCategory.name)) {
            setData('slug', generateSlug(name));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingCategory) {
            put(route('restaurant.categories.update', editingCategory.id), {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        } else {
            post(route('restaurant.categories.store'), {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        }
    };

    const handleDelete = () => {
        if (deleteModal.category) {
            router.delete(route('restaurant.categories.destroy', deleteModal.category.id), {
                onSuccess: () => setDeleteModal({ show: false, category: null }),
            });
        }
    };

    const toggleActive = (category) => {
        put(route('restaurant.categories.update', category.id), { is_active: !category.is_active }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Menu Categories" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Menu Categories</h1>
                        <p className="mt-1 text-sm text-gray-600">Organize your menu into categories</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add Category
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {categories?.map((category, index) => (
                        <Card key={category.id} className={cn("relative overflow-hidden transition-all hover:shadow-lg", !category.is_active && "opacity-50")}>
                            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-primary-light" />
                            <CardContent className="py-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5">
                                        <svg className="h-7 w-7 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d={categoryIcons[index % categoryIcons.length]} />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-semibold text-gray-900 truncate">{category.name}</h3>
                                            {!category.is_active && <Badge variant="danger">Hidden</Badge>}
                                        </div>
                                        <p className="text-xs text-gray-500 font-mono">/{category.slug}</p>
                                        {category.description && (
                                            <p className="mt-2 text-sm text-gray-500 line-clamp-2">{category.description}</p>
                                        )}
                                        <div className="mt-3 flex items-center gap-3">
                                            <Badge variant="default">{category.menu_items_count || 0} items</Badge>
                                            <span className="text-xs text-gray-400">Order: {category.sort_order}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                            <div className="border-t border-gray-100 px-4 py-3 flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => openEditModal(category)}>Edit</Button>
                                <Button variant="ghost" size="sm" onClick={() => toggleActive(category)}>
                                    {category.is_active ? 'Hide' : 'Show'}
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 ml-auto" onClick={() => setDeleteModal({ show: true, category })}>
                                    Delete
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>

                {(!categories || categories.length === 0) && (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-500">No categories found.</p>
                            <div className="mt-4">
                                <Button onClick={openCreateModal}>Add First Category</Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <Modal show={showModal} onClose={() => { setShowModal(false); reset(); }} title={editingCategory ? 'Edit Category' : 'Add Category'} maxWidth="md">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <Label htmlFor="name" required>Category Name</Label>
                        <Input id="name" value={data.name} onChange={handleNameChange} placeholder="e.g., Appetizers, Main Course" />
                        <InputError message={errors.name} />
                    </div>
                    <div>
                        <Label htmlFor="slug">Slug</Label>
                        <Input id="slug" value={data.slug} onChange={(e) => setData('slug', e.target.value)} placeholder="auto-generated-from-name" className="font-mono text-xs" />
                        <InputError message={errors.slug} />
                    </div>
                    <div>
                        <Label htmlFor="description">Description</Label>
                        <textarea id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} rows={2} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Optional description..." />
                        <InputError message={errors.description} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="sort_order">Sort Order</Label>
                            <Input id="sort_order" type="number" value={data.sort_order} onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)} />
                            <InputError message={errors.sort_order} />
                        </div>
                        <div className="flex items-end pb-1">
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                                <Label htmlFor="is_active" className="mb-0">Active (visible on menu)</Label>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <Button variant="secondary" type="button" onClick={() => { setShowModal(false); reset(); }}>Cancel</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Saving...' : editingCategory ? 'Update Category' : 'Create Category'}</Button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, category: null })}
                onConfirm={handleDelete}
                title="Delete Category"
                message={`Are you sure you want to delete "${deleteModal.category?.name}"? Menu items in this category will need to be reassigned.`}
                confirmText="Delete"
                danger
            />
        </AuthenticatedLayout>
    );
}
