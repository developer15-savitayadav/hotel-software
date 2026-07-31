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

const SECTIONS = [
    { id: 'acceptance-of-terms', label: 'Acceptance of Terms' },
    { id: 'booking-and-reservations', label: 'Booking and Reservations' },
    { id: 'payment-terms', label: 'Payment Terms' },
    { id: 'cancellation-policy', label: 'Cancellation Policy' },
    { id: 'guest-responsibilities', label: 'Guest Responsibilities' },
    { id: 'hotel-responsibilities', label: 'Hotel Responsibilities' },
    { id: 'limitation-of-liability', label: 'Limitation of Liability' },
    { id: 'intellectual-property', label: 'Intellectual Property' },
    { id: 'governing-law', label: 'Governing Law' },
    { id: 'changes-to-terms', label: 'Changes to Terms' },
    { id: 'contact-information', label: 'Contact Information' },
];

const TERMS_SECTIONS = {
    'acceptance-of-terms': {
        title: 'Acceptance of Terms',
        content: [
            'By accessing or using the HotelMS website, mobile application, or any of our services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.',
            'These terms constitute a legally binding agreement between you and HotelMS. They apply to all visitors, users, and guests who access or use our platform in any capacity.',
            'We reserve the right to update these terms at any time. Continued use of our services after changes are posted constitutes your acceptance of the modified terms. We encourage you to review this page periodically.',
            'If you are using our services on behalf of an organization, you represent that you have the authority to bind that organization to these terms. In such cases, references to "you" refer to both the individual user and the organization.',
            'Our services are intended for users who are at least 18 years of age. By using our platform, you represent that you meet this age requirement and have the legal capacity to enter into binding contracts.',
        ],
    },
    'booking-and-reservations': {
        title: 'Booking and Reservations',
        content: [
            'All bookings made through HotelMS are subject to availability and confirmation. A booking is considered confirmed only after you receive a confirmation email with a unique reservation number. Until confirmation, the booking remains provisional.',
            'You are responsible for providing accurate and complete information when making a reservation. HotelMS is not liable for issues arising from incorrect or incomplete information provided during the booking process.',
            'Room rates, availability, and special offers displayed on our platform are subject to change without notice. Prices are guaranteed only after a booking has been confirmed and the applicable payment has been processed.',
            'Special requests such as specific room locations, bedding configurations, or dietary preferences are noted and communicated to the property but cannot be guaranteed unless explicitly confirmed in writing by HotelMS.',
            'Group bookings of 10 or more rooms may be subject to separate terms and conditions, including different cancellation policies, deposit requirements, and payment schedules. Contact our group sales team for details.',
        ],
    },
    'payment-terms': {
        title: 'Payment Terms',
        content: [
            'Payment for bookings is due at the time of reservation unless otherwise specified. For certain rates and properties, a deposit may be required with the remaining balance due at check-in. The specific payment terms will be displayed during the booking process.',
            'We accept major credit cards including Visa, Mastercard, American Express, and Discover, as well as PayPal, Apple Pay, and Google Pay. All payments are processed securely through PCI-compliant payment gateways.',
            'Prices displayed on our platform include applicable taxes and fees unless otherwise stated. Some jurisdictions may impose additional taxes or surcharges that are collected at check-in by the property.',
            'Currency conversions are based on current exchange rates at the time of payment. HotelMS is not responsible for fluctuations in exchange rates or any additional fees charged by your bank or card issuer.',
            'If a payment is declined or reversed, we will attempt to contact you to resolve the issue. Failure to provide valid payment may result in cancellation of your booking. Repeated payment issues may lead to account suspension.',
        ],
    },
    'cancellation-policy': {
        title: 'Cancellation Policy',
        content: [
            'Cancellation policies vary by rate type, property, and season. The specific cancellation terms for your booking will be clearly displayed before you complete your reservation and included in your confirmation email.',
            'Flexible rates generally allow free cancellation up to 48 hours before the scheduled check-in time. Cancellations made within 48 hours may incur a charge equal to one night\'s stay. No-shows are charged the full booking amount.',
            'Non-refundable rates offer a lower price but cannot be cancelled, modified, or refunded for any reason. By selecting a non-refundable rate, you agree to forfeit the entire booking amount if you cancel or fail to arrive.',
            'To cancel a booking, log into your account and navigate to your reservations, or contact our support team. The refund amount will be calculated based on the applicable cancellation policy and processed within 5-10 business days.',
            'HotelMS reserves the right to cancel bookings if fraudulent activity is suspected, if there are errors in pricing or availability, or if the property is unable to honor the reservation due to circumstances beyond our control. In such cases, a full refund will be provided.',
        ],
    },
    'guest-responsibilities': {
        title: 'Guest Responsibilities',
        content: [
            'Guests are expected to comply with all rules, regulations, and policies of the property they are staying at, including but not limited to noise policies, smoking restrictions, and capacity limits for rooms.',
            'You agree to use our platform and services only for lawful purposes and in a manner that does not infringe upon the rights of others or restrict or inhibit anyone else\'s use and enjoyment of the services.',
            'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately of any unauthorized use of your account or security breach.',
            'Guests are liable for any damage they cause to the property or its contents during their stay. The property reserves the right to charge the guest\'s credit card for repair or replacement costs resulting from damage beyond normal wear and tear.',
            'Any conduct that is disruptive, threatening, or violates the rights of other guests or staff members may result in immediate termination of your stay without refund and potential legal action.',
        ],
    },
    'hotel-responsibilities': {
        title: 'Hotel Responsibilities',
        content: [
            'Properties listed on HotelMS are independent businesses responsible for providing the accommodations and services booked. HotelMS acts as a booking platform and is not directly responsible for the quality or delivery of services at individual properties.',
            'Partner properties agree to maintain the standards of quality, cleanliness, and service that guests expect based on the property\'s advertised classification and rating. Guests should report any deficiencies to the property management immediately.',
            'Properties are responsible for ensuring compliance with all applicable local, state, and federal laws, including health and safety regulations, accessibility requirements, and employment laws.',
            'In the event that a property is unable to honor a confirmed booking due to overbooking or operational issues, the property is responsible for arranging alternative accommodations of equal or higher standard at no additional cost to the guest.',
            'HotelMS will use reasonable efforts to resolve any disputes between guests and properties. However, we cannot guarantee specific outcomes and are not liable for disputes that arise directly between guests and property management.',
        ],
    },
    'limitation-of-liability': {
        title: 'Limitation of Liability',
        content: [
            'To the maximum extent permitted by applicable law, HotelMS and its affiliates, officers, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of our services.',
            'Our total liability for any claims arising from your use of our platform or services is limited to the total amount paid by you for the specific booking that gave rise to the claim. This limitation applies regardless of the form of action, whether in contract, tort, or otherwise.',
            'HotelMS is not responsible for losses or damages resulting from circumstances beyond our reasonable control, including but not limited to natural disasters, travel disruptions, strikes, government actions, or technical failures beyond our control.',
            'We do not warrant that our platform will be uninterrupted, error-free, or free from viruses or other harmful components. You use our services at your own risk and are responsible for implementing adequate security measures for your own protection.',
            'The limitations of liability in these terms do not apply to liability for death or personal injury caused by our negligence, fraud or fraudulent misrepresentation, or any other liability that cannot be limited or excluded under applicable law.',
        ],
    },
    'intellectual-property': {
        title: 'Intellectual Property',
        content: [
            'All content on the HotelMS platform, including text, graphics, logos, images, software, and the overall design and arrangement of our website, is the property of HotelMS or its content suppliers and is protected by copyright, trademark, and other intellectual property laws.',
            'You are granted a limited, non-exclusive, non-transferable license to access and use our platform for personal, non-commercial purposes. You may not reproduce, distribute, modify, create derivative works from, or publicly display any content without our prior written consent.',
            'The HotelMS name, logo, and all related names, product names, service names, slogans, and designs are trademarks of HotelMS. You may not use these marks without our prior written permission.',
            'User-generated content such as reviews, comments, and photos submitted to our platform are licensed to HotelMS for use in promoting our services. You retain ownership of your content but grant us a worldwide, royalty-free license to use, reproduce, and display it.',
            'We respect the intellectual property rights of others. If you believe that any content on our platform infringes your copyright, please notify us at legal@hotelms.com with a detailed description of the alleged infringement.',
        ],
    },
    'governing-law': {
        title: 'Governing Law',
        content: [
            'These Terms and Conditions and any disputes arising out of or relating to them shall be governed by and construed in accordance with the laws of the State of New York, United States, without regard to its conflict of law provisions.',
            'Any legal action or proceeding arising out of or relating to these terms or your use of our services shall be brought exclusively in the federal or state courts located in New York County, New York, and you consent to the personal jurisdiction of such courts.',
            'If any provision of these terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect. The invalid provision shall be modified to the minimum extent necessary to make it enforceable.',
            'The failure of HotelMS to enforce any right or provision of these terms shall not constitute a waiver of that right or provision. No waiver of any term shall be deemed a further or continuing waiver of that term or any other term.',
            'These terms constitute the entire agreement between you and HotelMS regarding your use of our services and supersede all prior agreements and understandings, whether written or oral, relating to the subject matter.',
        ],
    },
    'changes-to-terms': {
        title: 'Changes to Terms',
        content: [
            'HotelMS reserves the right to modify these Terms and Conditions at any time. Changes become effective immediately upon posting to our website. Your continued use of our services after changes are posted constitutes acceptance of the modified terms.',
            'For material changes that significantly affect your rights or obligations, we will provide notice through email or a prominent notice on our website at least 30 days before the changes take effect. Material changes include modifications to cancellation policies, fee structures, and liability limitations.',
            'It is your responsibility to review these terms periodically to stay informed about any changes. We recommend checking this page regularly, especially before making a booking or using our services after a period of inactivity.',
            'If you do not agree with any changes to these terms, your sole remedy is to discontinue using our services and cancel any existing bookings in accordance with the applicable cancellation policy.',
            'Previous versions of these Terms and Conditions are available upon request. Please contact our support team if you would like to review an archived version.',
        ],
    },
    'contact-information': {
        title: 'Contact Information',
        content: [
            'If you have any questions, concerns, or requests regarding these Terms and Conditions, please contact our legal team. We are committed to addressing your inquiries and resolving any issues promptly.',
            'You may reach us by email at legal@hotelms.com, by phone at +1 (555) 123-4567, or by mail at 123 Luxury Avenue, City Center, NY 10001, United States. Our legal team aims to respond to all inquiries within 5 business days.',
            'For billing and payment disputes, please contact our billing department at billing@hotelms.com. Include your reservation number and a detailed description of the issue to help us resolve your case efficiently.',
            'If you have feedback about our terms or suggestions for improvement, we welcome your input. Your insights help us create a fair and transparent framework for all users of our platform.',
            'In the event of a dispute, we encourage you to contact us before initiating legal proceedings. We are committed to resolving disagreements through open communication and, where appropriate, alternative dispute resolution methods.',
        ],
    },
};

