import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import { formatCurrency, formatDate } from '@/lib/utils';

const statusVariant = {
    paid: 'success',
    pending: 'warning',
    overdue: 'danger',
    partial: 'info',
    cancelled: 'danger',
};

export default function InvoicesIndex({ invoices }) {
    const [search, setSearch] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('invoices.index'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Invoices" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage billing invoices and track payments</p>
                    </div>
                    <Link href={route('invoices.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Create Invoice
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Invoices</CardTitle>
                            <form onSubmit={handleSearch} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Search by invoice #, guest..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="block w-full sm:w-72 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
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
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice #</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guest</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reservation</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paid</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {invoices?.data?.map((invoice) => {
                                        const paid = parseFloat(invoice.paid_amount || 0);
                                        const total = parseFloat(invoice.total_amount || 0);
                                        const due = total - paid;
                                        return (
                                            <tr key={invoice.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <Link href={route('invoices.show', invoice.id)} className="font-medium text-primary hover:underline">
                                                        #{invoice.invoice_number || invoice.id}
                                                    </Link>
                                                    <div className="text-xs text-gray-500">{formatDate(invoice.created_at)}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm font-medium text-gray-900">{invoice.guest?.name || 'N/A'}</div>
                                                    <div className="text-xs text-gray-500">{invoice.guest?.email || ''}</div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {invoice.reservation ? (
                                                        <Link href={route('bookings.show', invoice.reservation.id)} className="text-primary hover:underline">
                                                            #{invoice.reservation.id}
                                                        </Link>
                                                    ) : '-'}
                                                </td>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{formatCurrency(total)}</td>
                                                <td className="px-6 py-4 text-sm text-green-600 font-medium">{formatCurrency(paid)}</td>
                                                <td className="px-6 py-4 text-sm font-medium">
                                                    <span className={due > 0 ? 'text-red-600' : 'text-gray-500'}>{formatCurrency(due)}</span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge variant={statusVariant[invoice.status] || 'default'}>
                                                        {invoice.status}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link href={route('invoices.show', invoice.id)}>
                                                            <Button variant="ghost" size="sm">View</Button>
                                                        </Link>
                                                        <Link href={route('invoices.edit', invoice.id)}>
                                                            <Button variant="ghost" size="sm">Edit</Button>
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            {(!invoices?.data || invoices.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">No invoices found</h3>
                                    <p className="mt-1 text-sm text-gray-500">Create your first invoice to get started.</p>
                                </div>
                            )}
                        </div>
                        {invoices?.links && (
                            <div className="mt-4">
                                <Pagination links={invoices.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
