import { cn } from '@/lib/utils';

const colorMap = {
    indigo: { bg: 'bg-gradient-to-br from-indigo-500 to-indigo-700', ring: 'ring-indigo-500/20', text: 'text-white' },
    emerald: { bg: 'bg-gradient-to-br from-emerald-500 to-emerald-700', ring: 'ring-emerald-500/20', text: 'text-white' },
    amber: { bg: 'bg-gradient-to-br from-amber-500 to-amber-700', ring: 'ring-amber-500/20', text: 'text-white' },
    rose: { bg: 'bg-gradient-to-br from-rose-500 to-rose-700', ring: 'ring-rose-500/20', text: 'text-white' },
    sky: { bg: 'bg-gradient-to-br from-sky-500 to-sky-700', ring: 'ring-sky-500/20', text: 'text-white' },
    violet: { bg: 'bg-gradient-to-br from-violet-500 to-violet-700', ring: 'ring-violet-500/20', text: 'text-white' },
    cyan: { bg: 'bg-gradient-to-br from-cyan-500 to-cyan-700', ring: 'ring-cyan-500/20', text: 'text-white' },
    pink: { bg: 'bg-gradient-to-br from-pink-500 to-pink-700', ring: 'ring-pink-500/20', text: 'text-white' },
};

export default function StatCard({ title, value, subtitle, color = 'indigo', icon, trend, className }) {
    const colors = colorMap[color] || colorMap.indigo;

    return (
        <div className={cn('relative overflow-hidden rounded-2xl shadow-lg', colors.bg, className)}>
            <div className="absolute inset-0 bg-white/5" />
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10" />
            <div className="absolute -bottom-2 -left-2 h-16 w-16 rounded-full bg-white/5" />

            <div className="relative px-6 py-5">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <p className="text-sm font-medium text-white/80">{title}</p>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white">{value}</p>
                        {subtitle && (
                            <p className="mt-1 text-sm text-white/70">{subtitle}</p>
                        )}
                    </div>
                    {icon && (
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                            {icon}
                        </div>
                    )}
                </div>
                {trend && (
                    <div className="mt-3 flex items-center gap-1.5">
                        <span className={cn(
                            'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold',
                            trend > 0 ? 'bg-emerald-400/20 text-emerald-100' : 'bg-red-400/20 text-red-100'
                        )}>
                            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                        </span>
                        <span className="text-xs text-white/60">vs last month</span>
                    </div>
                )}
            </div>
        </div>
    );
}
