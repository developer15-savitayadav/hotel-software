import { cn } from '@/lib/utils';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function ActivityTimeline({ reservations = [], payments = [] }) {
    const activities = [
        ...reservations.map((r) => ({
            type: 'reservation',
            title: `New booking from ${r.guest?.first_name} ${r.guest?.last_name}`,
            detail: `${r.rooms_count} room${r.rooms_count > 1 ? 's' : ''} · ${formatDate(r.check_in_date)} to ${formatDate(r.check_out_date)}`,
            amount: formatCurrency(r.total_amount),
            time: r.created_at,
            color: 'bg-indigo-500',
        })),
        ...payments.map((p) => ({
            type: 'payment',
            title: `Payment received via ${p.method}`,
            detail: `Ref: ${p.payment_number}`,
            amount: formatCurrency(p.amount),
            time: p.created_at,
            color: 'bg-emerald-500',
        })),
    ]
        .sort((a, b) => new Date(b.time) - new Date(a.time))
        .slice(0, 10);

    if (activities.length === 0) {
        return (
            <div className="py-12 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="mt-3 text-sm text-gray-500">No recent activity</p>
            </div>
        );
    }

    return (
        <div className="flow-root">
            <ul className="-mb-8">
                {activities.map((activity, index) => (
                    <li key={index}>
                        <div className="relative pb-8">
                            {index !== activities.length - 1 && (
                                <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" />
                            )}
                            <div className="relative flex items-start gap-4">
                                <div className={cn('relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-8 ring-white', activity.color)}>
                                    {activity.type === 'reservation' ? (
                                        <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                        </svg>
                                    ) : (
                                        <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                                        </svg>
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-gray-900 truncate">{activity.title}</p>
                                        <span className="ml-2 shrink-0 text-sm font-semibold text-gray-700">{activity.amount}</span>
                                    </div>
                                    <p className="mt-0.5 text-xs text-gray-500">{activity.detail}</p>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
