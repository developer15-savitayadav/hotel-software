import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';

export default function EditExpense({ expense, categories, suppliers }) {
    const { data, setData, put, processing, errors } = useForm({
        expense_category_id: expense.expense_category_id || '',
        supplier_id: expense.supplier_id || '',
        reference_number: expense.reference_number || '',
        description: expense.description || '',
        amount: expense.amount || '',
        tax_amount: expense.tax_amount || '',
        expense_date: expense.expense_date || '',
        payment_method: expense.payment_method || 'cash',
        notes: expense.notes || '',
        status: expense.status || 'pending',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('expenses.update', expense.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Expense - ${expense.description}`} />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Edit Expense</h1>
                        <p className="mt-1 text-sm text-gray-600">Update expense information</p>
                    </div>
                    <Link href={route('expenses.index')}>
                        <Button variant="secondary">Back to Expenses</Button>
                    </Link>
                </div>

                <form onSubmit={submit}>
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Expense Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="expense_category_id" required>Category</Label>
                                    <Select id="expense_category_id" value={data.expense_category_id} onChange={(e) => setData('expense_category_id', e.target.value)}>
                                        <option value="">Select category</option>
                                        {categories?.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </Select>
                                    <InputError message={errors.expense_category_id} />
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
                                <div className="sm:col-span-2">
                                    <Label htmlFor="description" required>Description</Label>
                                    <Input id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                                    <InputError message={errors.description} />
                                </div>
                                <div>
                                    <Label htmlFor="reference_number">Reference Number</Label>
                                    <Input id="reference_number" value={data.reference_number} onChange={(e) => setData('reference_number', e.target.value)} />
                                    <InputError message={errors.reference_number} />
                                </div>
                                <div>
                                    <Label htmlFor="expense_date" required>Expense Date</Label>
                                    <Input id="expense_date" type="date" value={data.expense_date} onChange={(e) => setData('expense_date', e.target.value)} />
                                    <InputError message={errors.expense_date} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Payment Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <Label htmlFor="amount" required>Amount</Label>
                                    <Input id="amount" type="number" step="0.01" min="0" value={data.amount} onChange={(e) => setData('amount', e.target.value)} />
                                    <InputError message={errors.amount} />
                                </div>
                                <div>
                                    <Label htmlFor="tax_amount">Tax Amount</Label>
                                    <Input id="tax_amount" type="number" step="0.01" min="0" value={data.tax_amount} onChange={(e) => setData('tax_amount', e.target.value)} />
                                    <InputError message={errors.tax_amount} />
                                </div>
                                <div>
                                    <Label htmlFor="payment_method">Payment Method</Label>
                                    <Select id="payment_method" value={data.payment_method} onChange={(e) => setData('payment_method', e.target.value)}>
                                        <option value="cash">Cash</option>
                                        <option value="credit_card">Credit Card</option>
                                        <option value="debit_card">Debit Card</option>
                                        <option value="bank_transfer">Bank Transfer</option>
                                        <option value="check">Check</option>
                                    </Select>
                                    <InputError message={errors.payment_method} />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="notes">Notes</Label>
                                <textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={3}
                                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                                <InputError message={errors.notes} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Link href={route('expenses.index')}>
                            <Button variant="secondary" type="button">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update Expense'}
                        </Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
