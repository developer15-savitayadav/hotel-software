import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Badge from '@/Components/ui/Badge';

export default function Availability({ rooms }) {
    const statusColors = {
        available: 'success',
        occupied: 'warning',
        dirty: 'danger',
        clean: 'info',
        maintenance: 'danger',
    };

    const statusBg = {
        available: 'bg-green-50 border-green-200',
        occupied: 'bg-yellow-50 border-yellow-200',
        dirty: 'bg-red-50 border-red-200',
        clean: 'bg-blue-50 border-blue-200',
        maintenance: 'bg-red-50 border-red-200',
    };

    const groupedByFloor = rooms.reduce((acc, room) => {
        const floor = room.floor?.name || 'Unassigned';
        if (!acc[floor]) acc[floor] = [];
        acc[floor].push(room);
        return acc;
    }, {});

    return (
        <AuthenticatedLayout>
            <Head title="Room Availability" />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">Room Availability</h1>

                <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-green-500"></span>
                        <span className="text-sm">Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                        <span className="text-sm">Occupied</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-red-500"></span>
                        <span className="text-sm">Dirty / Maintenance</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-blue-500"></span>
                        <span className="text-sm">Clean</span>
                    </div>
                </div>

                {Object.entries(groupedByFloor).map(([floor, floorRooms]) => (
                    <Card key={floor}>
                        <CardHeader>
                            <CardTitle>{floor}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                                {floorRooms.map((room) => (
                                    <div
                                        key={room.id}
                                        className={`rounded-lg border-2 p-4 text-center transition hover:shadow-md ${
                                            statusBg[room.status] || 'bg-gray-50 border-gray-200'
                                        }`}
                                    >
                                        <p className="text-lg font-bold">{room.room_number}</p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {room.roomType?.name}
                                        </p>
                                        <Badge variant={statusColors[room.status]} className="mt-2">
                                            {room.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {rooms.length === 0 && (
                    <Card>
                        <CardContent className="py-12 text-center text-gray-500">
                            No active rooms found.
                        </CardContent>
                    </Card>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
