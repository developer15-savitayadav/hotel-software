import { cn } from '@/lib/utils';

export default function OccupancyRing({ occupied = 0, total = 0, size = 160 }) {
    const percentage = total > 0 ? Math.round((occupied / total) * 100) : 0;
    const radius = (size - 16) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    const getColor = (pct) => {
        if (pct >= 90) return { stroke: '#ef4444', bg: 'from-red-500 to-red-600' };
        if (pct >= 70) return { stroke: '#f59e0b', bg: 'from-amber-500 to-amber-600' };
        if (pct >= 40) return { stroke: '#6366f1', bg: 'from-indigo-500 to-indigo-600' };
        return { stroke: '#10b981', bg: 'from-emerald-500 to-emerald-600' };
    };

    const colors = getColor(percentage);

    return (
        <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="10"
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={colors.stroke}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    className="transition-all duration-1000 ease-out"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">{percentage}%</span>
                <span className="text-xs text-gray-500">Occupancy</span>
            </div>
        </div>
    );
}
