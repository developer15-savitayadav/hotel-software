import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';

export default function Occupancy({ totalRooms, occupiedRooms, availableRooms, maintenanceRooms, occupancyRate, dateFrom, dateTo }) {
    const { data, setData, get } = useForm({
        date_from: dateFrom || '',
        date_to: dateTo || '',
    });

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('reports.occupancy'));
    };

    const stats = [
        { label: 'Total Rooms', value: totalRooms, color: 'bg-blue-500', textColor: 'text-blue-600' },
        { label: 'Occupied', value: occupiedRooms, color: 'bg-red-500', textColor: 'text-red-600' },
        { label: 'Available', value: availableRooms, color: 'bg-green-500', textColor: 'text-green-600' },
        { label: 'Maintenance', value: maintenanceRooms, color: 'bg-amber-500', textColor: 'text-amber-600' },
    ];

    const occupancyPercentage = Math.round(occupancyRate);

    return (
        <AuthenticatedLayout>
            <Head title="Occupancy Report" />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">Occupancy Report</h1>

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

                <div className="flex justify-center">
                    <Card className="w-full max-w-md">
                        <CardHeader>
                            <CardTitle className="text-center">Occupancy Rate</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center py-8">
                            <div className="relative w-48 h-48">
                                <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 120 120">
                                    <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="12" />
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="50"
                                        fill="none"
                                        stroke={occupancyPercentage >= 80 ? '#22c55e' : occupancyPercentage >= 50 ? '#f59e0b' : '#ef4444'}
                                        strokeWidth="12"
                                        strokeDasharray={`${occupancyPercentage * 3.14} 314`}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-bold">{occupancyPercentage}%</span>
                                    <span className="text-sm text-gray-500">Occupied</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {stats.map((stat) => (
                        <Card key={stat.label}>
                            <CardContent className="p-6">
                                <div className="flex items-center gap-4">
                                    <div className={`w-3 h-12 rounded-full ${stat.color}`} />
                                    <div>
                                        <p className="text-sm text-gray-500">{stat.label}</p>
                                        <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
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
