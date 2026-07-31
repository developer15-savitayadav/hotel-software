import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Badge from '@/Components/ui/Badge';

export default function Guests({ totalGuests, newGuests, returningGuests, vipGuests, topGuests }) {
    const stats = [
        { label: 'Total Guests', value: totalGuests, icon: '👥', color: 'bg-blue-500', textColor: 'text-blue-600' },
        { label: 'New Guests', value: newGuests, icon: '🆕', color: 'bg-green-500', textColor: 'text-green-600' },
        { label: 'Returning Guests', value: returningGuests, icon: '🔄', color: 'bg-purple-500', textColor: 'text-purple-600' },
        { label: 'VIP Guests', value: vipGuests, icon: '⭐', color: 'bg-amber-500', textColor: 'text-amber-600' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Guests Report" />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">Guests Report</h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {stats.map((stat) => (
                        <Card key={stat.label}>
                            <CardContent className="p-6">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-2xl text-white`}>
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">{stat.label}</p>
                                        <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value.toLocaleString()}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Top Guests</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-gray-50">
                                        <th className="px-4 py-3 text-left font-medium">#</th>
                                        <th className="px-4 py-3 text-left font-medium">Name</th>
                                        <th className="px-4 py-3 text-left font-medium">Email</th>
                                        <th className="px-4 py-3 text-left font-medium">Phone</th>
                                        <th className="px-4 py-3 text-left font-medium">Reservations</th>
                                        <th className="px-4 py-3 text-left font-medium">Total Spent</th>
                                        <th className="px-4 py-3 text-left font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {!topGuests || topGuests.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                                                No guest data available.
                                            </td>
                                        </tr>
                                    ) : (
                                        topGuests.map((guest, index) => (
                                            <tr key={guest.id} className="border-b hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium text-gray-500">{index + 1}</td>
                                                <td className="px-4 py-3 font-medium">{guest.name}</td>
                                                <td className="px-4 py-3 text-gray-500">{guest.email || '—'}</td>
                                                <td className="px-4 py-3 text-gray-500">{guest.phone || '—'}</td>
                                                <td className="px-4 py-3">{guest.reservations_count ?? guest.total_reservations ?? 0}</td>
                                                <td className="px-4 py-3 font-medium">
                                                    ${(guest.total_spent ?? guest.totalAmount ?? 0).toLocaleString()}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {guest.is_vip && (
                                                        <Badge variant="warning">VIP</Badge>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
