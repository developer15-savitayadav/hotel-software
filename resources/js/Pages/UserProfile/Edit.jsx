import { Head, Link, useForm, usePage } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useState } from 'react';

const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'IT', name: 'Italy' },
    { code: 'ES', name: 'Spain' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'SE', name: 'Sweden' },
    { code: 'IN', name: 'India' },
    { code: 'JP', name: 'Japan' },
    { code: 'BR', name: 'Brazil' },
    { code: 'MX', name: 'Mexico' },
    { code: 'SG', name: 'Singapore' },
    { code: 'AE', name: 'United Arab Emirates' },
    { code: 'CH', name: 'Switzerland' },
    { code: 'KR', name: 'South Korea' },
    { code: 'NZ', name: 'New Zealand' },
];

export default function EditProfile() {
    const { auth } = usePage().props;
    const user = auth?.user;

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [touched, setTouched] = useState({});

    const profileForm = useForm({
        first_name: user?.first_name || user?.name?.split(' ')[0] || '',
        last_name: user?.last_name || user?.name?.split(' ').slice(1).join(' ') || '',
        email: user?.email || '',
        phone: user?.phone || '',
        country: user?.country || '',
        avatar: null,
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const notificationsForm = useForm({
        email_notifications: true,
        sms_notifications: false,
        push_notifications: true,
        marketing_emails: false,
        booking_confirmations: true,
        special_offers: false,
    });

    const travelForm = useForm({
        loyalty_program: true,
        room_type_preference: '',
        pillow_type: '',
        extra_beds: false,
        airport_transfer: false,
        dietary_preferences: '',
    });

    const submitProfile = (e) => {
        e.preventDefault();
        profileForm.put(route('profile.update'));
    };

    const submitPassword = (e) => {
        e.preventDefault();
        passwordForm.put(route('profile.password'), {
            onFinish: () => passwordForm.reset('current_password', 'password', 'password_confirmation'),
        });
    };

    const submitNotifications = (e) => {
        e.preventDefault();
        notificationsForm.put(route('profile.notifications'));
    };

    const submitTravel = (e) => {
        e.preventDefault();
        travelForm.put(route('profile.travel'));
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            profileForm.setData('avatar', file);
            profileForm.post(route('profile.avatar'), {
                preserveScroll: true,
            });
        }
    };

    const getError = (form, field) => {
        return form.errors?.[field];
    };

    return (
        <UserDashboardLayout title="Edit Profile">
            <Head title="Edit Profile" />

            <div className="space-y-6">
                <h1 className="font-display text-2xl font-bold text-charcoal">Edit Profile</h1>

                {/* Profile Photo & Info */}
                <form onSubmit={submitProfile} className="space-y-6">
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h2 className="font-display text-lg font-semibold text-charcoal mb-4">Profile Information</h2>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <div className="shrink-0">
                                <div className="relative">
                                    {user?.avatar ? (
                                        <img src={user.avatar} alt="Profile" className="h-24 w-24 rounded-full object-cover border-2 border-gray-200" />
                                    ) : (
                                        <div className="h-24 w-24 rounded-full bg-brand-blue flex items-center justify-center text-white text-2xl font-bold border-2 border-gray-200">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <label className="absolute bottom-0 right-0 cursor-pointer">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleAvatarChange}
                                        />
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-white hover:bg-accent-blue transition-colors shadow-sm">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                                            </svg>
                                        </div>
                                    </label>
                                </div>
                                <p className="mt-2 text-center text-xs text-muted">Change photo</p>
                            </div>

                            <div className="flex-1 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="first_name" value="First Name" />
                                    <div className="mt-1">
                                        <TextInput
                                            id="first_name"
                                            type="text"
                                            name="first_name"
                                            value={profileForm.data.first_name}
                                            className={`block w-full ${getError(profileForm, 'first_name') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                                            autoComplete="given-name"
                                            onChange={(e) => profileForm.setData('first_name', e.target.value)}
                                        />
                                        <InputError message={getError(profileForm, 'first_name')} className="mt-2" />
                                    </div>
                                </div>

                                <div>
                                    <InputLabel htmlFor="last_name" value="Last Name" />
                                    <div className="mt-1">
                                        <TextInput
                                            id="last_name"
                                            type="text"
                                            name="last_name"
                                            value={profileForm.data.last_name}
                                            className={`block w-full ${getError(profileForm, 'last_name') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                                            autoComplete="family-name"
                                            onChange={(e) => profileForm.setData('last_name', e.target.value)}
                                        />
                                        <InputError message={getError(profileForm, 'last_name')} className="mt-2" />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <InputLabel htmlFor="email" value="Email Address" />
                                    <div className="mt-1">
                                        <TextInput
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={profileForm.data.email}
                                            className="block w-full bg-gray-50 cursor-not-allowed"
                                            autoComplete="email"
                                            disabled
                                        />
                                        <InputError message={getError(profileForm, 'email')} className="mt-2" />
                                    </div>
                                </div>

                                <div>
                                    <InputLabel htmlFor="phone" value="Phone Number" />
                                    <div className="mt-1">
                                        <TextInput
                                            id="phone"
                                            type="tel"
                                            name="phone"
                                            value={profileForm.data.phone}
                                            className={`block w-full ${getError(profileForm, 'phone') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                                            autoComplete="tel"
                                            onChange={(e) => profileForm.setData('phone', e.target.value)}
                                        />
                                        <InputError message={getError(profileForm, 'phone')} className="mt-2" />
                                    </div>
                                </div>

                                <div>
                                    <InputLabel htmlFor="country" value="Country" />
                                    <div className="mt-1">
                                        <select
                                            id="country"
                                            name="country"
                                            value={profileForm.data.country}
                                            onChange={(e) => profileForm.setData('country', e.target.value)}
                                            className={`block w-full rounded-lg border px-3 py-2 text-sm text-charcoal shadow-sm focus:outline-none focus:ring-1 focus:ring-brand-blue sm:text-sm transition-colors ${getError(profileForm, 'country') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-brand-blue'}`}
                                        >
                                            <option value="">Select your country</option>
                                            {countries.map((country) => (
                                                <option key={country.code} value={country.code}>
                                                    {country.name}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={getError(profileForm, 'country')} className="mt-2" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <PrimaryButton
                                type="submit"
                                disabled={profileForm.processing}
                                className="py-2.5 px-6 text-sm tracking-wide"
                            >
                                {profileForm.processing && (
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                )}
                                {profileForm.processing ? 'Saving...' : 'Save Changes'}
                            </PrimaryButton>
                        </div>
                    </div>
                </form>

                {/* Change Password */}
                <form onSubmit={submitPassword} className="space-y-6">
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h2 className="font-display text-lg font-semibold text-charcoal mb-4">Change Password</h2>

                        <div className="space-y-4">
                            <div>
                                <InputLabel htmlFor="current_password" value="Current Password" />
                                <div className="mt-1 relative">
                                    <TextInput
                                        id="current_password"
                                        type={showCurrentPassword ? 'text' : 'password'}
                                        name="current_password"
                                        value={passwordForm.data.current_password}
                                        className="block w-full pr-10"
                                        autoComplete="current-password"
                                        onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        tabIndex={-1}
                                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center px-3 text-muted hover:text-charcoal transition-colors"
                                    >
                                        {showCurrentPassword ? (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                            </svg>
                                        ) : (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                <InputError message={getError(passwordForm, 'current_password')} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="new_password" value="New Password" />
                                <div className="mt-1 relative">
                                    <TextInput
                                        id="new_password"
                                        type={showNewPassword ? 'text' : 'password'}
                                        name="password"
                                        value={passwordForm.data.password}
                                        className="block w-full pr-10"
                                        autoComplete="new-password"
                                        onChange={(e) => passwordForm.setData('password', e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        tabIndex={-1}
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center px-3 text-muted hover:text-charcoal transition-colors"
                                    >
                                        {showNewPassword ? (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                            </svg>
                                        ) : (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                <InputError message={getError(passwordForm, 'password')} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="confirm_new_password" value="Confirm New Password" />
                                <div className="mt-1 relative">
                                    <TextInput
                                        id="confirm_new_password"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="password_confirmation"
                                        value={passwordForm.data.password_confirmation}
                                        className="block w-full pr-10"
                                        autoComplete="new-password"
                                        onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        tabIndex={-1}
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center px-3 text-muted hover:text-charcoal transition-colors"
                                    >
                                        {showConfirmPassword ? (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                            </svg>
                                        ) : (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                <InputError message={getError(passwordForm, 'password_confirmation')} className="mt-2" />
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <PrimaryButton
                                type="submit"
                                disabled={passwordForm.processing}
                                className="py-2.5 px-6 text-sm tracking-wide"
                            >
                                {passwordForm.processing && (
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                )}
                                {passwordForm.processing ? 'Updating...' : 'Update Password'}
                            </PrimaryButton>
                        </div>
                    </div>
                </form>

                {/* Notification Preferences */}
                <form onSubmit={submitNotifications} className="space-y-6">
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h2 className="font-display text-lg font-semibold text-charcoal mb-4">Notification Preferences</h2>

                        <div className="space-y-4">
                            {[
                                { key: 'email_notifications', label: 'Email Notifications', description: 'Receive updates via email' },
                                { key: 'sms_notifications', label: 'SMS Notifications', description: 'Receive text messages for booking updates' },
                                { key: 'push_notifications', label: 'Push Notifications', description: 'Receive push notifications on your device' },
                                { key: 'booking_confirmations', label: 'Booking Confirmations', description: 'Get notified about booking status changes' },
                                { key: 'marketing_emails', label: 'Marketing Emails', description: 'Receive news and exclusive offers' },
                                { key: 'special_offers', label: 'Special Offers', description: 'Be the first to know about deals and promotions' },
                            ].map((pref) => (
                                <label key={pref.key} className="flex items-start cursor-pointer group">
                                    <div className="flex items-center h-6">
                                        <input
                                            type="checkbox"
                                            name={pref.key}
                                            checked={notificationsForm.data[pref.key]}
                                            onChange={(e) => notificationsForm.setData(pref.key, e.target.checked)}
                                            className="w-4 h-4 rounded border-gray-300 text-brand-blue shadow-sm focus:ring-brand-blue transition-colors"
                                        />
                                    </div>
                                    <div className="ms-3">
                                        <p className="text-sm font-medium text-charcoal group-hover:text-brand-blue transition-colors">{pref.label}</p>
                                        <p className="text-xs text-muted">{pref.description}</p>
                                    </div>
                                </label>
                            ))}
                        </div>

                        <div className="mt-6 flex justify-end">
                            <PrimaryButton
                                type="submit"
                                disabled={notificationsForm.processing}
                                className="py-2.5 px-6 text-sm tracking-wide"
                            >
                                {notificationsForm.processing ? 'Saving...' : 'Save Preferences'}
                            </PrimaryButton>
                        </div>
                    </div>
                </form>

                {/* Travel Preferences */}
                <form onSubmit={submitTravel} className="space-y-6">
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h2 className="font-display text-lg font-semibold text-charcoal mb-4">Travel Preferences</h2>

                        <div className="space-y-4">
                            <div>
                                <InputLabel htmlFor="room_type_preference" value="Preferred Room Type" />
                                <div className="mt-1">
                                    <select
                                        id="room_type_preference"
                                        name="room_type_preference"
                                        value={travelForm.data.room_type_preference}
                                        onChange={(e) => travelForm.setData('room_type_preference', e.target.value)}
                                        className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-charcoal shadow-sm focus:outline-none focus:ring-1 focus:ring-brand-blue sm:text-sm transition-colors"
                                    >
                                        <option value="">No preference</option>
                                        <option value="standard">Standard</option>
                                        <option value="deluxe">Deluxe</option>
                                        <option value="suite">Suite</option>
                                        <option value="penthouse">Penthouse</option>
                                    </select>
                                    <InputError message={getError(travelForm, 'room_type_preference')} className="mt-2" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="pillow_type" value="Pillow Type" />
                                <div className="mt-1">
                                    <select
                                        id="pillow_type"
                                        name="pillow_type"
                                        value={travelForm.data.pillow_type}
                                        onChange={(e) => travelForm.setData('pillow_type', e.target.value)}
                                        className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-charcoal shadow-sm focus:outline-none focus:ring-1 focus:ring-brand-blue sm:text-sm transition-colors"
                                    >
                                        <option value="">No preference</option>
                                        <option value="soft">Soft</option>
                                        <option value="medium">Medium</option>
                                        <option value="firm">Firm</option>
                                        <option value="memory-foam">Memory Foam</option>
                                    </select>
                                    <InputError message={getError(travelForm, 'pillow_type')} className="mt-2" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="dietary_preferences" value="Dietary Preferences" />
                                <div className="mt-1">
                                    <input
                                        type="text"
                                        id="dietary_preferences"
                                        name="dietary_preferences"
                                        value={travelForm.data.dietary_preferences}
                                        className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-charcoal shadow-sm focus:outline-none focus:ring-1 focus:ring-brand-blue sm:text-sm transition-colors"
                                        placeholder="e.g., Vegetarian, Vegan, Gluten-free"
                                        onChange={(e) => travelForm.setData('dietary_preferences', e.target.value)}
                                    />
                                    <InputError message={getError(travelForm, 'dietary_preferences')} className="mt-2" />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="flex items-start cursor-pointer group">
                                    <div className="flex items-center h-6">
                                        <input
                                            type="checkbox"
                                            name="loyalty_program"
                                            checked={travelForm.data.loyalty_program}
                                            onChange={(e) => travelForm.setData('loyalty_program', e.target.checked)}
                                            className="w-4 h-4 rounded border-gray-300 text-brand-blue shadow-sm focus:ring-brand-blue transition-colors"
                                        />
                                    </div>
                                    <div className="ms-3">
                                        <p className="text-sm font-medium text-charcoal group-hover:text-brand-blue transition-colors">Loyalty Program</p>
                                        <p className="text-xs text-muted">Share preferences to earn and redeem points</p>
                                    </div>
                                </label>

                                <label className="flex items-start cursor-pointer group">
                                    <div className="flex items-center h-6">
                                        <input
                                            type="checkbox"
                                            name="extra_beds"
                                            checked={travelForm.data.extra_beds}
                                            onChange={(e) => travelForm.setData('extra_beds', e.target.checked)}
                                            className="w-4 h-4 rounded border-gray-300 text-brand-blue shadow-sm focus:ring-brand-blue transition-colors"
                                        />
                                    </div>
                                    <div className="ms-3">
                                        <p className="text-sm font-medium text-charcoal group-hover:text-brand-blue transition-colors">Extra Beds</p>
                                        <p className="text-xs text-muted">Pre-arrange extra beds for family or group stays</p>
                                    </div>
                                </label>

                                <label className="flex items-start cursor-pointer group">
                                    <div className="flex items-center h-6">
                                        <input
                                            type="checkbox"
                                            name="airport_transfer"
                                            checked={travelForm.data.airport_transfer}
                                            onChange={(e) => travelForm.setData('airport_transfer', e.target.checked)}
                                            className="w-4 h-4 rounded border-gray-300 text-brand-blue shadow-sm focus:ring-brand-blue transition-colors"
                                        />
                                    </div>
                                    <div className="ms-3">
                                        <p className="text-sm font-medium text-charcoal group-hover:text-brand-blue transition-colors">Airport Transfer</p>
                                        <p className="text-xs text-muted">Arrange airport pickup and drop-off service</p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <PrimaryButton
                                type="submit"
                                disabled={travelForm.processing}
                                className="py-2.5 px-6 text-sm tracking-wide"
                            >
                                {travelForm.processing ? 'Saving...' : 'Save Preferences'}
                            </PrimaryButton>
                        </div>
                    </div>
                </form>
            </div>
        </UserDashboardLayout>
    );
}