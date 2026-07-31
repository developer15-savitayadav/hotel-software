import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';

export default function Index({ totalRevenue, totalExpenses, netProfit, totalGuests, totalReservations }) {
    const [showExport, setShowExport] = useState(false);
    const [exportLoading, setExportLoading] = useState(false);
    const { data, setData, reset } = useForm({
        report_type: 'revenue',
        format: 'pdf',
        date_from: '',
        date_to: '',
    });

    const handleExport = (e) => {
        e.preventDefault();
        setExportLoading(true);
        fetch(route('reports.export'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
            body: JSON.stringify(data),
        })
            .then(res => res.json())
            .then(res => {
                alert(res.message || 'Export feature coming soon.');
                setExportLoading(false);
                setShowExport(false);
                reset();
            })
            .catch(() => {
                alert('Export failed. Please try again.');
                setExportLoading(false);
            });
    };

    const stats = [
        { label: 'Total Revenue', value: formatCurrency(totalRevenue), gradient: 'from-green-500 to-emerald-600', icon: 'revenue' },
        { label: 'Total Expenses', value: formatCurrency(totalExpenses), gradient: 'from-red-500 to-rose-600', icon: 'expenses' },
        { label: 'Net Profit', value: formatCurrency(netProfit), gradient: 'from-blue-500 to-indigo-600', icon: 'profit' },
        { label: 'Total Guests', value: totalGuests.toLocaleString(), gradient: 'from-purple-500 to-violet-600', icon: 'guests' },
        { label: 'Reservations', value: totalReservations.toLocaleString(), gradient: 'from-amber-500 to-orange-600', icon: 'reservations' },
    ];

    const icons = {
        revenue: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
        expenses: <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />,
        profit: <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />,
        guests: <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />,
        reservations: <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />,
    };

    const reportLinks = [
        { title: 'Occupancy Report', description: 'Room occupancy rates and availability', href: route('reports.occupancy'), color: 'bg-blue-500' },
        { title: 'Revenue Report', description: 'Revenue breakdown by category', href: route('reports.revenue'), color: 'bg-green-500' },
        { title: 'Guests Report', description: 'Guest statistics and demographics', href: route('reports.guests'), color: 'bg-purple-500' },
        { title: 'Financial Report', description: 'Profit & Loss and financial summary', href: route('reports.financial'), color: 'bg-amber-500' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Reports" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Reports</h1>
                    <Button onClick={() => setShowExport(!showExport)}>Export Report</Button>
                </div>

                {showExport && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Export Report</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleExport} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <div>
                                        <Label>Report Type</Label>
                                        <Select value={data.report_type} onChange={(e) => setData('report_type', e.target.value)}>
                                            <option value="revenue">Revenue</option>
                                            <option value="occupancy">Occupancy</option>
                                            <option value="guests">Guests</option>
                                            <option value="financial">Financial</option>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label>Format</Label>
                                        <Select value={data.format} onChange={(e) => setData('format', e.target.value)}>
                                            <option value="pdf">PDF</option>
                                            <option value="csv">CSV</option>
                                            <option value="xlsx">Excel</option>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label>Date From</Label>
                                        <Input type="date" value={data.date_from} onChange={(e) => setData('date_from', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label>Date To</Label>
                                        <Input type="date" value={data.date_to} onChange={(e) => setData('date_to', e.target.value)} />
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button type="submit" disabled={exportLoading}>
                                        {exportLoading ? 'Processing...' : 'Download'}
                                    </Button>
                                    <Button type="button" variant="secondary" onClick={() => { setShowExport(false); reset(); }}>Cancel</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {stats.map((stat) => (
                        <Card key={stat.label} className="overflow-hidden">
                            <div className={`bg-gradient-to-br ${stat.gradient} p-4 text-white`}>
                                <div className="mb-2">
                                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        {icons[stat.icon]}
                                    </svg>
                                </div>
                                <p className="text-sm opacity-90">{stat.label}</p>
                                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                            </div>
                        </Card>
                    ))}
                </div>

                <h2 className="text-lg font-semibold">Report Types</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {reportLinks.map((report) => (
                        <Link key={report.title} href={report.href}>
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-lg ${report.color} flex items-center justify-center text-white`}>
                                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">{report.title}</h3>
                                            <p className="text-sm text-gray-500">{report.description}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
