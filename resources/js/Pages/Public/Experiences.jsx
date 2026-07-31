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

const EXPERIENCES = [
    {
        id: 'fine-dining',
        title: 'Fine Dining',
        tagline: 'A Culinary Journey Like No Other',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop',
        desc: 'Indulge in culinary masterpieces crafted by world-renowned chefs. Our restaurants celebrate local flavors, seasonal ingredients, and artistic presentation in every dish.',
        features: ['Michelin-starred dining experiences', 'Farm-to-table seasonal menus', 'Curated wine pairings from global vineyards', 'Private chef\'s table & kitchen tours', 'Cooking classes with master chefs'],
    },
    {
        id: 'wellness-spa',
        title: 'Wellness & Spa',
        tagline: 'Rejuvenate Body, Mind & Spirit',
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=500&fit=crop',
        desc: 'Escape into tranquility at our award-winning spas. Ancient healing traditions meet modern wellness science to create transformative experiences.',
        features: ['Holistic spa treatments & therapies', 'Infinity pools with panoramic views', 'Yoga & meditation sessions', 'Personalized fitness programs', 'Ayurvedic & detox retreats'],
    },
    {
        id: 'adventure-tours',
        title: 'Adventure & Tours',
        tagline: 'Explore Beyond the Horizon',
        image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=500&fit=crop',
        desc: 'Embark on thrilling adventures guided by local experts. From mountain treks to underwater explorations, every experience is designed to inspire.',
        features: ['Guided hiking & trekking expeditions', 'Scuba diving & snorkeling adventures', 'Hot air balloon rides at sunrise', 'Private city tours & cultural walks', 'Wildlife safaris & nature excursions'],
    },
    {
        id: 'weddings',
        title: 'Weddings & Celebrations',
        tagline: 'Your Dream Celebration Awaits',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=500&fit=crop',
        desc: 'Say "I do" in the world\'s most romantic settings. Our dedicated wedding planners orchestrate every detail of your perfect celebration.',
        features: ['Custom ceremony venues & settings', 'Dedicated wedding planning team', 'Gourmet catering & custom menus', 'Floral design & decor', 'Photography & videography packages'],
    },
    {
        id: 'meetings-events',
        title: 'Meetings & Events',
        tagline: 'Where Business Meets Luxury',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=500&fit=crop',
        desc: 'Host world-class events in our state-of-the-art venues. From intimate board meetings to grand conferences, we deliver flawless execution.',
        features: ['Ballrooms & conference centers', 'Advanced AV & technology', 'Dedicated event coordinators', 'Customized catering packages', 'Team-building activities & excursions'],
    },
    {
        id: 'cultural-immersion',
        title: 'Cultural Immersion',
        tagline: 'Connect with Local Heritage',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&h=500&fit=crop',
        desc: 'Dive deep into the rich tapestry of local culture. Our curated experiences connect you with artisans, traditions, and stories that bring destinations to life.',
        features: ['Artisan workshops & craft classes', 'Historical walking tours', 'Traditional music & dance performances', 'Local market & bazaar visits', 'Indigenous community experiences'],
    },
    {
        id: 'shopping-tours',
        title: 'Shopping Tours',
        tagline: 'Discover Curated Luxury',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
        desc: 'Shop the world\'s finest boutiques, markets, and ateliers with a personal stylist. From haute couture to local handicrafts, find treasures to treasure.',
        features: ['Personal shopping concierge', 'VIP access to designer boutiques', 'Private viewings & trunk shows', 'Art gallery & antique tours', 'Complimentary shipping services'],
    },
    {
        id: 'wellness-retreats',
        title: 'Wellness Retreats',
        tagline: 'Transform Your Wellbeing',
        image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&h=500&fit=crop',
        desc: 'Immerse yourself in transformative multi-day retreats designed to reset your health, vitality, and inner peace in breathtaking natural settings.',
        features: ['Multi-day holistic programs', 'Nutrition & wellness coaching', 'Meditation & mindfulness training', 'Detox & rejuvenation therapies', 'Post-retreat wellness plans'],
    },
];

