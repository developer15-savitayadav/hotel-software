import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatCurrency, formatDate, getStatusBadgeClass } from '@/lib/utils';

export default function ExpensesIndex({ expenses, categories, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [categoryFilter, setCategoryFilter] = useState(filters?.category || 'all');
    const [statusFilter, setStatusFilter] = useState(filters?.status || 'all');
    const [actionModal, setActionModal] = useState({ show: false, expense: null, action: '' });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('expenses.index'), { search, category: categoryFilter, status: statusFilter }, { preserveState: true });
    };

    const handleFilterChange = (key, value) => {
        const newFilters = { search, category: categoryFilter, status: statusFilter, [key]: value };
        if (key === 'category') setCategoryFilter(value);
        if (key === 'status') setStatusFilter(value);
        router.get(route('expenses.index'), newFilters, { preserveState: true });
    };

    const handleAction = () => {
        if (!actionModal.expense) return;
        const routeName = actionModal.action === 'approve' ? 'expenses.approve' : 'expenses.reject';
        router.post(route(routeName, actionModal.expense.id), {}, {
            onSuccess: () => setActionModal({ show: false, expense: null, action: '' }),
        });
    };

    const statusColors = { pending: 'warning', approved: 'success', rejected: 'danger' };

    return (
        <AuthenticatedLayout>
            <Head title="Expenses" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
                        <p className="mt-1 text-sm text-gray-600">Track and manage hotel expenses</p>
                    </div>
                    <Link href={route('expenses.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            New Expense
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Card className="border-l-4 border-l-yellow-400">
                        <CardContent className="flex items-center gap-4 py-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Pending</p>
                                <p className="text-2xl font-bold text-gray-900">{expenses?.total_pending ?? 0}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-l-4 border-l-green-400">
                        <CardContent className="flex items-center gap-4 py-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Approved</p>
                                <p className="text-2xl font-bold text-gray-900">{expenses?.total_approved ?? 0}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-l-4 border-l-blue-400">
                        <CardContent className="flex items-center gap-4 py-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total This Month</p>
                                <p className="text-2xl font-bold text-gray-900">{formatCurrency(expenses?.total_month ?? 0)}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Expenses</CardTitle>
                            <div className="flex flex-wrap gap-2">
                                <form onSubmit={handleSearch} className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Search expenses..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="block w-full sm:w-56 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                    <Button type="submit" variant="secondary" size="sm">Search</Button>
                                </form>
                                <select
                                    value={categoryFilter}
                                    onChange={(e) => handleFilterChange('category', e.target.value)}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                >
                                    <option value="all">All Categories</option>
                                    {categories?.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                                <select
                                    value={statusFilter}
                                    onChange={(e) => handleFilterChange('status', e.target.value)}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                >
                                    <option value="all">All Status</option>
                                    <option value="pending">Pending</option>
                                    <option value="approved">Approved</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Tax</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {expenses?.data?.map((expense) => (
                                        <tr key={expense.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{formatDate(expense.expense_date)}</td>
                                            <td className="px-6 py-4">
                                                <Link href={route('expenses.show', expense.id)} className="text-sm font-medium text-primary hover:underline">
                                                    {expense.description}
                                                </Link>
                                                {expense.reference_number && (
                                                    <p className="text-xs text-gray-400 mt-0.5">Ref: {expense.reference_number}</p>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant="info">{expense.category?.name || '-'}</Badge>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{expense.supplier?.name || '-'}</td>
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-900 text-right whitespace-nowrap">{formatCurrency(expense.amount)}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500 text-right whitespace-nowrap">{formatCurrency(expense.tax_amount || 0)}</td>
                                            <td className="px-6 py-4">
                                                <Badge variant={statusColors[expense.status] || 'default'}>{expense.status}</Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Link href={route('expenses.show', expense.id)}>
                                                        <Button variant="ghost" size="sm">View</Button>
                                                    </Link>
                                                    {expense.status === 'pending' && (
                                                        <>
                                                            <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700" onClick={() => setActionModal({ show: true, expense, action: 'approve' })}>
                                                                Approve
                                                            </Button>
                                                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => setActionModal({ show: true, expense, action: 'reject' })}>
                                                                Reject
                                                            </Button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!expenses?.data || expenses.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859a1.5 1.5 0 011.5 1.5v4.125c0 1.148-.942 2.087-2.093 2.087h-1.238" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <p className="mt-2 text-sm text-gray-500">No expenses found.</p>
                                </div>
                            )}
                        </div>
                        {expenses?.links && (
                            <div className="mt-4">
                                <Pagination links={expenses.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                show={actionModal.show}
                onClose={() => setActionModal({ show: false, expense: null, action: '' })}
                onConfirm={handleAction}
                title={actionModal.action === 'approve' ? 'Approve Expense' : 'Reject Expense'}
                message={`Are you sure you want to ${actionModal.action} the expense "${actionModal.expense?.description}"?`}
                confirmText={actionModal.action === 'approve' ? 'Approve' : 'Reject'}
                danger={actionModal.action === 'reject'}
            />
        </AuthenticatedLayout>
    );
}
