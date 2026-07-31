import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { formatCurrency, formatDate, getStatusBadgeClass } from '@/lib/utils';

const steps = [
    { num: 0, label: 'Review Bill' },
    { num: 1, label: 'Pay Balance' },
    { num: 2, label: 'Rate Your Stay' },
    { num: 3, label: 'Feedback' },
    { num: 4, label: 'Confirmation' },
];

const ratingLabels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

export default function OnlineCheckOut({ reservation }) {
    const [step, setStep] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState('credit_card');
    const [overallRating, setOverallRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [categoryRatings, setCategoryRatings] = useState({
        cleanliness: 0,
        service: 0,
        food: 0,
        location: 0,
        value: 0,
    });
    const [reviewText, setReviewText] = useState('');
    const [anonymous, setAnonymous] = useState(false);
    const [quickFeedback, setQuickFeedback] = useState(null);
    const [additionalComments, setAdditionalComments] = useState('');
    const [wouldRecommend, setWouldRecommend] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    if (reservation.status !== 'checked-in') {
        return (
            <UserDashboardLayout>
                <Head title="Online Check-Out" />
                <div className="mx-auto max-w-lg py-12">
                    <Card>
                        <CardContent className="flex flex-col items-center py-12 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                                <svg className="h-8 w-8 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                                </svg>
                            </div>
                            <h2 className="mt-4 text-lg font-bold text-gray-900">Cannot Check Out</h2>
                            <p className="mt-2 text-sm text-gray-500">
                                This reservation is currently <strong>{reservation.status?.replace('-', ' ')}</strong>.
                                You can only check out when your stay is active.
                            </p>
                            <Button className="mt-6" onClick={() => router.get(route('user.dashboard'))}>
                                Go to Dashboard
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </UserDashboardLayout>
        );
    }

    const invoices = reservation.invoices || [];
    const payments = reservation.payments || [];

    const roomCharges = invoices
        .filter(i => i.category === 'room')
        .reduce((sum, i) => sum + parseFloat(i.amount || 0), 0);
    const serviceCharges = invoices
        .filter(i => i.category === 'service')
        .reduce((sum, i) => sum + parseFloat(i.amount || 0), 0);
    const restaurantCharges = invoices
        .filter(i => i.category === 'restaurant')
        .reduce((sum, i) => sum + parseFloat(i.amount || 0), 0);
    const otherCharges = invoices
        .filter(i => !['room', 'service', 'restaurant'].includes(i.category))
        .reduce((sum, i) => sum + parseFloat(i.amount || 0), 0);

    const subtotal = roomCharges + serviceCharges + restaurantCharges + otherCharges;
    const tax = subtotal * 0.10;
    const total = subtotal + tax;
    const paidAmount = payments
        .filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + parseFloat(p.amount || 0), 0);
    const balanceDue = Math.max(0, total - paidAmount);

    const handleCategoryRating = (category, rating) => {
        setCategoryRatings(prev => ({ ...prev, [category]: rating }));
    };

    const renderStars = (rating, setRating, hover, setHover, size = 'md') => {
        const starSize = size === 'lg' ? 'h-8 w-8' : 'h-6 w-6';
        return (
            <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHover?.(star)}
                        onMouseLeave={() => setHover?.(0)}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110"
                    >
                        <svg className={`${starSize} ${star <= (hover || rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    </button>
                ))}
            </div>
        );
    };

    const renderProgress = () => (
        <div className="mb-8">
            <div className="flex items-center justify-between">
                {steps.map((s, idx) => (
                    <div key={s.num} className="flex items-center">
                        <div className="flex flex-col items-center">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                                step >= s.num
                                    ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/30'
                                    : 'bg-gray-100 text-gray-400'
                            }`}>
                                {step > s.num ? (
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                ) : s.num + 1}
                            </div>
                            <span className={`mt-1 text-[10px] font-medium ${step >= s.num ? 'text-brand-blue' : 'text-gray-400'}`}>
                                {s.label}
                            </span>
                        </div>
                        {idx < steps.length - 1 && (
                            <div className={`mx-2 mt-[-20px] h-0.5 w-8 sm:w-12 md:w-16 rounded transition-all ${
                                step > s.num ? 'bg-brand-blue' : 'bg-gray-200'
                            }`} />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    const renderStep0 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                        <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                        </svg>
                    </div>
                    <CardTitle>Review Your Bill</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <div className="overflow-hidden rounded-xl border border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Charge Type</th>
                                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50/50">
                                <td className="px-4 py-3 text-sm text-gray-900">Room Charges</td>
                                <td className="px-4 py-3 text-right text-sm font-medium text-gray-900">{formatCurrency(roomCharges)}</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50">
                                <td className="px-4 py-3 text-sm text-gray-900">Service Charges</td>
                                <td className="px-4 py-3 text-right text-sm font-medium text-gray-900">{formatCurrency(serviceCharges)}</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50">
                                <td className="px-4 py-3 text-sm text-gray-900">Restaurant Charges</td>
                                <td className="px-4 py-3 text-right text-sm font-medium text-gray-900">{formatCurrency(restaurantCharges)}</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50">
                                <td className="px-4 py-3 text-sm text-gray-900">Other Charges</td>
                                <td className="px-4 py-3 text-right text-sm font-medium text-gray-900">{formatCurrency(otherCharges)}</td>
                            </tr>
                            <tr className="border-t-2 border-gray-200 bg-gray-50">
                                <td className="px-4 py-3 text-sm font-medium text-gray-700">Subtotal</td>
                                <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">{formatCurrency(subtotal)}</td>
                            </tr>
                            <tr className="bg-gray-50">
                                <td className="px-4 py-3 text-sm font-medium text-gray-700">Tax (10%)</td>
                                <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">{formatCurrency(tax)}</td>
                            </tr>
                            <tr className="bg-gray-100">
                                <td className="px-4 py-3 text-sm font-bold text-gray-900">Total</td>
                                <td className="px-4 py-3 text-right text-sm font-bold text-brand-blue">{formatCurrency(total)}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );

    const renderStep1 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
                        <svg className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                        </svg>
                    </div>
                    <CardTitle>Pay Pending Balance</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 text-center">
                        <p className="text-xs font-medium text-gray-500">Total Bill</p>
                        <p className="text-xl font-bold text-gray-900">{formatCurrency(total)}</p>
                    </div>
                    <div className="rounded-xl bg-green-50 border border-green-200 p-4 text-center">
                        <p className="text-xs font-medium text-green-600">Paid</p>
                        <p className="text-xl font-bold text-green-700">{formatCurrency(paidAmount)}</p>
                    </div>
                    <div className={`rounded-xl border p-4 text-center ${balanceDue > 0 ? 'bg-red-50 border-red-200' : 'bg-emerald-50 border-emerald-200'}`}>
                        <p className={`text-xs font-medium ${balanceDue > 0 ? 'text-red-600' : 'text-emerald-600'}`}>Balance Due</p>
                        <p className={`text-xl font-bold ${balanceDue > 0 ? 'text-red-700' : 'text-emerald-700'}`}>{formatCurrency(balanceDue)}</p>
                    </div>
                </div>
                {balanceDue > 0 ? (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Payment Method</label>
                            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue">
                                <option value="credit_card">Credit Card</option>
                                <option value="debit_card">Debit Card</option>
                                <option value="bank_transfer">Bank Transfer</option>
                                <option value="cash">Cash</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 flex items-start gap-3">
                            <svg className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-blue-800">Payment Required</p>
                                <p className="text-xs text-blue-600">Please complete the payment of {formatCurrency(balanceDue)} to proceed with check-out.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-xl bg-green-50 border border-green-200 p-4 flex items-center gap-3">
                        <svg className="h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                            <p className="text-sm font-medium text-green-800">All Paid Up</p>
                            <p className="text-xs text-green-600">Your bill is fully settled. No payment needed.</p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );

    const renderStep2 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-100">
                        <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                        </svg>
                    </div>
                    <CardTitle>Rate Your Stay</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="text-center">
                    <p className="text-sm font-medium text-gray-700 mb-2">Overall Rating</p>
                    <div className="flex justify-center">
                        {renderStars(overallRating, setOverallRating, hoverRating, setHoverRating, 'lg')}
                    </div>
                    {overallRating > 0 && (
                        <p className="mt-2 text-sm font-medium text-yellow-600">{ratingLabels[overallRating - 1]}</p>
                    )}
                </div>
                <div className="space-y-4">
                    {[
                        { key: 'cleanliness', label: 'Cleanliness' },
                        { key: 'service', label: 'Service' },
                        { key: 'food', label: 'Food' },
                        { key: 'location', label: 'Location' },
                        { key: 'value', label: 'Value' },
                    ].map(cat => (
                        <div key={cat.key} className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50/50 px-4 py-3">
                            <span className="text-sm font-medium text-gray-700">{cat.label}</span>
                            <div className="flex items-center gap-3">
                                {renderStars(categoryRatings[cat.key], (r) => handleCategoryRating(cat.key, r))}
                                {categoryRatings[cat.key] > 0 && (
                                    <span className="text-xs font-medium text-yellow-600 w-16 text-right">
                                        {ratingLabels[categoryRatings[cat.key] - 1]}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Write a Review</label>
                    <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows={4}
                        placeholder="Share your experience..."
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={anonymous} onChange={() => setAnonymous(!anonymous)}
                        className="h-4 w-4 rounded border-gray-300 text-brand-blue focus:ring-brand-blue" />
                    <span className="text-sm text-gray-700">Submit review anonymously</span>
                </label>
            </CardContent>
        </Card>
    );

    const renderStep3 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                        <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                        </svg>
                    </div>
                    <CardTitle>Quick Feedback</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">How was your overall experience?</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                            { value: 'excellent', label: 'Excellent', icon: '😍', color: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
                            { value: 'good', label: 'Good', icon: '😊', color: 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100' },
                            { value: 'average', label: 'Average', icon: '😐', color: 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100' },
                            { value: 'poor', label: 'Poor', icon: '😟', color: 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100' },
                        ].map(opt => (
                            <button key={opt.value}
                                onClick={() => setQuickFeedback(opt.value === quickFeedback ? null : opt.value)}
                                className={`flex flex-col items-center gap-1 rounded-xl border-2 p-4 transition-all ${
                                    quickFeedback === opt.value
                                        ? `border-current ${opt.color} ring-2 ring-offset-1`
                                        : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                <span className="text-2xl">{opt.icon}</span>
                                <span className="text-sm font-medium">{opt.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Additional Comments</label>
                    <textarea value={additionalComments} onChange={(e) => setAdditionalComments(e.target.value)} rows={3}
                        placeholder="Anything else you'd like to share?"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Would you recommend us to others?</p>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setWouldRecommend('yes')}
                            className={`flex items-center gap-2 rounded-xl border-2 px-5 py-3 text-sm font-medium transition-all ${
                                wouldRecommend === 'yes'
                                    ? 'border-green-400 bg-green-50 text-green-700 ring-2 ring-green-200 ring-offset-1'
                                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
                            </svg>
                            Yes, I would
                        </button>
                        <button
                            onClick={() => setWouldRecommend('no')}
                            className={`flex items-center gap-2 rounded-xl border-2 px-5 py-3 text-sm font-medium transition-all ${
                                wouldRecommend === 'no'
                                    ? 'border-red-400 bg-red-50 text-red-700 ring-2 ring-red-200 ring-offset-1'
                                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 15h2.25m8.024-9.75c.011.05.028.1.052.148.591 1.2.924 2.55.924 3.977a8.96 8.96 0 01-.999 4.125m.023-8.25c-.076-.365.183-.75.575-.75h.908c.889 0 1.713.518 1.972 1.368.339 1.11.521 2.287.521 3.507 0 1.553-.295 3.036-.831 4.398C20.613 14.547 19.833 15 19 15h-1.053c-.472 0-.745-.556-.5-.96a8.95 8.95 0 001.302-4.665c0-1.194-.232-2.333-.654-3.375z" />
                            </svg>
                            No, I wouldn't
                        </button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );

    const renderStep4 = () => {
        const roomNumber = reservation.reservation_rooms?.[0]?.room?.room_number || 'N/A';
        return (
            <div className="text-center space-y-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                    <svg className="h-10 w-10 text-green-600 animate-bounce" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Check-Out Successful!</h2>
                    <p className="mt-2 text-gray-500">Thank you for staying with us!</p>
                </div>
                <Card className="mx-auto max-w-md">
                    <CardContent className="space-y-4 py-6">
                        <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
                            <span className="text-sm text-gray-500">Check-out Time</span>
                            <span className="text-sm font-bold text-gray-900">
                                {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
                            <span className="text-sm text-gray-500">Room</span>
                            <span className="text-sm font-bold text-gray-900">#{roomNumber}</span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
                            <span className="text-sm text-gray-500">Total Paid</span>
                            <span className="text-sm font-bold text-green-600">{formatCurrency(paidAmount)}</span>
                        </div>
                        <div className="border-t border-gray-200 pt-4">
                            <h4 className="text-sm font-semibold text-gray-900 mb-2">Receipt Summary</h4>
                            <div className="space-y-1 text-sm text-gray-600">
                                <div className="flex justify-between"><span>Room Charges</span><span>{formatCurrency(roomCharges)}</span></div>
                                <div className="flex justify-between"><span>Service Charges</span><span>{formatCurrency(serviceCharges)}</span></div>
                                <div className="flex justify-between"><span>Restaurant Charges</span><span>{formatCurrency(restaurantCharges)}</span></div>
                                <div className="flex justify-between"><span>Other Charges</span><span>{formatCurrency(otherCharges)}</span></div>
                                <div className="flex justify-between font-medium border-t border-gray-200 pt-1 mt-1"><span>Tax (10%)</span><span>{formatCurrency(tax)}</span></div>
                                <div className="flex justify-between font-bold text-gray-900 text-base"><span>Total</span><span>{formatCurrency(total)}</span></div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <div className="flex justify-center gap-3">
                    <Button variant="secondary" onClick={() => window.print()}>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
                        </svg>
                        Download Invoice
                    </Button>
                    <Button onClick={() => router.get(route('user.dashboard'))}>
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        );
    };

    const handleSubmit = () => {
        setSubmitting(true);
        router.post(route('user.check-out.submit', reservation.id), {
            payment_method: paymentMethod,
            overall_rating: overallRating,
            category_ratings: categoryRatings,
            review_text: reviewText,
            anonymous,
            quick_feedback: quickFeedback,
            additional_comments: additionalComments,
            would_recommend: wouldRecommend,
        }, {
            onFinish: () => setSubmitting(false),
            onSuccess: () => setStep(4),
        });
    };

    const isLastStep = () => {
        if (balanceDue > 0) return step === 3;
        return step === 3;
    };

    const getNextStep = () => {
        if (step === 0) return 1;
        if (step === 1) {
            if (balanceDue === 0) return step + 1;
            return 2;
        }
        if (step === 2) return 3;
        return 4;
    };

    return (
        <UserDashboardLayout>
            <Head title="Online Check-Out" />
            <div className="mx-auto max-w-3xl space-y-6">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white shadow-xl">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
                    <div className="relative">
                        <h1 className="text-2xl font-bold">Online Check-Out</h1>
                        <p className="mt-1 text-emerald-200">Complete the steps below to check out</p>
                    </div>
                </div>

                {step < 4 && renderProgress()}

                {step === 0 && renderStep0()}
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}
                {step === 4 && renderStep4()}

                {step < 4 && (
                    <div className="flex items-center justify-between">
                        <Button variant="ghost" disabled={step === 0} onClick={() => setStep(s => s - 1)}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                            </svg>
                            Back
                        </Button>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            Step {step + 1} of 4
                        </div>
                        {step < 3 ? (
                            <Button onClick={() => setStep(s => s + 1)}>
                                Next
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Button>
                        ) : (
                            <Button onClick={handleSubmit} disabled={submitting}>
                                {submitting ? 'Processing...' : 'Complete Check-Out'}
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </UserDashboardLayout>
    );
}
