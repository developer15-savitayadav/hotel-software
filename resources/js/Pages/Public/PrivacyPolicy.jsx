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
    { id: 'information-we-collect', label: 'Information We Collect' },
    { id: 'how-we-use-your-information', label: 'How We Use Your Information' },
    { id: 'data-sharing-and-disclosure', label: 'Data Sharing and Disclosure' },
    { id: 'cookies-and-tracking', label: 'Cookies and Tracking' },
    { id: 'data-security', label: 'Data Security' },
    { id: 'your-rights', label: 'Your Rights' },
    { id: 'third-party-services', label: 'Third-Party Services' },
    { id: 'changes-to-policy', label: 'Changes to Policy' },
    { id: 'contact-us', label: 'Contact Us' },
];

const POLICY_SECTIONS = {
    'information-we-collect': {
        title: 'Information We Collect',
        content: [
            'We collect information you provide directly to us when you create an account, make a booking, contact our support team, subscribe to our newsletter, or interact with our services. This includes your name, email address, phone number, billing address, payment information, and travel preferences.',
            'When you make a reservation, we collect booking details including check-in and check-out dates, number of guests, special requests, and any preferences you share with us to enhance your stay experience.',
            'We automatically collect certain information when you visit our website, including your IP address, browser type, operating system, referring URLs, pages viewed, and the dates and times of your visits. This helps us improve our services and personalize your experience.',
            'We may also collect information from third-party sources, such as travel agents, corporate booking tools, and social media platforms when you choose to connect your account or log in using social media credentials.',
            'Sensitive data such as health conditions or dietary restrictions is collected only with your explicit consent and used solely to accommodate your needs during your stay at our properties.',
        ],
    },
    'how-we-use-your-information': {
        title: 'How We Use Your Information',
        content: [
            'We use the information we collect to process and manage your reservations, communicate with you about your bookings, and provide customer support before, during, and after your stay.',
            'Your information helps us personalize your experience by tailoring room preferences, dining recommendations, and activity suggestions based on your previous stays and stated interests.',
            'We use your email address to send booking confirmations, pre-arrival information, post-stay follow-ups, and occasionally promotional offers that we believe may interest you. You can opt out of marketing communications at any time.',
            'Aggregated and anonymized data is used for analytics purposes to understand booking trends, improve our website functionality, and develop new features and services that enhance the guest experience.',
            'Payment information is used solely to process transactions for your bookings. We do not store full payment card details on our servers and use PCI-compliant third-party payment processors for all financial transactions.',
        ],
    },
    'data-sharing-and-disclosure': {
        title: 'Data Sharing and Disclosure',
        content: [
            'We share your information with our partner hotels and properties to fulfill your bookings and ensure a seamless stay. This includes sharing your name, contact details, booking dates, and any special requests with the property you have selected.',
            'We engage trusted third-party service providers who assist us in operating our platform, processing payments, delivering marketing communications, and analyzing data. These providers are contractually obligated to protect your information and use it only for the services they perform for us.',
            'We may disclose your information if required by law, legal process, or governmental request, or to protect the rights, property, or safety of HotelMS, our guests, or others.',
            'In the event of a merger, acquisition, or sale of all or part of our assets, your information may be transferred as part of that transaction. We will notify you via email and a prominent notice on our website of any change in ownership or uses of your personal information.',
            'We never sell your personal information to third parties for their own marketing purposes. Any data shared with third parties is strictly for the purposes outlined in this policy.',
        ],
    },
    'cookies-and-tracking': {
        title: 'Cookies and Tracking',
        content: [
            'Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our visitors come from. Cookies are small text files stored on your device that help us remember your preferences.',
            'We use essential cookies that are necessary for the website to function properly, including session cookies that maintain your login state and security cookies that protect your account.',
            'Analytics cookies help us understand how visitors interact with our website, which pages are most popular, and how we can improve navigation and content. We use Google Analytics and other analytics providers for this purpose.',
            'Advertising cookies may be used to deliver relevant advertisements to you about our services on other websites. These cookies track your browsing habits and help us measure the effectiveness of our marketing campaigns.',
            'You can control cookie preferences through your browser settings. Please note that disabling certain cookies may affect the functionality of our website and limit your ability to use all features. We recommend allowing essential cookies for the best experience.',
        ],
    },
    'data-security': {
        title: 'Data Security',
        content: [
            'We implement robust security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. This includes encryption of data in transit using SSL/TLS protocols and encryption of sensitive data at rest.',
            'Our systems are protected by firewalls, intrusion detection systems, and regular security audits. Access to personal data is restricted to authorized personnel who need it to perform their job functions, and they are bound by strict confidentiality agreements.',
            'We conduct regular security training for our employees to ensure they understand and comply with data protection best practices. Our security policies are reviewed and updated periodically to address emerging threats.',
            'Despite our best efforts, no method of electronic storage or transmission is 100% secure. We encourage you to take steps to protect your account, such as using strong passwords and not sharing your login credentials with others.',
            'In the unlikely event of a data breach that affects your personal information, we will notify you promptly and provide details about what data was involved, what steps we are taking, and what you can do to protect yourself.',
        ],
    },
    'your-rights': {
        title: 'Your Rights',
        content: [
            'You have the right to access the personal information we hold about you and request a copy of that data in a structured, commonly used format. You can do this through your account dashboard or by contacting our support team.',
            'You may request correction of inaccurate or incomplete personal information we hold about you. You can update most information directly through your account settings or by contacting us for assistance.',
            'You have the right to request deletion of your personal information, subject to certain legal exceptions such as when data is needed for fraud prevention or regulatory compliance. We will process valid deletion requests within 30 days.',
            'You can object to or restrict our processing of your personal information in certain circumstances, including for direct marketing purposes. We will honor your preferences and stop processing your data for those purposes promptly.',
            'If you are in the European Union or United Kingdom, you have additional rights under GDPR, including the right to data portability and the right to withdraw consent at any time where we rely on your consent to process your information. Contact our Data Protection Officer at dpo@hotelms.com for GDPR-related requests.',
        ],
    },
    'third-party-services': {
        title: 'Third-Party Services',
        content: [
            'Our website may contain links to third-party websites and services that are not owned or controlled by HotelMS. This includes social media platforms, payment processors, mapping services, and partner booking sites.',
            'We are not responsible for the privacy practices or content of third-party services. We encourage you to review the privacy policies of any third-party services you access through our platform before providing them with your personal information.',
            'We integrate with third-party payment processors including Stripe, PayPal, and major credit card networks to securely handle financial transactions. These processors have their own privacy policies and security measures that govern how they handle your payment data.',
            'Social media features such as sharing buttons and embedded feeds are governed by the privacy policies of the respective social media platforms. Your interactions with these features are subject to the privacy policies of the companies providing them.',
            'We may use third-party advertising networks to display relevant advertisements. These networks may use cookies and tracking technologies to serve ads based on your browsing activity across different websites. You can opt out of interest-based advertising through the Digital Advertising Alliance or your browser settings.',
        ],
    },
    'changes-to-policy': {
        title: 'Changes to Policy',
        content: [
            'We reserve the right to update or modify this Privacy Policy at any time to reflect changes in our practices, legal requirements, or operational needs. We will notify you of material changes by posting the updated policy on this page with a revised "Last Updated" date.',
            'For significant changes that materially affect how we handle your personal information, we will provide additional notice through email or a prominent notice on our website at least 30 days before the changes take effect.',
            'We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information. Your continued use of our services after any changes constitutes your acceptance of the updated policy.',
            'If you do not agree with the changes to our Privacy Policy, you may close your account and cease using our services. Please contact us if you have questions about any changes or need assistance with exercising your rights.',
            'Previous versions of this Privacy Policy are available upon request. Contact our support team if you would like to review an archived version of our policy from a specific date.',
        ],
    },
    'contact-us': {
        title: 'Contact Us',
        content: [
            'If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please do not hesitate to contact us. Our Data Protection Team is committed to responding to your inquiries promptly and thoroughly.',
            'You can reach us by email at privacy@hotelms.com, by phone at +1 (555) 123-4567, or by mail at 123 Luxury Avenue, City Center, NY 10001, United States. We aim to respond to all inquiries within 48 hours.',
            'For data protection matters specifically, you may contact our Data Protection Officer directly at dpo@hotelms.com. The DPO is responsible for overseeing our compliance with data protection laws and addressing your privacy concerns.',
            'If you are unsatisfied with our response, you have the right to lodge a complaint with your local data protection authority. We are committed to resolving any concerns you may have and will cooperate fully with regulatory authorities.',
            'We value your trust and are dedicated to protecting your privacy. Your feedback helps us improve our practices, and we welcome any suggestions you may have regarding our data handling procedures.',
        ],
    },
};

