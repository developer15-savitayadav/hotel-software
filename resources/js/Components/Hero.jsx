import { Link } from '@inertiajs/react';
import { useState, useEffect, useRef, useCallback } from 'react';

const heroSlides = [
    { name: 'The Grand Horizon', location: 'Maldives', price: 499, rating: 5, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop', tagline: 'Luxury Hotel' },
    { name: 'Sapphire Bay Resort', location: 'Phuket, Thailand', price: 299, rating: 5, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&h=1080&fit=crop', tagline: 'Beach Resort' },
    { name: 'Alpine Heights Lodge', location: 'Swiss Alps', price: 599, rating: 5, image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&h=1080&fit=crop', tagline: 'Mountain Retreat' },
    { name: 'Urban Luxe Tower', location: 'Dubai, UAE', price: 399, rating: 5, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&h=1080&fit=crop', tagline: 'Business Hotel' },
    { name: 'Casa Finca', location: 'Tuscany, Italy', price: 349, rating: 5, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1920&h=1080&fit=crop', tagline: 'Boutique Hotel' },
    { name: 'The Royal Palace', location: 'Jaipur, India', price: 449, rating: 5, image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1920&h=1080&fit=crop', tagline: 'Heritage Stay' },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slideTimer = useRef(null);

    const resetSlideTimer = useCallback(() => {
        clearInterval(slideTimer.current);
        slideTimer.current = setInterval(() => {
            setCurrentSlide((p) => (p + 1) % heroSlides.length);
        }, 6000);
    }, []);

    useEffect(() => {
        resetSlideTimer();
        return () => clearInterval(slideTimer.current);
    }, [resetSlideTimer]);

    const slide = heroSlides[currentSlide];

    return (
        <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-charcoal rounded-b-[3.5rem] sm:rounded-b-[5rem] shadow-xl">
            {/* Background Slides */}
            {heroSlides.map((s, i) => (
                <div
                    key={i}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        i === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                >
                    <img
                        src={s.image}
                        alt=""
                        className="w-full h-full object-cover opacity-50"
                        style={{
                            animation: i === currentSlide ? 'hero-zoom 20s ease-in-out infinite' : 'none'
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                </div>
            ))}

            {/* Content */}
            <div className="relative z-20 text-center px-4 sm:px-6 max-w-4xl mx-auto" key={currentSlide}>
                <div className="animate-text-slide-up" style={{ animationDelay: '0.1s' }}>
                    <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4 bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
                        {slide.tagline}
                    </span>
                </div>
                <h1
                    className="animate-text-slide-up font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight mb-6"
                    style={{ animationDelay: '0.2s' }}
                >
                    {slide.name}
                </h1>
                <p
                    className="animate-text-slide-up text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed"
                    style={{ animationDelay: '0.3s' }}
                >
                    <span className="inline-flex items-center gap-2">
                        <svg className="w-4 h-4 text-gold-sage shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        {slide.location}
                    </span>
                    <span className="mx-3 w-1 h-1 rounded-full bg-white/30 inline-block align-middle" />
                    <span className="inline-flex items-center gap-1">
                        {[...Array(slide.rating)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-gold-sage" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                        ))}
                    </span>
                    <span className="mx-3 w-1 h-1 rounded-full bg-white/30 inline-block align-middle" />
                    <span className="text-white/60">From <span className="text-gold-sage font-semibold">${slide.price}</span> / night</span>
                </p>
                <div
                    className="animate-text-slide-up mt-10 flex flex-wrap items-center justify-center gap-4"
                    style={{ animationDelay: '0.45s' }}
                >
                    <Link
                        href={route('public.hotel-detail', 1)}
                        className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl hover:-translate-y-0.5 hover:shadow-gold-sage/30"
                    >
                        Book Now
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                        </svg>
                    </Link>
                    <Link
                        href={route('public.hotels')}
                        className="inline-flex items-center gap-2.5 border border-white/30 text-white/90 px-8 py-4 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                    >
                        Explore Hotel
                    </Link>
                </div>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-0 left-0 right-0 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {heroSlides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => { setCurrentSlide(i); resetSlideTimer(); }}
                                    className="group relative h-1.5 rounded-full overflow-hidden transition-all duration-500 cursor-pointer"
                                    style={{ width: i === currentSlide ? '64px' : '32px' }}
                                >
                                    <div className="absolute inset-0 bg-white/30 rounded-full" />
                                    {i === currentSlide && (
                                        <div className="absolute inset-0 bg-white rounded-full animate-[progress-fill_6s_linear]" />
                                    )}
                                </button>
                            ))}
                        </div>
                        <div className="hidden sm:flex items-center gap-2">
                            <span className="text-sm font-bold text-white/60">{String(currentSlide + 1).padStart(2, '0')}</span>
                            <span className="w-8 h-px bg-white/30" />
                            <span className="text-sm text-white/40">{String(heroSlides.length).padStart(2, '0')}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 left-4 right-4 z-20 -translate-y-1/2 hidden lg:flex justify-between">
                <button
                    onClick={() => { setCurrentSlide((p) => (p - 1 + heroSlides.length) % heroSlides.length); resetSlideTimer(); }}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 cursor-pointer hover:scale-110"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>
                <button
                    onClick={() => { setCurrentSlide((p) => (p + 1) % heroSlides.length); resetSlideTimer(); }}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 cursor-pointer hover:scale-110"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>
            </div>

            {/* Bottom Gradient Overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-cream via-cream/80 to-transparent z-10 pointer-events-none" />
        </section>
    );
}
