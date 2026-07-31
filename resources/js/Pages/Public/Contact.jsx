import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Badge from '@/Components/ui/Badge';
import { cn } from '@/lib/utils';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) { setInView(true); obs.disconnect(); }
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

const BUSINESS_HOURS = [
    { day: 'Monday - Friday', hours: '24 Hours' },
    { day: 'Saturday', hours: '24 Hours' },
    { day: 'Sunday', hours: '24 Hours' },
    { day: 'Public Holidays', hours: '24 Hours' },
];

const FAQS = [
    { q: 'What is the check-in and check-out time?', a: 'Check-in begins at 3:00 PM and check-out is at 12:00 PM noon. Early check-in and late check-out are subject to availability and may incur additional charges.' },
    { q: 'Do you offer airport transfer services?', a: 'Yes, we provide luxury airport transfer services in our fleet of premium vehicles. Please contact our concierge at least 24 hours in advance to arrange your pickup.' },
    { q: 'Is parking available at the hotel?', a: 'We offer complimentary valet parking for all guests. Our secure parking facility can accommodate vehicles of all sizes, including limousines and SUVs.' },
    { q: 'Are pets allowed in the hotel?', a: 'Yes, we welcome well-behaved pets at our pet-friendly property. We offer special pet amenities including a bed, bowls, and treats. Pet fees may apply.' },
    { q: 'Do you have vegetarian and vegan dining options?', a: 'Absolutely. Our restaurant features an extensive menu with vegetarian, vegan, gluten-free, and allergen-friendly options crafted by our award-winning culinary team.' },
    { q: 'Can I host events or conferences at the hotel?', a: 'Yes, we have state-of-the-art ballrooms, meeting rooms, and outdoor venues suitable for weddings, corporate events, and private celebrations of all sizes.' },
    { q: 'Is there a cancellation policy?', a: 'Cancellations made 48 hours prior to arrival are fully refundable. Late cancellations or no-shows may be charged one night\'s stay. Please refer to your booking confirmation for specific terms.' },
    { q: 'Do you offer spa and wellness services?', a: 'Our world-class spa offers a full range of treatments including massages, facials, body wraps, and hydrotherapy. Guests also enjoy complimentary access to our fitness center and pool.' },
];