export default function PrivacyPolicy() {
    const [activeSection, setActiveSection] = useState('information-we-collect');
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
        <PublicLayout title="Privacy Policy">
            <Head title="Privacy Policy" />

            <section className="relative min-h-[50vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&h=1080&fit=crop" alt="" className="w-full h-full object-cover opacity-30 animate-hero-zoom" />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Legal</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
                            Privacy{' '}
                            <span className="text-gold-sage">Policy</span>
                        </h1>
                        <p className="mt-4 text-white/60 text-sm">Last updated: July 15, 2026</p>
                        <p className="mt-3 text-white/70 max-w-2xl leading-relaxed">We are committed to protecting your privacy and ensuring the security of your personal information. This policy outlines how we collect, use, and safeguard your data.</p>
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
                                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal mb-1">{POLICY_SECTIONS[s.id].title}</h2>
                                        <div className="w-12 h-1 bg-brand-blue rounded-full mb-6" />
                                        <div className="space-y-4">
                                            {POLICY_SECTIONS[s.id].content.map((paragraph, pIdx) => (
                                                <p key={pIdx} className="text-muted leading-relaxed">{paragraph}</p>
                                            ))}
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}

                            <AnimatedSection className="bg-gradient-to-br from-brand-blue to-accent-blue rounded-3xl p-8 sm:p-10 text-white mt-16">
                                <h3 className="font-display text-2xl font-bold mb-4">Have Questions About Your Privacy?</h3>
                                <p className="text-white/80 mb-6 max-w-xl">Our Data Protection Team is here to help. We are committed to transparency and protecting your rights.</p>
                                <Link
                                    href={route('public.contact')}
                                    className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300"
                                >
                                    Contact Our Privacy Team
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