const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=400&fit=crop', alt: 'Fine dining setting' },
    { src: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500&h=400&fit=crop', alt: 'Spa treatment room' },
    { src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&h=400&fit=crop', alt: 'Adventure hiking' },
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=400&fit=crop', alt: 'Wedding decoration' },
    { src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=500&h=400&fit=crop', alt: 'Event setup' },
    { src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=500&h=400&fit=crop', alt: 'Cultural dance' },
];

export default function Experiences() {
    const [activeExperience, setActiveExperience] = useState(null);

    return (
        <PublicLayout title="Curated Experiences">
            <Head title="Curated Experiences" />

            <section className="relative min-h-[60vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1920&h=1080&fit=crop" alt="" className="w-full h-full object-cover opacity-35 animate-hero-zoom" />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Beyond Accommodation</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-4xl">
                            Curated{' '}
                            <span className="text-gold-sage">Experiences</span>
                        </h1>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                            Elevate your stay with extraordinary experiences designed to inspire, delight, and create lasting memories.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Our Offerings</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">Extraordinary Experiences,<br /><span className="text-brand-blue">Tailored for You</span></h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto">From Michelin-starred dining to transformative wellness retreats, every experience is crafted with meticulous attention to detail.</p>
                    </AnimatedSection>

                    <div className="space-y-16">
                        {EXPERIENCES.map((exp, i) => (
                            <AnimatedSection key={exp.id} animation="animate-fade-in-up" delay={`delay-${(i % 4) * 100}`}>
                                <div className={cn(
                                    'grid lg:grid-cols-2 gap-8 items-center bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-500',
                                    i % 2 === 1 && 'lg:grid-flow-dense',
                                )}>
                                    <div className={cn('relative h-72 lg:h-full min-h-[300px] overflow-hidden', i % 2 === 1 && 'lg:col-start-2')}>
                                        <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 to-transparent" />
                                    </div>
                                    <div className="p-8 lg:p-10">
                                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-2">{exp.tagline}</span>
                                        <h3 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mb-4">{exp.title}</h3>
                                        <p className="text-muted leading-relaxed mb-6">{exp.desc}</p>
                                        <ul className="space-y-3 mb-8">
                                            {exp.features.map((f) => (
                                                <li key={f} className="flex items-start gap-3 text-sm text-muted">
                                                    <svg className="w-5 h-5 text-gold-sage mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                        <Button variant="primary" className="bg-brand-blue hover:bg-brand-blue/90 text-white px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2">
                                            Learn More
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                        </Button>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-12">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Gallery</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">Moments That <span className="text-brand-blue">Inspire</span></h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto">A glimpse into the extraordinary experiences that await you at our properties.</p>
                    </AnimatedSection>
                    <AnimatedSection animation="animate-fade-in">
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {galleryImages.map((img, i) => (
                                <div key={i} className="group relative h-64 rounded-2xl overflow-hidden">
                                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                        <p className="text-white text-sm font-medium">{img.alt}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            <section className="relative py-20 bg-gradient-to-br from-brand-blue via-accent-blue to-brand-blue overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,168,83,0.1),transparent_60%)]" />
                <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-gold-sage/5 blur-3xl -translate-x-1/3 -translate-y-1/3" />
                <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl translate-x-1/3 translate-y-1/3" />
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection animation="animate-scale-in">
                        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                            <span className="w-2 h-2 rounded-full bg-gold-sage animate-pulse" />
                            <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">Book an Experience</span>
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">Craft Your <span className="text-gold-sage">Perfect Stay</span></h2>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">Combine accommodations with curated experiences to create a bespoke journey that reflects your personal style and passions.</p>
                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href={route('public.rooms')} className="inline-flex items-center justify-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-base font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl shadow-gold-sage/30 hover:shadow-gold-sage/40 hover:-translate-y-0.5">
                                Book Your Stay
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                            </Link>
                            <Link href={route('public.contact')} className="inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-base font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300">
                                Speak to Concierge
                            </Link>
                        </div>
                        <div className="mt-12 flex items-center justify-center gap-8 text-white/50 text-xs">
                            <span className="flex items-center gap-1.5"><svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Personalized Itinerary</span>
                            <span className="flex items-center gap-1.5"><svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Expert Local Guides</span>
                            <span className="flex items-center gap-1.5"><svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Flexible Scheduling</span>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </PublicLayout>
    );
}