export default function TermsConditions() {
    const [activeSection, setActiveSection] = useState('acceptance-of-terms');
    const sectionRefs = useRef({});

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 150;
            let current = SECTIONS[0].id;
            for (const s of SECTIONS) {
                const el = sectionRefs.current[s.id];
                if (el && el.offsetTop <= scrollPos) {
                    current = s.id;
                }
            }
            setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const el = sectionRefs.current[id];
        if (el) {
            window.scrollTo({ top: el.offsetTop - 120, behavior: 'smooth' });
        }
    };

    return (
        <PublicLayout title="Terms & Conditions">
            <Head title="Terms & Conditions" />

            <section className="relative min-h-[50vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1920&h=1080&fit=crop" alt="" className="w-full h-full object-cover opacity-30 animate-hero-zoom" />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Legal</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
                            Terms &{' '}
                            <span className="text-gold-sage">Conditions</span>
                        </h1>
                        <p className="mt-4 text-white/60 text-sm">Last updated: July 15, 2026</p>
                        <p className="mt-3 text-white/70 max-w-2xl leading-relaxed">Please read these terms carefully before using our platform or making a booking. They govern your relationship with HotelMS.</p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-16 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-4 lg:gap-12">
                        <div className="hidden lg:block lg:col-span-1">
                            <div className="sticky top-28 space-y-1">
                                <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">On this page</p>
                                {SECTIONS.map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => scrollToSection(s.id)}
                                        className={cn(
                                            'block w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-300',
                                            activeSection === s.id
                                                ? 'bg-brand-blue text-white font-semibold shadow-md shadow-brand-blue/20'
                                                : 'text-muted hover:bg-white hover:text-charcoal',
                                        )}
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-3 space-y-12">
                            {SECTIONS.map((s, i) => (
                                <AnimatedSection
                                    key={s.id}
                                    animation="animate-fade-in-up"
                                    delay={`delay-${(i + 1) * 100}`}
                                >
                                    <div ref={(el) => (sectionRefs.current[s.id] = el)} className="scroll-mt-28">
                                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal mb-1">{TERMS_SECTIONS[s.id].title}</h2>
                                        <div className="w-12 h-1 bg-brand-blue rounded-full mb-6" />
                                        <div className="space-y-4">
                                            {TERMS_SECTIONS[s.id].content.map((paragraph, pIdx) => (
                                                <p key={pIdx} className="text-muted leading-relaxed">{paragraph}</p>
                                            ))}
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}

                            <AnimatedSection className="bg-gradient-to-br from-brand-blue to-accent-blue rounded-3xl p-8 sm:p-10 text-white mt-16">
                                <h3 className="font-display text-2xl font-bold mb-4">Need Clarification?</h3>
                                <p className="text-white/80 mb-6 max-w-xl">Our legal team is available to answer any questions you may have about these terms.</p>
                                <Link
                                    href={route('public.contact')}
                                    className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300"
                                >
                                    Contact Legal Team
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                </Link>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
