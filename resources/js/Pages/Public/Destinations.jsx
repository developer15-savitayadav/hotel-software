import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import { cn } from '@/lib/utils';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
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

const REGIONS = ['All', 'Asia', 'Europe', 'Americas', 'Middle East', 'Africa'];

const DESTINATIONS = [
    { city: 'Paris', country: 'France', region: 'Europe', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop', hotels: 3, startingPrice: 450, popular: true, desc: 'The City of Light beckons with iconic landmarks, world-class cuisine, and timeless romance.' },
    { city: 'Tokyo', country: 'Japan', region: 'Asia', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop', hotels: 4, startingPrice: 380, popular: true, desc: 'Where ancient temples meet neon-lit skyscrapers in a mesmerizing blend of tradition and futurism.' },
    { city: 'Santorini', country: 'Greece', region: 'Europe', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop', hotels: 2, startingPrice: 520, popular: true, desc: 'Whitewashed buildings cascading down cliffs toward the deep blue Aegean Sea.' },
    { city: 'Bali', country: 'Indonesia', region: 'Asia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop', hotels: 5, startingPrice: 290, popular: true, desc: 'A tropical paradise of emerald rice terraces, ancient temples, and pristine beaches.' },
    { city: 'Dubai', country: 'UAE', region: 'Middle East', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop', hotels: 6, startingPrice: 420, popular: true, desc: 'Ultramodern architecture, luxury shopping, and desert adventures in the heart of the Emirates.' },
    { city: 'New York', country: 'USA', region: 'Americas', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop', hotels: 4, startingPrice: 380, popular: true, desc: 'The city that never sleeps offers world-class entertainment, dining, and culture at every turn.' },
    { city: 'Cape Town', country: 'South Africa', region: 'Africa', image: 'https://images.unsplash.com/photo-1580658587393-6c7e4c5f1426?w=800&h=600&fit=crop', hotels: 2, startingPrice: 310, popular: false, desc: 'Where dramatic mountains meet pristine beaches in one of the world\'s most beautiful cities.' },
    { city: 'Marrakech', country: 'Morocco', region: 'Africa', image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=800&h=600&fit=crop', hotels: 3, startingPrice: 260, popular: false, desc: 'A sensory feast of vibrant souks, stunning palaces, and rich Berber culture.' },
    { city: 'Rome', country: 'Italy', region: 'Europe', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop', hotels: 3, startingPrice: 400, popular: false, desc: 'Walk through millennia of history, from ancient ruins to Renaissance masterpieces.' },
    { city: 'Bangkok', country: 'Thailand', region: 'Asia', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&h=600&fit=crop', hotels: 4, startingPrice: 180, popular: false, desc: 'A vibrant metropolis of golden temples, street food heaven, and electrifying nightlife.' },
    { city: 'London', country: 'United Kingdom', region: 'Europe', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop', hotels: 5, startingPrice: 430, popular: false, desc: 'Royal heritage, world-class museums, and a pulsating cultural scene along the Thames.' },
    { city: 'Sydney', country: 'Australia', region: 'Asia', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&h=600&fit=crop', hotels: 2, startingPrice: 470, popular: false, desc: 'Harbour city with iconic opera house, golden beaches, and a laid-back lifestyle.' },
    { city: 'Reykjavik', country: 'Iceland', region: 'Europe', image: 'https://images.unsplash.com/photo-1579033461380-adb47c3eb938?w=800&h=600&fit=crop', hotels: 1, startingPrice: 350, popular: false, desc: 'Gateway to geothermal wonders, Northern Lights, and otherworldly Nordic landscapes.' },
];

export default function Destinations() {
    const [activeRegion, setActiveRegion] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = DESTINATIONS.filter((d) => {
        const matchesRegion = activeRegion === 'All' || d.region === activeRegion;
        const matchesSearch = !searchQuery.trim() ||
            d.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.country.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesRegion && matchesSearch;
    });

    const popular = DESTINATIONS.filter((d) => d.popular);

    return (
        <PublicLayout title="Explore Our Destinations">
            <Head title="Explore Our Destinations" />

            <section className="relative min-h-[60vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop" alt="" className="w-full h-full object-cover opacity-35 animate-hero-zoom" />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Discover the World</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-4xl">
                            Explore Our{' '}
                            <span className="text-gold-sage">Destinations</span>
                        </h1>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                            From iconic cities to hidden gems, discover extraordinary places where unforgettable memories await.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-16 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                        <div className="flex flex-wrap gap-2">
                            {REGIONS.map((region) => (
                                <button
                                    key={region}
                                    onClick={() => setActiveRegion(region)}
                                    className={cn(
                                        'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                                        activeRegion === region
                                            ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
                                            : 'bg-white text-muted border border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue',
                                    )}
                                >
                                    {region}
                                </button>
                            ))}
                        </div>
                        <div className="relative w-full sm:w-72">
                            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search city or country..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-sm text-charcoal placeholder-muted/50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all shadow-sm"
                            />
                        </div>
                    </AnimatedSection>

                    {popular.length > 0 && !searchQuery && activeRegion === 'All' && (
                        <div className="mb-16">
                            <AnimatedSection>
                                <div className="text-center mb-10">
                                    <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Top Picks</span>
                                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal leading-tight">Popular Destinations</h2>
                                </div>
                            </AnimatedSection>
                            <div className="grid md:grid-cols-3 gap-6">
                                {popular.slice(0, 6).map((dest, i) => (
                                    <AnimatedSection key={dest.city} delay={`delay-${(i + 1) * 150}`}>
                                        <Link href="#" className="group relative block h-80 rounded-3xl overflow-hidden">
                                            <img src={dest.image} alt={dest.city} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 border border-white/20">{dest.region}</span>
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                                <h3 className="font-display text-2xl font-bold text-white">{dest.city}</h3>
                                                <p className="text-white/70 text-sm">{dest.country}</p>
                                                <div className="flex items-center justify-between mt-3">
                                                    <span className="text-white/60 text-xs">{dest.hotels} {dest.hotels === 1 ? 'hotel' : 'hotels'}</span>
                                                    <span className="text-gold-sage font-semibold text-sm">From ${dest.startingPrice}<span className="text-white/50 text-xs font-normal">/night</span></span>
                                                </div>
                                            </div>
                                        </Link>
                                    </AnimatedSection>
                                ))}
                            </div>
                        </div>
                    )}

                    <AnimatedSection>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mb-10 text-center">
                            {activeRegion === 'All' ? 'All Destinations' : `${activeRegion} Destinations`}
                        </h2>
                    </AnimatedSection>

                    {filtered.length > 0 ? (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filtered.map((dest, i) => (
                                <AnimatedSection key={dest.city} animation="animate-fade-in-up" delay={`delay-${(i % 8) * 100}`}>
                                    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:shadow-xl hover:shadow-brand-blue/5 hover:-translate-y-1 transition-all duration-500 h-full">
                                        <div className="relative h-52 overflow-hidden">
                                            <img src={dest.image} alt={dest.city} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                                            <div className="absolute top-3 left-3">
                                                <span className="text-[10px] font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full px-2.5 py-0.5 border border-white/20">{dest.region}</span>
                                            </div>
                                            <div className="absolute bottom-3 left-3 right-3">
                                                <h3 className="font-display text-xl font-bold text-white">{dest.city}</h3>
                                                <p className="text-white/70 text-xs">{dest.country}</p>
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <p className="text-muted text-sm leading-relaxed line-clamp-2 mb-4">{dest.desc}</p>
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-xs text-muted">{dest.hotels} {dest.hotels === 1 ? 'property' : 'properties'}</span>
                                                <span className="text-sm font-bold text-brand-blue">From ${dest.startingPrice}<span className="text-xs text-muted font-normal">/night</span></span>
                                            </div>
                                            <Link
                                                href="#"
                                                className="inline-flex items-center justify-center gap-2 w-full bg-brand-blue text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all duration-300"
                                            >
                                                Explore Hotels
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                            </Link>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-blue/5 flex items-center justify-center">
                                <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                            </div>
                            <p className="text-muted text-sm mb-1">No destinations found matching your criteria.</p>
                            <button onClick={() => { setActiveRegion('All'); setSearchQuery(''); }} className="text-sm text-brand-blue font-semibold hover:underline">Reset filters</button>
                        </div>
                    )}
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection animation="animate-slide-in-left">
                            <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Why Travel With Us</span>
                            <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">Experience the <span className="text-brand-blue">World</span> Differently</h2>
                            <p className="mt-5 text-muted leading-relaxed">Every destination in our portfolio has been carefully curated to offer you the perfect blend of luxury, authenticity, and unforgettable experiences. From expert local guides to exclusive access and VIP treatment, we ensure your journey is seamless from start to finish.</p>
                            <div className="mt-8 grid sm:grid-cols-2 gap-4">
                                {[
                                    { label: 'Curated Collections', desc: 'Handpicked luxury properties' },
                                    { label: 'Local Expertise', desc: 'Insider knowledge & guides' },
                                    { label: 'Best Rate Guarantee', desc: 'Lowest prices guaranteed' },
                                    { label: '24/7 Concierge', desc: 'Support every step of the way' },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-start gap-3">
                                        <svg className="w-5 h-5 text-gold-sage mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        <div>
                                            <p className="text-sm font-semibold text-charcoal">{item.label}</p>
                                            <p className="text-xs text-muted">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                        <AnimatedSection animation="animate-slide-in-right" className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-br from-brand-blue/5 to-gold-sage/5 rounded-3xl blur-2xl" />
                            <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=700&h=500&fit=crop" alt="Travel experience" className="relative rounded-2xl shadow-2xl w-full h-auto" />
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            <section className="relative py-20 bg-gradient-to-br from-brand-blue via-accent-blue to-brand-blue overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,168,83,0.1),transparent_60%)]" />
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection animation="animate-scale-in">
                        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                            <span className="w-2 h-2 rounded-full bg-gold-sage animate-pulse" />
                            <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">Start Your Journey</span>
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">Your Next Adventure <span className="text-gold-sage">Awaits</span></h2>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">Browse our curated destinations, find your perfect hotel, and let us craft an extraordinary travel experience tailored just for you.</p>
                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href={route('public.rooms')} className="inline-flex items-center justify-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-base font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl shadow-gold-sage/30 hover:shadow-gold-sage/40 hover:-translate-y-0.5">
                                Browse Hotels
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                            </Link>
                            <Link href={route('public.contact')} className="inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-base font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300">
                                Plan Your Trip
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </PublicLayout>
    );
}
