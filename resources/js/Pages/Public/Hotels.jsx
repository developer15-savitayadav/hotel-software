import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { Card, CardContent, CardFooter } from '@/Components/ui/Card';
import Input from '@/Components/ui/Input';
import Select from '@/Components/ui/Select';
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

const LOCATIONS = ['All Locations', 'New York', 'Los Angeles', 'Miami', 'Paris', 'Tokyo', 'Dubai', 'London', 'Barcelona'];
const SORT_OPTIONS = [
    { value: 'recommended', label: 'Recommended' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name', label: 'Name: A-Z' },
    { value: 'reviews', label: 'Most Reviewed' },
];
const RATING_OPTIONS = [
    { value: 0, label: 'Any Rating' },
    { value: 5, label: '5 Stars' },
    { value: 4, label: '4 Stars & Up' },
    { value: 3, label: '3 Stars & Up' },
    { value: 2, label: '2 Stars & Up' },
];

const ITEMS_PER_PAGE = 6;

function StarRating({ rating, size = 'w-4 h-4' }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={cn(size, star <= rating ? 'text-gold-sage' : 'text-gray-200')}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

function ImageCarousel({ images = [] }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [hovered, setHovered] = useState(false);
    const allImages = images.length ? images : ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop'];
    const intervalRef = useRef(null);

    useEffect(() => {
        if (hovered && allImages.length > 1) {
            intervalRef.current = setInterval(() => {
                setActiveIndex((prev) => (prev + 1) % allImages.length);
            }, 2000);
        }
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, [hovered, allImages.length]);

    return (
        <div
            className="relative overflow-hidden"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => { setHovered(false); setActiveIndex(0); }}
        >
            <div className="aspect-[16/10] overflow-hidden rounded-t-xl">
                <img
                    src={allImages[activeIndex]}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            {allImages.length > 1 && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {allImages.map((_, i) => (
                        <button
                            key={i}
                            onClick={(e) => { e.stopPropagation(); setActiveIndex(i); }}
                            className={cn(
                                'w-2 h-2 rounded-full transition-all duration-300',
                                i === activeIndex ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/80'
                            )}
                        />
                    ))}
                </div>
            )}
            {allImages.length > 1 && (
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {allImages.slice(0, Math.min(4, allImages.length)).map((img, i) => (
                        <button
                            key={i}
                            onClick={(e) => { e.stopPropagation(); setActiveIndex(i); }}
                            className={cn(
                                'w-9 h-7 rounded overflow-hidden border-2 transition-all duration-300',
                                i === activeIndex ? 'border-white opacity-100' : 'border-transparent opacity-60 hover:opacity-90'
                            )}
                        >
                            <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
            {allImages.length > 1 && hovered && (
                <>
                    <button
                        onClick={(e) => { e.stopPropagation(); setActiveIndex((prev) => (prev - 1 + allImages.length) % allImages.length); }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-charcoal hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); setActiveIndex((prev) => (prev + 1) % allImages.length); }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-charcoal hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                    </button>
                </>
            )}
        </div>
    );
}

function HotelCard({ hotel, viewMode }) {
    const [favorited, setFavorited] = useState(false);
    const price = Math.min(...(hotel.rooms?.map((r) => Number(r.price)) || [hotel.starting_price || 299]));
    const amenities = hotel.amenities || hotel.features || [];
    const rating = hotel.rating || 4.5;
    const reviewCount = hotel.review_count || hotel.reviews?.length || 0;
    const available = hotel.available_rooms ?? 3;

    return (
        <div className={cn(
            'group bg-white rounded-3xl overflow-hidden border border-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-blue/10',
            viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
        )}>
            <div className={cn('relative', viewMode === 'list' ? 'sm:w-80 shrink-0' : '')}>
                <ImageCarousel images={hotel.images} />
                <button
                    onClick={() => setFavorited(!favorited)}
                    className={cn(
                        'absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm backdrop-blur-sm',
                        favorited ? 'bg-terracotta text-white scale-110' : 'bg-white/80 text-charcoal/60 hover:bg-white hover:text-terracotta'
                    )}
                >
                    <svg className="w-4 h-4" fill={favorited ? 'currentColor' : 'none'} viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                </button>
                <div className={cn(
                    'absolute top-3 left-3 z-10',
                    available <= 1 ? 'block' : available <= 3 ? 'block' : 'hidden'
                )}>
                    <Badge variant={available <= 1 ? 'danger' : 'warning'}>
                        {available <= 1 ? 'Last Room' : 'Few Left'}
                    </Badge>
                </div>
            </div>
            <div className={cn('flex flex-col flex-1', viewMode === 'list' ? '' : '')}>
                <CardContent className={cn('p-5 flex-1', viewMode === 'list' ? 'sm:p-6' : '')}>
                    <div className="flex items-start justify-between mb-1.5">
                        <h3 className="font-display text-lg font-bold text-charcoal group-hover:text-brand-blue transition-colors">
                            {hotel.name}
                        </h3>
                        <div className="text-right shrink-0 ml-3">
                            <p className="font-display text-2xl font-bold text-terracotta">{formatCurrency(price)}</p>
                            <p className="text-[11px] text-muted">per night</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted mb-2">
                        <svg className="w-3.5 h-3.5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        <span>{hotel.location || 'Prime Location'}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                        <StarRating rating={Math.round(rating)} />
                        <span className="text-sm font-semibold text-charcoal">{rating.toFixed(1)}</span>
                        <span className="text-xs text-muted">({reviewCount} review{reviewCount !== 1 ? 's' : ''})</span>
                    </div>
                    <p className="text-sm text-charcoal/70 line-clamp-2 mb-3">
                        {hotel.description || 'Experience world-class luxury and impeccable service at this premium property.'}
                    </p>
                    {amenities.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {amenities.slice(0, 4).map((a, i) => (
                                <Badge key={i} variant="info" className="bg-brand-blue/5 text-brand-blue border border-brand-blue/10 text-[10px]">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {a}
                                    </span>
                                </Badge>
                            ))}
                            {amenities.length > 4 && (
                                <Badge variant="default" className="text-muted">+{amenities.length - 4}</Badge>
                            )}
                        </div>
                    )}
                    <div className="flex items-center gap-1.5 text-xs text-muted mb-3">
                        {hotel.check_in && (
                            <span className="flex items-center gap-1">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Check-in {hotel.check_in}
                            </span>
                        )}
                        {hotel.check_out && (
                            <span className="flex items-center gap-1">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Check-out {hotel.check_out}
                            </span>
                        )}
                    </div>
                </CardContent>
                <CardFooter className="px-5 py-4 border-t border-gray-100 flex items-center justify-between gap-2">
                    <Link
                        href={route('public.hotel-detail', hotel.id)}
                        className="inline-flex items-center justify-center gap-1.5 border border-brand-blue text-brand-blue px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-blue/5 transition-all duration-300 flex-1"
                    >
                        View Details
                    </Link>
                    <Link
                        href={route('public.hotel-detail', hotel.id)}
                        className="inline-flex items-center justify-center gap-1.5 bg-terracotta text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-terracotta/90 transition-all duration-300 shadow-lg shadow-terracotta/15 hover:-translate-y-0.5 flex-[1.3]"
                    >
                        Book Now
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </Link>
                </CardFooter>
            </div>
        </div>
    );
}

function SkeletonCard() {
    return (
        <div className="rounded-3xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="aspect-[16/10] bg-gray-200 animate-shimmer" />
            <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-3/4 animate-shimmer" />
                <div className="h-4 bg-gray-200 rounded w-full animate-shimmer" />
                <div className="h-4 bg-gray-200 rounded w-2/3 animate-shimmer" />
                <div className="flex gap-2">
                    <div className="h-6 bg-gray-200 rounded-full w-16 animate-shimmer" />
                    <div className="h-6 bg-gray-200 rounded-full w-14 animate-shimmer" />
                    <div className="h-6 bg-gray-200 rounded-full w-18 animate-shimmer" />
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <div className="h-6 bg-gray-200 rounded w-24 animate-shimmer" />
                    <div className="h-9 bg-gray-200 rounded-lg w-28 animate-shimmer" />
                </div>
            </div>
        </div>
    );
}

export default function Hotels({ hotels = [] }) {
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [location, setLocation] = useState('All Locations');
    const [priceMin, setPriceMin] = useState(0);
    const [priceMax, setPriceMax] = useState(5000);
    const [minRating, setMinRating] = useState(0);
    const [sortBy, setSortBy] = useState('recommended');
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const filteredAndSorted = useMemo(() => {
        let result = [...hotels];
        if (location !== 'All Locations') {
            result = result.filter((h) =>
                h.location?.toLowerCase().includes(location.toLowerCase())
            );
        }
        result = result.filter((h) => {
            const price = Math.min(...(h.rooms?.map((r) => Number(r.price)) || [h.starting_price || 0]));
            return price >= priceMin && price <= priceMax;
        });
        if (minRating > 0) {
            result = result.filter((h) => (h.rating || 4) >= minRating);
        }
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => {
                    const pa = Math.min(...(a.rooms?.map((r) => Number(r.price)) || [a.starting_price || 0]));
                    const pb = Math.min(...(b.rooms?.map((r) => Number(r.price)) || [b.starting_price || 0]));
                    return pa - pb;
                });
                break;
            case 'price-high':
                result.sort((a, b) => {
                    const pa = Math.min(...(a.rooms?.map((r) => Number(r.price)) || [a.starting_price || 0]));
                    const pb = Math.min(...(b.rooms?.map((r) => Number(r.price)) || [b.starting_price || 0]));
                    return pb - pa;
                });
                break;
            case 'rating':
                result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            case 'name':
                result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
                break;
            case 'reviews':
                result.sort((a, b) => (b.review_count || 0) - (a.review_count || 0));
                break;
        }
        return result;
    }, [hotels, location, priceMin, priceMax, minRating, sortBy]);

    const totalPages = Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE);
    const paginatedHotels = filteredAndSorted.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handlePageChange = useCallback((page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const clearFilters = useCallback(() => {
        setLocation('All Locations');
        setPriceMin(0);
        setPriceMax(5000);
        setMinRating(0);
        setSortBy('recommended');
        setCurrentPage(1);
    }, []);

    const hasActiveFilters = location !== 'All Locations' || priceMin > 0 || priceMax < 5000 || minRating > 0;

    return (
        <PublicLayout title="Premium Hotels">
            <Head title="Premium Hotels" />

            {/* 1. Hero Banner */}
            <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-charcoal">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&h=900&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-40 animate-hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-accent-blue/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
                </div>
                <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
                    <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4 animate-fade-in-up">
                        Curated Collection
                    </span>
                    <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-text-slide-up">
                        Discover Premium Hotels
                    </h1>
                    <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                        Explore our handpicked selection of the world's most luxurious accommodations, each offering unparalleled comfort and exceptional service.
                    </p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up delay-400">
                        <a href="#listing" className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl hover:-translate-y-0.5">
                            Explore Hotels
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
                        </a>
                        <a href="#map" className="inline-flex items-center gap-2.5 border border-white/30 text-white/90 px-8 py-4 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all duration-300">
                            View on Map
                        </a>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
            </section>

            {/* 2. Filter Bar */}
            <AnimatedSection className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" threshold={0.1}>
                <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl shadow-charcoal/5 border border-gray-100 p-6 sm:p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">Location</label>
                            <Select value={location} onChange={(e) => { setLocation(e.target.value); setCurrentPage(1); }}>
                                {LOCATIONS.map((loc) => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </Select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">Price Range</label>
                            <div className="flex items-center gap-2">
                                <Input
                                    type="number"
                                    placeholder="Min"
                                    value={priceMin || ''}
                                    onChange={(e) => { setPriceMin(Number(e.target.value) || 0); setCurrentPage(1); }}
                                    className="w-full"
                                />
                                <span className="text-muted text-xs">—</span>
                                <Input
                                    type="number"
                                    placeholder="Max"
                                    value={priceMax >= 5000 ? '' : priceMax}
                                    onChange={(e) => { setPriceMax(Number(e.target.value) || 5000); setCurrentPage(1); }}
                                    className="w-full"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">Rating</label>
                            <Select value={minRating} onChange={(e) => { setMinRating(Number(e.target.value)); setCurrentPage(1); }}>
                                {RATING_OPTIONS.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </Select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">Sort By</label>
                            <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                {SORT_OPTIONS.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </Select>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="primary"
                                size="md"
                                className="flex-1 bg-brand-blue hover:bg-brand-blue/90"
                                onClick={() => setCurrentPage(1)}
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                                Search
                            </Button>
                            <Button variant="ghost" size="md" className="text-muted" onClick={clearFilters}>
                                Clear
                            </Button>
                        </div>
                    </div>
                </div>
            </AnimatedSection>

            {/* 3. Results Count & View Toggle */}
            <AnimatedSection id="listing" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" threshold={0.05}>
                <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
                    <div>
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-2">Hotels</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Our Collection</h2>
                        <p className="text-sm text-muted mt-1">
                            Showing <span className="font-semibold text-charcoal">{paginatedHotels.length}</span> of{' '}
                            <span className="font-semibold text-charcoal">{filteredAndSorted.length}</span> hotel{filteredAndSorted.length !== 1 ? 's' : ''}
                            {hasActiveFilters && (
                                <button onClick={clearFilters} className="ml-2 text-brand-blue hover:text-accent-blue underline underline-offset-2 text-xs">
                                    Clear filters
                                </button>
                            )}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={cn('p-2 transition-colors', viewMode === 'grid' ? 'bg-brand-blue text-white' : 'text-gray-400 hover:text-charcoal hover:bg-gray-50')}
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={cn('p-2 transition-colors', viewMode === 'list' ? 'bg-brand-blue text-white' : 'text-gray-400 hover:text-charcoal hover:bg-gray-50')}
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* 4. Hotel Grid / List */}
                {loading ? (
                    <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-6'}>
                        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : paginatedHotels.length === 0 ? (
                    /* 7. Empty State */
                    <AnimatedSection>
                        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm">
                            <div className="mx-auto w-16 h-16 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                            </div>
                            <h3 className="font-display text-xl font-bold text-charcoal mb-2">No Hotels Found</h3>
                            <p className="text-muted text-sm max-w-md mx-auto mb-6">
                                We couldn't find any hotels matching your search criteria. Try adjusting your filters or expanding your search range.
                            </p>
                            <div className="flex items-center justify-center gap-3">
                                <Button variant="secondary" onClick={clearFilters}>
                                    Clear All Filters
                                </Button>
                                <Link href={route('public.hotels')}>
                                    <Button>View All Hotels</Button>
                                </Link>
                            </div>
                        </div>
                    </AnimatedSection>
                ) : (
                    <>
                        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-6'}>
                            {paginatedHotels.map((hotel, index) => (
                                <AnimatedSection key={hotel.id} delay={`${Math.min((index % 6) * 100, 500)}`} threshold={0.1}>
                                    <HotelCard hotel={hotel} viewMode={viewMode} />
                                </AnimatedSection>
                            ))}
                        </div>

                        {/* 6. Pagination */}
                        {totalPages > 1 && (
                            <div className="mt-12 flex items-center justify-center gap-1">
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 text-sm font-medium text-charcoal hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                                </button>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={cn(
                                            'inline-flex items-center justify-center w-10 h-10 rounded-xl text-sm font-semibold transition-all duration-300',
                                            page === currentPage
                                                ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
                                                : 'border border-gray-200 text-charcoal hover:bg-gray-50'
                                        )}
                                    >
                                        {page}
                                    </button>
                                ))}
                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 text-sm font-medium text-charcoal hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                                </button>
                            </div>
                        )}
                    </>
                )}
            </AnimatedSection>

            {/* 5. Map Preview Section */}
            <AnimatedSection id="map" className="py-20 bg-cream border-t border-gray-100" threshold={0.1}>
                <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-10">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-2">Explore</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Find Us Worldwide</h2>
                        <p className="mt-3 text-muted max-w-xl mx-auto">Discover our hotels in the world's most sought-after destinations</p>
                    </div>
                    <div className="relative bg-white rounded-3xl border border-gray-100 shadow-xl shadow-charcoal/5 overflow-hidden h-[400px] flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 via-accent-blue/5 to-terracotta/5">
                            <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-brand-blue/10 blur-3xl" />
                            <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-terracotta/10 blur-3xl" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gold-sage/10 blur-3xl" />
                        </div>
                        <div className="relative z-10 text-center">
                            <div className="mx-auto w-20 h-20 rounded-full bg-brand-blue/10 flex items-center justify-center mb-5">
                                <svg className="w-10 h-10 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                                </svg>
                            </div>
                            <h3 className="font-display text-2xl font-bold text-charcoal mb-2">Interactive Map</h3>
                            <p className="text-muted text-sm max-w-sm mx-auto mb-6">
                                Explore hotel locations, nearby attractions, and get directions — all from our interactive map.
                            </p>
                            <Button variant="primary" className="bg-brand-blue hover:bg-brand-blue/90">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                                Open Full Map
                            </Button>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-muted px-2">
                            <span className="flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-brand-blue" />
                                {filteredAndSorted.length} Hotels
                            </span>
                            <span>8 Destinations Worldwide</span>
                        </div>
                    </div>
                </div>
            </AnimatedSection>

            {/* 8. CTA Section */}
            <section className="relative py-24 overflow-hidden bg-charcoal">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&h=700&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-brand-blue/40" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gold-sage/5 blur-3xl" />
                </div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
                    <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4 animate-fade-in-up">
                        Start Your Journey
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-text-slide-up">
                        Ready for an Unforgettable Experience?
                    </h2>
                    <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200">
                        Book direct with us and enjoy exclusive benefits — complimentary upgrades, late checkout, and a welcome amenity on arrival.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up delay-400">
                        <Link
                            href={route('public.hotels')}
                            className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-10 py-4 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl hover:-translate-y-0.5"
                        >
                            Book Your Stay
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                        </Link>
                        <Link
                            href={route('public.contact')}
                            className="inline-flex items-center gap-2.5 border border-white/20 text-white/80 px-8 py-4 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all duration-300"
                        >
                            Contact Concierge
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                        </Link>
                    </div>
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-white/40 animate-fade-in-up delay-600">
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Best Rate Guarantee
                        </span>
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Free Cancellation
                        </span>
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Secure Booking
                        </span>
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Loyalty Rewards
                        </span>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
