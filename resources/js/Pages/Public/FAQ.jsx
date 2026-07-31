import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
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

export default function FAQ({ content = {} }) {
    const [activeCategory, setActiveCategory] = useState('General');
    const [searchQuery, setSearchQuery] = useState('');
    const [openItems, setOpenItems] = useState({});

    const CATEGORIES = content.categories || ['General', 'Bookings', 'Payments', 'Check-in/out', 'Cancellations', 'Hotels', 'Facilities'];

    const FALLBACK_DATA = {
        General: [
            { q: 'What is HotelMS?', a: 'HotelMS is a luxury hotel booking platform that connects discerning travelers with the finest properties worldwide.' },
            { q: 'How do I create an account?', a: 'Creating an account is simple and free. Click the "Register" button in the top-right corner, fill in your details including name, email, and password.' },
            { q: 'Is it safe to book through HotelMS?', a: 'Absolutely. We employ industry-standard SSL encryption to protect your personal and payment information.' },
            { q: 'Do I need to create an account to book?', a: 'While you can browse without an account, you will need one to complete a booking.' },
            { q: 'How do I contact customer support?', a: 'Our dedicated support team is available 24/7 via phone, email, or live chat.' },
        ],
        Bookings: [
            { q: 'How do I make a reservation?', a: 'Simply search for your desired destination, select your dates, choose from available properties, and follow the easy booking process.' },
            { q: 'Can I modify my booking after confirmation?', a: 'Yes, you can modify your booking through your account dashboard or by contacting our support team.' },
            { q: 'How do I know my booking is confirmed?', a: 'You will receive a confirmation email with your reservation number, property details, and check-in instructions.' },
            { q: 'Can I book for someone else?', a: 'Yes, simply enter the guest\'s details in the "Guest Information" section during the booking process.' },
            { q: 'What is the difference between refundable and non-refundable rates?', a: 'Refundable rates allow cancellation without penalty up to a certain date. Non-refundable rates are offered at a lower price but cannot be changed or refunded.' },
        ],
        Payments: [
            { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, Apple Pay, Google Pay, and bank transfers.' },
            { q: 'When will my card be charged?', a: 'For most bookings, your card will be charged at the time of reservation.' },
            { q: 'Is my payment information secure?', a: 'Yes, we use industry-standard SSL encryption and tokenization. We are fully PCI-DSS compliant.' },
            { q: 'Do you offer installment payment plans?', a: 'Yes, for bookings over $1,000, we offer interest-free installment plans.' },
            { q: 'Can I get a refund if I overpaid?', a: 'If you have overpaid, our billing team will process a refund within 5-7 business days.' },
        ],
        'Check-in/out': [
            { q: 'What are the standard check-in and check-out times?', a: 'Standard check-in is 3:00 PM and check-out is at 11:00 AM. These may vary by property.' },
            { q: 'Is early check-in available?', a: 'Early check-in is subject to availability and can be requested at the time of booking.' },
            { q: 'Is late check-out available?', a: 'Yes, late check-out is available upon request and subject to availability. Fees may apply.' },
            { q: 'What do I need to bring for check-in?', a: 'Please bring a valid government-issued photo ID and the credit card used for booking.' },
            { q: 'Can I check in online?', a: 'Many of our properties offer online or mobile check-in. Check your booking confirmation for availability.' },
        ],
        Cancellations: [
            { q: 'What is your cancellation policy?', a: 'Cancellation policies vary by rate type and property. Standard flexible rates allow free cancellation up to 48 hours before check-in.' },
            { q: 'How do I cancel a booking?', a: 'You can cancel through your account dashboard or by contacting our support team.' },
            { q: 'Will I receive a full refund if I cancel?', a: 'Full refunds are available for flexible rate bookings cancelled at least 48 hours before check-in.' },
            { q: 'What happens if I need to cancel due to an emergency?', a: 'Please contact our support team and we will do our best to find a solution.' },
            { q: 'Can I cancel a non-refundable booking?', a: 'Non-refundable bookings cannot be cancelled for a refund. Contact support for exceptional circumstances.' },
        ],
        Hotels: [
            { q: 'How are hotels selected for your platform?', a: 'Each property undergoes a rigorous selection process evaluating location, service, amenities, and guest satisfaction.' },
            { q: 'Do you offer airport transfer services?', a: 'Many of our properties offer complimentary or paid airport transfer services.' },
            { q: 'Are all hotels pet-friendly?', a: 'Pet policies vary by property. Use the "Pet Friendly" filter when searching.' },
            { q: 'Can I request a specific room or floor?', a: 'Room preferences can be noted as special requests during booking.' },
            { q: 'Do you offer corporate or group rates?', a: 'Yes, we offer special rates for corporate travel and group bookings of 10 or more rooms.' },
        ],
        Facilities: [
            { q: 'What amenities are typically included?', a: 'Standard amenities include complimentary Wi-Fi, fitness centers, swimming pools, and concierge services.' },
            { q: 'Do hotels have restaurants on site?', a: 'Most of our properties feature multiple dining options including fine-dining, casual cafes, and bars.' },
            { q: 'Is spa access included in the room rate?', a: 'Access to spa facilities is often complimentary. Treatments are charged separately.' },
            { q: 'Do you have family-friendly facilities?', a: 'Many properties offer kids\' clubs, babysitting, children\'s menus, and connecting rooms.' },
            { q: 'Are meeting and event facilities available?', a: 'Yes, most properties feature meeting rooms, ballrooms, and event spaces with modern AV technology.' },
        ],
    };

    const HARDCODED_CATEGORIES = Object.keys(FALLBACK_DATA);

    const FAQ_DATA = content.items?.length
        ? content.items.reduce((acc, item) => {
            const cat = item.category || 'General';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push({ q: item.q, a: item.a });
            return acc;
        }, {})
        : FALLBACK_DATA;

    const currentQuestions = FAQ_DATA[activeCategory] || [];

    const filteredQuestions = currentQuestions.filter((item) => {
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase();
        return item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query);
    });

    const allQuestions = Object.values(FAQ_DATA).flat();

    const globalResults = searchQuery.trim()
        ? allQuestions.filter((item) => {
            const query = searchQuery.toLowerCase();
            return item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query);
        })
        : [];

    const displayQuestions = searchQuery.trim() ? globalResults : filteredQuestions;

    const toggleItem = (key) => {
        setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <PublicLayout title="Frequently Asked Questions">
            <Head title="Frequently Asked Questions" />

            <section className="relative min-h-[55vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1552581234-26160f608093?w=1920&h=1080&fit=crop" alt="" className="w-full h-full object-cover opacity-35 animate-hero-zoom" />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Help Center</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
                            Frequently Asked{' '}
                            <span className="text-gold-sage">Questions</span>
                        </h1>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                            Find answers to common questions about bookings, payments, policies, and more.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-16 bg-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="relative mb-10">
                        <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search questions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-14 pr-5 py-4 rounded-2xl border border-gray-200 bg-white text-sm text-charcoal placeholder-muted/40 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all shadow-sm text-base"
                        />
                    </AnimatedSection>

                    <AnimatedSection className="flex flex-wrap gap-2 mb-10">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => { setActiveCategory(cat); setSearchQuery(''); }}
                                className={cn(
                                    'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                                    activeCategory === cat && !searchQuery.trim()
                                        ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
                                        : 'bg-white text-muted border border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue',
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </AnimatedSection>

                    <div className="space-y-3">
                        {displayQuestions.length > 0 ? (
                            displayQuestions.map((item, idx) => {
                                const key = searchQuery.trim() ? `${item.q}-${idx}` : `${activeCategory}-${idx}`;
                                const isOpen = openItems[key];
                                return (
                                    <AnimatedSection key={key} animation="animate-fade-in-up" delay={`delay-${(idx % 10) * 75}`}>
                                        <div className={cn(
                                            'bg-white rounded-2xl border transition-all duration-300 overflow-hidden',
                                            isOpen ? 'border-brand-blue/20 shadow-lg shadow-brand-blue/5' : 'border-gray-100 shadow-sm hover:shadow-md',
                                        )}>
                                            <button
                                                onClick={() => toggleItem(key)}
                                                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                                            >
                                                <span className="font-display text-base font-bold text-charcoal flex-1">{item.q}</span>
                                                <div className={cn(
                                                    'w-8 h-8 rounded-lg shrink-0 flex items-center justify-center transition-all duration-300',
                                                    isOpen ? 'bg-brand-blue text-white' : 'bg-gray-100 text-muted',
                                                )}>
                                                    <svg className={cn('w-4 h-4 transition-transform duration-300', isOpen && 'rotate-45')} fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                                    </svg>
                                                </div>
                                            </button>
                                            <div className={cn(
                                                'grid transition-all duration-400 ease-in-out',
                                                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                                            )}>
                                                <div className="overflow-hidden">
                                                    <div className="px-6 pb-5 text-muted leading-relaxed border-t border-gray-100 pt-4">
                                                        {item.a}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </AnimatedSection>
                                );
                            })
                        ) : (
                            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-blue/5 flex items-center justify-center">
                                    <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>
                                </div>
                                <p className="text-muted text-sm mb-1">No questions found for your search.</p>
                                <button onClick={() => setSearchQuery('')} className="text-sm text-brand-blue font-semibold hover:underline">Clear search</button>
                            </div>
                        )}
                    </div>

                    <AnimatedSection className="text-center mt-4 text-xs text-muted">
                        Showing {displayQuestions.length} {displayQuestions.length === 1 ? 'question' : 'questions'}
                        {!searchQuery.trim() && ` in "${activeCategory}"`}
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-terracotta/10 flex items-center justify-center">
                            <svg className="w-8 h-8 text-terracotta" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mb-4">Still Have Questions?</h2>
                        <p className="text-muted max-w-xl mx-auto mb-8">Our dedicated support team is available 24/7 to assist you with any questions or concerns you may have.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href={route('public.contact')}
                                className="inline-flex items-center gap-2.5 bg-terracotta text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-terracotta/90 transition-all duration-300 shadow-lg shadow-terracotta/20 hover:-translate-y-0.5"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                                Contact Us
                            </Link>
                            <a
                                href="tel:+15551234567"
                                className="inline-flex items-center gap-2.5 border border-gray-200 text-charcoal px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all duration-300"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                                Call +1 (555) 123-4567
                            </a>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </PublicLayout>
    );
}
