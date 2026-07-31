import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';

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

const offers = [
    {
        id: 1,
        type: 'Early Bird Special',
        discount: '25% OFF',
        code: 'EARLY25',
        description: 'Book your stay at least 30 days in advance and enjoy exclusive savings on your reservation at our luxury property.',
        validity: 'Valid for stays up to 90 days from booking date',
        terms: 'Cannot be combined with other offers. Subject to availability. Advance reservation required.',
        featured: false,
        bg: 'from-brand-blue/5 to-transparent',
    },
    {
        id: 2,
        type: 'Weekend Getaway',
        discount: '20% OFF',
        code: 'WEEKEND20',
        description: 'Escape for the weekend with our special discounted rates on Friday through Sunday stays, including complimentary breakfast.',
        validity: 'Valid Thursday to Sunday check-ins',
        terms: 'Minimum 2-night stay required. Blackout dates may apply during peak periods.',
        featured: false,
        bg: 'from-brand-blue/5 to-transparent',
    },
    {
        id: 3,
        type: 'Honeymoon Package',
        discount: 'Free Upgrade',
        code: 'HONEYMOON',
        description: 'Celebrate your love with a complimentary room upgrade, chilled champagne, rose petal turndown, and a romantic candlelit dinner.',
        validity: 'Valid for stays within 30 days of wedding date',
        terms: 'Proof of wedding date required at check-in. Upgrade subject to availability.',
        featured: false,
        bg: 'from-gold-sage/10 to-transparent',
    },
    {
        id: 4,
        type: 'Family Vacation',
        discount: '15% OFF',
        code: 'FAMILY15',
        description: 'Bring the whole family! Kids stay and eat free with our family-friendly package including activity passes.',
        validity: 'Valid year-round excluding peak holiday season',
        terms: 'Maximum 2 children per booking. Kids menu applies. Activity passes for children under 12.',
        featured: false,
        bg: 'from-brand-blue/5 to-transparent',
    },
    {
        id: 5,
        type: 'Business Traveler',
        discount: 'Complimentary',
        code: 'BUSINESS',
        description: 'Enjoy complimentary room upgrades, express late checkout, executive lounge access, and high-speed business WiFi.',
        validity: 'Valid for weekday stays (Sunday through Thursday)',
        terms: 'Valid business credentials required at check-in. Upgrade subject to availability.',
        featured: false,
        bg: 'from-brand-blue/5 to-transparent',
    },
    {
        id: 6,
        type: 'Festival Discount',
        discount: '30% OFF',
        code: 'FESTIVE30',
        description: 'Celebrate the festive season with special discounted rates and complimentary holiday amenities for a memorable stay.',
        validity: 'Valid during major festive periods and public holidays',
        terms: 'Advance booking required. Minimum night stay may apply during festive periods.',
        featured: false,
        bg: 'from-gold-sage/10 to-transparent',
    },
    {
        id: 7,
        type: 'Last Minute Deal',
        discount: '40% OFF',
        code: 'LASTMIN',
        description: 'Spontaneous getaway? Book within 48 hours of check-in and save big on your stay at our luxury hotel.',
        validity: 'Valid for bookings made within 48 hours of arrival date',
        terms: 'Non-refundable. No modifications or cancellations allowed once booked.',
        featured: true,
        bg: 'from-terracotta/10 to-transparent',
    },
    {
        id: 8,
        type: 'Extended Stay',
        discount: '3rd Night Free',
        code: 'EXTEND',
        description: 'Stay longer and save more! Book 3 or more consecutive nights and your third night is completely on us.',
        validity: 'Valid for stays of 3 consecutive nights or more',
        terms: 'Discount applied to the lowest-priced night of the stay. Excludes premium suites.',
        featured: false,
        bg: 'from-brand-blue/5 to-transparent',
    },
];

const featuredOffer = offers.find((o) => o.featured);
const gridOffers = offers.filter((o) => !o.featured);

