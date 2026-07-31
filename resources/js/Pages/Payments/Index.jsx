import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Pagination from '@/Components/ui/Pagination';
import { formatCurrency, formatDateTime } from '@/lib/utils';

const methodBadge = {
    cash: 'success',
    card: 'info',
    bank_transfer: 'purple',
    cheque: 'warning',
    online: 'info',
};

const typeBadge = {
    payment: 'success',
    refund: 'danger',
};

export default function PaymentsIndex({ payments }) {
    const [search, setSearch] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('payments.index'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Payments" />
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
                        <p className="mt-1 text-sm text-gray-600">Track and manage all financial transactions</p>
                    </div>
                    <Link href={route('payments.create')}>
                        <Button>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Record Payment
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <CardTitle>All Payments</CardTitle>
                            <form onSubmit={handleSearch} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Search by guest or transaction..."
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
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guest</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reservation</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {payments?.data?.map((payment) => (
                                        <tr key={payment.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm text-gray-500">{formatDateTime(payment.created_at)}</td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{payment.guest?.name || 'N/A'}</div>
                                                <div className="text-xs text-gray-500">{payment.guest?.email || ''}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {payment.reservation ? (
                                                    <Link href={route('bookings.show', payment.reservation.id)} className="text-primary hover:underline">
                                                        #{payment.reservation.id}
                                                    </Link>
                                                ) : '-'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={methodBadge[payment.method] || 'default'}>
                                                    {payment.method?.replace('_', ' ')}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={typeBadge[payment.type] || 'default'}>
                                                    {payment.type}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`text-sm font-semibold ${payment.type === 'refund' ? 'text-red-600' : 'text-green-600'}`}>
                                                    {payment.type === 'refund' ? '-' : '+'}{formatCurrency(payment.amount)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={
                                                    payment.status === 'completed' ? 'success' :
                                                    payment.status === 'pending' ? 'warning' :
                                                    payment.status === 'failed' ? 'danger' : 'info'
                                                }>
                                                    {payment.status}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <Link href={route('payments.show', payment.id)}>
                                                    <Button variant="ghost" size="sm">View</Button>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!payments?.data || payments.data.length === 0) && (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">No payments found</h3>
                                    <p className="mt-1 text-sm text-gray-500">No transactions have been recorded yet.</p>
                                </div>
                            )}
                        </div>
                        {payments?.links && (
                            <div className="mt-4">
                                <Pagination links={payments.links} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
