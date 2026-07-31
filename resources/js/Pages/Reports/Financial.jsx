import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import { formatCurrency } from '@/lib/utils';

export default function Financial({ revenue, expenses, netProfit, pendingPayments, outstandingInvoices, dateFrom, dateTo }) {
    const { data, setData, get } = useForm({
        date_from: dateFrom || '',
        date_to: dateTo || '',
    });

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('reports.financial'));
    };

    const profitMargin = revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0;
    const maxBar = Math.max(revenue, expenses, 1);

    return (
        <AuthenticatedLayout>
            <Head title="Financial Report" />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">Financial Report</h1>

                <Card>
                    <CardContent>
                        <form onSubmit={handleFilter} className="flex items-end gap-4">
                            <div>
                                <Label>Date From</Label>
                                <Input type="date" value={data.date_from} onChange={(e) => setData('date_from', e.target.value)} />
                            </div>
                            <div>
                                <Label>Date To</Label>
                                <Input type="date" value={data.date_to} onChange={(e) => setData('date_to', e.target.value)} />
                            </div>
                            <Button type="submit">Filter</Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                        <CardContent className="p-6">
                            <div className="space-y-1">
                                <p className="text-sm text-gray-500">Total Revenue</p>
                                <p className="text-3xl font-bold text-green-600">{formatCurrency(revenue)}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="space-y-1">
                                <p className="text-sm text-gray-500">Total Expenses</p>
                                <p className="text-3xl font-bold text-red-600">{formatCurrency(expenses)}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="space-y-1">
                                <p className="text-sm text-gray-500">Net Profit</p>
                                <p className={`text-3xl font-bold ${netProfit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                                    {formatCurrency(netProfit)}
                                </p>
                                <p className="text-xs text-gray-400">Margin: {profitMargin}%</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Revenue vs Expenses</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Revenue</span>
                                <span className="text-sm font-bold text-green-600">{formatCurrency(revenue)}</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-8">
                                <div
                                    className="h-full rounded-full bg-green-500 transition-all duration-500 flex items-center px-3"
                                    style={{ width: `${Math.max((revenue / maxBar) * 100, revenue > 0 ? 10 : 0)}%` }}
                                >
                                    <span className="text-xs text-white font-medium">
                                        {revenue > 0 ? `${Math.round((revenue / Math.max(revenue, expenses)) * 100)}%` : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Expenses</span>
                                <span className="text-sm font-bold text-red-600">{formatCurrency(expenses)}</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-8">
                                <div
                                    className="h-full rounded-full bg-red-500 transition-all duration-500 flex items-center px-3"
                                    style={{ width: `${Math.max((expenses / maxBar) * 100, expenses > 0 ? 10 : 0)}%` }}
                                >
                                    <span className="text-xs text-white font-medium">
                                        {expenses > 0 ? `${Math.round((expenses / Math.max(revenue, expenses)) * 100)}%` : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {(pendingPayments > 0 || outstandingInvoices > 0) && (
                    <Card className="border-amber-200 bg-amber-50/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <span>⚠️</span> Pending Items
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {pendingPayments > 0 && (
                                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-amber-200">
                                        <Badge variant="warning">Pending</Badge>
                                        <div>
                                            <p className="text-sm font-medium">Pending Payments</p>
                                            <p className="text-lg font-bold">{pendingPayments}</p>
                                        </div>
                                    </div>
                                )}
                                {outstandingInvoices > 0 && (
                                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-amber-200">
                                        <Badge variant="danger">Outstanding</Badge>
                                        <div>
                                            <p className="text-sm font-medium">Outstanding Invoices</p>
                                            <p className="text-lg font-bold">{outstandingInvoices}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
