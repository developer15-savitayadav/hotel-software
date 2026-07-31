import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import Badge from '@/Components/ui/Badge';

export default function EditInventoryItem({ item, suppliers }) {
    const { data, setData, put, processing, errors } = useForm({
        supplier_id: item.supplier_id || '',
        name: item.name || '',
        sku: item.sku || '',
        category: item.category || '',
        description: item.description || '',
        unit: item.unit || 'piece',
        cost_price: item.cost_price || '',
        minimum_stock: item.minimum_stock || '0',
        maximum_stock: item.maximum_stock || '',
        reorder_point: item.reorder_point || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('inventory.update', item.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Item - ${item.name}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Edit Inventory Item</h1>
                        <p className="mt-1 text-sm text-gray-600">Update item information</p>
                    </div>
                    <Link href={route('inventory.index')}>
                        <Button variant="secondary">Back to Inventory</Button>
                    </Link>
                </div>

                <Card>
                    <CardContent className="py-3">
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-500">Current Stock:</span>
                            <Badge variant={item.current_stock <= item.minimum_stock ? 'danger' : 'success'}>
                                {item.current_stock} {item.unit}
                            </Badge>
                            <span className="text-xs text-gray-400">Use Add/Remove Stock to adjust inventory</span>
                        </div>
                    </CardContent>
                </Card>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Item Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <Label htmlFor="name" required>Item Name</Label>
                                    <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                                    <InputError message={errors.name} />
                                </div>
                                <div>
                                    <Label htmlFor="sku">SKU</Label>
                                    <Input id="sku" value={data.sku} onChange={(e) => setData('sku', e.target.value)} />
                                    <InputError message={errors.sku} />
                                </div>
                                <div>
                                    <Label htmlFor="category">Category</Label>
                                    <Input id="category" value={data.category} onChange={(e) => setData('category', e.target.value)} />
                                    <InputError message={errors.category} />
                                </div>
                                <div>
                                    <Label htmlFor="supplier_id">Supplier</Label>
                                    <Select id="supplier_id" value={data.supplier_id} onChange={(e) => setData('supplier_id', e.target.value)}>
                                        <option value="">Select supplier</option>
                                        {suppliers?.map((sup) => (
                                            <option key={sup.id} value={sup.id}>{sup.name}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.supplier_id} />
                                </div>
                                <div>
                                    <Label htmlFor="unit">Unit</Label>
                                    <Select id="unit" value={data.unit} onChange={(e) => setData('unit', e.target.value)}>
                                        <option value="piece">Piece</option>
                                        <option value="kg">Kilogram</option>
                                        <option value="g">Gram</option>
                                        <option value="l">Liter</option>
                                        <option value="ml">Milliliter</option>
                                        <option value="box">Box</option>
                                        <option value="pack">Pack</option>
                                        <option value="roll">Roll</option>
                                    </Select>
                                    <InputError message={errors.unit} />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="description">Description</Label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows={3}
                                        className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                    <InputError message={errors.description} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Pricing & Stock Levels</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="cost_price">Cost Price</Label>
                                    <Input id="cost_price" type="number" step="0.01" min="0" value={data.cost_price} onChange={(e) => setData('cost_price', e.target.value)} />
                                    <InputError message={errors.cost_price} />
                                </div>
                                <div>
                                    <Label htmlFor="minimum_stock">Minimum Stock</Label>
                                    <Input id="minimum_stock" type="number" min="0" value={data.minimum_stock} onChange={(e) => setData('minimum_stock', e.target.value)} />
                                    <InputError message={errors.minimum_stock} />
                                </div>
                                <div>
                                    <Label htmlFor="maximum_stock">Maximum Stock</Label>
                                    <Input id="maximum_stock" type="number" min="0" value={data.maximum_stock} onChange={(e) => setData('maximum_stock', e.target.value)} />
                                    <InputError message={errors.maximum_stock} />
                                </div>
                                <div>
                                    <Label htmlFor="reorder_point">Reorder Point</Label>
                                    <Input id="reorder_point" type="number" min="0" value={data.reorder_point} onChange={(e) => setData('reorder_point', e.target.value)} />
                                    <InputError message={errors.reorder_point} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('inventory.index')}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update Item'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
