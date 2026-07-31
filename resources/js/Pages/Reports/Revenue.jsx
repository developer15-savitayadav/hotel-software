import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import { formatCurrency } from '@/lib/utils';

export default function Revenue({ totalRevenue, roomCharges, fbRevenue, spaRevenue, otherRevenue, dateFrom, dateTo }) {
    const { data, setData, get } = useForm({
        date_from: dateFrom || '',
        date_to: dateTo || '',
    });

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('reports.revenue'));
    };

    const categories = [
        { label: 'Room Charges', value: roomCharges, color: 'bg-blue-500' },
        { label: 'F&B Revenue', value: fbRevenue, color: 'bg-green-500' },
        { label: 'Spa Revenue', value: spaRevenue, color: 'bg-purple-500' },
        { label: 'Other Revenue', value: otherRevenue, color: 'bg-amber-500' },
    ];

    const maxValue = Math.max(...categories.map((c) => c.value), 1);

    return (
        <AuthenticatedLayout>
            <Head title="Revenue Report" />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">Revenue Report</h1>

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

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <Card className="md:col-span-5 bg-gradient-to-br from-green-500 to-emerald-600">
                        <CardContent className="p-6 text-white">
                            <p className="text-sm opacity-90">Total Revenue</p>
                            <p className="text-4xl font-bold mt-1">{formatCurrency(totalRevenue)}</p>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Revenue Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {categories.map((cat) => (
                            <div key={cat.label} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{cat.label}</span>
                                    <span className="text-sm font-bold">{formatCurrency(cat.value)}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${cat.color} transition-all duration-500 flex items-center justify-end pr-2`}
                                        style={{ width: `${Math.max((cat.value / maxValue) * 100, cat.value > 0 ? 8 : 0)}%` }}
                                    >
                                        {cat.value > 0 && (
                                            <span className="text-xs text-white font-medium">
                                                {totalRevenue > 0 ? Math.round((cat.value / totalRevenue) * 100) : 0}%
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {categories.map((cat) => (
                        <Card key={cat.label}>
                            <CardContent className="p-6">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                                    <div>
                                        <p className="text-sm text-gray-500">{cat.label}</p>
                                        <p className="text-xl font-bold">{formatCurrency(cat.value)}</p>
                                        <p className="text-xs text-gray-400">
                                            {totalRevenue > 0 ? Math.round((cat.value / totalRevenue) * 100) : 0}% of total
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