const SOCIAL_LINKS = [
    { name: 'Facebook', icon: 'F', href: '#', color: 'hover:bg-blue-600' },
    { name: 'Twitter', icon: 'X', href: '#', color: 'hover:bg-black' },
    { name: 'Instagram', icon: 'IG', href: '#', color: 'hover:bg-pink-600' },
    { name: 'LinkedIn', icon: 'in', href: '#', color: 'hover:bg-blue-700' },
    { name: 'YouTube', icon: 'YT', href: '#', color: 'hover:bg-red-600' },
    { name: 'TikTok', icon: 'TT', href: '#', color: 'hover:bg-black' },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', priority: 'Normal' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);
    const [faqOpen, setFaqOpen] = useState(null);
    const [chatMessage, setChatMessage] = useState('');
    const [chatMessages, setChatMessages] = useState([
        { from: 'bot', text: 'Welcome to HotelMS! How can we assist you today?' },
    ]);

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'Name is required';
        if (!form.email.trim()) errs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
        if (!form.phone.trim()) errs.phone = 'Phone is required';
        if (!form.subject.trim()) errs.subject = 'Subject is required';
        if (!form.message.trim()) errs.message = 'Message is required';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setSubmitted(true);
            setForm({ name: '', email: '', phone: '', subject: '', message: '', priority: 'Normal' });
            setErrors({});
        }
    };

    const handleChange = (field) => (e) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        if (errors[field]) setErrors((prev) => { const copy = { ...prev }; delete copy[field]; return copy; });
    };

    const sendChat = () => {
        if (!chatMessage.trim()) return;
        setChatMessages((prev) => [...prev, { from: 'user', text: chatMessage }]);
        setChatMessage('');
        setTimeout(() => {
            setChatMessages((prev) => [...prev, {
                from: 'bot',
                text: 'Thank you for your message. Our team will respond shortly. In the meantime, feel free to browse our FAQ section for quick answers.',
            }]);
        }, 1200);
    };

    return (
        <PublicLayout title="Get in Touch">
            <Head title="Get in Touch" />

            <section className="relative min-h-[55vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=1080&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-35 animate-hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Connect With Us</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
                            Get in{' '}
                            <span className="text-gold-sage">Touch</span>
                        </h1>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                            Whether you are planning a stay, hosting an event, or simply have a question, we are here to help.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-5 lg:gap-12">
                        <div className="lg:col-span-3">
                            <AnimatedSection>
                                <h2 className="font-display text-2xl font-bold text-charcoal mb-2">Send Us a Message</h2>
                                <p className="text-muted text-sm mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>
                            </AnimatedSection>

                            {submitted ? (
                                <AnimatedSection className="bg-white rounded-2xl p-10 border border-gray-200/80 text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-success/10 flex items-center justify-center">
                                        <svg className="w-8 h-8 text-success" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-charcoal mb-2">Message Sent Successfully!</h3>
                                    <p className="text-muted text-sm mb-6">Thank you for reaching out. A member of our team will respond to your inquiry shortly.</p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="inline-flex items-center gap-2 bg-brand-blue text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all shadow-md shadow-brand-blue/20"
                                    >
                                        Send Another Message
                                    </button>
                                </AnimatedSection>
                            ) : (
                                <AnimatedSection>
                                    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-sm">
                                        <div className="grid sm:grid-cols-2 gap-5 mb-5">
                                            <div>
                                                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                                    Name <span className="text-terracotta">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    value={form.name}
                                                    onChange={handleChange('name')}
                                                    placeholder="Your full name"
                                                    className={cn(
                                                        'w-full rounded-xl border px-4 py-3 text-sm text-charcoal placeholder-muted/40 outline-none transition-all',
                                                        errors.name ? 'border-red-400 ring-2 ring-red-100 bg-red-50/30' : 'border-gray-200 bg-gray-50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20',
                                                    )}
                                                />
                                                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                                    Email <span className="text-terracotta">*</span>
                                                </label>
                                                <input
                                                    type="email"
                                                    value={form.email}
                                                    onChange={handleChange('email')}
                                                    placeholder="your@email.com"
                                                    className={cn(
                                                        'w-full rounded-xl border px-4 py-3 text-sm text-charcoal placeholder-muted/40 outline-none transition-all',
                                                        errors.email ? 'border-red-400 ring-2 ring-red-100 bg-red-50/30' : 'border-gray-200 bg-gray-50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20',
                                                    )}
                                                />
                                                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-5 mb-5">
                                            <div>
                                                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                                    Phone <span className="text-terracotta">*</span>
                                                </label>
                                                <input
                                                    type="tel"
                                                    value={form.phone}
                                                    onChange={handleChange('phone')}
                                                    placeholder="+1 (555) 123-4567"
                                                    className={cn(
                                                        'w-full rounded-xl border px-4 py-3 text-sm text-charcoal placeholder-muted/40 outline-none transition-all',
                                                        errors.phone ? 'border-red-400 ring-2 ring-red-100 bg-red-50/30' : 'border-gray-200 bg-gray-50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20',
                                                    )}
                                                />
                                                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-charcoal mb-1.5">Priority</label>
                                                <select
                                                    value={form.priority}
                                                    onChange={handleChange('priority')}
                                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                                                >
                                                    <option>Normal</option>
                                                    <option>High</option>
                                                    <option>Urgent</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="mb-5">
                                            <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                                Subject <span className="text-terracotta">*</span>
                                            </label>
                                            <select
                                                value={form.subject}
                                                onChange={handleChange('subject')}
                                                className={cn(
                                                    'w-full rounded-xl border px-4 py-3 text-sm text-charcoal outline-none transition-all',
                                                    errors.subject ? 'border-red-400 ring-2 ring-red-100 bg-red-50/30' : 'border-gray-200 bg-gray-50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20',
                                                )}
                                            >
                                                <option value="">Select a subject</option>
                                                <option>Reservation Inquiry</option>
                                                <option>Event Booking</option>
                                                <option>Group Booking</option>
                                                <option>Restaurant Reservation</option>
                                                <option>Spa & Wellness</option>
                                                <option>Feedback & Suggestions</option>
                                                <option>Partnership Opportunity</option>
                                                <option>Other</option>
                                            </select>
                                            {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                                        </div>
                                        <div className="mb-6">
                                            <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                                Message <span className="text-terracotta">*</span>
                                            </label>
                                            <textarea
                                                rows="5"
                                                value={form.message}
                                                onChange={handleChange('message')}
                                                placeholder="Tell us how we can help you..."
                                                className={cn(
                                                    'w-full rounded-xl border px-4 py-3 text-sm text-charcoal placeholder-muted/40 outline-none resize-none transition-all',
                                                    errors.message ? 'border-red-400 ring-2 ring-red-100 bg-red-50/30' : 'border-gray-200 bg-gray-50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20',
                                                )}
                                            />
                                            {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-terracotta text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-terracotta/90 transition-all duration-300 shadow-lg shadow-terracotta/20 hover:-translate-y-0.5"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                                                            Send Message
                                                        </button>
                                                    </form>
                                                </AnimatedSection>
                                            )}

                            <AnimatedSection className="mt-12" delay="delay-200">
                                <h2 className="font-display text-2xl font-bold text-charcoal mb-6">Frequently Asked Questions</h2>
                                <div className="space-y-3">
                                    {FAQS.map((faq, i) => (
                                        <div key={i} className="bg-white rounded-xl border border-gray-200/80 overflow-hidden transition-all duration-300">
                                            <button
                                                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                                                className="w-full flex items-center justify-between px-5 py-4 text-left"
                                            >
                                                <span className="text-sm font-medium text-charcoal pr-4">{faq.q}</span>
                                                <svg
                                                    className={cn(
                                                        'w-5 h-5 text-muted shrink-0 transition-transform duration-300',
                                                        faqOpen === i && 'rotate-180',
                                                    )}
                                                    fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                                </svg>
                                            </button>
                                            <div className={cn(
                                                'grid transition-all duration-300',
                                                faqOpen === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                                            )}>
                                                <div className="overflow-hidden">
                                                    <div className="px-5 pb-4 text-sm text-muted leading-relaxed border-t border-gray-100 pt-3">
                                                        {faq.a}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </AnimatedSection>
                        </div>

                        <div className="lg:col-span-2 mt-12 lg:mt-0 space-y-6">
                            <AnimatedSection>
                                <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
                                    <h3 className="font-display text-base font-bold text-charcoal mb-5">Contact Information</h3>
                                    <div className="space-y-5">
                                        <div className="flex gap-4">
                                            <div className="w-11 h-11 rounded-xl bg-brand-blue/5 flex items-center justify-center shrink-0">
                                                <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-charcoal mb-0.5">Phone</p>
                                                <p className="text-sm text-muted">+1 (555) 123-4567</p>
                                                <p className="text-sm text-muted">+1 (555) 987-6543</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-11 h-11 rounded-xl bg-brand-blue/5 flex items-center justify-center shrink-0">
                                                <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-charcoal mb-0.5">Email</p>
                                                <p className="text-sm text-muted">info@hotelms.com</p>
                                                <p className="text-sm text-muted">reservations@hotelms.com</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-11 h-11 rounded-xl bg-brand-blue/5 flex items-center justify-center shrink-0">
                                                <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-charcoal mb-0.5">Address</p>
                                                <p className="text-sm text-muted">123 Luxury Avenue</p>
                                                <p className="text-sm text-muted">City Center, NY 10001</p>
                                                <p className="text-sm text-muted">United States</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-11 h-11 rounded-xl bg-brand-blue/5 flex items-center justify-center shrink-0">
                                                <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-charcoal mb-0.5">Business Hours</p>
                                                <p className="text-sm text-muted">Front Desk: 24 / 7</p>
                                                <p className="text-sm text-muted">Reservations: 24 / 7</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-11 h-11 rounded-xl bg-brand-blue/5 flex items-center justify-center shrink-0">
                                                <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-charcoal mb-0.5">Emergency Contact</p>
                                                <p className="text-sm text-muted">+1 (555) 999-0000</p>
                                                <p className="text-sm text-muted">Available 24/7 for guests</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection delay="delay-200">
                                <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
                                    <h3 className="font-display text-base font-bold text-charcoal mb-5">Business Hours</h3>
                                    <div className="space-y-2">
                                        {BUSINESS_HOURS.map((item) => (
                                            <div key={item.day} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                                                <span className="text-sm text-charcoal font-medium">{item.day}</span>
                                                <Badge variant="success">{item.hours}</Badge>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection delay="delay-300">
                                <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
                                    <h3 className="font-display text-base font-bold text-charcoal mb-5">Follow Us</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {SOCIAL_LINKS.map((s) => (
                                            <a
                                                key={s.name}
                                                href={s.href}
                                                className={cn(
                                                    'w-11 h-11 rounded-xl bg-brand-blue/5 text-brand-blue flex items-center justify-center text-xs font-bold transition-all duration-300 hover:text-white',
                                                    s.color,
                                                )}
                                                title={s.name}
                                            >
                                                {s.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection delay="delay-400">
                                <div className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm">
                                    <div className="relative h-52 bg-charcoal">
                                        <img
                                            src="https://images.unsplash.com/photo-1569336415962-a4bd9f18cdcd?w=600&h=350&fit=crop"
                                            alt="Map location"
                                            className="w-full h-full object-cover opacity-60"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/30">
                                                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                                </div>
                                                <p className="text-white text-sm font-semibold">123 Luxury Avenue, NY</p>
                                                <p className="text-white/60 text-xs">Open in Google Maps</p>
                                            </div>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
                                    </div>
                                    <div className="p-4 bg-brand-blue text-white flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" /></svg>
                                            <span className="text-sm font-semibold">View on Google Maps</span>
                                        </div>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-brand-blue relative overflow-hidden">
                <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gold-sage/8 blur-3xl" />
                <div className="absolute -top-20 right-20 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Ready to Experience Luxury?</h2>
                        <p className="mt-3 text-brand-blue-light/80 max-w-xl mx-auto">
                            Book your stay today and discover why HotelMS is the preferred choice for discerning travelers worldwide.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href={route('public.rooms')}
                                className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-lg shadow-gold-sage/20 hover:-translate-y-0.5"
                            >
                                Book Your Stay
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                            </Link>
                            <a
                                href="tel:+15551234567"
                                className="inline-flex items-center gap-2.5 border border-white/30 text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all duration-300"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                                Call Us
                            </a>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            <button
                onClick={() => setChatOpen(!chatOpen)}
                className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-terracotta text-white shadow-xl shadow-terracotta/30 hover:bg-terracotta/90 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
            >
                {chatOpen ? (
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                )}
            </button>

            {chatOpen && (
                <div className="fixed bottom-24 right-6 z-40 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-scale-in">
                    <div className="bg-brand-blue px-5 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                            </div>
                            <div>
                                <p className="text-white text-sm font-semibold">Live Chat</p>
                                <p className="text-white/60 text-[10px]">We typically reply in minutes</p>
                            </div>
                        </div>
                        <button onClick={() => setChatOpen(false)} className="text-white/60 hover:text-white transition-colors">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                    <div className="h-72 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
                        {chatMessages.map((msg, i) => (
                            <div key={i} className={cn('flex', msg.from === 'user' ? 'justify-end' : 'justify-start')}>
                                <div className={cn(
                                    'max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed',
                                    msg.from === 'user'
                                        ? 'bg-brand-blue text-white rounded-br-md'
                                        : 'bg-white text-charcoal border border-gray-200 rounded-bl-md shadow-sm',
                                )}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-3 border-t border-gray-200 bg-white flex gap-2">
                        <input
                            type="text"
                            value={chatMessage}
                            onChange={(e) => setChatMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                            placeholder="Type your message..."
                            className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-charcoal placeholder-muted/40 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all"
                        />
                        <button
                            onClick={sendChat}
                            className="w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center hover:bg-brand-blue/90 transition-all shrink-0"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.75 12.75 12 21l8.25-8.25L18 12M12 2.25l-8.25 8.25L12 18.75l8.25-8.25L12 2.25z" /></svg>
                        </button>
                    </div>
                </div>
            )}
        </PublicLayout>
    );
}
