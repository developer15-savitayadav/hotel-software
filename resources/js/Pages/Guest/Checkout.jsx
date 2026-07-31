import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

const paymentMethods = [
    { id: 'credit_card', label: 'Credit Card', icon: 'M3.75 9.75c0-.621.504-1.125 1.125-1.125h13.5c.621 0 1.125.504 1.125 1.125v.75H3.75v-.75zM3.75 12.75h16.5v3.75c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-3.75z' },
    { id: 'paypal', label: 'PayPal', icon: 'M17.25 9.75c0-1.5-1.125-2.625-2.625-2.625H9.75c-.621 0-1.125.504-1.125 1.125v7.5c0 .621.504 1.125 1.125 1.125h4.875c1.125 0 2.625-.75 2.625-2.625 0-1.125-.75-1.875-1.5-2.25 1.125-.375 1.5-1.125 1.5-2.25z' },
    { id: 'bank_transfer', label: 'Bank Transfer', icon: 'M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z' },
];

function Divider({ label }) {
    return (
        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">{label}</span>
            </div>
        </div>
    );
}

function SectionTitle({ icon, title }) {
    return (
        <div className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue/10">
                <svg className="h-4 w-4 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
            </div>
            <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        </div>
    );
}

export default function Checkout({ booking, guest, services, promoApplied }) {
    const [paymentMethod, setPaymentMethod] = useState('credit_card');
    const [cardDetails, setCardDetails] = useState({
        number: '',
        name: '',
        expiry: '',
        cvc: '',
    });
    const [promoCode, setPromoCode] = useState('');
    const [promoStatus, setPromoStatus] = useState(promoApplied ? 'applied' : null);
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [guestForm, setGuestForm] = useState({
        first_name: guest?.first_name || '',
        last_name: guest?.last_name || '',
        email: guest?.email || '',
        phone: guest?.phone || '',
        address: guest?.address || '',
        city: guest?.city || '',
        country: guest?.country || '',
        zip: guest?.zip || '',
        special_requests: '',
    });

    const room = booking?.room || {};
    const roomType = room.roomType || {};
    const nights = Math.max(1, Math.ceil(
        (new Date(booking?.check_out_date) - new Date(booking?.check_in_date)) / (1000 * 60 * 60 * 24)
    ));
    const basePrice = Number(roomType.price_per_night || booking?.total_amount || 0);
    const roomTotal = basePrice * nights;
    const taxRate = 0.12;
    const taxes = roomTotal * taxRate;
    const serviceFee = 25;
    const discount = promoStatus === 'applied' ? roomTotal * 0.1 : 0;
    const total = roomTotal + taxes + serviceFee - discount;

    const handleCardChange = (e) => {
        const { name, value } = e.target;
        let formatted = value;
        if (name === 'number') {
            formatted = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
        }
        if (name === 'expiry') {
            formatted = value.replace(/\D/g, '').replace(/(.{2})/, '$1/').slice(0, 5);
        }
        if (name === 'cvc') {
            formatted = value.replace(/\D/g, '').slice(0, 4);
        }
        setCardDetails((prev) => ({ ...prev, [name]: formatted }));
    };

    const handleGuestChange = (e) => {
        setGuestForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handlePromoApply = () => {
        if (!promoCode.trim()) return;
        setPromoStatus('applied');
    };

    const handleSubmit = () => {
        if (!termsAccepted) return;
        setSubmitting(true);
        setTimeout(() => {
            setSubmitting(false);
            router.visit(route('user.confirmation'));
        }, 1500);
    };

    return (
        <UserDashboardLayout>
            <Head title="Checkout" />

            <div className="mx-auto max-w-6xl space-y-6">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue to-accent-blue p-6 text-white shadow-xl">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
                    <div className="relative">
                        <h1 className="text-2xl font-bold">Checkout</h1>
                        <p className="mt-1 text-blue-200">Complete your booking by reviewing the details and making payment</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Booking Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="rounded-xl bg-gray-50 border border-gray-200 p-4">
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">Room Type</p>
                                            <p className="text-sm font-semibold text-gray-900 mt-0.5">{roomType.name || 'Deluxe Room'}</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">Check-in</p>
                                            <p className="text-sm font-semibold text-gray-900 mt-0.5">{formatDate(booking?.check_in_date)}</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">Check-out</p>
                                            <p className="text-sm font-semibold text-gray-900 mt-0.5">{formatDate(booking?.check_out_date)}</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">Guests</p>
                                            <p className="text-sm font-semibold text-gray-900 mt-0.5">{booking?.guests || 2} {booking?.guests === 1 ? 'Guest' : 'Guests'}</p>
                                        </div>
                                    </div>
                                </div>

                                {services && services.length > 0 && (
                                    <div>
                                        <SectionTitle
                                            icon="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
                                            title="Selected Services"
                                        />
                                        <div className="space-y-2">
                                            {services.map((service) => (
                                                <div key={service.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-2.5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-sage/20 text-gold-sage">
                                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                        </div>
                                                        <span className="text-sm text-gray-700">{service.name}</span>
                                                    </div>
                                                    <span className="text-sm font-semibold text-gray-900">{formatCurrency(service.price)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Guest Information</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">First Name</label>
                                        <input type="text" name="first_name" value={guestForm.first_name} onChange={handleGuestChange}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Last Name</label>
                                        <input type="text" name="last_name" value={guestForm.last_name} onChange={handleGuestChange}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
                                        <input type="email" name="email" value={guestForm.email} onChange={handleGuestChange}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Phone</label>
                                        <input type="tel" name="phone" value={guestForm.phone} onChange={handleGuestChange}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Address</label>
                                        <input type="text" name="address" value={guestForm.address} onChange={handleGuestChange}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">City</label>
                                        <input type="text" name="city" value={guestForm.city} onChange={handleGuestChange}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Country</label>
                                        <input type="text" name="country" value={guestForm.country} onChange={handleGuestChange}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Special Requests</label>
                                        <textarea name="special_requests" value={guestForm.special_requests} onChange={handleGuestChange} rows={3}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" placeholder="Any special requests for your stay..." />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {paymentMethods.map((method) => (
                                        <button
                                            key={method.id}
                                            type="button"
                                            onClick={() => setPaymentMethod(method.id)}
                                            className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-all text-left ${
                                                paymentMethod === method.id
                                                    ? 'border-brand-blue bg-brand-blue/5 ring-1 ring-brand-blue'
                                                    : 'border-gray-200 bg-white hover:border-gray-300'
                                            }`}
                                        >
                                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                                                paymentMethod === method.id ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'
                                            }`}>
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d={method.icon} />
                                                </svg>
                                            </div>
                                            <span className={`text-sm font-medium ${
                                                paymentMethod === method.id ? 'text-brand-blue' : 'text-gray-700'
                                            }`}>{method.label}</span>
                                        </button>
                                    ))}
                                </div>

                                {paymentMethod === 'credit_card' && (
                                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Card Number</label>
                                            <input type="text" name="number" value={cardDetails.number} onChange={handleCardChange} placeholder="1234 5678 9012 3456"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Cardholder Name</label>
                                            <input type="text" name="name" value={cardDetails.name} onChange={handleCardChange} placeholder="John Doe"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 mb-1">Expiry Date</label>
                                                <input type="text" name="expiry" value={cardDetails.expiry} onChange={handleCardChange} placeholder="MM/YY"
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 mb-1">CVC</label>
                                                <input type="text" name="cvc" value={cardDetails.cvc} onChange={handleCardChange} placeholder="123"
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {paymentMethod === 'bank_transfer' && (
                                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                                        <div className="flex items-start gap-3">
                                            <svg className="h-5 w-5 mt-0.5 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                                            </svg>
                                            <div>
                                                <p className="text-sm font-medium text-amber-800">Bank Transfer Details</p>
                                                <p className="mt-1 text-xs text-amber-700">Our team will contact you within 24 hours with bank transfer instructions to complete your booking.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {paymentMethod === 'paypal' && (
                                    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                                        <div className="flex items-start gap-3">
                                            <svg className="h-5 w-5 mt-0.5 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <div>
                                                <p className="text-sm font-medium text-blue-800">PayPal Checkout</p>
                                                <p className="mt-1 text-xs text-blue-700">You will be redirected to PayPal to complete your payment securely.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="sticky top-24">
                            <CardHeader>
                                <CardTitle>Price Breakdown</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">
                                        {roomType.name || 'Room'} x {nights} night{nights !== 1 ? 's' : ''}
                                    </span>
                                    <span className="font-medium text-gray-900">{formatCurrency(roomTotal)}</span>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Taxes & Fees (12%)</span>
                                    <span className="font-medium text-gray-900">{formatCurrency(taxes)}</span>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Service Fee</span>
                                    <span className="font-medium text-gray-900">{formatCurrency(serviceFee)}</span>
                                </div>

                                {discount > 0 && (
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-green-600">Promo Discount</span>
                                        <span className="font-medium text-green-600">-{formatCurrency(discount)}</span>
                                    </div>
                                )}

                                <Divider label="" />

                                <div className="flex items-center justify-between">
                                    <span className="text-base font-bold text-gray-900">Total</span>
                                    <span className="text-xl font-bold text-brand-blue">{formatCurrency(total)}</span>
                                </div>

                                <Divider label="Promo Code" />

                                <div>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value)}
                                            placeholder="Enter promo code"
                                            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                                            disabled={promoStatus === 'applied'}
                                        />
                                        {promoStatus === 'applied' ? (
                                            <Badge variant="success">Applied</Badge>
                                        ) : (
                                            <Button variant="secondary" size="sm" onClick={handlePromoApply}>Apply</Button>
                                        )}
                                    </div>
                                    {promoStatus === 'invalid' && (
                                        <p className="mt-1 text-xs text-red-500">Invalid or expired promo code</p>
                                    )}
                                </div>

                                <Divider label="" />

                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={termsAccepted}
                                        onChange={(e) => setTermsAccepted(e.target.checked)}
                                        className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-blue focus:ring-brand-blue"
                                    />
                                    <span className="text-xs text-gray-600">
                                        I agree to the{' '}
                                        <Link href={route('public.terms')} className="text-brand-blue underline hover:text-brand-blue/80">Terms & Conditions</Link>
                                        {' '}and{' '}
                                        <Link href={route('public.privacy')} className="text-brand-blue underline hover:text-brand-blue/80">Privacy Policy</Link>
                                        {' '}of the hotel.
                                    </span>
                                </label>

                                <Button
                                    variant="primary"
                                    className="w-full"
                                    disabled={!termsAccepted || submitting}
                                    onClick={handleSubmit}
                                >
                                    {submitting ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                            Processing...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Confirm & Pay {formatCurrency(total)}
                                        </span>
                                    )}
                                </Button>

                                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                                        </svg>
                                        <span className="font-medium text-gray-700">Secure Checkout</span>
                                    </div>
                                    <p className="mt-1 text-[11px] text-gray-400">
                                        Your payment information is encrypted using industry-standard SSL technology.
                                        We never store your full card details.
                                    </p>
                                    <div className="mt-3 flex items-center gap-3 text-gray-400">
                                        <svg className="h-6 w-6" viewBox="0 0 48 48" fill="currentColor"><path d="M22.9 20.1h-5.3l-.1.1c-.7 1.2-1.1 2.6-1.1 4.1 0 1.7.5 3.3 1.4 4.6l.1-.1c.9-.8 1.5-1.9 1.5-3.2 0-.6-.1-1.2-.3-1.8l-.1.1c.2.6.3 1.2.3 1.8 0 1.4-.6 2.6-1.5 3.4l1.6 1.2c1.1-1.2 1.8-2.8 1.8-4.6 0-.8-.1-1.6-.4-2.3l.1-.1c.2.7.4 1.4.4 2.2 0 1.7-.7 3.3-1.8 4.5l1.5 1.1c1.3-1.3 2.1-3.1 2.1-5.1 0-1.5-.4-2.9-1.2-4.1z"/><path d="M36 24c0-6.6-5.4-12-12-12s-12 5.4-12 12 5.4 12 12 12 12-5.4 12-12zm-12 9.6c-5.3 0-9.6-4.3-9.6-9.6s4.3-9.6 9.6-9.6 9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6z"/></svg>
                                        <svg className="h-6 w-6" viewBox="0 0 48 48" fill="currentColor"><path d="M36 12H12c-2.2 0-4 1.8-4 4v16c0 2.2 1.8 4 4 4h24c2.2 0 4-1.8 4-4V16c0-2.2-1.8-4-4-4zm-12 6c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6 2.7-6 6-6z"/></svg>
                                        <svg className="h-6 w-6" viewBox="0 0 48 48" fill="currentColor"><path d="M19.5 31.5h9l-4.5-15z"/><path d="M34 24c0 5.5-4.5 10-10 10s-10-4.5-10-10 4.5-10 10-10 10 4.5 10 10zm-10-7c-3.9 0-7 3.1-7 7s3.1 7 7 7 7-3.1 7-7-3.1-7-7-7z"/></svg>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </UserDashboardLayout>
    );
}
