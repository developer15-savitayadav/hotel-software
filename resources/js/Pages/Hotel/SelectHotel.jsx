import { useState } from 'react';
import { Head, router } from '@inertiajs/react';

export default function SelectHotel({ hotels }) {
    const [loading, setLoading] = useState(null);

    const handleSelect = (hotelId) => {
        setLoading(hotelId);
        router.post(route('select-hotel', hotelId));
    };

    const getInitials = (name) =>
        name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1F4E79] via-[#1a3d5e] to-[#0f2a42] px-4 py-12">
            <Head title="Select Hotel" />

            {/* Ambient background effects */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#D4A853]/10 blur-3xl" />
                <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#C4623A]/10 blur-3xl" />
                <div className="absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
            </div>

            <div className="relative w-full max-w-4xl animate-fade-in">
                {/* Header */}
                <div className="mb-10 text-center">
                    <div className="mb-4 inline-flex items-center justify-center rounded-2xl bg-white/10 px-4 py-2 backdrop-blur-sm">
                        <svg className="mr-2 h-5 w-5 text-[#D4A853]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 9.799v4.124c0 .369-.2.707-.525.879l-5.333 2.905a1.029 1.029 0 01-.284.103V20.5h2.2a.8.8 0 010 1.6H8.942a.8.8 0 010-1.6h2.2v-2.69a1.03 1.03 0 01-.284-.103l-5.333-2.905A1.011 1.011 0 015 13.923V9.8A2.992 2.992 0 012 7V4.5a.8.8 0 011.6 0V7A1.4 1.4 0 005 8.4V6.3a4.3 4.3 0 013.078-4.131A5.14 5.14 0 0112 1a5.14 5.14 0 013.922 1.169A4.3 4.3 0 0119 6.3v2.1A1.4 1.4 0 0020.4 7V4.5a.8.8 0 011.6 0V7a2.992 2.992 0 01-3 2.8zm-3 .866V6.3A2.701 2.701 0 0013.3 3.6 4.06 4.06 0 0012 3.2a4.06 4.06 0 00-1.3.4A2.701 2.701 0 008 6.3v4.365l4 2.178 4-2.178z"/>
                        </svg>
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#D4A853]">Hotel Management</span>
                    </div>
                    <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        Select Your<span className="text-[#D4A853]"> Hotel</span>
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-base text-white/60">
                        Choose a property to manage its operations, staff, and reservations
                    </p>
                </div>

                {/* Hotel Cards */}
                <div className="grid gap-5 sm:grid-cols-2">
                    {hotels?.map((hotel, index) => (
                        <button
                            key={hotel.id}
                            onClick={() => handleSelect(hotel.id)}
                            disabled={loading !== null}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-6 text-left backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#D4A853]/40 hover:bg-white/[0.1] hover:shadow-2xl hover:shadow-[#D4A853]/10 disabled:cursor-wait disabled:opacity-70"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {loading === hotel.id && (
                                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/5 backdrop-blur-sm">
                                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4A853] border-t-transparent" />
                                </div>
                            )}

                            <div className="flex items-start gap-5">
                                {/* Avatar */}
                                <div className="relative shrink-0">
                                    {hotel.logo ? (
                                        <img src={hotel.logo} alt="" className="h-16 w-16 rounded-xl object-cover ring-2 ring-white/10" />
                                    ) : (
                                        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4A853]/30 to-[#C4623A]/30 text-lg font-bold tracking-wide text-white ring-2 ring-white/10">
                                            {getInitials(hotel.name)}
                                        </div>
                                    )}
                                    <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-[#1F4E79]">
                                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <h2 className="truncate text-lg font-bold text-white group-hover:text-[#D4A853] transition-colors">
                                        {hotel.name}
                                    </h2>
                                    <p className="mt-1 flex items-center gap-1.5 text-sm text-white/50">
                                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                        </svg>
                                        <span className="truncate">
                                            {[hotel.city, hotel.state, hotel.country].filter(Boolean).join(', ') || 'Location not set'}
                                        </span>
                                    </p>
                                    {/* Stats row */}
                                    <div className="mt-3 flex flex-wrap gap-3">
                                        <div className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/60">
                                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21" />
                                            </svg>
                                            {hotel.currency || 'USD'}
                                        </div>
                                        <div className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/60">
                                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {hotel.timezone?.split('/').pop()?.replace('_', ' ') || 'UTC'}
                                        </div>
                                    </div>
                                </div>

                                {/* Arrow */}
                                <div className="shrink-0 self-center transition-transform duration-300 group-hover:translate-x-1">
                                    <svg className="h-5 w-5 text-white/30 group-hover:text-[#D4A853]" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {(!hotels || hotels.length === 0) && (
                    <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] py-12 text-center backdrop-blur-sm">
                        <svg className="mx-auto h-12 w-12 text-white/20" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21" />
                        </svg>
                        <p className="mt-3 text-sm text-white/40">No hotels assigned to your account.</p>
                        <p className="mt-1 text-xs text-white/30">Contact your administrator to get access.</p>
                    </div>
                )}
            </div>
        </div>
    );
}