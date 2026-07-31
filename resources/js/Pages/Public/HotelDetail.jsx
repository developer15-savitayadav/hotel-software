import { Head, Link, router } from '@inertiajs/react';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { Card, CardContent, CardFooter } from '@/Components/ui/Card';
import Input from '@/Components/ui/Input';
import { cn, formatCurrency } from '@/lib/utils';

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

function AnimatedSection({ children, className, delay = 0, threshold = 0.15, as: Tag = 'section' }) {
    const [ref, inView] = useInView(threshold);
    return (
        <Tag
            ref={ref}
            className={cn(
                'transition-all duration-700 ease-out',
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                delay && `delay-${Math.min(delay, 1200)}`,
                className
            )}
        >
            {children}
        </Tag>
    );
}

function StarRating({ rating, size = 'w-4 h-4', showEmpty = true }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={cn(size, star <= Math.round(rating) ? 'text-gold-sage' : showEmpty ? 'text-gray-200' : 'text-transparent')}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

function Lightbox({ images, activeIndex, onClose, onPrev, onNext }) {
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') onPrev();
            if (e.key === 'ArrowRight') onNext();
        };
        document.addEventListener('keydown', handleKey);
        document.body.style.overflow = 'hidden';
        return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = ''; };
    }, [onClose, onPrev, onNext]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 backdrop-blur-sm" onClick={onClose}>
            <div className="relative max-w-6xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
                    <img src={images[activeIndex]} alt="" className="w-full h-full object-contain" />
                </div>
                <div className="flex items-center justify-between mt-4">
                    <button onClick={onPrev} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                    </button>
                    <span className="text-white/60 text-sm">{activeIndex + 1} / {images.length}</span>
                    <button onClick={onNext} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                    </button>
                </div>
                <div className="flex justify-center gap-2 mt-4">
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => onClose()}
                            className={cn(
                                'w-16 h-10 rounded-lg overflow-hidden border-2 transition-all',
                                i === activeIndex ? 'border-gold-sage opacity-100' : 'border-transparent opacity-50 hover:opacity-80'
                            )}
                        >
                            <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

const AMENITY_ICONS = {
    'WiFi': 'M8.25 3v1.5M15 4.5V3M19.5 8.25h1.5M19.5 12h1.5M19.5 15.75h1.5M4.5 8.25H3M4.5 12H3M4.5 15.75H3M12 3v18M8.25 21h7.5M12 3a9 9 0 00-9 9v4.5c0 .621.504 1.125 1.125 1.125h15.75c.621 0 1.125-.504 1.125-1.125V12a9 9 0 00-9-9z',
    'Pool': 'M20.25 7.5l-.625 10.632a2.249 2.249 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M8.25 8.723l.026-.002a7.473 7.473 0 014.448 1.984 5.999 5.999 0 004.072 1.797 6.36 6.36 0 002.454-.488M16.5 7.5l-.625 10.632M8.25 7.5l.625 10.632',
    'Gym': 'M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.92 14.92 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z',
    'Spa': 'M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z',
    'Restaurant': 'M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.371c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-2.313c.536.037 1.07.08 1.602.13C18.216 11.1 19 12.064 19 13.22v1.356c0 .827-.496 1.582-1.273 1.874l-5.498 2.062a3.75 3.75 0 01-2.458 0l-5.498-2.062A1.99 1.99 0 013 14.576V13.22c0-1.156.784-2.119 1.898-2.365A56.54 56.54 0 019 10.608v-.75m6 2.25v-4.5A2.25 2.25 0 0012.75 5.25h-1.5A2.25 2.25 0 009 7.5v4.5',
    'Bar': 'M9.75 3.75v1.5m4.5-1.5v1.5m-4.5 4.5h4.5m-4.5 3h4.5m-4.5 3h4.5m-9-1.5c0 3.038 2.462 5.25 5.25 5.25s5.25-2.212 5.25-5.25m-10.5 0h10.5M21 21l-5.25-5.25M6.75 4.5h10.5c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125H6.75c-.621 0-1.125-.504-1.125-1.125V5.625c0-.621.504-1.125 1.125-1.125z',
    'Parking': 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
    'Room Service': 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
    'Air Conditioning': 'M9.75 17.25v-.75a1.5 1.5 0 011.5-1.5h1.5a1.5 1.5 0 011.5 1.5v.75M9.75 6.75V6a1.5 1.5 0 011.5-1.5h1.5a1.5 1.5 0 011.5 1.5v.75M12 9v6',
    'Mini Bar': 'M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3',
    'Business Center': 'M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z',
    'Pet Friendly': 'M15.182 15.182a4.5 4.5 0 01-6.097.876l-4.659-4.66L2.25 12v-3h3l3.25 3.25M9.75 9.75l3.25 3.25M12 6a3 3 0 11-6 0 3 3 0 016 0zm10.5 9.75l-3.25-3.25L21 9.75v3h-3l-3.25-3.25',
    'Ocean View': 'M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
    'Beach Access': 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z',
};

