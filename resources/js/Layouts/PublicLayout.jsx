import { Head, Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Hotels', href: '/public/hotels', mega: true },
    { label: 'Rooms', href: '/public/rooms' },
    { label: 'About', href: '/public/about' },
    { label: 'Blog', href: '/public/blog' },
    { label: 'Contact', href: '/public/contact' },
];

const megaMenuContent = {
    hotels: [
        { label: 'Luxury Hotels', desc: 'Premium 5-star experiences', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
        { label: 'Beach Resorts', desc: 'Oceanfront paradise', icon: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z' },
        { label: 'Boutique Hotels', desc: 'Unique & intimate stays', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
        { label: 'Mountain Retreats', desc: 'Serenity in the peaks', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
        { label: 'Heritage Hotels', desc: 'History meets luxury', icon: 'M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z' },
        { label: 'Business Hotels', desc: 'Work & stay perfected', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    ],
};

export default function PublicLayout({ children, title = 'HotelMS' }) {
    const { auth } = usePage().props;
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const megaRef = useRef(null);
    const profileRef = useRef(null);
    const mobileProfileRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const handleClick = (e) => {
            if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false);
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                profileRef.current && !profileRef.current.contains(e.target) &&
                mobileProfileRef.current && !mobileProfileRef.current.contains(e.target)
            ) {
                setProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <>
            <Head title={title} />
            <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-cream/95 backdrop-blur-xl shadow-lg shadow-charcoal/5 border-b border-brand-blue/10' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-accent-blue flex items-center justify-center shadow-lg shadow-brand-blue/20 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>
                            </div>
                            <span className={`font-display text-xl font-bold tracking-tight transition-colors duration-500 ${scrolled ? 'text-charcoal' : 'text-white'}`}>LuxStay</span>
                        </Link>

                        <div className="hidden lg:flex items-center gap-1">
                            {navLinks.map((l) => (
                                <div key={l.href} className="relative" onMouseEnter={() => l.mega && setMegaOpen(true)} onMouseLeave={() => l.mega && setMegaOpen(false)}>
                                    <Link href={l.href} className={`relative text-sm font-medium transition-colors duration-300 px-3.5 py-2 rounded-lg ${scrolled ? 'text-charcoal/80 hover:text-brand-blue hover:bg-brand-blue/5' : 'text-white/90 hover:text-white hover:bg-white/10'}`}>
                                        {l.label}
                                    </Link>
                                </div>
                            ))}
                        </div>

                        <div className="hidden lg:flex items-center gap-2.5">
                            <button className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-charcoal/60 hover:text-brand-blue hover:bg-brand-blue/5' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                            </button>
                            <button className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-charcoal/60 hover:text-brand-blue hover:bg-brand-blue/5' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                            </button>
                            <div className="h-6 w-px bg-gray-300/50 mx-1" />
                            {auth?.user ? (
                                <div className="relative" ref={profileRef}>
                                    <button
                                        onClick={() => setProfileOpen(!profileOpen)}
                                        className="flex items-center gap-2 rounded-lg p-1.5 pr-3 text-sm text-white transition-colors hover:bg-white/10"
                                    >
                                        {auth.user.avatar ? (
                                            <img
                                                src={auth.user.avatar}
                                                alt={auth.user.name}
                                                className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-blue/30"
                                            />
                                        ) : (
                                            <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-xs font-bold text-white shadow-sm">
                                                {auth.user.name?.charAt(0)?.toUpperCase()}
                                            </div>
                                        )}
                                        <span className={`hidden font-medium ${scrolled ? 'text-charcoal' : 'text-white/90'} sm:block`}>{auth.user.name}</span>
                                        <svg className={`hidden h-4 w-4 ${scrolled ? 'text-charcoal/60' : 'text-white/60'} sm:block`} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </button>
                                    {profileOpen && (
                                        <>
                                            <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                                            <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-brand-blue/10 bg-cream/98 backdrop-blur-xl shadow-xl shadow-charcoal/10">
                                                <div className="border-b border-brand-blue/10 bg-brand-blue-light/50 px-4 py-3">
                                                    <p className="text-sm font-semibold text-charcoal">{auth.user.name}</p>
                                                    <p className="text-xs text-muted">{auth.user.email}</p>
                                                </div>
                                                <div className="py-1">
                                                    <Link href={route('user.dashboard')} onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
                                                        My Dashboard
                                                    </Link>
                                                    <Link href={route('user.bookings')} onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 5.25h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 5.25h.007v.008H3.75v-2.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                                                        My Bookings
                                                    </Link>
                                                    <Link href={route('user.wishlist')} onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                                                        Wishlist
                                                    </Link>
                                                    <Link href={route('profile.edit')} onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                                                        Profile
                                                    </Link>
                                                </div>
                                                <div className="border-t border-brand-blue/10 py-1">
                                                    <button onClick={() => { setProfileOpen(false); handleLogout(); }} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>
                                                        Logout
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link href={route('login')} className={`text-sm font-medium px-3 py-2 transition-colors duration-300 ${scrolled ? 'text-charcoal/70 hover:text-brand-blue' : 'text-white/80 hover:text-white'}`}>Login</Link>
                                    <Link href={route('register')} className="inline-flex items-center gap-2 bg-brand-blue text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all duration-300 shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:-translate-y-0.5">Create Account</Link>
                                    <Link href={route('public.hotels')} className="inline-flex items-center gap-2 bg-terracotta text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-terracotta/90 transition-all duration-300 shadow-lg shadow-terracotta/20 hover:shadow-terracotta/30 hover:-translate-y-0.5">Book Now</Link>
                                </>
                            )}
                        </div>

                        <button onClick={() => setMobileOpen(!mobileOpen)} className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-charcoal' : 'text-white'}`}>
                            {mobileOpen ? (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
                            )}
                        </button>
                    </div>

                    {megaOpen && (
                        <div ref={megaRef} className="absolute left-0 right-0 top-full bg-cream/98 backdrop-blur-xl border-b border-brand-blue/10 shadow-2xl animate-fade-in-down">
                            <div className="max-w-7xl mx-auto px-8 py-8">
                                <div className="grid grid-cols-3 gap-6">
                                    {megaMenuContent.hotels.map((item) => (
                                        <Link key={item.label} href="/public/hotels" className="group flex items-start gap-4 p-4 rounded-xl hover:bg-brand-blue/5 transition-all duration-300" onClick={() => setMegaOpen(false)}>
                                            <div className="w-10 h-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-charcoal group-hover:text-brand-blue transition-colors">{item.label}</p>
                                                <p className="text-xs text-muted mt-0.5">{item.desc}</p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                                <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
                                    <p className="text-xs text-muted">Explore all our premium properties worldwide</p>
                                    <Link href="/public/hotels" className="text-sm font-semibold text-brand-blue hover:text-accent-blue transition-colors" onClick={() => setMegaOpen(false)}>View All Hotels →</Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {mobileOpen && (
                    <div className="lg:hidden bg-cream/98 backdrop-blur-xl border-t border-brand-blue/10 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((l) => (
                                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-charcoal/70 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors">
                                    {l.label}
                                </Link>
                            ))}
                            <div className="border-t border-gray-200 mt-4 pt-4 space-y-3">
                                <div className="flex items-center gap-3">
                                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-charcoal/70 hover:bg-gray-50 transition-colors">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
                                        EN
                                    </button>
                                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-charcoal/70 hover:bg-gray-50 transition-colors">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        USD
                                    </button>
                                </div>
                                {auth?.user ? (
                                    <div className="relative" ref={mobileProfileRef}>
                                        <button
                                            onClick={() => setProfileOpen(!profileOpen)}
                                            className="flex items-center gap-3 w-full rounded-xl border border-brand-blue/20 bg-brand-blue-light/30 px-4 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-brand-blue/10"
                                        >
                                            {auth.user.avatar ? (
                                                <img
                                                    src={auth.user.avatar}
                                                    alt={auth.user.name}
                                                    className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-blue/30"
                                                />
                                            ) : (
                                                <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-xs font-bold text-white shadow-sm">
                                                    {auth.user.name?.charAt(0)?.toUpperCase()}
                                                </div>
                                            )}
                                            <span>{auth.user.name}</span>
                                            <svg className="ml-auto h-4 w-4 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                            </svg>
                                        </button>
                                        {profileOpen && (
                                            <>
                                                <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                                                <div className="absolute left-0 right-0 z-50 mt-2 mx-4 overflow-hidden rounded-xl border border-brand-blue/10 bg-cream/98 backdrop-blur-xl shadow-xl shadow-charcoal/10">
                                                    <div className="border-b border-brand-blue/10 bg-brand-blue-light/50 px-4 py-3">
                                                        <p className="text-sm font-semibold text-charcoal">{auth.user.name}</p>
                                                        <p className="text-xs text-muted">{auth.user.email}</p>
                                                    </div>
                                                    <div className="py-1">
                                                        <Link href={route('user.dashboard')} onClick={() => { setProfileOpen(false); setMobileOpen(false); }} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
                                                            My Dashboard
                                                        </Link>
                                                        <Link href={route('user.bookings')} onClick={() => { setProfileOpen(false); setMobileOpen(false); }} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 5.25h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 5.25h.007v.008H3.75v-2.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                                                            My Bookings
                                                        </Link>
                                                        <Link href={route('user.wishlist')} onClick={() => { setProfileOpen(false); setMobileOpen(false); }} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                                                            Wishlist
                                                        </Link>
                                                        <Link href={route('profile.edit')} onClick={() => { setProfileOpen(false); setMobileOpen(false); }} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-blue">
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                                                            Profile
                                                        </Link>
                                                    </div>
                                                    <div className="border-t border-brand-blue/10 py-1">
                                                        <button onClick={() => { setProfileOpen(false); setMobileOpen(false); handleLogout(); }} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50">
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>
                                                            Logout
                                                        </button>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                ) : (
                                    <>
                                        <Link href={route('login')} className="block text-center border border-brand-blue text-brand-blue px-6 py-3 rounded-xl text-sm font-semibold">Login</Link>
                                        <Link href={route('register')} className="block text-center bg-brand-blue text-white px-6 py-3 rounded-xl text-sm font-semibold">Create Account</Link>
                                        <Link href={route('public.hotels')} className="block text-center bg-terracotta text-white px-6 py-3 rounded-xl text-sm font-semibold">Book Now</Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </nav>

            <main>{children}</main>

            <footer className="bg-charcoal text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-2.5 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-accent-blue flex items-center justify-center shadow-lg">
                                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>
                                </div>
                                <span className="font-display text-xl font-bold">LuxStay</span>
                            </div>
                            <p className="text-white/50 text-sm leading-relaxed max-w-sm">Experience world-class luxury at our handpicked collection of premium hotels and resorts worldwide. Your perfect stay begins here.</p>
                            <div className="flex gap-3 mt-6">
                                {['F', 'T', 'I', 'L'].map((s, i) => (
                                    <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/50 hover:bg-brand-blue hover:text-white transition-all duration-300 text-sm font-bold">{s}</a>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-display text-sm font-bold text-white mb-5 uppercase tracking-wider">Quick Links</h4>
                            <ul className="space-y-3">
                                {['Hotels', 'Rooms', 'Destinations', 'Offers', 'About Us', 'Contact'].map((l) => (
                                    <li key={l}><Link href={`/public/${l.toLowerCase().replace(/\s+/g, '-')}`} className="text-white/50 text-sm hover:text-white transition-colors duration-300">{l}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-display text-sm font-bold text-white mb-5 uppercase tracking-wider">Support</h4>
                            <ul className="space-y-3">
                                {['FAQ', 'Privacy Policy', 'Terms & Conditions', 'Careers', 'Blog'].map((l) => (
                                    <li key={l}><Link href={`/public/${l.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`} className="text-white/50 text-sm hover:text-white transition-colors duration-300">{l}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-display text-sm font-bold text-white mb-5 uppercase tracking-wider">Contact</h4>
                            <ul className="space-y-3 text-white/50 text-sm">
                                <li className="flex items-start gap-3">
                                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-brand-blue-light" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                    <span>123 Luxury Avenue, NYC</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <svg className="w-4 h-4 shrink-0 text-brand-blue-light" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                                    <span>+1 (555) 123-4567</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <svg className="w-4 h-4 shrink-0 text-brand-blue-light" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                                    <span>hello@luxstay.com</span>
                                </li>
                            </ul>
                            <div className="mt-4 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                                <span className="text-xs text-white/40">24/7 Support Available</span>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-white/10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-white/30 text-sm">© {new Date().getFullYear()} LuxStay. All rights reserved.</p>
                        <div className="flex items-center gap-6">
                            <Link href="/public/privacy-policy" className="text-white/30 text-xs hover:text-white/50 transition-colors">Privacy</Link>
                            <Link href="/public/terms-conditions" className="text-white/30 text-xs hover:text-white/50 transition-colors">Terms</Link>
                            <Link href="/public/faq" className="text-white/30 text-xs hover:text-white/50 transition-colors">FAQ</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
