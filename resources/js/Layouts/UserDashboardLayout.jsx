import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function UserDashboardLayout({ children, title = 'Dashboard' }) {
    const { auth } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);

    const user = auth.user;

    const navigation = [
        { name: 'My Dashboard', href: route('user.dashboard'), icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { name: 'Bookings', href: route('user.bookings'), icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        { name: 'Wishlist', href: route('user.wishlist'), icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
        { name: 'Profile', href: route('profile.edit'), icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    ];

    return (
        <div className="min-h-screen bg-cream">
            <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="flex items-center gap-3">
                            <svg className="w-8 h-8 text-gold-sage" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 4L24 14H34L26 20L29 30L20 24L11 30L14 20L6 14H16L20 4Z" fill="currentColor"/>
                            </svg>
                            <span className="font-display text-xl font-bold text-charcoal">LuxStay</span>
                        </Link>
                        <div className="hidden md:flex items-center gap-8">
                            {navigation.map((item) => (
                                <Link key={item.name} href={item.href} className="text-sm font-medium text-muted hover:text-charcoal transition-colors">
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href={route('public.hotels')} className="text-sm font-medium text-muted hover:text-charcoal transition-colors hidden sm:inline">
                                Browse Hotels
                            </Link>
                            <div className="relative">
                                <button onClick={() => setProfileMenuOpen(!profileMenuOpen)} className="flex items-center gap-2 text-sm">
                                    {user.avatar ? (
                                        <img src={user.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white text-xs font-bold">
                                            {user.name?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <span className="text-charcoal font-medium hidden sm:inline">{user.name}</span>
                                    <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                                </button>
                                {profileMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl shadow-brand-blue/10 border border-gray-100 py-1 z-50">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-sm font-semibold text-charcoal">{user.name}</p>
                                            <p className="text-xs text-muted">{user.email}</p>
                                        </div>
                                        {navigation.map((item) => (
                                            <Link key={item.name} href={item.href} className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-cream transition-colors">
                                                <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                                                {item.name}
                                            </Link>
                                        ))}
                                        <div className="border-t border-gray-100 mt-1 pt-1">
                                            <Link href={route('logout')} method="post" as="button" className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>
                                                Sign out
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-charcoal">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-100 bg-white">
                        <div className="px-4 py-4 space-y-2">
                            {navigation.map((item) => (
                                <Link key={item.name} href={item.href} className="block px-4 py-2.5 text-sm text-charcoal hover:bg-cream rounded-lg transition-colors">
                                    {item.name}
                                </Link>
                            ))}
                            <Link href={route('logout')} method="post" as="button" className="block px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left">
                                Sign out
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}