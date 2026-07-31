import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import Button from '@/Components/ui/Button';
import PublicLayout from '@/Layouts/PublicLayout';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, inView];
}

function AnimatedSection({ children, className = '', animation = 'animate-fade-in-up', delay = '' }) {
    const [ref, inView] = useInView();
    return <div ref={ref} className={`${inView ? `${animation} ${delay}` : 'opacity-0'} ${className}`}>{children}</div>;
}

const stats = [
    { icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Years of Excellence', value: '25+' },
    { icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z', label: 'Guests Served', value: '50K+' },
    { icon: 'M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21', label: 'Luxury Rooms', value: '120+' },
    { icon: 'M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z', label: 'Expert Staff', value: '45+' },
];

const missionData = {
    mission: {
        icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
        title: 'Our Mission',
        desc: 'To redefine luxury hospitality by delivering exceptional experiences that honor tradition while embracing innovation, ensuring every guest feels valued and every moment matters.',
    },
    vision: {
        icon: 'M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z',
        title: 'Our Vision',
        desc: 'To be the world\'s most cherished hospitality brand, setting the gold standard for personalized service, sustainable luxury, and cultural authenticity across every property.',
    },
};

const whyChooseUs = [
    { icon: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5', title: 'Prime Locations', desc: 'Each of our properties is carefully selected in the most coveted destinations, offering breathtaking views and unparalleled access to local attractions.' },
    { icon: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z', title: 'Personalized Service', desc: 'From your first hello to your final farewell, our dedicated concierge team anticipates your every need with warmth and discretion.' },
    { icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z', title: 'Award-Winning Dining', desc: 'Our Michelin-starred chefs craft extraordinary culinary journeys using the finest locally sourced ingredients and time-honored recipes.' },
    { icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z', title: 'Sustainable Luxury', desc: 'We are committed to eco-conscious hospitality with green building practices, zero-waste initiatives, and community-driven sustainability programs.' },
];

const values = [
    { title: 'Excellence', desc: 'We pursue perfection in every detail, from the crispness of our linens to the warmth of our welcome.', color: 'from-brand-blue to-accent-blue' },
    { title: 'Integrity', desc: 'Honesty and transparency guide every interaction with our guests, partners, and team members.', color: 'from-accent-blue to-brand-blue' },
    { title: 'Innovation', desc: 'We embrace technology and creativity to continually elevate the guest experience.', color: 'from-terracotta to-gold-sage' },
    { title: 'Hospitality', desc: 'Genuine warmth and gracious service are the heart of everything we do.', color: 'from-gold-sage to-terracotta' },
    { title: 'Sustainability', desc: 'We protect our planet and communities through responsible, eco-conscious operations.', color: 'from-brand-blue to-terracotta' },
    { title: 'Community', desc: 'We uplift local communities through employment, partnerships, and cultural preservation.', color: 'from-accent-blue to-gold-sage' },
];

const awards = [
    { title: 'Forbes Travel Guide', subtitle: 'Five-Star Award', year: '2024, 2025, 2026', icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
    { title: 'World Travel Awards', subtitle: 'World\'s Leading Hotel Brand', year: '2023, 2024, 2025', icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
    { title: 'Michelin Guide', subtitle: 'Key Hotels & Restaurants', year: '2024, 2025', icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z' },
    { title: 'Green Globe', subtitle: 'Sustainable Tourism Certification', year: '2022–2026', icon: 'M12 2.25c-2.429 0-4.817.178-7.152.521C2.87 3.061 1.5 4.795 1.5 6.741v6.018c0 1.946 1.37 3.68 3.348 3.97.877.129 1.761.234 2.652.316M12 2.25c3.32 0 6.584.714 9.652 2.075 1.946.865 3.348 2.599 3.348 4.545v6.018c0 2.27-1.978 4.058-4.234 3.97M12 2.25v19.5m0 0c-2.858 0-5.585-.615-8.043-1.707M12 21.75c2.858 0 5.585-.615 8.043-1.707' },
    { title: 'Condé Nast Traveler', subtitle: 'Gold List — Top Hotels', year: '2022, 2023, 2024', icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z' },
    { title: 'AAA Five Diamond', subtitle: 'Hospitality Excellence', year: '2023, 2024, 2025, 2026', icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
];

const partners = ['Marriott', 'Taj Hotels', 'Oberoi Group', 'IHCL', 'Hyatt', 'Radisson Hotel Group', 'ITC Hotels', 'Accor'];

const testimonials = [
    { name: 'Eleanor Whitfield', role: 'CEO, Whitfield Enterprises', text: 'The attention to detail at this hotel is unparalleled. From the moment I arrived, every staff member knew my name and preferences. Truly a world-class experience.', rating: 5, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&h=120&fit=crop&crop=face' },
    { name: 'James Harrington', role: 'Travel Columnist, Wanderlust Magazine', text: 'I have stayed at over 200 hotels across 60 countries, and this property stands in the top 1%. The blend of modern luxury with authentic cultural touches is masterful.', rating: 5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face' },
    { name: 'Priya Kapoor', role: 'VP Operations, Luxe Hospitality', text: 'As someone in the industry, I notice everything. This hotel exceeded every expectation — housekeeping, dining, front desk, concierge. Flawless execution across the board.', rating: 5, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&h=120&fit=crop&crop=face' },
    { name: 'Michael Torres', role: 'Celebrity Chef & Restaurateur', text: 'The culinary program here rivals any Michelin-starred restaurant. The chefs respect tradition while pushing boundaries. A destination for food lovers worldwide.', rating: 5, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&h=120&fit=crop&crop=face' },
];

const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop', alt: 'Grand lobby with chandelier', span: 'lg:col-span-2 lg:row-span-2' },
    { src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop', alt: 'Infinity pool with ocean view', span: '' },
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop', alt: 'Fine dining restaurant', span: '' },
    { src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop', alt: 'Luxury suite bedroom', span: 'lg:col-span-2' },
    { src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop', alt: 'Spa treatment room', span: '' },
    { src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop', alt: 'Sunset view from suite', span: '' },
];

const faqs = [
    { q: 'What is the check-in and check-out time?', a: 'Check-in is from 3:00 PM and check-out is until 11:00 AM. Early check-in and late check-out are available upon request and subject to availability. Our front desk operates 24/7 to accommodate your schedule.' },
    { q: 'Do you offer airport transfers?', a: 'Yes, we provide complimentary airport transfers for all guests booking directly through our website. Our chauffeur-driven fleet includes luxury sedans, SUVs, and limousines. Please provide your flight details at least 48 hours before arrival.' },
    { q: 'What dining options are available?', a: 'Our property features three signature restaurants: Azaan (modern Indian cuisine), The Terrace (international buffet and à la carte), and Saffron (fine-dining with tasting menus). We also offer 24-hour in-room dining, a rooftop lounge, and poolside bar service.' },
    { q: 'Do you have facilities for business events?', a: 'Absolutely. We have seven versatile event spaces including a grand ballroom that accommodates up to 500 guests. All venues feature state-of-the-art AV equipment, high-speed Wi-Fi, and dedicated event coordinators. Our business center offers secretarial services and private meeting rooms.' },
    { q: 'What wellness facilities are available?', a: 'Our award-winning spa offers Ayurvedic treatments, Swedish massages, facials, and hydrotherapy. We also have a temperature-controlled infinity pool, a fully equipped fitness center with personal trainers, daily yoga sessions, and a meditation garden.' },
    { q: 'Is the hotel family-friendly?', a: 'Yes, we welcome families with open arms. We offer connecting rooms, kids\' clubs with supervised activities, children\'s menus, babysitting services, and family-friendly excursions. Our dedicated concierge can help plan age-appropriate experiences for your children.' },
    { q: 'What is your cancellation policy?', a: 'Cancellations made 48 hours before check-in are fully refundable. Cancellations within 24–48 hours incur a 50% charge. Late cancellations or no-shows are charged the full stay. We recommend our flexible rate plans that offer complimentary changes and cancellations.' },
    { q: 'Do you offer special packages or promotions?', a: 'Yes, we offer seasonal packages including romantic getaways, wellness retreats, cultural immersion experiences, and corporate travel packages. Check our Offers page for current promotions. Loyalty program members enjoy exclusive rates, upgrades, and benefits.' },
];

function StarRating({ rating }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < rating ? 'text-gold-sage' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function About({ stats: propStats }) {
    const [openFaq, setOpenFaq] = useState(null);
    const displayStats = propStats || stats.map(s => s.value);

    return (
        <PublicLayout title="About Us — HotelMS">
            <Head title="About Us — HotelMS" />

            {/* ─── 1. HERO BANNER ─── */}
            <section className="relative h-96 flex items-center justify-center bg-gradient-to-r from-brand-blue to-accent-blue overflow-hidden">
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,168,83,0.15),transparent_60%)]" />
                <div className="relative z-10 text-center px-4">
                    <AnimatedSection animation="animate-fade-in-up">
                        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                            <span className="w-2 h-2 rounded-full bg-gold-sage animate-pulse" />
                            <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">Discover Our World</span>
                        </span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">Our Story</h1>
                        <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto font-light">Where timeless elegance meets modern luxury — a legacy of hospitality spanning over two decades</p>
                    </AnimatedSection>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream to-transparent" />
            </section>

            <div className="bg-cream">
                {/* ─── 2. OUR STORY ─── */}
                <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-brand-blue/3 blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-12 h-12 rounded-full bg-gold-sage/5 blur-3xl translate-x-1/4 translate-y-1/3" />
                    <div className="relative grid lg:grid-cols-2 gap-16 items-center">
                        <AnimatedSection animation="animate-slide-in-left">
                            <div className="relative">
                                <div className="absolute -inset-3 bg-gradient-to-br from-brand-blue/10 to-gold-sage/10 rounded-3xl blur-xl" />
                                <div className="relative grid grid-cols-2 gap-4">
                                    <div className="space-y-4">
                                        <div className="rounded-2xl overflow-hidden h-52 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop" alt="Grand lobby" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                                        </div>
                                        <div className="rounded-2xl overflow-hidden h-36 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=200&fit=crop" alt="Resort pool" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                                        </div>
                                    </div>
                                    <div className="space-y-4 pt-8">
                                        <div className="rounded-2xl overflow-hidden h-36 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=200&fit=crop" alt="Restaurant" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                                        </div>
                                        <div className="rounded-2xl overflow-hidden h-52 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop" alt="Luxury suite" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                        <AnimatedSection animation="animate-slide-in-right">
                            <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Our Story</span>
                            <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">A Legacy of<br /><span className="text-brand-blue">Timeless Hospitality</span></h2>
                            <p className="mt-6 text-muted leading-relaxed">Founded in 2001, HotelMS began as a single boutique property with a simple philosophy — treat every guest as family. Over the past 25 years, we have grown into a globally recognized luxury hotel brand while never losing sight of that founding principle.</p>
                            <p className="mt-4 text-muted leading-relaxed">Our journey has been shaped by a deep respect for local cultures, a commitment to sustainable practices, and an unwavering dedication to service excellence. Each property in our portfolio tells its own story, inspired by the heritage and natural beauty of its surroundings.</p>
                            <p className="mt-4 text-muted leading-relaxed">Today, we welcome over 50,000 discerning travelers each year across our collection of luxury hotels, resorts, and suites. From the bustling streets of metropolitan cities to serene coastal retreats and mountain hideaways, every HotelMS property offers a unique expression of our core values.</p>
                        </AnimatedSection>
                    </div>
                </section>

                {/* ─── 3. MISSION & VISION ─── */}
                <section className="bg-white py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Our Purpose</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">Mission &amp; Vision</h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">Guided by our values, driven by purpose — every decision we make is rooted in these principles.</p>
                            </div>
                        </AnimatedSection>
                        <div className="grid md:grid-cols-2 gap-8">
                            {Object.values(missionData).map((item, i) => (
                                <AnimatedSection key={item.title} animation="animate-fade-in-up" delay={`delay-${(i + 1) * 200}`}>
                                    <div className="group relative h-full bg-cream rounded-3xl p-10 border border-brand-blue/5 hover:border-brand-blue/20 transition-all duration-500 hover:shadow-xl hover:shadow-brand-blue/5 hover:-translate-y-1">
                                        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/[0.02] to-gold-sage/[0.02] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="relative">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-blue to-accent-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-brand-blue/20">
                                                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                                            </div>
                                            <h3 className="font-display text-2xl font-bold text-charcoal mb-4">{item.title}</h3>
                                            <p className="text-muted leading-relaxed">{item.desc}</p>
                                            <div className="absolute top-0 right-0 text-8xl font-display font-bold text-brand-blue/[0.03] leading-none select-none">{i === 0 ? '01' : '02'}</div>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── 4. WHY CHOOSE US ─── */}
                <section className="py-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent-blue/5 blur-3xl -translate-y-1/3 translate-x-1/3" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-gold-sage/5 blur-3xl translate-y-1/3 -translate-x-1/4" />
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Why Choose Us</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">The <span className="text-brand-blue">HotelMS</span> Difference</h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">What sets us apart is not just what we offer, but how we deliver it — with heart, precision, and an unwavering commitment to excellence.</p>
                            </div>
                        </AnimatedSection>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {whyChooseUs.map((item, i) => (
                                <AnimatedSection key={item.title} animation="animate-fade-in-up" delay={`delay-${(i + 1) * 150}`}>
                                    <div className="group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-blue/10 transition-all duration-500 hover:-translate-y-2">
                                        <div className="w-12 h-12 rounded-xl bg-brand-blue/5 flex items-center justify-center mb-5 group-hover:bg-brand-blue transition-all duration-500">
                                            <svg className="w-6 h-6 text-brand-blue group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                                        </div>
                                        <h3 className="font-display text-lg font-bold text-charcoal mb-3">{item.title}</h3>
                                        <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── 5. OUR VALUES ─── */}
                <section className="bg-white py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Our Values</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">What We <span className="text-terracotta">Stand For</span></h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">Six core principles that guide every interaction, decision, and innovation across our global portfolio.</p>
                            </div>
                        </AnimatedSection>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {values.map((v, i) => (
                                <AnimatedSection key={v.title} animation="animate-scale-in" delay={`delay-${(i + 1) * 150}`}>
                                    <div className="group relative overflow-hidden rounded-2xl bg-cream border border-brand-blue/5 p-8 hover:shadow-lg transition-all duration-500">
                                        <div className={`absolute inset-0 bg-gradient-to-br ${v.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                                        <div className="relative">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.color} flex items-center justify-center mb-5 shadow-md`}>
                                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" /></svg>
                                            </div>
                                            <h3 className="font-display text-xl font-bold text-charcoal mb-3">{v.title}</h3>
                                            <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── 6. HOTEL STATISTICS ─── */}
                <section className="relative py-24 bg-gradient-to-br from-brand-blue via-accent-blue to-brand-blue overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(212,168,83,0.12),transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,255,255,0.05),transparent_50%)]" />
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">By the Numbers</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">Our Impact in Numbers</h2>
                                <p className="mt-4 text-white/70 max-w-2xl mx-auto">A testament to the trust our guests place in us and the dedication of our team.</p>
                            </div>
                        </AnimatedSection>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((s, i) => (
                                <AnimatedSection key={s.label} animation="animate-scale-in" delay={`delay-${(i + 1) * 150}`}>
                                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-500">
                                        <div className="w-14 h-14 rounded-2xl bg-gold-sage/20 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-500">
                                            <svg className="w-7 h-7 text-gold-sage" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={s.icon} /></svg>
                                        </div>
                                        <p className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">{s.value}</p>
                                        <p className="text-sm text-white/70">{s.label}</p>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream to-transparent" />
                </section>

                {/* ─── 7. AWARDS & CERTIFICATIONS ─── */}
                <section className="py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Recognition</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">Awards &amp; <span className="text-brand-blue">Certifications</span></h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">Industry accolades that reflect our relentless pursuit of excellence in hospitality.</p>
                            </div>
                        </AnimatedSection>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {awards.map((a, i) => (
                                <AnimatedSection key={a.title} animation="animate-fade-in-up" delay={`delay-${(i + 1) * 100}`}>
                                    <div className="group relative bg-cream rounded-2xl p-8 border border-brand-blue/5 hover:border-gold-sage/20 transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-sage to-terracotta/50 flex items-center justify-center mb-5 shadow-lg shadow-gold-sage/20">
                                            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={a.icon} /></svg>
                                        </div>
                                        <h3 className="font-display text-lg font-bold text-charcoal mb-1">{a.title}</h3>
                                        <p className="text-sm text-muted">{a.subtitle}</p>
                                        <div className="mt-4 pt-4 border-t border-brand-blue/5">
                                            <span className="text-xs font-semibold text-gold-sage">{a.year}</span>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── 8. BRAND PARTNERS ─── */}
                <section className="bg-white py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Partners</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">Trusted by <span className="text-accent-blue">Industry Leaders</span></h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">Proud partnerships with the world's most prestigious hospitality brands and organizations.</p>
                            </div>
                        </AnimatedSection>
                        <AnimatedSection animation="animate-fade-in">
                            <div className="relative flex overflow-hidden">
                                <div className="flex items-center gap-16 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
                                    {[...partners, ...partners].map((p, i) => (
                                        <span key={i} className="font-display text-2xl font-bold text-charcoal/15 hover:text-brand-blue/30 transition-colors duration-500 cursor-default shrink-0 tracking-tight">{p}</span>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </section>

                {/* ─── 9. TESTIMONIALS ─── */}
                <section className="py-24 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-brand-blue/[0.02] blur-3xl" />
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Testimonials</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">What Our <span className="text-terracotta">Guests Say</span></h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">Real stories from real guests who have experienced the HotelMS difference.</p>
                            </div>
                        </AnimatedSection>
                        <div className="grid md:grid-cols-2 gap-8">
                            {testimonials.map((t, i) => (
                                <AnimatedSection key={t.name} animation="animate-fade-in-up" delay={`delay-${(i + 1) * 200}`}>
                                    <div className="group relative bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-blue/10 transition-all duration-500 hover:-translate-y-1">
                                        <div className="absolute top-6 right-6 text-6xl font-display text-brand-blue/[0.06] leading-none select-none">&ldquo;</div>
                                        <div className="flex items-center gap-4 mb-6">
                                            <img src={t.image} alt={t.name} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-blue/10" />
                                            <div>
                                                <h4 className="font-display text-base font-bold text-charcoal">{t.name}</h4>
                                                <p className="text-xs text-muted">{t.role}</p>
                                            </div>
                                        </div>
                                        <p className="text-muted leading-relaxed text-sm italic">&ldquo;{t.text}&rdquo;</p>
                                        <div className="mt-6">
                                            <StarRating rating={t.rating} />
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── 10. GALLERY PREVIEW ─── */}
                <section className="bg-white py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Gallery</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">A Visual <span className="text-brand-blue">Journey</span></h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">Explore the elegance and beauty of our properties through this curated selection of photographs.</p>
                            </div>
                        </AnimatedSection>
                        <AnimatedSection animation="animate-fade-in">
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px] lg:auto-rows-[250px]">
                                {galleryImages.map((img, i) => (
                                    <div key={i} className={`relative rounded-2xl overflow-hidden group ${img.span} ${i === 0 ? 'row-span-2 sm:row-span-1 lg:row-span-2' : ''}`}>
                                        <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                            <p className="text-white text-sm font-medium">{img.alt}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>
                </section>

                {/* ─── 11. FAQ ─── */}
                <section className="py-24 relative overflow-hidden">
                    <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent-blue/5 blur-3xl translate-y-1/3 translate-x-1/4" />
                    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <AnimatedSection>
                            <div className="text-center mb-16">
                                <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">FAQ</span>
                                <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">Frequently Asked <span className="text-terracotta">Questions</span></h2>
                                <p className="mt-4 text-muted max-w-2xl mx-auto">Everything you need to know about your stay with us.</p>
                            </div>
                        </AnimatedSection>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => (
                                <AnimatedSection key={i} animation="animate-fade-in-up" delay={`delay-${i * 100}`}>
                                    <div className={`bg-white rounded-2xl border transition-all duration-300 ${openFaq === i ? 'border-brand-blue/20 shadow-lg shadow-brand-blue/5' : 'border-gray-100 shadow-sm hover:shadow-md'}`}>
                                        <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left">
                                            <span className="font-display text-base font-bold text-charcoal pr-4">{faq.q}</span>
                                            <svg className={`w-5 h-5 text-muted shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45 text-brand-blue' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                                        </button>
                                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                            <p className="px-6 pb-5 text-muted text-sm leading-relaxed">{faq.a}</p>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── 12. CTA SECTION ─── */}
                <section className="relative py-24 bg-gradient-to-br from-brand-blue via-accent-blue to-brand-blue overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,168,83,0.1),transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.03),transparent_50%)]" />
                    <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-gold-sage/5 blur-3xl -translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl translate-x-1/3 translate-y-1/3" />
                    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <AnimatedSection animation="animate-scale-in">
                            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                                <span className="w-2 h-2 rounded-full bg-gold-sage animate-pulse" />
                                <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">Book Your Stay</span>
                            </span>
                            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">Experience Luxury <span className="text-gold-sage">Reimagined</span></h2>
                            <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">Your extraordinary journey begins with a single click. Discover world-class accommodations, impeccable service, and memories that last a lifetime.</p>
                            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link href={route('public.rooms')} className="inline-flex items-center justify-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-base font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl shadow-gold-sage/30 hover:shadow-gold-sage/40 hover:-translate-y-0.5">
                                    Browse Rooms &amp; Suites
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                </Link>
                                <Link href={route('public.contact')} className="inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-base font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                                    Contact Us
                                </Link>
                            </div>
                            <div className="mt-12 flex items-center justify-center gap-8 text-white/50 text-xs">
                                <span className="flex items-center gap-1.5"><svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Free Cancellation</span>
                                <span className="flex items-center gap-1.5"><svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Best Rate Guarantee</span>
                                <span className="flex items-center gap-1.5"><svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Secure Booking</span>
                            </div>
                        </AnimatedSection>
                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}
