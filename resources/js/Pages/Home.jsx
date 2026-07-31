import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import Hero from '@/Components/Hero';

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

const hotels = [
    { name: 'The Grand Horizon', location: 'Maldives', rating: 4.9, reviews: 1284, price: 499, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop', amenities: ['Pool', 'Spa', 'Wi-Fi', 'Gym'] },
    { name: 'Sapphire Bay Resort', location: 'Phuket, Thailand', rating: 4.8, reviews: 956, price: 299, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop', amenities: ['Pool', 'Beach', 'Spa', 'Bar'] },
    { name: 'Alpine Heights Lodge', location: 'Swiss Alps', rating: 4.9, reviews: 743, price: 599, image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop', amenities: ['Ski', 'Spa', 'Restaurant', 'Wi-Fi'] },
    { name: 'Urban Luxe Tower', location: 'Dubai, UAE', rating: 4.7, reviews: 2105, price: 399, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop', amenities: ['Pool', 'Gym', 'Spa', 'Dining'] },
];

const destinations = [
    { city: 'Maldives', country: 'Maldives', hotels: 24, price: 399, image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&h=400&fit=crop' },
    { city: 'Dubai', country: 'UAE', hotels: 156, price: 249, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop' },
    { city: 'Phuket', country: 'Thailand', hotels: 89, price: 179, image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&h=400&fit=crop' },
    { city: 'Swiss Alps', country: 'Switzerland', hotels: 67, price: 449, image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&h=400&fit=crop' },
    { city: 'Paris', country: 'France', hotels: 203, price: 299, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop' },
    { city: 'Bali', country: 'Indonesia', hotels: 178, price: 159, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop' },
];

const roomTypes = [
    { name: 'Deluxe Room', capacity: '2 Guests', bed: 'King Bed', price: 199, image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop', amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar'] },
    { name: 'Premium Suite', capacity: '2 Guests', bed: 'King Bed', price: 349, image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop', amenities: ['Wi-Fi', 'Jacuzzi', 'Living Area', 'Butler'] },
    { name: 'Royal Penthouse', capacity: '4 Guests', bed: 'King + Queen', price: 799, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop', amenities: ['Panoramic View', 'Jacuzzi', 'Private Pool', 'Butler'] },
    { name: 'Family Suite', capacity: '4 Guests', bed: '2 Queen Beds', price: 279, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop', amenities: ['Wi-Fi', 'AC', 'Kitchen', 'Kids Area'] },
];

const categories = ['Luxury Hotels', 'Resorts', 'Boutique Hotels', 'Villas', 'Apartments', 'Business Hotels', 'Family Hotels', 'Beach Resorts', 'Mountain Resorts', 'Heritage Hotels'];

const facilities = [
    { icon: 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42A2.004 2.004 0 013.75 18.4V14.15m17.25 0a2.3 2.3 0 00.25-1.02V8.313c0-1.094-.787-2.036-1.872-2.18-2.087-.277-4.216-.42-6.378-.42s-4.291.143-6.378.42A2.004 2.004 0 003.75 8.313v4.817c0 .347.088.683.25 1.02m17.25 0a2.302 2.302 0 01-.25 1.02m-17.25 0a2.3 2.3 0 01-.25-1.02', label: 'Swimming Pool' },
    { icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Spa & Wellness' },
    { icon: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5', label: 'Gym' },
    { icon: 'M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v.75c0 .414-.336.75-.75.75h-.75c-.414 0-.75-.336-.75-.75v-.75m-3 0v.75c0 .414-.336.75-.75.75h-.75c-.414 0-.75-.336-.75-.75v-.75M6 12v2.25m0 0c0 .414.336.75.75.75h.75c.414 0 .75-.336.75-.75V12m-1.5 0h1.5m9 0v2.25m0 0c0 .414.336.75.75.75h.75c.414 0 .75-.336.75-.75V12m-1.5 0h1.5m-1.5 0v-1.5', label: 'Restaurant' },
    { icon: 'M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125', label: 'Free Wi-Fi' },
    { icon: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.171-.432 1.307-1.034l2.46-11.82a1.125 1.125 0 00-1.102-1.366H6.375l-.69-3.015', label: 'Parking' },
    { icon: 'M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5', label: 'Airport Transfer' },
    { icon: 'M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z', label: 'Conference Hall' },
    { icon: 'M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z', label: 'Kids Zone' },
    { icon: 'M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42', label: 'Laundry' },
    { icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z', label: 'Room Service' },
    { icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z', label: 'EV Charging' },
];

const offers = [
    { title: 'Early Bird Special', discount: '25% OFF', desc: 'Book 30 days in advance and save. Includes complimentary breakfast.', gradient: 'from-brand-blue via-accent-blue to-brand-blue' },
    { title: 'Weekend Getaway', discount: '20% OFF', desc: 'Escape the rush. Friday-Sunday packages with spa credits.', gradient: 'from-terracotta via-gold-sage to-terracotta' },
    { title: 'Honeymoon Package', discount: 'Free Upgrade', desc: 'Complimentary suite upgrade, candlelight dinner & couples spa.', gradient: 'from-gold-sage via-terracotta to-gold-sage' },
    { title: 'Family Vacation', discount: '15% OFF', desc: 'Kids stay free! Includes family activities and meals.', gradient: 'from-accent-blue via-brand-blue to-accent-blue' },
    { title: 'Business Traveler', discount: 'Complimentary', desc: 'Free airport transfer, workspace upgrade & express check-in.', gradient: 'from-charcoal via-muted to-charcoal' },
    { title: 'Festival Special', discount: '30% OFF', desc: 'Celebrate with us. Special rates during festive seasons.', gradient: 'from-terracotta via-amber-600 to-terracotta' },
];

const testimonials = [
    { name: 'Sarah Johnson', country: 'USA', rating: 5, text: 'Absolutely breathtaking experience. The attention to detail and personalized service made our honeymoon unforgettable.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
    { name: 'James Mitchell', country: 'UK', rating: 5, text: 'The best hotel booking platform I have ever used. Seamless experience from search to check-out.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Priya Sharma', country: 'India', rating: 5, text: 'Luxury redefined. Every property we booked through LuxStay exceeded our expectations.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Carlos Mendez', country: 'Spain', rating: 4, text: 'Excellent selection of properties worldwide. The price guarantee actually works!', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
];

const blogPosts = [
    { title: 'Top 10 Luxury Resorts for Your Next Vacation', category: 'Travel Tips', excerpt: 'Discover the most exclusive resorts around the world that redefine luxury and comfort.', date: 'Jul 15, 2026', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop' },
    { title: 'A Guide to Sustainable Luxury Travel', category: 'Trends', excerpt: 'How to enjoy premium travel experiences while minimizing your environmental footprint.', date: 'Jul 8, 2026', image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop' },
    { title: 'Hidden Gems: Boutique Hotels You Must Visit', category: 'Hotels', excerpt: 'Off the beaten path, these boutique hotels offer unique charm and unparalleled service.', date: 'Jun 28, 2026', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop' },
];

export default function Home() {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 5000);
        return () => clearInterval(timer);
    }, []);

    const toggleWishlist = (name) => {
        setWishlist((prev) => prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]);
    };

    return (
        <PublicLayout title="LuxStay — Luxury Hotel Booking">
            <Head title="LuxStay — Luxury Hotel Booking Platform" />
            <Hero />

            {/* FLOATING BOOKING SEARCH + HOTEL INFO */}
            <section className="relative z-30 -mt-20 mb-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <div className="bg-white rounded-3xl shadow-2xl shadow-brand-blue/10 border border-gray-100 p-5 sm:p-6 lg:p-7">
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
                                <div className="xl:col-span-2">
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Destination</label>
                                    <input type="text" placeholder="City or Hotel" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Check-in</label>
                                    <input type="date" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Check-out</label>
                                    <input type="date" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Guests</label>
                                    <select className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all">
                                        <option>1 Adult</option>
                                        <option>2 Adults</option>
                                        <option>3 Adults</option>
                                        <option>4 Adults</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Promo Code</label>
                                    <input type="text" placeholder="Enter code" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all" />
                                </div>
                                <div className="flex items-end">
                                    <Link href={route('public.search-rooms', { check_in: '', check_out: '', adults: 2, children: 0 })} className="w-full inline-flex items-center justify-center gap-2 bg-brand-blue text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:-translate-y-0.5">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                                        Search
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* HOTEL INFO STRIP */}
            <section className="relative z-20 mb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                        {[
                            { label: 'Location', value: 'Worldwide', icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z' },
                            { label: 'Check-in / Check-out', value: '2:00 PM / 12:00 PM', icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5' },
                            { label: '24/7 Support', value: '+1 (555) 123-4567', icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z' },
                            { label: 'Guest Rating', value: '4.8 / 5 (2,000+ reviews)', icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                                </div>
                                <div>
                                    <p className="text-[11px] text-muted">{item.label}</p>
                                    <p className="text-sm font-semibold text-charcoal">{item.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED HOTELS */}
            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Premium Stays</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Featured Hotels</h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">Handpicked luxury properties for the discerning traveler.</p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {hotels.map((hotel, i) => (
                            <AnimatedSection key={hotel.name} delay={`delay-${i * 100 + 100}`}>
                                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500 hover:-translate-y-1">
                                    <div className="relative h-52 overflow-hidden">
                                        <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                                        <button onClick={() => toggleWishlist(hotel.name)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all">
                                            <svg className={`w-5 h-5 ${wishlist.includes(hotel.name) ? 'text-red-500 fill-red-500' : 'text-gray-600'}`} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                                        </button>
                                        <div className="absolute bottom-3 left-3">
                                            <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-xs font-semibold text-success">
                                                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                                                Available
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-display text-lg font-bold text-charcoal">{hotel.name}</h3>
                                            <div className="flex items-center gap-1">
                                                <svg className="w-4 h-4 text-gold-sage" fill="currentColor" viewBox="0 0 24 24"><path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
                                                <span className="text-sm font-semibold text-charcoal">{hotel.rating}</span>
                                                <span className="text-xs text-muted">({hotel.reviews.toLocaleString()})</span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted flex items-center gap-1 mb-3">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                            {hotel.location}
                                        </p>
                                        <div className="flex items-center gap-1.5 mb-4 flex-wrap">
                                            {hotel.amenities.slice(0, 3).map((a) => (
                                                <span key={a} className="text-xs bg-brand-blue-light/40 text-brand-blue rounded-full px-2.5 py-0.5 font-medium">{a}</span>
                                            ))}
                                            <span className="text-xs text-muted">+{hotel.amenities.length - 3} more</span>
                                        </div>
                                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                            <div>
                                                <span className="text-xs text-muted">From</span>
                                                <p className="text-lg font-bold text-brand-blue">${hotel.price}<span className="text-xs text-muted font-normal">/night</span></p>
                                            </div>
                                            <Link href={route('public.hotel-detail', 1)} className="bg-brand-blue text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all">Book Now</Link>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* POPULAR DESTINATIONS */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">Explore</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Popular Destinations</h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">Discover our most sought-after destinations worldwide.</p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {destinations.map((d, i) => (
                            <AnimatedSection key={d.city} delay={`delay-${i * 100 + 100}`}>
                                <Link href={route('public.destinations')} className="group block relative h-64 rounded-2xl overflow-hidden">
                                    <img src={d.image} alt={d.city} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-5">
                                        <h3 className="font-display text-xl font-bold text-white">{d.city}</h3>
                                        <p className="text-sm text-white/70">{d.country}</p>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-xs text-white/60">{d.hotels} hotels</span>
                                            <span className="text-sm font-semibold text-gold-sage">From ${d.price}</span>
                                        </div>
                                    </div>
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-brand-blue opacity-0 group-hover:opacity-100 transition-opacity">
                                        Explore →
                                    </div>
                                </Link>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* HOTEL CATEGORIES */}
            <section className="py-16 bg-cream overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-10">
                        <h2 className="font-display text-3xl font-bold text-charcoal">Browse by Category</h2>
                    </AnimatedSection>
                    <AnimatedSection>
                        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                            {categories.map((cat) => (
                                <Link key={cat} href={route('public.hotels')} className="shrink-0 px-6 py-3 rounded-full border border-gray-200 bg-white text-sm font-medium text-charcoal/70 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 shadow-sm hover:shadow-md">
                                    {cat}
                                </Link>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Why Us</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Why Choose LuxStay</h2>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {[
                            { title: 'Best Price Guarantee', desc: 'Find a lower price? We will match it.', icon: 'M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
                            { title: 'Verified Hotels', desc: 'All properties are thoroughly inspected.', icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
                            { title: 'Secure Booking', desc: '256-bit SSL encrypted transactions.', icon: 'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z' },
                            { title: 'Instant Confirmation', desc: 'Get your booking confirmed instantly.', icon: 'M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z' },
                            { title: '24/7 Support', desc: 'Round-the-clock customer service.', icon: 'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155' },
                            { title: 'Flexible Cancellation', desc: 'Free cancellation on most bookings.', icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z' },
                            { title: 'Loyalty Rewards', desc: 'Earn points on every booking.', icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
                            { title: 'Trusted Reviews', desc: 'Read genuine guest experiences.', icon: 'M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z' },
                        ].map((item, i) => (
                            <AnimatedSection key={item.title} delay={`delay-${(i % 4) * 100 + 100}`}>
                                <div className="text-center p-6 rounded-2xl bg-cream border border-gray-100 hover:shadow-lg hover:shadow-brand-blue/5 transition-all duration-300 hover:-translate-y-1">
                                    <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue mx-auto mb-3">
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                                    </div>
                                    <h3 className="font-display text-base font-bold text-charcoal mb-1">{item.title}</h3>
                                    <p className="text-sm text-muted">{item.desc}</p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED ROOMS */}
            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Rooms</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Featured Rooms</h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">Luxuriously appointed rooms designed for your comfort.</p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {roomTypes.map((room, i) => (
                            <AnimatedSection key={room.name} delay={`delay-${i * 100 + 100}`}>
                                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500 hover:-translate-y-1">
                                    <div className="relative h-48 overflow-hidden">
                                        <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-display text-lg font-bold text-charcoal">{room.name}</h3>
                                            <p className="text-lg font-bold text-brand-blue">${room.price}<span className="text-xs text-muted font-normal">/night</span></p>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-muted mb-3">
                                            <span className="flex items-center gap-1">
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                                                {room.capacity}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L20.25 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>
                                                {room.bed}
                                            </span>
                                        </div>
                                        <div className="flex gap-1.5 flex-wrap mb-4">
                                            {room.amenities.map((a) => (
                                                <span key={a} className="text-xs bg-brand-blue-light/40 text-brand-blue rounded-full px-2 py-0.5">{a}</span>
                                            ))}
                                        </div>
                                        <div className="flex gap-2">
                                            <Link href={route('public.rooms')} className="flex-1 text-center border border-brand-blue text-brand-blue px-4 py-2 rounded-xl text-sm font-semibold hover:bg-brand-blue/5 transition-all">Details</Link>
                                            <Link href={route('public.booking-form', { room_type_id: 1, check_in: '', check_out: '', adults: 2, children: 0 })} className="flex-1 text-center bg-brand-blue text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all">Book Now</Link>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* FACILITIES */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">Amenities</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">World-Class Facilities</h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">Everything you need for a memorable stay.</p>
                    </AnimatedSection>
                    <AnimatedSection>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                            {facilities.map((f) => (
                                <div key={f.label} className="group flex flex-col items-center p-5 rounded-2xl bg-cream border border-gray-100 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 cursor-default">
                                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:bg-white/20 group-hover:text-white transition-all mb-2">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={f.icon} /></svg>
                                    </div>
                                    <span className="text-xs font-semibold text-center">{f.label}</span>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* EXCLUSIVE OFFERS */}
            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Special Offers</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Exclusive Deals</h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">Limited-time offers for the best travel experience.</p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {offers.map((o, i) => (
                            <AnimatedSection key={o.title} delay={`delay-${i * 100 + 100}`}>
                                <div className="group relative">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${o.gradient} rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
                                    <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500 hover:-translate-y-1">
                                        <div className={`h-2 bg-gradient-to-r ${o.gradient}`} />
                                        <div className="p-6">
                                            <div className="flex items-start justify-between mb-4">
                                                <span className="font-display text-2xl font-bold text-terracotta">{o.discount}</span>
                                            </div>
                                            <h3 className="font-display text-xl font-bold text-charcoal mb-2">{o.title}</h3>
                                            <p className="text-muted text-sm leading-relaxed mb-5">{o.desc}</p>
                                            <div className="flex items-center justify-between pt-4 border-t border-dashed border-gray-200">
                                                <span className="text-xs text-muted">Limited time offer</span>
                                                <Link href={route('public.offers')} className="text-xs font-semibold text-brand-blue hover:text-accent-blue transition-colors flex items-center gap-1">
                                                    Book Now
                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* EXPERIENCES */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">Experiences</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Curated Experiences</h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">Beyond accommodation — create unforgettable memories.</p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: 'Fine Dining', desc: 'Award-winning restaurants with world-class chefs.', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop' },
                            { title: 'Wellness & Spa', desc: 'Rejuvenating treatments and holistic wellness programs.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop' },
                            { title: 'Adventure Tours', desc: 'Exciting excursions and guided adventures.', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop' },
                            { title: 'Weddings', desc: 'Fairytale weddings in breathtaking venues.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop' },
                            { title: 'Meetings & Events', desc: 'State-of-the-art facilities for corporate events.', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop' },
                            { title: 'Local Experiences', desc: 'Immerse yourself in local culture and traditions.', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop' },
                        ].map((exp, i) => (
                            <AnimatedSection key={exp.title} delay={`delay-${i * 100 + 100}`}>
                                <Link href={route('public.experiences')} className="group block relative h-56 rounded-2xl overflow-hidden">
                                    <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-5">
                                        <h3 className="font-display text-lg font-bold text-white">{exp.title}</h3>
                                        <p className="text-sm text-white/70">{exp.desc}</p>
                                    </div>
                                </Link>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Testimonials</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">What Our Guests Say</h2>
                    </AnimatedSection>
                    <AnimatedSection>
                        <div className="relative max-w-3xl mx-auto" key={activeTestimonial}>
                            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100 text-center">
                                <div className="w-16 h-16 rounded-full mx-auto mb-4 overflow-hidden ring-4 ring-brand-blue-light">
                                    <img src={testimonials[activeTestimonial].image} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} className={`w-5 h-5 ${i < testimonials[activeTestimonial].rating ? 'text-gold-sage' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
                                    ))}
                                </div>
                                <p className="text-muted text-lg leading-relaxed italic mb-6">"{testimonials[activeTestimonial].text}"</p>
                                <p className="font-display text-lg font-bold text-charcoal">{testimonials[activeTestimonial].name}</p>
                                <div className="flex items-center justify-center gap-2 text-sm text-muted">
                                    <span>{testimonials[activeTestimonial].country}</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                                    <span className="flex items-center gap-1 text-success">
                                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        Verified Guest
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center justify-center gap-2 mt-6">
                                {testimonials.map((_, i) => (
                                    <button key={i} onClick={() => setActiveTestimonial(i)} className={`h-2 rounded-full transition-all duration-500 ${i === activeTestimonial ? 'w-8 bg-brand-blue' : 'w-2 bg-gray-300'}`} />
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* BRAND PARTNERS */}
            <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <p className="text-center text-xs font-semibold text-muted/50 uppercase tracking-[0.25em] mb-8">Trusted Partners</p>
                        <div className="relative overflow-hidden">
                            <div className="flex items-center gap-16 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
                                {['Marriott', 'Hilton', 'Hyatt', 'Taj', 'Oberoi', 'ITC', 'Radisson', 'IHG', 'Accor', 'Wyndham', 'Marriott', 'Hilton', 'Hyatt', 'Taj', 'Oberoi', 'ITC', 'Radisson', 'IHG', 'Accor', 'Wyndham'].map((brand, i) => (
                                    <span key={i} className="font-display text-2xl font-bold text-charcoal/15 hover:text-charcoal/30 transition-colors cursor-default shrink-0">{brand}</span>
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* BLOG */}
            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">Journal</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Latest from Our Blog</h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">Travel inspiration, tips, and stories from around the world.</p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogPosts.map((post, i) => (
                            <AnimatedSection key={post.title} delay={`delay-${i * 100 + 100}`}>
                                <Link href={route('public.blog')} className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500 hover:-translate-y-1">
                                    <div className="relative h-48 overflow-hidden">
                                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-brand-blue">{post.category}</span>
                                    </div>
                                    <div className="p-5">
                                        <p className="text-xs text-muted mb-2">{post.date}</p>
                                        <h3 className="font-display text-base font-bold text-charcoal group-hover:text-brand-blue transition-colors mb-2">{post.title}</h3>
                                        <p className="text-sm text-muted line-clamp-2">{post.excerpt}</p>
                                        <p className="text-xs font-semibold text-brand-blue mt-3 flex items-center gap-1 group-hover:gap-2 transition-all">
                                            Read More
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                        </p>
                                    </div>
                                </Link>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* APP PROMO */}
            <section className="py-20 bg-brand-blue relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gold-sage/10 blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection animation="animate-slide-in-left">
                            <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">Mobile App</span>
                            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">Your Hotel in Your Pocket</h2>
                            <p className="mt-4 text-brand-blue-light/70 text-lg">Book rooms, check-in online, access digital keys, and manage your stay — all from your phone.</p>
                            <ul className="mt-8 space-y-3">
                                {['Instant booking & confirmation', 'Digital room keys', 'Online check-in & check-out', '24/7 concierge service', 'Exclusive app-only deals'].map((feature) => (
                                    <li key={feature} className="flex items-center gap-3 text-white/80">
                                        <svg className="w-5 h-5 text-success shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-4 mt-8">
                                <Link href="#" className="inline-flex items-center gap-3 bg-charcoal text-white px-6 py-3 rounded-xl hover:bg-charcoal/90 transition-all">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
                                    <div><p className="text-xs text-white/60">Download on</p><p className="text-sm font-semibold">App Store</p></div>
                                </Link>
                                <Link href="#" className="inline-flex items-center gap-3 bg-charcoal text-white px-6 py-3 rounded-xl hover:bg-charcoal/90 transition-all">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" /></svg>
                                    <div><p className="text-xs text-white/60">Get it on</p><p className="text-sm font-semibold">Google Play</p></div>
                                </Link>
                            </div>
                        </AnimatedSection>
                        <AnimatedSection animation="animate-slide-in-right" className="hidden lg:block">
                            <div className="relative mx-auto w-72 h-[500px]">
                                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-[3rem] border border-white/20 shadow-2xl">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-charcoal rounded-b-2xl" />
                                    <div className="p-6 pt-10 text-center">
                                        <div className="w-16 h-16 rounded-full bg-brand-blue-light/30 mx-auto mb-4 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>
                                        </div>
                                        <h3 className="text-white font-display text-lg font-bold">LuxStay App</h3>
                                        <p className="text-brand-blue-light/60 text-xs mt-1">Your premium travel companion</p>
                                        <div className="mt-6 space-y-3">
                                            {['Book', 'Check-in', 'Explore'].map((btn) => (
                                                <div key={btn} className="h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 text-xs font-semibold">{btn}</div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-sage/20 rounded-2xl rotate-12 backdrop-blur-sm border border-gold-sage/30 flex items-center justify-center">
                                    <svg className="w-8 h-8 text-gold-sage" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" /></svg>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* NEWSLETTER */}
            <section className="py-16 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-12 text-center max-w-3xl mx-auto">
                            <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">Stay Inspired</h2>
                            <p className="text-muted mt-3 max-w-md mx-auto">Subscribe to receive exclusive offers, travel inspiration, and insider tips.</p>
                            <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                                <input type="email" placeholder="Enter your email" className="flex-1 rounded-xl border border-gray-200 px-5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all" required />
                                <Button type="submit" className="bg-brand-blue text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/20">Subscribe</Button>
                            </form>
                            <p className="text-xs text-muted/60 mt-3">No spam. Unsubscribe anytime.</p>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* CONTACT PREVIEW */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z', label: 'Address', value: '123 Luxury Avenue, New York, NY 10001' },
                                { icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z', label: 'Phone', value: '+1 (555) 123-4567' },
                                { icon: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75', label: 'Email', value: 'hello@luxstay.com' },
                                { icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Business Hours', value: 'Mon-Sun: 24/7 Support' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-3 p-4 rounded-xl hover:bg-cream transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted">{item.label}</p>
                                        <p className="text-sm font-semibold text-charcoal">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </PublicLayout>
    );
}
