import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef, useMemo } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { Card, CardContent, CardFooter } from '@/Components/ui/Card';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import { cn, formatCurrency } from '@/lib/utils';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    setInView(true);
                    obs.disconnect();
                }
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

function ImageGallery({ images }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const allImages = images?.length ? images : ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'];
    return (
        <div className="relative overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden rounded-t-xl">
                <img src={allImages[activeIndex]} alt="" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
            {allImages.length > 1 && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {allImages.map((img, i) => (
                        <button key={i} onClick={() => setActiveIndex(i)} className={`w-2 h-2 rounded-full transition-all ${i === activeIndex ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/80'}`} />
                    ))}
                </div>
            )}
            {allImages.length > 1 && (
                <div className="absolute top-2 right-2 flex gap-1">
                    {allImages.slice(0, Math.min(3, allImages.length)).map((img, i) => (
                        <button key={i} onClick={() => setActiveIndex(i)} className={`w-8 h-6 rounded overflow-hidden border-2 transition-all ${i === activeIndex ? 'border-white opacity-100' : 'border-transparent opacity-60 hover:opacity-90'}`}>
                            <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

function SkeletonCard() {
    return (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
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

const AMENITIES_LIST = ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant', 'Bar', 'Room Service', 'Air Conditioning', 'Mini Bar', 'Ocean View', 'Balcony', 'Jacuzzi'];

export default function SearchResults({ roomTypes = [], filters = {} }) {
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [sortBy, setSortBy] = useState('price-low');
    const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
    const [selectedAmenities, setSelectedAmenities] = useState([]);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const nights = useMemo(() => {
        if (!filters.check_in || !filters.check_out) return 1;
        const ci = new Date(filters.check_in);
        const co = new Date(filters.check_out);
        return Math.max(1, Math.ceil((co - ci) / (1000 * 60 * 60 * 24)));
    }, [filters.check_in, filters.check_out]);

    const filteredAndSorted = useMemo(() => {
        let result = [...roomTypes];
        if (selectedAmenities.length > 0) {
            result = result.filter(rt =>
                selectedAmenities.every(a =>
                    rt.features?.some(f => f.toLowerCase().includes(a.toLowerCase()))
                )
            );
        }
        if (filters.room_type_id) {
            result = result.filter(rt => rt.id === Number(filters.room_type_id));
        }
        result = result.filter(rt => {
            const p = Number(rt.price) || 0;
            return p >= priceRange.min && p <= priceRange.max;
        });
        switch (sortBy) {
            case 'price-low': result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0)); break;
            case 'price-high': result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0)); break;
            case 'name': result.sort((a, b) => (a.name || '').localeCompare(b.name || '')); break;
            case 'size': result.sort((a, b) => (Number(b.size) || 0) - (Number(a.size) || 0)); break;
        }
        return result;
    }, [roomTypes, selectedAmenities, priceRange, sortBy, filters.room_type_id]);

    const toggleAmenity = (amenity) => {
        setSelectedAmenities(prev =>
            prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
        );
    };

    const headerSummary = `Search Results: ${filters.check_in || 'N/A'} to ${filters.check_out || 'N/A'} for ${filters.adults || 0} adults${filters.children ? `, ${filters.children} children` : ''}`;

    return (
        <PublicLayout title="Search Results">
            <Head title="Search Results" />
            <div className="pt-32 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <div className="bg-gradient-to-br from-brand-blue to-accent-blue rounded-2xl p-8 sm:p-10 text-white shadow-xl shadow-brand-blue/20 mb-10">
                            <p className="text-gold-sage text-xs font-semibold uppercase tracking-widest mb-2">Room Search</p>
                            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">{headerSummary}</h1>
                            <p className="text-white/80 text-sm sm:text-base max-w-2xl">
                                {filteredAndSorted.length} room type{filteredAndSorted.length !== 1 ? 's' : ''} available — {nights} night{nights !== 1 ? 's' : ''}
                            </p>
                        </div>
                    </AnimatedSection>

                    <div className="flex gap-8">
                        <aside className={`${mobileFiltersOpen ? 'fixed inset-0 z-40 flex' : 'hidden'} lg:relative lg:block lg:w-72 shrink-0`}>
                            <div className={`${mobileFiltersOpen ? 'bg-white w-80 max-w-[85vw] h-full overflow-y-auto shadow-2xl' : ''} lg:w-full lg:bg-white lg:rounded-xl lg:border lg:border-gray-200 lg:shadow-sm lg:p-6`}>
                                {mobileFiltersOpen && (
                                    <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
                                        <h3 className="font-semibold text-charcoal">Filters</h3>
                                        <button onClick={() => setMobileFiltersOpen(false)} className="p-1 text-gray-400 hover:text-gray-600">
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                        </button>
                                    </div>
                                )}
                                <div className="p-4 lg:p-0 space-y-6">
                                    <div>
                                        <Label className="text-charcoal font-semibold">Sort By</Label>
                                        <Select value={sortBy} onChange={e => setSortBy(e.target.value)} className="mt-1">
                                            <option value="price-low">Price: Low to High</option>
                                            <option value="price-high">Price: High to Low</option>
                                            <option value="name">Name: A-Z</option>
                                            <option value="size">Size: Largest</option>
                                        </Select>
                                    </div>

                                    <div>
                                        <Label className="text-charcoal font-semibold">Price Range</Label>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Input type="number" placeholder="Min" value={priceRange.min} onChange={e => setPriceRange(p => ({ ...p, min: Number(e.target.value) || 0 }))} className="w-full" />
                                            <span className="text-muted">—</span>
                                            <Input type="number" placeholder="Max" value={priceRange.max} onChange={e => setPriceRange(p => ({ ...p, max: Number(e.target.value) || 5000 }))} className="w-full" />
                                        </div>
                                        <div className="mt-2">
                                            <input type="range" min={0} max={1000} value={Math.min(priceRange.max, 1000)} onChange={e => setPriceRange(p => ({ ...p, max: Number(e.target.value) }))} className="w-full accent-brand-blue" />
                                            <div className="flex justify-between text-xs text-muted mt-1">
                                                <span>{formatCurrency(0)}</span>
                                                <span>{formatCurrency(1000)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <Label className="text-charcoal font-semibold">Amenities</Label>
                                        <div className="mt-2 space-y-2 max-h-64 overflow-y-auto">
                                            {AMENITIES_LIST.map(amenity => (
                                                <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                                                    <input type="checkbox" checked={selectedAmenities.includes(amenity)} onChange={() => toggleAmenity(amenity)} className="rounded border-gray-300 text-brand-blue focus:ring-brand-blue" />
                                                    <span className="text-sm text-charcoal/80 group-hover:text-charcoal transition-colors">{amenity}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <Button variant="secondary" className="w-full" onClick={() => { setSelectedAmenities([]); setPriceRange({ min: 0, max: 5000 }); }}>
                                        Clear All Filters
                                    </Button>
                                </div>
                            </div>
                            {mobileFiltersOpen && <div className="flex-1 bg-black/30" onClick={() => setMobileFiltersOpen(false)} />}
                        </aside>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-sm text-muted">
                                    <span className="font-semibold text-charcoal">{loading ? '...' : filteredAndSorted.length}</span> room type{filteredAndSorted.length !== 1 ? 's' : ''} found
                                </p>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setMobileFiltersOpen(true)} className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal hover:bg-gray-50">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
                                        Filters
                                    </button>
                                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                        <button onClick={() => setViewMode('grid')} className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-brand-blue text-white' : 'text-gray-400 hover:text-charcoal hover:bg-gray-50'}`}>
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
                                        </button>
                                        <button onClick={() => setViewMode('list')} className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-brand-blue text-white' : 'text-gray-400 hover:text-charcoal hover:bg-gray-50'}`}>
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {loading ? (
                                <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-6'}>
                                    {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
                                </div>
                            ) : filteredAndSorted.length === 0 ? (
                                <AnimatedSection>
                                    <div className="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-sm">
                                        <div className="mx-auto w-16 h-16 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4">
                                            <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                            </svg>
                                        </div>
                                        <h3 className="font-display text-xl font-bold text-charcoal mb-2">No Rooms Found</h3>
                                        <p className="text-muted text-sm max-w-md mx-auto mb-6">
                                            We couldn't find any rooms matching your criteria. Try adjusting your filters, date range, or guest count.
                                        </p>
                                        <div className="flex items-center justify-center gap-3">
                                            <Button variant="secondary" onClick={() => { setSelectedAmenities([]); setPriceRange({ min: 0, max: 5000 }); }}>
                                                Clear Filters
                                            </Button>
                                            <Link href={route('public.rooms')}>
                                                <Button>View All Rooms</Button>
                                            </Link>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ) : (
                                <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-6'}>
                                    {filteredAndSorted.map((rt, index) => (
                                        <AnimatedSection key={rt.id} delay={`delay-${Math.min((index % 6) * 100, 500)}`}>
                                            <Card className={`group overflow-hidden hover:shadow-lg hover:border-brand-blue/20 transition-all duration-500 ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''}`}>
                                                <div className={viewMode === 'list' ? 'sm:w-72 shrink-0' : ''}>
                                                    <ImageGallery images={rt.image ? [rt.image, ...(rt.images || [])] : rt.images} />
                                                </div>
                                                <div className={`flex flex-col ${viewMode === 'list' ? 'flex-1' : ''}`}>
                                                    <CardContent className={viewMode === 'list' ? 'flex-1 p-5' : 'p-5'}>
                                                        <div className="flex items-start justify-between mb-2">
                                                            <div>
                                                                <h3 className="font-display text-lg font-bold text-charcoal group-hover:text-brand-blue transition-colors">
                                                                    {rt.name}
                                                                </h3>
                                                                <p className="text-xs text-muted mt-0.5">{rt.size || 'N/A'} sq ft &middot; Up to {rt.capacity || 2} guests</p>
                                                            </div>
                                                            <div className="text-right shrink-0 ml-3">
                                                                <p className="text-2xl font-bold text-terracotta font-display">{formatCurrency(Number(rt.price) || 0)}</p>
                                                                <p className="text-xs text-muted">per night</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-charcoal/70 line-clamp-2 mb-3">{rt.description || 'Experience unparalleled comfort and elegance in this meticulously designed space.'}</p>
                                                        {rt.features && rt.features.length > 0 && (
                                                            <div className="flex flex-wrap gap-1.5 mb-3">
                                                                {rt.features.slice(0, 5).map((f, i) => (
                                                                    <Badge key={i} variant="info" className="bg-brand-blue-light text-brand-blue">{f}</Badge>
                                                                ))}
                                                                {rt.features.length > 5 && (
                                                                    <Badge variant="default">+{rt.features.length - 5}</Badge>
                                                                )}
                                                            </div>
                                                        )}
                                                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                                            <div>
                                                                <p className="text-sm text-charcoal font-semibold">
                                                                    {formatCurrency(Number(rt.price) * nights)} <span className="text-xs text-muted font-normal">total for {nights} night{nights !== 1 ? 's' : ''}</span>
                                                                </p>
                                                                {rt.available_rooms !== undefined && (
                                                                    <p className="text-xs text-muted">{rt.available_rooms} room{rt.available_rooms !== 1 ? 's' : ''} available</p>
                                                                )}
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <Link href={route('public.booking-form', {
                                                                    room_type_id: rt.id,
                                                                    check_in: filters.check_in,
                                                                    check_out: filters.check_out,
                                                                    adults: filters.adults,
                                                                    children: filters.children,
                                                                })}>
                                                                    <Button size="sm" variant="ghost" className="text-brand-blue hover:bg-brand-blue/5">
                                                                        View Details
                                                                    </Button>
                                                                </Link>
                                                                <Link href={route('public.booking-form', {
                                                                    room_type_id: rt.id,
                                                                    check_in: filters.check_in,
                                                                    check_out: filters.check_out,
                                                                    adults: filters.adults,
                                                                    children: filters.children,
                                                                })}>
                                                                    <Button size="sm" className="bg-terracotta hover:bg-terracotta/90 shadow-lg shadow-terracotta/20">
                                                                        Book Now
                                                                    </Button>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </CardContent>
                                                </div>
                                            </Card>
                                        </AnimatedSection>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
