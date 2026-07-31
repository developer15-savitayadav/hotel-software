import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Head, router } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import { formatCurrency, formatDate } from '@/lib/utils';

const steps = [
    { num: 0, label: 'Verify Booking' },
    { num: 1, label: 'Upload ID' },
    { num: 2, label: 'Guest Details' },
    { num: 3, label: 'Hotel Policies' },
    { num: 4, label: 'Signature' },
    { num: 5, label: 'Confirmation' },
];

export default function OnlineCheckIn({ reservation }) {
    const [step, setStep] = useState(0);
    const [idFile, setIdFile] = useState(null);
    const [idPreview, setIdPreview] = useState(null);
    const [guestDetails, setGuestDetails] = useState({
        first_name: reservation.guest?.first_name || '',
        last_name: reservation.guest?.last_name || '',
        email: reservation.guest?.email || '',
        phone: reservation.guest?.phone || '',
        emergency_name: '',
        emergency_phone: '',
        vehicle_make: '',
        vehicle_model: '',
        vehicle_plate: '',
        nationality: '',
        date_of_birth: '',
    });
    const [policies, setPolicies] = useState({
        terms: false,
        cancellation: false,
        privacy: false,
    });
    const [signature, setSignature] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const fileInputRef = useRef(null);
    const dropRef = useRef(null);

    const roomDetails = reservation.reservation_rooms?.[0];
    const guestName = reservation.guest?.full_name
        || `${reservation.guest?.first_name || ''} ${reservation.guest?.last_name || ''}`
        || 'Guest';

    useEffect(() => {
        const handleDragOver = (e) => { e.preventDefault(); e.stopPropagation(); };
        const handleDrop = (e) => { e.preventDefault(); e.stopPropagation(); handleFileDrop(e); };
        const el = dropRef.current;
        if (el) {
            el.addEventListener('dragover', handleDragOver);
            el.addEventListener('drop', handleDrop);
            return () => {
                el.removeEventListener('dragover', handleDragOver);
                el.removeEventListener('drop', handleDrop);
            };
        }
    }, []);

    const handleFileDrop = (e) => {
        const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0];
        if (file && (file.type.startsWith('image/') || file.type === 'application/pdf')) {
            setIdFile(file);
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (ev) => setIdPreview(ev.target.result);
                reader.readAsDataURL(file);
            } else {
                setIdPreview(null);
            }
        }
    };

    const handleFileChange = (e) => {
        handleFileDrop(e);
    };

    const removeFile = () => {
        setIdFile(null);
        setIdPreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleGuestChange = (e) => {
        setGuestDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handlePolicyChange = (key) => {
        setPolicies(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const allPoliciesAccepted = policies.terms && policies.cancellation && policies.privacy;

    const handleSubmit = () => {
        setSubmitting(true);
        router.post(route('user.check-in.submit', reservation.id), {
            id_file: idFile,
            guest_details: guestDetails,
            policies,
            signature,
        }, {
            onFinish: () => setSubmitting(false),
            onSuccess: () => setStep(5),
        });
    };

    const canProceed = () => {
        switch (step) {
            case 0: return true;
            case 1: return !!idFile;
            case 2: return guestDetails.first_name && guestDetails.last_name && guestDetails.email && guestDetails.phone;
            case 3: return allPoliciesAccepted;
            case 4: return signature.trim().length > 0;
            default: return true;
        }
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
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                        <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <CardTitle>Verify Your Booking</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-5 border border-blue-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <span className="text-xs font-medium text-gray-500">Reservation Number</span>
                            <p className="text-lg font-bold text-gray-900">{reservation.reservation_number}</p>
                        </div>
                        <div>
                            <span className="text-xs font-medium text-gray-500">Guest Name</span>
                            <p className="text-lg font-bold text-gray-900">{guestName}</p>
                        </div>
                        <div>
                            <span className="text-xs font-medium text-gray-500">Check-in / Check-out</span>
                            <p className="text-sm font-semibold text-gray-900">
                                {formatDate(reservation.check_in_date)} → {formatDate(reservation.check_out_date)}
                            </p>
                        </div>
                        <div>
                            <span className="text-xs font-medium text-gray-500">Room Type</span>
                            <p className="text-sm font-semibold text-gray-900">{roomDetails?.room_type?.name || 'N/A'}</p>
                        </div>
                    </div>
                    {roomDetails?.room && (
                        <div className="mt-3 pt-3 border-t border-blue-200">
                            <span className="text-xs font-medium text-gray-500">Assigned Room</span>
                            <p className="text-sm font-bold text-gray-900">Room #{roomDetails.room.room_number}</p>
                        </div>
                    )}
                </div>
                <div className="flex justify-end">
                    <Button onClick={() => setStep(1)}>
                        Confirm Booking
                    </Button>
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
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </div>
                    <CardTitle>Upload ID Proof</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div
                    ref={dropRef}
                    onClick={() => fileInputRef.current?.click()}
                    className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50/50 p-8 transition-colors hover:border-brand-blue hover:bg-blue-50/30"
                >
                    <svg className="mb-3 h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                    <p className="text-sm font-medium text-gray-700">Drag & drop your ID here, or click to browse</p>
                    <p className="mt-1 text-xs text-gray-500">Supports images and PDF files</p>
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-600">
                        Required
                    </span>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </div>
                {idFile && (
                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                                    <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{idFile.name}</p>
                                    <p className="text-xs text-gray-500">{(idFile.size / 1024).toFixed(1)} KB</p>
                                </div>
                            </div>
                            <button onClick={removeFile} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        {idPreview && (
                            <img src={idPreview} alt="ID Preview" className="mt-3 max-h-40 rounded-lg object-contain border border-gray-200" />
                        )}
                        {!idPreview && idFile.type === 'application/pdf' && (
                            <div className="mt-3 flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-3">
                                <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                                <span className="text-sm text-gray-700">PDF document uploaded</span>
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );

    const renderStep2 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                        <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </div>
                    <CardTitle>Guest Details</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">First Name <span className="text-red-500">*</span></label>
                        <input type="text" name="first_name" value={guestDetails.first_name} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Last Name <span className="text-red-500">*</span></label>
                        <input type="text" name="last_name" value={guestDetails.last_name} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Email <span className="text-red-500">*</span></label>
                        <input type="email" name="email" value={guestDetails.email} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Phone <span className="text-red-500">*</span></label>
                        <input type="tel" name="phone" value={guestDetails.phone} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Emergency Contact Name</label>
                        <input type="text" name="emergency_name" value={guestDetails.emergency_name} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Emergency Contact Phone</label>
                        <input type="tel" name="emergency_phone" value={guestDetails.emergency_phone} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Nationality</label>
                        <input type="text" name="nationality" value={guestDetails.nationality} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Date of Birth</label>
                        <input type="date" name="date_of_birth" value={guestDetails.date_of_birth} onChange={handleGuestChange}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                    </div>
                </div>
                <div className="mt-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Vehicle Information (Optional)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Make</label>
                            <input type="text" name="vehicle_make" value={guestDetails.vehicle_make} onChange={handleGuestChange} placeholder="e.g. Toyota"
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Model</label>
                            <input type="text" name="vehicle_model" value={guestDetails.vehicle_model} onChange={handleGuestChange} placeholder="e.g. Camry"
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">License Plate</label>
                            <input type="text" name="vehicle_plate" value={guestDetails.vehicle_plate} onChange={handleGuestChange} placeholder="e.g. ABC 1234"
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue" />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );

    const renderStep3 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100">
                        <svg className="h-4 w-4 text-rose-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                        </svg>
                    </div>
                    <CardTitle>Hotel Policies</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700 leading-relaxed">
                    <h4 className="font-semibold text-gray-900 mb-2">Terms & Conditions</h4>
                    <p>By proceeding with this check-in, you agree to abide by all hotel policies and regulations. The hotel reserves the right to refuse service to anyone. Guests are expected to conduct themselves in a manner respectful to other guests and staff. Any damage to hotel property will be charged to the guest.</p>
                    <h4 className="font-semibold text-gray-900 mt-4 mb-2">Cancellation Policy</h4>
                    <p>Cancellations made within 24 hours of check-in may incur a charge equivalent to one night's stay. No-shows will be charged for the full reservation amount. Early check-outs are subject to availability and may incur additional charges.</p>
                    <h4 className="font-semibold text-gray-900 mt-4 mb-2">Privacy Policy</h4>
                    <p>Your personal information will be used solely for the purpose of your stay and will not be shared with third parties without your consent. We take data protection seriously and comply with all applicable privacy laws.</p>
                </div>
                <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={policies.terms} onChange={() => handlePolicyChange('terms')}
                            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-blue focus:ring-brand-blue" />
                        <span className="text-sm text-gray-700">I agree to the terms and conditions</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={policies.cancellation} onChange={() => handlePolicyChange('cancellation')}
                            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-blue focus:ring-brand-blue" />
                        <span className="text-sm text-gray-700">I accept the cancellation policy</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={policies.privacy} onChange={() => handlePolicyChange('privacy')}
                            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-blue focus:ring-brand-blue" />
                        <span className="text-sm text-gray-700">I consent to the use of my personal information</span>
                    </label>
                </div>
            </CardContent>
        </Card>
    );

    const renderStep4 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100">
                        <svg className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </div>
                    <CardTitle>Digital Signature</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-gray-500">Please type your full name as your digital signature.</p>
                <div className="mx-auto w-[400px] max-w-full rounded-xl border-2 border-dashed border-gray-300 bg-white p-4">
                    <div className="flex items-end justify-between border-b border-gray-200 pb-2 mb-2">
                        <span className="text-xs font-medium text-gray-400">SIGNATURE</span>
                        {signature && (
                            <button onClick={() => setSignature('')} className="text-xs font-medium text-red-500 hover:text-red-600">
                                Clear
                            </button>
                        )}
                    </div>
                    <input
                        type="text"
                        value={signature}
                        onChange={(e) => setSignature(e.target.value)}
                        placeholder="Type your full name..."
                        className="w-full border-0 bg-transparent text-lg font-[cursive] text-gray-800 placeholder:text-gray-300 focus:outline-none"
                        style={{ fontFamily: "'Brush Script MT', 'Dancing Script', cursive" }}
                    />
                    <div className="mt-2 h-[2px] w-full bg-gradient-to-r from-brand-blue to-indigo-400" />
                </div>
                {signature && (
                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                        <span className="text-xs font-medium text-gray-500">Signature Preview</span>
                        <p className="mt-1 text-xl font-[cursive] text-gray-800" style={{ fontFamily: "'Brush Script MT', 'Dancing Script', cursive" }}>
                            {signature}
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );

    const renderStep5 = () => {
        const roomNumber = roomDetails?.room?.room_number || 'N/A';
        return (
            <div className="text-center space-y-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                    <svg className="h-10 w-10 text-green-600 animate-bounce" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Check-in Successful!</h2>
                    <p className="mt-2 text-gray-500">Welcome to {reservation.hotel?.name || 'the hotel'}!</p>
                </div>
                <Card className="mx-auto max-w-md">
                    <CardContent className="space-y-4 py-6">
                        <div className="rounded-xl bg-gradient-to-r from-brand-blue to-indigo-500 p-4 text-white">
                            <p className="text-xs font-medium text-white/80">Your Room</p>
                            <p className="text-3xl font-bold">#{roomNumber}</p>
                        </div>
                        <div className="flex items-center justify-center">
                            <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6">
                                <svg className="mx-auto h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
                                </svg>
                                <p className="mt-2 text-xs text-gray-500">Digital Key Pass</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500">Your digital key has been issued. Use your phone to unlock your room door.</p>
                    </CardContent>
                </Card>
                <div className="flex justify-center gap-3">
                    <Button variant="secondary" onClick={() => window.print()}>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
                        </svg>
                        Download Pass
                    </Button>
                    <Button onClick={() => router.get(route('user.dashboard'))}>
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        );
    };

    return (
        <UserDashboardLayout>
            <Head title="Online Check-In" />
            <div className="mx-auto max-w-3xl space-y-6">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue to-indigo-600 p-6 text-white shadow-xl">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
                    <div className="relative">
                        <h1 className="text-2xl font-bold">Online Check-In</h1>
                        <p className="mt-1 text-blue-200">Complete the steps below to check in to your reservation</p>
                    </div>
                </div>

                {step < 5 && renderProgress()}

                {step === 0 && renderStep0()}
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}
                {step === 4 && renderStep4()}
                {step === 5 && renderStep5()}

                {step < 5 && (
                    <div className="flex items-center justify-between">
                        <Button variant="ghost" disabled={step === 0} onClick={() => setStep(s => s - 1)}>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                            </svg>
                            Back
                        </Button>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            Step {step + 1} of 5
                        </div>
                        {step < 4 ? (
                            <Button disabled={!canProceed()} onClick={() => setStep(s => s + 1)}>
                                Next
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Button>
                        ) : (
                            <Button disabled={!canProceed() || submitting} onClick={handleSubmit}>
                                {submitting ? 'Submitting...' : 'Complete Check-In'}
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </UserDashboardLayout>
    );
}
