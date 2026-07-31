import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function AuthLayout({ children, title, glass }) {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-cream">
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-charcoal">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/50 to-charcoal/90" />
                </div>
                <div className="relative z-10 flex flex-col justify-center items-center text-center px-12 max-w-lg">
                    <div className="mb-8">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <svg className="w-10 h-10 text-gold-sage" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 4L24 14H34L26 20L29 30L20 24L11 30L14 20L6 14H16L20 4Z" fill="currentColor"/>
                            </svg>
                            <span className="font-display text-2xl font-bold text-white tracking-wide">LuxStay</span>
                        </Link>
                    </div>
                    <h1 className="font-display text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                        Welcome Back
                    </h1>
                    <p className="text-white/60 text-lg leading-relaxed">
                        Sign in to manage your bookings, rewards, and upcoming stays at the world's finest hotels.
                    </p>
                    <div className="mt-8 flex items-center gap-2 text-gold-sage">
                        <span className="w-2 h-2 rounded-full bg-gold-sage animate-pulse" />
                        <span className="text-sm font-medium">Curated Luxury Collection</span>
                    </div>
                </div>
            </div>
            <div className="flex-1 flex flex-col min-h-screen lg:min-h-0">
                <header className="flex items-center justify-between px-6 py-4 lg:px-12">
                    <Link href="/" className="flex items-center gap-2 lg:hidden">
                        <svg className="w-8 h-8 text-gold-sage" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 4L24 14H34L26 20L29 30L20 24L11 30L14 20L6 14H16L20 4Z" fill="currentColor"/>
                        </svg>
                        <span className="font-display text-xl font-bold text-charcoal">LuxStay</span>
                    </Link>
                    <Link href="/" className="text-sm text-muted hover:text-charcoal transition-colors">
                        ← Back to site
                    </Link>
                </header>
                <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-8 lg:py-0">
                    <div className="w-full max-w-md">
                        <div className={`rounded-2xl shadow-2xl shadow-brand-blue/5 border p-8 sm:p-10 ${glass ? 'bg-white/70 backdrop-blur-xl border-white/50' : 'bg-white border-gray-100'}`}>
                            <div className="mb-8">
                                <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal mb-2">
                                    {title}
                                </h2>
                                <p className="text-sm text-muted">
                                    {glass ? 'Create your account and start your luxury journey' : 'Sign in to your account to continue'}
                                </p>
                            </div>
                            {children}
                        </div>
                        <p className="mt-6 text-center text-sm text-muted">
                            © {new Date().getFullYear()} LuxStay. All rights reserved.
                        </p>
                    </div>
                </main>
            </div>
        </div>
    );
}