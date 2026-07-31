import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useState } from 'react';

const emptyForm = {
    code: '',
    description: '',
    type: 'percentage',
    value: '',
    min_order_amount: '',
    max_discount_amount: '',
    usage_limit: '',
    starts_at: '',
    expires_at: '',
};

export default function Index({ coupons }) {
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm(emptyForm);

    const openCreate = () => {
        reset();
        setEditingId(null);
        setShowModal(true);
    };

    const openEdit = (coupon) => {
        setData({
            code: coupon.code || '',
            description: coupon.description || '',
            type: coupon.type || 'percentage',
            value: coupon.value || '',
            min_order_amount: coupon.min_order_amount || '',
            max_discount_amount: coupon.max_discount_amount || '',
            usage_limit: coupon.usage_limit || '',
            starts_at: coupon.starts_at ? coupon.starts_at.split('T')[0] : '',
            expires_at: coupon.expires_at ? coupon.expires_at.split('T')[0] : '',
        });
        setEditingId(coupon.id);
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            put(route('coupons.update', editingId), {
                onSuccess: () => { reset(); setShowModal(false); setEditingId(null); },
            });
        } else {
            post(route('coupons.store'), {
                onSuccess: () => { reset(); setShowModal(false); },
            });
        }
    };

    const toggleStatus = (id) => {
        router.post(route('coupons.toggle-status', id));
    };

    const handleDelete = () => {
        router.delete(route('coupons.destroy', deletingId), {
            onSuccess: () => setDeletingId(null),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Coupons" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Coupons</h1>
                    <Button onClick={openCreate}>Add Coupon</Button>
                </div>

                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50">
                                    <th className="px-4 py-3 text-left font-medium">Code</th>
                                    <th className="px-4 py-3 text-left font-medium">Type</th>
                                    <th className="px-4 py-3 text-left font-medium">Value</th>
                                    <th className="px-4 py-3 text-left font-medium">Min Order</th>
                                    <th className="px-4 py-3 text-left font-medium">Usage</th>
                                    <th className="px-4 py-3 text-left font-medium">Valid From</th>
                                    <th className="px-4 py-3 text-left font-medium">Expires</th>
                                    <th className="px-4 py-3 text-left font-medium">Status</th>
                                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {coupons.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={9} className="px-4 py-12 text-center text-gray-500">
                                            No coupons found.
                                        </td>
                                    </tr>
                                ) : (
                                    coupons.data.map((coupon) => (
                                        <tr key={coupon.id} className="border-b hover:bg-gray-50">
                                            <td className="px-4 py-3 font-mono font-bold">{coupon.code}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant={coupon.type === 'percentage' ? 'info' : 'success'}>
                                                    {coupon.type}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3">
                                                {coupon.type === 'percentage' ? `${coupon.value}%` : formatCurrency(coupon.value)}
                                            </td>
                                            <td className="px-4 py-3">
                                                {coupon.min_order_amount ? formatCurrency(coupon.min_order_amount) : '—'}
                                            </td>
                                            <td className="px-4 py-3">
                                                {coupon.used_count ?? 0} / {coupon.usage_limit ?? '∞'}
                                            </td>
                                            <td className="px-4 py-3">{coupon.starts_at ? formatDate(coupon.starts_at) : '—'}</td>
                                            <td className="px-4 py-3">{coupon.expires_at ? formatDate(coupon.expires_at) : '—'}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant={coupon.is_active ? 'success' : 'danger'}>
                                                    {coupon.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <div className="flex justify-end gap-1">
                                                    <Button size="sm" variant="secondary" onClick={() => openEdit(coupon)}>
                                                        Edit
                                                    </Button>
                                                    <Button size="sm" variant={coupon.is_active ? 'warning' : 'success'} onClick={() => toggleStatus(coupon.id)}>
                                                        {coupon.is_active ? 'Deactivate' : 'Activate'}
                                                    </Button>
                                                    <Button size="sm" variant="danger" onClick={() => setDeletingId(coupon.id)}>
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>

                <Pagination links={coupons.links} />
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <CardHeader>
                            <CardTitle>{editingId ? 'Edit Coupon' : 'Add Coupon'}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <Label>Code *</Label>
                                    <Input value={data.code} onChange={(e) => setData('code', e.target.value.toUpperCase())} placeholder="e.g. SUMMER20" />
                                    <InputError message={errors.code} />
                                </div>
                                <div>
                                    <Label>Description</Label>
                                    <Input value={data.description} onChange={(e) => setData('description', e.target.value)} placeholder="Coupon description" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label>Type *</Label>
                                        <Select value={data.type} onChange={(e) => setData('type', e.target.value)}>
                                            <option value="percentage">Percentage</option>
                                            <option value="fixed">Fixed Amount</option>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label>Value *</Label>
                                        <Input type="number" step="0.01" value={data.value} onChange={(e) => setData('value', e.target.value)} />
                                        <InputError message={errors.value} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label>Min Order Amount</Label>
                                        <Input type="number" step="0.01" value={data.min_order_amount} onChange={(e) => setData('min_order_amount', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label>Max Discount Amount</Label>
                                        <Input type="number" step="0.01" value={data.max_discount_amount} onChange={(e) => setData('max_discount_amount', e.target.value)} />
                                    </div>
                                </div>
                                <div>
                                    <Label>Usage Limit</Label>
                                    <Input type="number" value={data.usage_limit} onChange={(e) => setData('usage_limit', e.target.value)} placeholder="Leave empty for unlimited" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label>Starts At</Label>
                                        <Input type="date" value={data.starts_at} onChange={(e) => setData('starts_at', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label>Expires At</Label>
                                        <Input type="date" value={data.expires_at} onChange={(e) => setData('expires_at', e.target.value)} />
                                    </div>
                                </div>
                                <div className="flex justify-end gap-2 pt-2">
                                    <Button type="button" variant="secondary" onClick={() => { setShowModal(false); reset(); }}>Cancel</Button>
                                    <Button type="submit" disabled={processing}>{editingId ? 'Update' : 'Create'}</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            )}

            <ConfirmDialog
                isOpen={!!deletingId}
                onClose={() => setDeletingId(null)}
                onConfirm={handleDelete}
                title="Delete Coupon"
                message="Are you sure you want to delete this coupon?"
                confirmText="Delete"
                variant="danger"
            />
        </AuthenticatedLayout>
    );
}
