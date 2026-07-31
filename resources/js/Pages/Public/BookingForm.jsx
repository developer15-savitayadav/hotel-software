import { Head, Link, router } from '@inertiajs/react';
import { useState, useEffect, useRef, useMemo } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { Card, CardContent } from '@/Components/ui/Card';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import { formatCurrency } from '@/lib/utils';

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

const OPTIONAL_SERVICES = [
    { id: 'airport_pickup', label: 'Airport Pickup', price: 50, icon: 'M12 21v-6m0 0l-2-2m2 2l2-2m-6 6h12' },
    { id: 'spa_package', label: 'Spa Package', price: 80, icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z' },
    { id: 'breakfast', label: 'Breakfast', price: 25, note: '/person', icon: 'M15.75 9a3.75 3.75 0 11-7.5 0' },
    { id: 'dinner', label: 'Dinner', price: 60, note: '/person', icon: 'M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.5 1.5 0 003 15.546' },
    { id: 'laundry', label: 'Laundry Service', price: 15, icon: 'M9.75 3.75v2.25m0 0v6m0-6h-3m3 0h3m0 0v6m0-6V3.75M12 3.75h3.75M12 3.75v18m0 0H8.25m3.75 0h3.75' },
    { id: 'late_checkout', label: 'Late Check-out', price: 40, icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z' },
];

const STEPS = [
    { label: 'Guest Info', icon: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z' },
    { label: 'Services', icon: 'M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3' },
    { label: 'Summary', icon: 'M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5' },
    { label: 'Payment', icon: 'M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z' },
    { label: 'Confirm', icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
];

export default function BookingForm({ roomType = {}, filters = {}, hotelId = null, reservation = null }) {
    const [step, setStep] = useState(reservation ? 4 : 0);
    const [submitting, setSubmitting] = useState(false);
    const [form, setForm] = useState({
        full_name: '',
        email: '',
        phone: '',
        address: '',
        special_requests: '',
        payment_method: 'credit_card',
        card_number: '',
        card_name: '',
        card_expiry: '',
        card_cvv: '',
        billing_address: '',
        accept_terms: false,
    });
    const [services, setServices] = useState({});
    const [errors, setErrors] = useState({});

    const nights = useMemo(() => {
        if (!filters.check_in || !filters.check_out) return 1;
        const ci = new Date(filters.check_in);
        const co = new Date(filters.check_out);
        return Math.max(1, Math.ceil((co - ci) / (1000 * 60 * 60 * 24)));
    }, [filters.check_in, filters.check_out]);

    const guests = Number(filters.adults || 1) + Number(filters.children || 0);

    const rates = useMemo(() => {
        const baseRate = Number(roomType.price) || 0;
        const baseTotal = baseRate * nights;
        const selectedServices = OPTIONAL_SERVICES.filter(s => services[s.id]);
        const servicesCost = selectedServices.reduce((sum, s) => {
            const perPersonServices = ['breakfast', 'dinner'];
            const qty = perPersonServices.includes(s.id) ? guests : 1;
            return sum + (s.price * qty);
        }, 0);
        const subtotal = baseTotal + servicesCost;
        const tax = subtotal * 0.1;
        const total = subtotal + tax;
        return { baseRate, baseTotal, servicesCost, subtotal, tax, total, selectedServices };
    }, [roomType.price, nights, services, guests]);

    const toggleService = (id) => {
        setServices(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const updateForm = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
    };

    const validateStep = () => {
        const newErrors = {};
        if (step === 0) {
            if (!form.full_name.trim()) newErrors.full_name = 'Full name is required';
            if (!form.email.trim()) newErrors.email = 'Email is required';
            else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email format';
            if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
            else if (!/^[+\d\s\-().]{7,20}$/.test(form.phone)) newErrors.phone = 'Invalid phone number';
            if (!form.address.trim()) newErrors.address = 'Address is required';
        }
        if (step === 3) {
            if (form.payment_method === 'credit_card') {
                if (!form.card_number.trim()) newErrors.card_number = 'Card number is required';
                else if (!/^\d{13,19}$/.test(form.card_number.replace(/\s/g, ''))) newErrors.card_number = 'Invalid card number';
                if (!form.card_name.trim()) newErrors.card_name = 'Name on card is required';
                if (!form.card_expiry.trim()) newErrors.card_expiry = 'Expiry date is required';
                else if (!/^\d{2}\/\d{2,4}$/.test(form.card_expiry)) newErrors.card_expiry = 'Use MM/YY format';
                if (!form.card_cvv.trim()) newErrors.card_cvv = 'CVV is required';
                else if (!/^\d{3,4}$/.test(form.card_cvv)) newErrors.card_cvv = 'Invalid CVV';
            }
            if (form.payment_method !== 'pay_at_hotel' && !form.billing_address.trim()) {
                newErrors.billing_address = 'Billing address is required';
            }
            if (!form.accept_terms) newErrors.accept_terms = 'You must accept the terms and conditions';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const nextStep = () => {
        if (validateStep()) setStep(s => Math.min(s + 1, 4));
    };

    const prevStep = () => {
        setStep(s => Math.max(s - 1, 0));
    };

    const handleSubmit = () => {
        if (!validateStep()) return;
        setSubmitting(true);
        router.post(route('public.booking-form.store'), {
            hotel_id: hotelId,
            ...form,
            ...filters,
            services: Object.keys(services).filter(k => services[k]),
        }, {
            onFinish: () => setSubmitting(false),
        });
    };

    const renderStepIndicator = () => (
        <div className="mb-10">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
                {STEPS.map((s, i) => (
                    <div key={i} className="flex items-center flex-1">
                        <div className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${i < step ? 'bg-success text-white' : i === step ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/30 scale-110' : 'bg-gray-200 text-gray-400'}`}>
                                {i < step ? (
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={s.icon} /></svg>
                                )}
                            </div>
                            <span className={`text-xs font-medium mt-1.5 transition-colors ${i <= step ? 'text-brand-blue' : 'text-gray-400'}`}>{s.label}</span>
                        </div>
                        {i < STEPS.length - 1 && (
                            <div className={`flex-1 h-0.5 mx-3 transition-colors duration-500 ${i < step ? 'bg-success' : 'bg-gray-200'}`} />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    const renderStep = () => {
        switch (step) {
            case 0: return (
                <AnimatedSection key="step0">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="font-display text-2xl font-bold text-charcoal mb-1">Guest Information</h2>
                        <p className="text-muted text-sm mb-6">Please provide your contact details for this booking.</p>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <Label required>Full Name</Label>
                                <Input value={form.full_name} onChange={e => updateForm('full_name', e.target.value)} placeholder="John Doe" error={errors.full_name} />
                            </div>
                            <div>
                                <Label required>Email</Label>
                                <Input type="email" value={form.email} onChange={e => updateForm('email', e.target.value)} placeholder="john@example.com" error={errors.email} />
                            </div>
                            <div>
                                <Label required>Phone</Label>
                                <Input value={form.phone} onChange={e => updateForm('phone', e.target.value)} placeholder="+1 (555) 123-4567" error={errors.phone} />
                            </div>
                            <div className="sm:col-span-2">
                                <Label required>Address</Label>
                                <Input value={form.address} onChange={e => updateForm('address', e.target.value)} placeholder="123 Main St, City, Country" error={errors.address} />
                            </div>
                            <div className="sm:col-span-2">
                                <Label>Special Requests</Label>
                                <textarea value={form.special_requests} onChange={e => updateForm('special_requests', e.target.value)} placeholder="Any special requests or preferences..." rows={3} className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                            </div>
                        </div>
                        <div className="mt-6 rounded-xl bg-brand-blue/5 border border-brand-blue/10 p-4">
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <svg className="w-4 h-4 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
                                </div>
                                <p className="text-sm text-charcoal/70">Your personal information is encrypted and secure. We'll never share your data with third parties.</p>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            );
            case 1: return (
                <AnimatedSection key="step1">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="font-display text-2xl font-bold text-charcoal mb-1">Optional Services</h2>
                        <p className="text-muted text-sm mb-6">Enhance your stay with our premium services.</p>
                        <div className="space-y-3">
                            {OPTIONAL_SERVICES.map(s => {
                                const perPerson = ['breakfast', 'dinner'].includes(s.id);
                                const totalPrice = perPerson ? s.price * guests : s.price;
                                return (
                                    <div key={s.id} onClick={() => toggleService(s.id)} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${services[s.id] ? 'border-brand-blue bg-brand-blue/5 shadow-sm' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${services[s.id] ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-400'}`}>
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={s.icon} /></svg>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-charcoal">{s.label}</p>
                                            <p className="text-xs text-muted">{formatCurrency(s.price)}{s.note || ''}{perPerson ? ` x ${guests} guest${guests !== 1 ? 's' : ''}` : ''}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="text-sm font-bold text-terracotta">{formatCurrency(totalPrice)}</p>
                                        </div>
                                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${services[s.id] ? 'bg-brand-blue border-brand-blue' : 'border-gray-300'}`}>
                                            {services[s.id] && (
                                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <p className="text-xs text-muted mt-4 text-center">Services marked with &quot;/person&quot; are charged per guest per night.</p>
                    </div>
                </AnimatedSection>
            );
            case 2: return (
                <AnimatedSection key="step2">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="font-display text-2xl font-bold text-charcoal mb-1">Booking Summary</h2>
                        <p className="text-muted text-sm mb-6">Review your booking details before proceeding to payment.</p>
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
                            <div className="p-5">
                                <h3 className="font-display text-lg font-bold text-charcoal mb-3">Room Details</h3>
                                <div className="flex items-start gap-4">
                                    <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                                        {roomType.image && <img src={roomType.image} alt="" className="w-full h-full object-cover" />}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-charcoal">{roomType.name || 'Selected Room'}</p>
                                        <p className="text-xs text-muted">{formatCurrency(rates.baseRate)} per night &middot; {nights} night{nights !== 1 ? 's' : ''}</p>
                                        {roomType.features && (
                                            <div className="flex flex-wrap gap-1 mt-1.5">
                                                {roomType.features.slice(0, 3).map((f, i) => (
                                                    <Badge key={i} variant="info" className="bg-brand-blue-light text-brand-blue text-[10px]">{f}</Badge>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-display text-lg font-bold text-charcoal mb-3">Stay Details</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <p className="text-muted">Check-in</p>
                                        <p className="font-semibold text-charcoal">{filters.check_in || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">Check-out</p>
                                        <p className="font-semibold text-charcoal">{filters.check_out || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">Guests</p>
                                        <p className="font-semibold text-charcoal">{filters.adults || 0} Adult{filters.adults != 1 ? 's' : ''}{filters.children ? `, ${filters.children} Child${filters.children != 1 ? 'ren' : ''}` : ''}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">Nights</p>
                                        <p className="font-semibold text-charcoal">{nights}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-display text-lg font-bold text-charcoal mb-3">Selected Services</h3>
                                {rates.selectedServices.length === 0 ? (
                                    <p className="text-sm text-muted italic">No additional services selected.</p>
                                ) : (
                                    <div className="space-y-2">
                                        {rates.selectedServices.map(s => {
                                            const perPerson = ['breakfast', 'dinner'].includes(s.id);
                                            const totalPrice = perPerson ? s.price * guests : s.price;
                                            return (
                                                <div key={s.id} className="flex items-center justify-between text-sm">
                                                    <span className="text-charcoal/80">{s.label}{perPerson ? ` (${guests} guest${guests !== 1 ? 's' : ''})` : ''}</span>
                                                    <span className="font-semibold text-charcoal">{formatCurrency(totalPrice)}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                            <div className="p-5 bg-gray-50 rounded-b-xl">
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted">Room Rate ({nights} night{nights !== 1 ? 's' : ''})</span>
                                        <span className="text-charcoal">{formatCurrency(rates.baseTotal)}</span>
                                    </div>
                                    {rates.servicesCost > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-muted">Additional Services</span>
                                            <span className="text-charcoal">{formatCurrency(rates.servicesCost)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between">
                                        <span className="text-muted">Tax (10%)</span>
                                        <span className="text-charcoal">{formatCurrency(rates.tax)}</span>
                                    </div>
                                    <div className="flex justify-between border-t border-gray-200 pt-2">
                                        <span className="font-bold text-charcoal">Total</span>
                                        <span className="font-bold text-2xl text-terracotta font-display">{formatCurrency(rates.total)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            );
            case 3: return (
                <AnimatedSection key="step3">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="font-display text-2xl font-bold text-charcoal mb-1">Payment</h2>
                        <p className="text-muted text-sm mb-6">Choose your payment method and enter billing details.</p>
                        <div className="space-y-6">
                            <div>
                                <Label required>Payment Method</Label>
                                <Select value={form.payment_method} onChange={e => updateForm('payment_method', e.target.value)}>
                                    <option value="credit_card">Credit Card</option>
                                    <option value="bank_transfer">Bank Transfer</option>
                                    <option value="pay_at_hotel">Pay at Hotel</option>
                                </Select>
                            </div>
                            {form.payment_method === 'credit_card' && (
                                <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
                                    <h3 className="font-semibold text-charcoal text-sm flex items-center gap-2">
                                        <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>
                                        Card Details
                                    </h3>
                                    <div>
                                        <Label required>Card Number</Label>
                                        <Input value={form.card_number} onChange={e => updateForm('card_number', e.target.value)} placeholder="1234 5678 9012 3456" maxLength={19} error={errors.card_number} />
                                    </div>
                                    <div>
                                        <Label required>Name on Card</Label>
                                        <Input value={form.card_name} onChange={e => updateForm('card_name', e.target.value)} placeholder="John Doe" error={errors.card_name} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label required>Expiry Date</Label>
                                            <Input value={form.card_expiry} onChange={e => updateForm('card_expiry', e.target.value)} placeholder="MM/YY" maxLength={5} error={errors.card_expiry} />
                                        </div>
                                        <div>
                                            <Label required>CVV</Label>
                                            <Input value={form.card_cvv} onChange={e => updateForm('card_cvv', e.target.value)} placeholder="123" maxLength={4} type="password" error={errors.card_cvv} />
                                        </div>
                                    </div>
                                </div>
                            )}
                            {form.payment_method === 'bank_transfer' && (
                                <div className="bg-brand-blue/5 rounded-xl border border-brand-blue/10 p-5">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" /></svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-charcoal mb-1">Bank Transfer Details</p>
                                            <p className="text-xs text-muted">Bank: Luxury Bank International</p>
                                            <p className="text-xs text-muted">Account: 1234-5678-9012-3456</p>
                                            <p className="text-xs text-muted">Routing: 021000021</p>
                                            <p className="text-xs text-charcoal/60 mt-2">Please include your booking reference in the transfer description. Your booking will be confirmed after payment is received.</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {form.payment_method === 'pay_at_hotel' && (
                                <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0A2.827 2.827 0 0016.5 12a2.827 2.827 0 00-1.379-2.402c-1.171-.879-3.07-.879-4.242 0L10.5 10.5m.879-2.659l.879-.659" /></svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-charcoal mb-1">Pay at Hotel</p>
                                            <p className="text-xs text-amber-700">You can pay upon arrival at the hotel reception. A valid ID will be required to complete the check-in process.</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div>
                                <Label required>Billing Address</Label>
                                <Input value={form.billing_address} onChange={e => updateForm('billing_address', e.target.value)} placeholder="Same as guest address or different" error={errors.billing_address} />
                            </div>
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input type="checkbox" checked={form.accept_terms} onChange={e => updateForm('accept_terms', e.target.checked)} className="mt-0.5 rounded border-gray-300 text-brand-blue focus:ring-brand-blue" />
                                <span className="text-sm text-charcoal/70">
                                    I have read and accept the <a href="#" className="text-brand-blue underline hover:text-brand-blue-dark">Terms &amp; Conditions</a> and <a href="#" className="text-brand-blue underline hover:text-brand-blue-dark">Cancellation Policy</a>.
                                </span>
                            </label>
                            {errors.accept_terms && <p className="text-sm text-red-600">{errors.accept_terms}</p>}
                        </div>
                    </div>
                </AnimatedSection>
            );
            case 4: {
                if (reservation) {
                    return (
                        <AnimatedSection key="step4-confirmed" animation="animate-scale-in">
                            <div className="max-w-lg mx-auto text-center">
                                <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                                    <svg className="w-10 h-10 text-success animate-scale-in" style={{ animationDelay: '0.3s' }} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h2 className="font-display text-3xl font-bold text-charcoal mb-2">Booking Confirmed!</h2>
                                <p className="text-muted text-sm mb-8">Thank you for your reservation. A confirmation email will be sent shortly.</p>
                                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8 text-left">
                                    <div className="flex items-center justify-between mb-4">
                                        <p className="text-xs text-muted uppercase tracking-wider font-semibold">Booking Reference</p>
                                        <Badge variant="success" className="text-xs font-mono tracking-wider">
                                            <span className="animate-pulse mr-1 inline-block w-1.5 h-1.5 rounded-full bg-success" />
                                            {reservation.reservation_number}
                                        </Badge>
                                    </div>
                                    <div className="space-y-3 text-sm border-t border-gray-100 pt-4">
                                        <div className="flex justify-between">
                                            <span className="text-muted">Room</span>
                                            <span className="font-semibold text-charcoal">{roomType.name || 'Selected Room'}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted">Check-in</span>
                                            <span className="font-semibold text-charcoal">{reservation.check_in_date || filters.check_in || 'N/A'}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted">Check-out</span>
                                            <span className="font-semibold text-charcoal">{reservation.check_out_date || filters.check_out || 'N/A'}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted">Guests</span>
                                            <span className="font-semibold text-charcoal">{reservation.adults || filters.adults || 0} Adult{(reservation.adults || filters.adults) != 1 ? 's' : ''}{reservation.children || filters.children ? `, ${reservation.children || filters.children} Child${(reservation.children || filters.children) != 1 ? 'ren' : ''}` : ''}</span>
                                        </div>
                                        <div className="flex justify-between border-t border-gray-200 pt-3">
                                            <span className="text-muted">Total Charged</span>
                                            <span className="font-bold text-xl text-terracotta font-display">{formatCurrency(reservation.total_amount)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted">Payment Method</span>
                                            <span className="font-semibold text-charcoal capitalize">{form.payment_method.replace(/_/g, ' ')}</span>
                                        </div>
                                    </div>
                                </div>
                                <Link href={route('user.dashboard')}>
                                    <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 shadow-lg shadow-brand-blue/20">
                                        Go to Dashboard
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                    </Button>
                                </Link>
                            </div>
                        </AnimatedSection>
                    );
                }
                return (
                    <AnimatedSection key="step4-review" animation="animate-fade-in-up">
                        <div className="max-w-2xl mx-auto">
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 rounded-full bg-brand-blue/10 flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <h2 className="font-display text-2xl font-bold text-charcoal mb-1">Review & Confirm</h2>
                                <p className="text-muted text-sm">Please review your booking details before confirming.</p>
                            </div>
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
                                <div className="p-5">
                                    <div className="flex items-start gap-4">
                                        <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                                            {roomType.image && <img src={roomType.image} alt="" className="w-full h-full object-cover" />}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-charcoal">{roomType.name || 'Selected Room'}</p>
                                            <p className="text-xs text-muted">{formatCurrency(rates.baseRate)} per night &middot; {nights} night{nights !== 1 ? 's' : ''}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div><p className="text-muted">Check-in</p><p className="font-semibold text-charcoal">{filters.check_in || 'N/A'}</p></div>
                                        <div><p className="text-muted">Check-out</p><p className="font-semibold text-charcoal">{filters.check_out || 'N/A'}</p></div>
                                        <div><p className="text-muted">Guests</p><p className="font-semibold text-charcoal">{filters.adults || 0} Adult{filters.adults != 1 ? 's' : ''}{filters.children ? `, ${filters.children} Child${filters.children != 1 ? 'ren' : ''}` : ''}</p></div>
                                        <div><p className="text-muted">Nights</p><p className="font-semibold text-charcoal">{nights}</p></div>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <p className="font-semibold text-charcoal mb-2">Guest</p>
                                    <p className="text-sm text-charcoal/80">{form.full_name} &middot; {form.email} &middot; {form.phone}</p>
                                </div>
                                <div className="p-5">
                                    <p className="font-semibold text-charcoal mb-2">Payment Method</p>
                                    <p className="text-sm text-charcoal/80 capitalize">{form.payment_method.replace(/_/g, ' ')}</p>
                                </div>
                                <div className="p-5 bg-gray-50 rounded-b-xl">
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between"><span className="text-muted">Room Rate ({nights} night{nights !== 1 ? 's' : ''})</span><span className="text-charcoal">{formatCurrency(rates.baseTotal)}</span></div>
                                        {rates.servicesCost > 0 && <div className="flex justify-between"><span className="text-muted">Additional Services</span><span className="text-charcoal">{formatCurrency(rates.servicesCost)}</span></div>}
                                        <div className="flex justify-between"><span className="text-muted">Tax (10%)</span><span className="text-charcoal">{formatCurrency(rates.tax)}</span></div>
                                        <div className="flex justify-between border-t border-gray-200 pt-2">
                                            <span className="font-bold text-charcoal">Total</span>
                                            <span className="font-bold text-2xl text-terracotta font-display">{formatCurrency(rates.total)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                );
            }
        }
    };

    return (
        <PublicLayout title={`Book ${roomType.name || 'Room'}`}>
            <Head title={`Book ${roomType.name || 'Room'}`} />
            <div className="pt-32 pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <div className="bg-gradient-to-br from-brand-blue to-accent-blue rounded-2xl p-8 sm:p-10 text-white shadow-xl shadow-brand-blue/20 mb-8">
                            <p className="text-gold-sage text-xs font-semibold uppercase tracking-widest mb-2">Complete Your Booking</p>
                            <h1 className="font-display text-3xl sm:text-4xl font-bold">{roomType.name || 'Selected Room'}</h1>
                            <p className="text-white/80 text-sm mt-2">
                                {filters.check_in || 'N/A'} to {filters.check_out || 'N/A'} &middot; {nights} night{nights !== 1 ? 's' : ''} &middot; {filters.adults || 0} Adult{filters.adults != 1 ? 's' : ''}{filters.children ? `, ${filters.children} Child${filters.children != 1 ? 'ren' : ''}` : ''}
                            </p>
                        </div>
                    </AnimatedSection>

                    {step < 4 && renderStepIndicator()}

                    <Card className="p-6 sm:p-8">
                        <CardContent className="p-0">
                            {renderStep()}
                        </CardContent>
                        {!reservation && (
                            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                                {step > 0 ? (
                                    <Button variant="secondary" onClick={prevStep} disabled={submitting}>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
                                        Back
                                    </Button>
                                ) : (
                                    <div />
                                )}
                                {step < 3 ? (
                                    <Button onClick={nextStep}>
                                        Next
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                    </Button>
                                ) : step === 3 ? (
                                    <Button onClick={nextStep}>
                                        Next
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                    </Button>
                                ) : step === 4 ? (
                                    <Button onClick={handleSubmit} disabled={submitting} className="bg-terracotta hover:bg-terracotta/90 shadow-lg shadow-terracotta/20 min-w-[140px]">
                                        {submitting ? (
                                            <span className="flex items-center gap-2">
                                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" /><path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" className="opacity-75" /></svg>
                                                Processing...
                                            </span>
                                        ) : (
                                            <>
                                                Confirm Booking
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                            </>
                                        )}
                                    </Button>
                                ) : null}
                            </div>
                        )}
                    </Card>

                    {step < 4 && (
                        <div className="mt-6 text-center">
                            <p className="text-xs text-muted">
                                Need help? Call us at <span className="font-semibold text-charcoal">+1 (555) 123-4567</span> or email <span className="font-semibold text-charcoal">reservations@hotelms.com</span>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </PublicLayout>
    );
}