function AmenityIcon({ name, className = 'w-5 h-5' }) {
    const path = AMENITY_ICONS[name] || AMENITY_ICONS['WiFi'];
    return (
        <svg className={cn(className, 'text-brand-blue')} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d={path} />
        </svg>
    );
}

function getRoomImage(name) {
    const map = {
        'Standard': 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop',
        'Deluxe': 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop',
        'Premium': 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
        'Royal': 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop',
        'Family': 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&h=400&fit=crop',
        'Suite': 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=600&h=400&fit=crop',
    };
    for (const [key, url] of Object.entries(map)) {
        if (name.includes(key)) return url;
    }
    return 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop';
}

const FAQS = [
    { q: 'What time is check-in and check-out?', a: 'Check-in is from 3:00 PM and check-out is until 12:00 PM noon. Early check-in and late check-out are subject to availability and may incur additional charges.' },
    { q: 'Do you offer airport transfers?', a: 'Yes, we provide luxury airport transfers. A sedan transfer is $85 and an executive SUV is $150 per trip. Please book at least 24 hours in advance.' },
    { q: 'Is there a dress code for the restaurant?', a: 'Our fine dining restaurant requires smart casual attire. Jackets are recommended for gentlemen during dinner service.' },
    { q: 'Do you have connecting rooms?', a: 'Yes, we offer connecting rooms in select categories. Please request at the time of booking, subject to availability.' },
    { q: 'What is your cancellation policy?', a: 'Free cancellation up to 48 hours before check-in. Within 48 hours, a one-night charge applies. Non-refundable rates are clearly marked during booking.' },
];