function OfferCard({ offer, index }) {
    const [copiedId, setCopiedId] = useState(null);

    const handleCopy = async (code) => {
        try {
            await navigator.clipboard.writeText(code);
            setCopiedId(code);
            toast.success(`Promo code "${code}" copied to clipboard!`);
            setTimeout(() => setCopiedId(null), 2500);
        } catch {
            toast.error('Failed to copy code. Please manually select and copy.');
        }
    };

    return (
        <AnimatedSection delay={`delay-${(index % 4) * 200 + 100}`}>
            <div className="group relative h-full rounded-2xl border border-brand-blue/10 bg-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${offer.bg} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />
                <div className="relative p-6 sm:p-8 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                        <Badge variant="info" className="text-xs font-semibold px-3 py-1.5">
                            {offer.discount}
                        </Badge>
                        <span className="text-2xl font-display text-brand-blue/20 group-hover:text-brand-blue/30 transition-colors duration-500">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-charcoal mb-2">
                        {offer.type}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
                        {offer.description}
                    </p>
                    <div className="space-y-3 mb-5">
                        <div className="flex items-start gap-2 text-xs text-muted">
                            <svg className="w-4 h-4 mt-0.5 shrink-0 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                            </svg>
                            <span>{offer.validity}</span>
                        </div>
                        <div className="flex items-start gap-2 text-xs text-muted">
                            <svg className="w-4 h-4 mt-0.5 shrink-0 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                            </svg>
                            <span>{offer.terms}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 pt-4 border-t border-brand-blue/10">
                        <div className="flex-1">
                            <span className="text-xs text-muted block mb-0.5">Promo Code</span>
                            <div className="flex items-center gap-2">
                                <code className="text-sm font-mono font-bold text-brand-blue bg-brand-blue-light/50 px-3 py-1 rounded-lg select-all">
                                    {offer.code}
                                </code>
                                <button
                                    onClick={() => handleCopy(offer.code)}
                                    className="p-1.5 rounded-lg text-muted hover:text-brand-blue hover:bg-brand-blue-light/50 transition-all duration-300"
                                    title="Copy code"
                                >
                                    {copiedId === offer.code ? (
                                        <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                    ) : (
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                        <Link
                            href={route('public.rooms')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-brand-blue text-white hover:bg-brand-blue/90 transition-all duration-300 shadow-md shadow-brand-blue/20 hover:shadow-lg hover:shadow-brand-blue/30 shrink-0"
                        >
                            Book Now
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </AnimatedSection>
    );
}

function FeaturedCard({ offer }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(offer.code);
            setCopied(true);
            toast.success(`Promo code "${offer.code}" copied!`);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error('Failed to copy code.');
        }
    };

    return (
        <AnimatedSection animation="animate-scale-in">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue/90 shadow-2xl shadow-brand-blue/20">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-gold-sage/10 rounded-full blur-2xl" />
                <div className="relative p-8 sm:p-12 lg:p-16">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div>
                            <Badge variant="warning" className="text-xs font-bold px-4 py-1.5 mb-4 inline-block">
                                {offer.discount}
                            </Badge>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4 leading-tight">
                                {offer.type}
                            </h2>
                            <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-6 max-w-lg">
                                {offer.description}
                            </p>
                            <div className="flex flex-wrap gap-4 mb-8">
                                <div className="flex items-center gap-2 text-sm text-white/70">
                                    <svg className="w-5 h-5 text-gold-sage" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                    {offer.validity}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-white/70">
                                    <svg className="w-5 h-5 text-gold-sage" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                                    </svg>
                                    {offer.terms}
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                                <Link
                                    href={route('public.rooms')}
                                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold bg-gold-sage text-charcoal hover:bg-gold-sage/90 transition-all duration-300 shadow-xl shadow-gold-sage/20 hover:shadow-gold-sage/30"
                                >
                                    Book This Offer
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </Link>
                                <button
                                    onClick={handleCopy}
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-white/20 text-white hover:bg-white/10 transition-all duration-300"
                                >
                                    {copied ? (
                                        <>
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                            </svg>
                                            Copied!
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                                            </svg>
                                            Copy Code
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className="hidden lg:flex items-center justify-center">
                            <div className="relative">
                                <div className="w-72 h-72 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-6xl font-display font-bold text-white mb-2">{offer.discount}</div>
                                        <div className="text-white/60 text-sm uppercase tracking-widest">Limited Time</div>
                                        <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-mono">
                                            <span className="text-gold-sage">●</span> {offer.code}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AnimatedSection>
    );
}

function CouponSection({ coupons }) {
    const [code, setCode] = useState('');

    const handleApply = () => {
        if (!code.trim()) {
            toast.error('Please enter a promo code.');
            return;
        }
        const found = offers.find((o) => o.code === code.trim().toUpperCase());
        if (found) {
            toast.success(`"${code.trim().toUpperCase()}" applied! You save ${found.discount}.`);
        } else if (coupons?.find((c) => c.code === code.trim().toUpperCase())) {
            toast.success('Coupon applied successfully!');
        } else {
            toast.error('Invalid promo code. Please try again.');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleApply();
    };

    return (
        <section className="relative">
            <div className="max-w-2xl mx-auto">
                <AnimatedSection>
                    <div className="glass-card rounded-2xl p-8 sm:p-10 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center mx-auto mb-5">
                            <svg className="w-7 h-7 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-display font-bold text-charcoal mb-2">
                            Have a Promo Code?
                        </h3>
                        <p className="text-muted text-sm mb-6 max-w-md mx-auto">
                            Enter your promo code or coupon below to unlock exclusive savings on your next stay.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                            <input
                                type="text"
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Enter promo code..."
                                className="flex-1 h-12 px-5 rounded-xl border border-brand-blue/20 bg-white text-sm text-charcoal placeholder-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all duration-300"
                            />
                            <Button onClick={handleApply} size="lg" className="h-12 px-8 shrink-0">
                                Apply Code
                            </Button>
                        </div>
                        {coupons?.length > 0 && (
                            <div className="mt-6 pt-6 border-t border-brand-blue/10">
                                <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                                    Available Coupons
                                </p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {coupons.map((coupon, i) => (
                                        <span
                                            key={i}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-blue-light/50 text-brand-blue text-xs font-mono font-semibold"
                                        >
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                                            </svg>
                                            {coupon.code}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}

function LoyaltyProgram() {
    const tiers = [
        {
            name: 'Silver',
            nights: '5 nights',
            color: 'from-gray-300 to-gray-400',
            benefits: ['Late checkout (2 PM)', 'Welcome amenity', '10% off dining'],
        },
        {
            name: 'Gold',
            nights: '15 nights',
            color: 'from-gold-sage to-amber-400',
            benefits: ['Late checkout (4 PM)', 'Room upgrade (subject to availability)', '15% off dining', 'Airport transfers'],
        },
        {
            name: 'Platinum',
            nights: '30 nights',
            color: 'from-brand-blue to-accent-blue',
            benefits: ['Guaranteed room upgrade', 'Executive lounge access', '20% off dining', 'Complimentary airport transfers', 'Personal concierge'],
        },
    ];

    return (
        <section className="relative">
            <AnimatedSection className="text-center mb-12">
                <span className="text-xs font-semibold text-gold-sage uppercase tracking-[0.2em]">Loyalty Rewards</span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-charcoal mt-3 mb-4">
                    The Ambassador Club
                </h2>
                <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                    Join our exclusive loyalty program and unlock a world of privileges, personalized service, and unforgettable experiences tailored just for you.
                </p>
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                {tiers.map((tier, i) => (
                    <AnimatedSection key={tier.name} delay={`delay-${(i + 1) * 200}`}>
                        <div className="relative group h-full rounded-2xl border border-brand-blue/10 bg-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                            <div className={`h-2 bg-gradient-to-r ${tier.color}`} />
                            <div className="p-6 sm:p-8 flex flex-col h-full">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-display font-bold text-charcoal">{tier.name}</h3>
                                    <span className="text-xs font-semibold text-muted bg-brand-blue-light/50 px-3 py-1 rounded-full">{tier.nights}</span>
                                </div>
                                <p className="text-xs text-muted uppercase tracking-wider mb-5">Benefits</p>
                                <ul className="space-y-3 flex-1">
                                    {tier.benefits.map((benefit, j) => (
                                        <li key={j} className="flex items-start gap-3 text-sm text-charcoal/80">
                                            <svg className="w-5 h-5 shrink-0 text-gold-sage mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                            </svg>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-6 pt-6 border-t border-brand-blue/10">
                                    <Link
                                        href={route('public.contact')}
                                        className="inline-flex items-center justify-center w-full gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-brand-blue/20 text-brand-blue hover:bg-brand-blue/5 hover:border-brand-blue/40 transition-all duration-300"
                                    >
                                        Join {tier.name}
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                ))}
            </div>
        </section>
    );
}

function TermsSection() {
    const items = [
        'All offers and promotions are subject to availability at the time of booking.',
        'Offers cannot be combined with any other promotion, discount, or special rate unless explicitly stated.',
        'Promo codes must be entered at the time of booking to receive the applicable discount.',
        'Blackout dates may apply during peak seasons, holidays, and special events.',
        'Rates are per room per night and exclude taxes, gratuities, and incidental charges.',
        'Modifications and cancellations are subject to the specific terms of each offer.',
        'Hotel reserves the right to modify, extend, or withdraw any offer without prior notice.',
        'Valid credit card is required at check-in for incidentals regardless of the booking type.',
    ];

    return (
        <section className="relative">
            <AnimatedSection>
                <div className="rounded-2xl border border-brand-blue/10 bg-white/50 backdrop-blur-sm p-8 sm:p-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center">
                            <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                            </svg>
                        </div>
                        <h3 className="text-lg sm:text-xl font-display font-bold text-charcoal">
                            Terms & Conditions
                        </h3>
                    </div>
                    <ul className="space-y-3">
                        {items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue/40 mt-2 shrink-0" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </AnimatedSection>
        </section>
    );
}

export default function Offers({ coupons = [] }) {
    return (
        <PublicLayout title="Offers & Promotions | HotelMS">
            <Head title="Offers & Promotions | HotelMS" />

            {/* Hero */}
            <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-blue via-brand-blue/95 to-brand-blue/90">
                <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-sage/10 rounded-full blur-3xl animate-float" />
                    <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-20">
                    <AnimatedSection animation="animate-fade-in-up">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.25em] mb-4">
                            Special Offers
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-5">
                            Exclusive Offers & Packages
                        </h1>
                        <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                            Discover our curated selection of exclusive offers and packages designed to make your stay with us truly unforgettable.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Featured Deal */}
            <section className="relative -mt-16 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                <FeaturedCard offer={featuredOffer} />
            </section>

            {/* Offers Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <AnimatedSection className="text-center mb-14">
                    <span className="text-xs font-semibold text-gold-sage uppercase tracking-[0.2em]">Our Packages</span>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-charcoal mt-3 mb-4">
                        Explore All Offers
                    </h2>
                    <p className="text-muted text-base sm:text-lg max-w-xl mx-auto">
                        From romantic getaways to business essentials, find the perfect offer for your stay.
                    </p>
                </AnimatedSection>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {gridOffers.map((offer, i) => (
                        <OfferCard key={offer.id} offer={offer} index={i} />
                    ))}
                </div>
            </section>

            {/* Coupon Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
                <CouponSection coupons={coupons} />
            </section>

            {/* Loyalty Program */}
            <section className="bg-gradient-to-b from-transparent via-brand-blue-light/20 to-transparent py-16 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <LoyaltyProgram />
                </div>
            </section>

            {/* Terms & Conditions */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <TermsSection />
            </section>

            {/* CTA */}
            <section className="bg-gradient-to-r from-brand-blue via-brand-blue/95 to-accent-blue py-16 sm:py-20">
                <AnimatedSection className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-tight mb-4">
                        Ready to Experience Luxury?
                    </h2>
                    <p className="text-white/70 text-base sm:text-lg mb-8 max-w-xl mx-auto">
                        Book your stay today and indulge in world-class hospitality with our exclusive offers.
                    </p>
                    <Link
                        href={route('public.rooms')}
                        className="inline-flex items-center gap-3 px-10 py-4 rounded-xl text-base font-bold bg-gold-sage text-charcoal hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl shadow-gold-sage/20 hover:shadow-gold-sage/30 hover:-translate-y-0.5"
                    >
                        Book Your Stay Now
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </Link>
                </AnimatedSection>
            </section>
        </PublicLayout>
    );
}
