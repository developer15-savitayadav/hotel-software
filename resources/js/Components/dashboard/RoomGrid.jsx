import { cn } from '@/lib/utils';

const statusConfig = {
    available: { color: 'bg-emerald-400', label: 'Available', ring: 'ring-emerald-400/30' },
    occupied: { color: 'bg-amber-400', label: 'Occupied', ring: 'ring-amber-400/30' },
    reserved: { color: 'bg-sky-400', label: 'Reserved', ring: 'ring-sky-400/30' },
    maintenance: { color: 'bg-red-400', label: 'Maintenance', ring: 'ring-red-400/30' },
    cleaning: { color: 'bg-violet-400', label: 'Cleaning', ring: 'ring-violet-400/30' },
    'out-of-service': { color: 'bg-gray-400', label: 'Out of Service', ring: 'ring-gray-400/30' },
};

export default function RoomGrid({ rooms = [] }) {
    const counts = rooms.reduce((acc, room) => {
        const status = room.status || 'available';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
    }, {});

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
                {Object.entries(statusConfig).map(([key, config]) => (
                    <div key={key} className="flex items-center gap-2">
                        <div className={cn('h-3 w-3 rounded-full', config.color)} />
                        <span className="text-xs text-gray-600">
                            {config.label}: <span className="font-semibold text-gray-900">{counts[key] || 0}</span>
                        </span>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12">
                {rooms.slice(0, 60).map((room) => {
                    const config = statusConfig[room.status] || statusConfig.available;
                    return (
                        <div
                            key={room.id}
                            className={cn(
                                'group relative flex h-10 w-full cursor-default items-center justify-center rounded-lg text-xs font-semibold text-white shadow-sm transition-all hover:scale-110 hover:shadow-md',
                                config.color,
                                `ring-2 ${config.ring}`
                            )}
                            title={`${room.room_number} - ${config.label}`}
                        >
                            <span className="truncate px-1">{room.room_number}</span>
                            <div className="absolute -top-8 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-2 py-1 text-xs text-white shadow-lg group-hover:block">
                                {room.room_number} - {config.label}
                                {room.room_type?.name && ` (${room.room_type.name})`}
                            </div>
                        </div>
                    );
                })}
            </div>
            {rooms.length > 60 && (
                <p className="text-center text-xs text-gray-400">
                    Showing 60 of {rooms.length} rooms
                </p>
            )}
        </div>
    );
}
