import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) { setInView(true); obs.disconnect(); }
            },
            { threshold },
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, inView];
}

function AnimatedSection({ children, className = '', animation = 'animate-fade-in-up', delay = '' }) {
    const [ref, inView] = useInView();
    return (
        <div ref={ref} className={`${inView ? `${animation} ${delay}` : 'opacity-0'} ${className}`}>
            {children}
        </div>
    );
}

const popularPages = [
    { label: 'Hotels', href: '/public/hotels', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { label: 'Destinations', href: '/public/destinations', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
    { label: 'Offers', href: '/public/offers', icon: 'M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z' },
    { label: 'Contact', href: '/public/contact', icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z' },
];

export default function NotFound() {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/public/search?q=${encodeURIComponent(searchQuery.trim())}`;
        }
    };

    return (
        <PublicLayout title="Page Not Found">
            <Head title="Page Not Found" />

            <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-blue via-accent-blue to-brand-blue overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-20 w-96 h-96 bg-gold-sage rounded-full blur-3xl animate-float" />
                    <div className="absolute bottom-20 right-20 w-80 h-80 bg-terracotta rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full blur-3xl" />
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,168,83,0.08),transparent_60%)]" />

                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
                    <AnimatedSection animation="animate-scale-in">
                        <div className="relative inline-block mb-8">
                            <div className="absolute -inset-8 bg-gold-sage/10 rounded-full blur-2xl animate-pulse" />
                            <span className="relative font-display text-[180px] sm:text-[220px] lg:text-[280px] font-bold text-white leading-none tracking-tighter select-none">
                                404
                            </span>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection animation="animate-fade-in-up" delay="delay-300">
                        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-1.5 mb-6">
                            <span className="w-2 h-2 rounded-full bg-gold-sage animate-pulse" />
                            <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">Lost Your Way?</span>
                        </span>
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
                            Page Not Found
                        </h1>
                        <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
                            The page you're looking for doesn't exist or has been moved.
                            Perhaps a search can help you find what you need.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection animation="animate-fade-in-up" delay="delay-500">
                        <form onSubmit={handleSearch} className="max-w-lg mx-auto mb-10">
                            <div className="relative">
                                <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search for rooms, offers, destinations..."
                                    className="w-full h-14 pl-14 pr-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold-sage/40 focus:border-gold-sage/50 transition-all duration-300"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-5 rounded-xl bg-gold-sage text-charcoal text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300"
                                >
                                    Search
                                </button>
                            </div>
                        </form>
                    </AnimatedSection>

                    <AnimatedSection animation="animate-fade-in-up" delay="delay-700">
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2.5 bg-brand-blue text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-brand-blue/90 transition-all duration-300 shadow-xl shadow-black/20 hover:-translate-y-0.5"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                                </svg>
                                Back to Home
                            </Link>
                            <Link
                                href={route('public.contact')}
                                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl text-base font-semibold hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                                Contact Support
                            </Link>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection animation="animate-fade-in-up" delay="delay-900">
                        <div className="max-w-xl mx-auto">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-sage/5 to-transparent rounded-2xl" />
                                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                                    <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-5">
                                        Popular Pages
                                    </p>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {popularPages.map((page) => (
                                            <Link
                                                key={page.label}
                                                href={page.href}
                                                className="group flex flex-col items-center gap-2.5 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/20 transition-all duration-300"
                                            >
                                                <div className="w-10 h-10 rounded-lg bg-gold-sage/10 flex items-center justify-center group-hover:bg-gold-sage/20 transition-colors duration-300">
                                                    <svg className="w-5 h-5 text-gold-sage" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d={page.icon} />
                                                    </svg>
                                                </div>
                                                <span className="text-white/70 group-hover:text-white text-xs font-medium transition-colors duration-300">
                                                    {page.label}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>

                <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-cream to-transparent" />
            </section>
        </PublicLayout>
    );
}
