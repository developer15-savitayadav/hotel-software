import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';
import { useState } from 'react';

export default function ShowExpense({ expense }) {
    const [actionModal, setActionModal] = useState({ show: false, action: '' });

    const handleAction = () => {
        const routeName = actionModal.action === 'approve' ? 'expenses.approve' : 'expenses.reject';
        router.post(route(routeName, expense.id), {}, {
            onSuccess: () => setActionModal({ show: false, action: '' }),
        });
    };

    const statusColors = { pending: 'warning', approved: 'success', rejected: 'danger' };
    const total = parseFloat(expense.amount || 0) + parseFloat(expense.tax_amount || 0);

    return (
        <AuthenticatedLayout>
            <Head title={`Expense - ${expense.description}`} />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">{expense.description}</h1>
                            <Badge variant={statusColors[expense.status] || 'default'}>{expense.status}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">Expense #{expense.reference_number || expense.id}</p>
                    </div>
                    <div className="flex gap-2">
                        {expense.status === 'pending' && (
                            <>
                                <Button className="bg-green-600 hover:bg-green-500" onClick={() => setActionModal({ show: true, action: 'approve' })}>
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    Approve
                                </Button>
                                <Button variant="danger" onClick={() => setActionModal({ show: true, action: 'reject' })}>
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    Reject
                                </Button>
                            </>
                        )}
                        <Link href={route('expenses.edit', expense.id)}>
                            <Button variant="secondary">Edit</Button>
                        </Link>
                        <Link href={route('expenses.index')}>
                            <Button variant="ghost">Back</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Expense Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <span className="text-sm text-gray-500">Category</span>
                                    <p className="mt-1 font-medium text-gray-900">
                                        <Badge variant="info">{expense.category?.name || '-'}</Badge>
                                    </p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Supplier</span>
                                    <p className="mt-1 font-medium text-gray-900">{expense.supplier?.name || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Reference Number</span>
                                    <p className="mt-1 font-medium text-gray-900">{expense.reference_number || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Expense Date</span>
                                    <p className="mt-1 font-medium text-gray-900">{formatDate(expense.expense_date)}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Payment Method</span>
                                    <p className="mt-1 font-medium text-gray-900 capitalize">{expense.payment_method?.replace('_', ' ') || '-'}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Status</span>
                                    <p className="mt-1"><Badge variant={statusColors[expense.status] || 'default'}>{expense.status}</Badge></p>
                                </div>
                            </div>
                            {expense.notes && (
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <span className="text-sm text-gray-500">Notes</span>
                                    <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{expense.notes}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Amount Breakdown</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-500">Amount</span>
                                    <span className="text-sm font-medium text-gray-900">{formatCurrency(expense.amount)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-500">Tax</span>
                                    <span className="text-sm font-medium text-gray-900">{formatCurrency(expense.tax_amount || 0)}</span>
                                </div>
                                <hr />
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-semibold text-gray-900">Total</span>
                                    <span className="text-lg font-bold text-gray-900">{formatCurrency(total)}</span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Activity</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Created by {expense.created_by?.name || 'Unknown'}</p>
                                        <p className="text-xs text-gray-500">{formatDateTime(expense.created_at)}</p>
                                    </div>
                                </div>
                                {expense.approved_by && (
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Approved by {expense.approved_by?.name}</p>
                                            <p className="text-xs text-gray-500">{formatDateTime(expense.approved_at)}</p>
                                        </div>
                                    </div>
                                )}
                                {expense.rejected_by && (
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Rejected by {expense.rejected_by?.name}</p>
                                            <p className="text-xs text-gray-500">{formatDateTime(expense.rejected_at)}</p>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            <ConfirmDialog
                show={actionModal.show}
                onClose={() => setActionModal({ show: false, action: '' })}
                onConfirm={handleAction}
                title={actionModal.action === 'approve' ? 'Approve Expense' : 'Reject Expense'}
                message={`Are you sure you want to ${actionModal.action} this expense of ${formatCurrency(total)}?`}
                confirmText={actionModal.action === 'approve' ? 'Approve' : 'Reject'}
                danger={actionModal.action === 'reject'}
            />
        </AuthenticatedLayout>
    );
}