export default function HotelDetail({ hotel: propHotel, relatedHotels = [] }) {
    const hotel = propHotel || {};
    const images = hotel.images?.length ? hotel.images : ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=700&fit=crop'];

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [readMore, setReadMore] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const [checkIn, setCheckIn] = useState(today);
    const [checkOut, setCheckOut] = useState(tomorrow);
    const [guests, setGuests] = useState(2);

    const openLightbox = (index) => { setLightboxIndex(index); setLightboxOpen(true); };
    const closeLightbox = () => setLightboxOpen(false);
    const prevImage = useCallback(() => { setLightboxIndex((prev) => (prev - 1 + images.length) % images.length); }, [images.length]);
    const nextImage = useCallback(() => { setLightboxIndex((prev) => (prev + 1) % images.length); }, [images.length]);

    const avgRating = hotel.rating || 4.8;
    const totalReviews = hotel.review_count || 0;
    const startingPrice = hotel.starting_price || 299;
    const rooms = hotel.rooms || [];
    const amenities = hotel.amenities || ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant', 'Bar', 'Parking', 'Room Service'];

    const handleCheckAvailability = () => {
        if (!checkIn || !checkOut) return;
        router.get(route('public.search-rooms'), {
            check_in: checkIn,
            check_out: checkOut,
            adults: guests,
            children: 0,
        });
    };

    const handleBookRoom = (room) => {
        router.get(route('public.booking-form'), {
            room_type_id: room.id,
            check_in: checkIn,
            check_out: checkOut,
            adults: Math.min(guests, room.capacity || 2),
            children: 0,
        });
    };

    return (
        <PublicLayout title={hotel.name}>
            <Head title={hotel.name} />

            <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-charcoal">
                <div className="absolute inset-0">
                    <img src={images[0]} alt="" className="w-full h-full object-cover opacity-40 animate-hero-zoom" />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-accent-blue/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
                </div>
                <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
                    <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4 animate-fade-in-up">
                        Curated Collection
                    </span>
                    <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-text-slide-up">
                        {hotel.name}
                    </h1>
                    <div className="flex items-center justify-center gap-3 text-white/70 mb-4 animate-fade-in-up delay-200">
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                            {hotel.location}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span className="flex items-center gap-1">
                            <StarRating rating={avgRating} size="w-4 h-4" />
                            <span className="font-semibold text-white">{avgRating.toFixed(1)}</span>
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span className="text-white/70">{totalReviews} review{totalReviews !== 1 ? 's' : ''}</span>
                    </div>
                    <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                        {hotel.description ? (hotel.description.length > 180 ? hotel.description.substring(0, 180) + '...' : hotel.description) : 'Experience luxury at our premium hotel.'}
                    </p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up delay-400">
                        <button
                            onClick={() => document.getElementById('rooms-section')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl hover:-translate-y-0.5"
                        >
                            View Rooms & Rates
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
                        </button>
                        <button
                            onClick={() => images.length > 1 && openLightbox(0)}
                            className="inline-flex items-center gap-2.5 border border-white/30 text-white/90 px-8 py-4 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all duration-300"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            View Gallery
                        </button>
                    </div>
                    <div className="mt-8 flex items-center justify-center gap-8 animate-fade-in-up delay-500">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gold-sage font-display">{formatCurrency(startingPrice)}</p>
                            <p className="text-xs text-white/50">Starting from / night</p>
                        </div>
                        <div className="w-px h-10 bg-white/20" />
                        <div className="text-center">
                            <p className="text-2xl font-bold text-white font-display">{rooms.length}</p>
                            <p className="text-xs text-white/50">Room Types</p>
                        </div>
                        <div className="w-px h-10 bg-white/20" />
                        <div className="text-center">
                            <p className="text-2xl font-bold text-white font-display">{rooms.reduce((sum, r) => sum + (r.available || 0), 0)}</p>
                            <p className="text-xs text-white/50">Rooms Available</p>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
            </section>

            {lightboxOpen && (
                <Lightbox images={images} activeIndex={lightboxIndex} onClose={closeLightbox} onPrev={prevImage} onNext={nextImage} />
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="lg:flex lg:gap-12">
                    <div className="lg:flex-1 min-w-0">
                        <AnimatedSection threshold={0.1}>
                            <div className="mb-6">
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-2">{hotel.name}</h1>
                                        <div className="flex flex-wrap items-center gap-3 text-sm">
                                            <div className="flex items-center gap-1.5 text-muted">
                                                <svg className="w-4 h-4 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                                </svg>
                                                {hotel.location}
                                            </div>
                                            <span className="text-muted">|</span>
                                            <StarRating rating={avgRating} />
                                            <span className="font-semibold text-charcoal">{avgRating.toFixed(1)}</span>
                                            <span className="text-muted">({totalReviews} review{totalReviews !== 1 ? 's' : ''})</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-3xl sm:text-4xl font-bold text-terracotta font-display">{formatCurrency(startingPrice)}</p>
                                        <p className="text-xs text-muted">per night</p>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection threshold={0.1}>
                            <div className="bg-cream rounded-2xl p-4 sm:p-6 mb-8 flex flex-wrap gap-4 sm:gap-8 text-sm">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-lg bg-brand-blue/10 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted font-semibold uppercase tracking-wider">Check-in</p>
                                        <p className="text-sm font-semibold text-charcoal">{hotel.check_in || '3:00 PM'}</p>
                                    </div>
                                </div>
                                <div className="hidden sm:block w-px h-9 bg-gray-200 self-center" />
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-lg bg-accent-blue/10 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-accent-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted font-semibold uppercase tracking-wider">Check-out</p>
                                        <p className="text-sm font-semibold text-charcoal">{hotel.check_out || '12:00 PM'}</p>
                                    </div>
                                </div>
                                <div className="hidden sm:block w-px h-9 bg-gray-200 self-center" />
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-lg bg-gold-sage/10 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-gold-sage" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M15 4.5V3M19.5 8.25h1.5M19.5 12h1.5M19.5 15.75h1.5M4.5 8.25H3M4.5 12H3M4.5 15.75H3M12 3v18M8.25 21h7.5M12 3a9 9 0 00-9 9v4.5c0 .621.504 1.125 1.125 1.125h15.75c.621 0 1.125-.504 1.125-1.125V12a9 9 0 00-9-9z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted font-semibold uppercase tracking-wider">Wi-Fi</p>
                                        <p className="text-sm font-semibold text-charcoal">{hotel.wifi || 'Complimentary'}</p>
                                    </div>
                                </div>
                                <div className="hidden sm:block w-px h-9 bg-gray-200 self-center" />
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-lg bg-brand-blue/10 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted font-semibold uppercase tracking-wider">Parking</p>
                                        <p className="text-sm font-semibold text-charcoal">{hotel.parking || 'Valet Available'}</p>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection threshold={0.1}>
                            <div className="mb-10">
                                <h2 className="font-display text-2xl font-bold text-charcoal mb-3">About {hotel.name}</h2>
                                <div className={cn('text-sm text-charcoal/70 leading-relaxed', !readMore && 'line-clamp-4')}>
                                    {hotel.description || 'Experience luxury at our premium hotel.'}
                                </div>
                                {(hotel.description?.length || 0) > 200 && (
                                    <button onClick={() => setReadMore(!readMore)} className="mt-2 text-sm font-semibold text-brand-blue hover:text-accent-blue transition-colors">
                                        {readMore ? 'Show less' : 'Read more'}
                                        <svg className={cn('w-4 h-4 inline ml-0.5 transition-transform', readMore && 'rotate-180')} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                                    </button>
                                )}
                            </div>
                        </AnimatedSection>

                        <AnimatedSection threshold={0.1}>
                            <div className="mb-10">
                                <h2 className="font-display text-2xl font-bold text-charcoal mb-5">Amenities & Services</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                    {amenities.map((amenity) => (
                                        <div key={amenity} className="flex items-center gap-3 p-3 rounded-xl bg-cream border border-gray-100 hover:border-brand-blue/20 hover:shadow-sm transition-all">
                                            <AmenityIcon name={amenity} />
                                            <span className="text-sm font-medium text-charcoal">{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                        {rooms.length > 0 && (
                            <AnimatedSection threshold={0.1}>
                                <div id="rooms-section" className="mb-10">
                                    <h2 className="font-display text-2xl font-bold text-charcoal mb-5">Available Room Types</h2>
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        {rooms.map((room) => (
                                            <div
                                                key={room.id}
                                                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-brand-blue/20 hover:-translate-y-1 transition-all duration-500 flex flex-col"
                                            >
                                                <div className="relative h-48 overflow-hidden">
                                                    <img src={getRoomImage(room.name)} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                                                    <div className="absolute top-3 left-3">
                                                        <Badge variant={room.available <= 1 ? 'danger' : room.available <= 3 ? 'warning' : 'success'}>
                                                            {room.available} room{room.available !== 1 ? 's' : ''} left
                                                        </Badge>
                                                    </div>
                                                    <div className="absolute bottom-3 left-3 right-3">
                                                        <h3 className="font-display text-lg font-bold text-white drop-shadow-sm">{room.name}</h3>
                                                        {room.size_sqft && (
                                                            <p className="text-xs text-white/80 flex items-center gap-1">
                                                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" /></svg>
                                                                {room.size_sqft} sq ft
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="p-4 flex flex-col flex-1">
                                                    {room.amenities && room.amenities.length > 0 && (
                                                        <div className="flex flex-wrap gap-1.5 mb-3">
                                                            {room.amenities.slice(0, 4).map((a) => (
                                                                <Badge key={a} variant="info" className="bg-brand-blue/5 text-brand-blue border border-brand-blue/10 text-[10px]">{a}</Badge>
                                                            ))}
                                                            {room.amenities.length > 4 && (
                                                                <Badge variant="info" className="bg-gray-50 text-muted border border-gray-200 text-[10px]">+{room.amenities.length - 4}</Badge>
                                                            )}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-3 text-xs text-muted mb-3">
                                                        <span className="flex items-center gap-1">
                                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
                                                            Up to {room.capacity} guests
                                                        </span>
                                                        {room.bed_types?.length > 0 && (
                                                            <>
                                                                <span>|</span>
                                                                <span>{room.bed_types.join(', ')}</span>
                                                            </>
                                                        )}
                                                    </div>
                                                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                                                        <div>
                                                            <p className="font-display text-xl font-bold text-terracotta">{formatCurrency(room.price)}</p>
                                                            <p className="text-[11px] text-muted">per night</p>
                                                        </div>
                                                        <Button
                                                            onClick={() => handleBookRoom(room)}
                                                            className="bg-terracotta hover:bg-terracotta/90 shadow-lg shadow-terracotta/15"
                                                        >
                                                            Book Now
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </AnimatedSection>
                        )}

                        <AnimatedSection threshold={0.1}>
                            <div className="mb-10">
                                <h2 className="font-display text-2xl font-bold text-charcoal mb-5">Frequently Asked Questions</h2>
                                <div className="space-y-2">
                                    {FAQS.map((faq, idx) => (
                                        <div key={idx} className="bg-white rounded-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-sm">
                                            <button
                                                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                                className="w-full flex items-center justify-between px-5 py-4 text-left"
                                            >
                                                <span className="font-display text-sm font-bold text-charcoal pr-4">{faq.q}</span>
                                                <svg
                                                    className={cn('w-4 h-4 text-muted shrink-0 transition-transform duration-300', openFaq === idx && 'rotate-180')}
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="2"
                                                    stroke="currentColor"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                                </svg>
                                            </button>
                                            <div
                                                className={cn(
                                                    'grid transition-all duration-300 ease-in-out',
                                                    openFaq === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                                )}
                                            >
                                                <div className="overflow-hidden">
                                                    <p className="px-5 pb-4 text-sm text-muted leading-relaxed">{faq.a}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection threshold={0.1}>
                            <div className="mb-10">
                                <h2 className="font-display text-2xl font-bold text-charcoal mb-5">Location</h2>
                                <div className="relative bg-white rounded-2xl border border-gray-100 overflow-hidden h-[300px] flex items-center justify-center shadow-sm">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 via-accent-blue/5 to-cream">
                                        <div className="absolute top-1/3 left-1/3 w-40 h-40 rounded-full bg-brand-blue/10 blur-3xl" />
                                        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full bg-terracotta/10 blur-3xl" />
                                    </div>
                                    <div className="relative z-10 text-center">
                                        <div className="mx-auto w-16 h-16 rounded-full bg-brand-blue/10 flex items-center justify-center mb-3">
                                            <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                            </svg>
                                        </div>
                                        <p className="text-sm text-charcoal font-semibold mb-1">{hotel.location}</p>
                                        <p className="text-xs text-muted mb-4">Interactive map loading...</p>
                                        <Button variant="secondary" size="sm" className="text-xs">
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" /></svg>
                                            Open in Google Maps
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>

                    <AnimatedSection threshold={0.1} className="hidden lg:block">
                        <div className="lg:w-80 xl:w-96 shrink-0">
                            <div className="sticky top-28 bg-white rounded-2xl border border-gray-100 shadow-xl shadow-charcoal/5 p-6">
                                <h3 className="font-display text-lg font-bold text-charcoal mb-4">Book Your Stay</h3>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal mb-1">Check-in</label>
                                        <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} min={today} className="w-full" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal mb-1">Check-out</label>
                                        <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} min={checkIn || today} className="w-full" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal mb-1">Guests</label>
                                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                                            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="px-3 py-2.5 text-charcoal hover:bg-gray-50 transition-colors border-r border-gray-200">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>
                                            </button>
                                            <span className="flex-1 text-center text-sm font-semibold text-charcoal">{guests}</span>
                                            <button onClick={() => setGuests(Math.min(10, guests + 1))} className="px-3 py-2.5 text-charcoal hover:bg-gray-50 transition-colors border-l border-gray-200">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                    <Button
                                        onClick={handleCheckAvailability}
                                        className="w-full bg-terracotta hover:bg-terracotta/90 shadow-lg shadow-terracotta/20"
                                    >
                                        Check Availability
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                    </Button>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 text-xs text-muted">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        Free cancellation up to 48 hours
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        No prepayment needed
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        Best rate guarantee
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>

                {relatedHotels.length > 0 && (
                    <AnimatedSection threshold={0.1}>
                        <div className="mb-10">
                            <h2 className="font-display text-2xl font-bold text-charcoal mb-5">Similar Hotels You Might Like</h2>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {relatedHotels.map((rel) => (
                                    <Link
                                        key={rel.id}
                                        href={route('public.hotel-detail', rel.id)}
                                        className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-brand-blue/20 transition-all duration-500 hover:-translate-y-1"
                                    >
                                        <div className="aspect-[16/10] overflow-hidden">
                                            <img src={rel.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=250&fit=crop'} alt={rel.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-display text-base font-bold text-charcoal group-hover:text-brand-blue transition-colors">{rel.name}</h3>
                                            <div className="flex items-center gap-2 text-xs text-muted mt-1">
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                                {rel.location}
                                            </div>
                                            <div className="flex items-center justify-between mt-2">
                                                <div className="flex items-center gap-1">
                                                    <StarRating rating={Math.round(rel.rating || 4)} size="w-3 h-3" />
                                                    <span className="text-xs font-semibold text-charcoal">{(rel.rating || 4).toFixed(1)}</span>
                                                </div>
                                                <p className="text-sm font-bold text-terracotta">{formatCurrency(rel.starting_price || 299)}<span className="text-[10px] text-muted font-normal">/nt</span></p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>
                )}
            </div>

            <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-2xl shadow-charcoal/10 p-4 lg:hidden">
                <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted">Starting from</p>
                        <p className="text-lg font-bold text-terracotta font-display">{formatCurrency(startingPrice)} <span className="text-xs text-muted font-normal">/ night</span></p>
                    </div>
                    <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} min={today} className="w-24 text-xs" placeholder="Check-in" />
                    <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} min={checkIn || today} className="w-24 text-xs" placeholder="Check-out" />
                    <Button onClick={handleCheckAvailability} className="bg-terracotta hover:bg-terracotta/90 shadow-lg shadow-terracotta/20 whitespace-nowrap">
                        Check Availability
                    </Button>
                </div>
            </div>

            <div className="h-20 lg:hidden" />
        </PublicLayout>
    );
}