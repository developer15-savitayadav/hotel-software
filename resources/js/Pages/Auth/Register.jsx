import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import AuthLayout from '@/Layouts/AuthLayout';
import Checkbox from '@/Components/Checkbox';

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
    { code: 'HK', name: 'Hong Kong' },
    { code: 'KR', name: 'South Korea' },
    { code: 'NZ', name: 'New Zealand' },
    { code: 'AE', name: 'United Arab Emirates' },
    { code: 'CH', name: 'Switzerland' },
];

function getPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { level: 'weak', color: '#EA4335', width: '25%' };
    if (score <= 4) return { level: 'fair', color: '#FBBC05', width: '50%' };
    if (score <= 5) return { level: 'good', color: '#8AB661', width: '75%' };
    return { level: 'strong', color: '#34A853', width: '100%' };
}

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [touched, setTouched] = useState({});

    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        country: '',
        password: '',
        password_confirmation: '',
        terms: false,
        newsletter: false,
    });

    const passwordStrength = getPasswordStrength(data.password);

    const passwordRules = {
        minLength: data.password.length >= 8,
        uppercase: /[A-Z]/.test(data.password),
        lowercase: /[a-z]/.test(data.password),
        number: /[0-9]/.test(data.password),
        special: /[^A-Za-z0-9]/.test(data.password),
    };

    const allRulesMet = Object.values(passwordRules).every(Boolean);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setData(name, type === 'checkbox' ? checked : value);
        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const submit = (e) => {
        e.preventDefault();
        setTouched({
            first_name: true,
            last_name: true,
            email: true,
            phone: true,
            country: true,
            password: true,
            password_confirmation: true,
            terms: true,
        });

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout title="Create Account">
            <Head title="Create Account" />

            {(errors.first_name || errors.last_name || errors.email || errors.phone || errors.country || errors.password || errors.password_confirmation || errors.terms) && (
                <div className="mb-4 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 animate-fade-in">
                    {errors.first_name && <p>{errors.first_name}</p>}
                    {errors.last_name && <p>{errors.last_name}</p>}
                    {errors.email && <p>{errors.email}</p>}
                    {errors.phone && <p>{errors.phone}</p>}
                    {errors.country && <p>{errors.country}</p>}
                    {errors.password && <p>{errors.password}</p>}
                    {errors.password_confirmation && <p>{errors.password_confirmation}</p>}
                    {errors.terms && <p>{errors.terms}</p>}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <InputLabel htmlFor="first_name" value="First Name" />
                        <div className="mt-1">
                            <TextInput
                                id="first_name"
                                type="text"
                                name="first_name"
                                value={data.first_name}
                                className={`block w-full ${touched.first_name && errors.first_name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                                autoComplete="given-name"
                                isFocused={true}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            <InputError message={touched.first_name && errors.first_name} className="mt-2" />
                        </div>
                    </div>

                    <div>
                        <InputLabel htmlFor="last_name" value="Last Name" />
                        <div className="mt-1">
                            <TextInput
                                id="last_name"
                                type="text"
                                name="last_name"
                                value={data.last_name}
                                className={`block w-full ${touched.last_name && errors.last_name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                                autoComplete="family-name"
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            <InputError message={touched.last_name && errors.last_name} className="mt-2" />
                        </div>
                    </div>
                </div>

                <div>
                    <InputLabel htmlFor="email" value="Email Address" />
                    <div className="mt-1">
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className={`block w-full ${touched.email && errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                            autoComplete="email"
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        <InputError message={touched.email && errors.email} className="mt-2" />
                    </div>
                </div>

                <div>
                    <InputLabel htmlFor="phone" value="Phone Number" />
                    <div className="mt-1">
                        <TextInput
                            id="phone"
                            type="tel"
                            name="phone"
                            value={data.phone}
                            className={`block w-full ${touched.phone && errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                            autoComplete="tel"
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        <InputError message={touched.phone && errors.phone} className="mt-2" />
                    </div>
                </div>

                <div>
                    <InputLabel htmlFor="country" value="Country" />
                    <div className="mt-1">
                        <select
                            id="country"
                            name="country"
                            value={data.country}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`block w-full rounded-lg border px-3 py-2 text-sm text-charcoal shadow-sm focus:outline-none focus:ring-1 focus:ring-brand-blue sm:text-sm transition-colors ${touched.country && errors.country ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-brand-blue'}`}
                        >
                            <option value="">Select your country</option>
                            {countries.map((country) => (
                                <option key={country.code} value={country.code}>
                                    {country.name}
                                </option>
                            ))}
                        </select>
                        <InputError message={touched.country && errors.country} className="mt-2" />
                    </div>
                </div>

                <div>
                    <InputLabel htmlFor="password" value="Password" />
                    <div className="mt-1 relative">
                        <TextInput
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            className="block w-full pr-10"
                            autoComplete="new-password"
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        <button
                            type="button"
                            tabIndex={-1}
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-muted hover:text-charcoal transition-colors"
                        >
                            {showPassword ? (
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

                    {data.password && (
                        <div className="mt-2 animate-fade-in">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-medium text-muted">Password Strength</span>
                                <span
                                    className="text-xs font-semibold"
                                    style={{ color: passwordStrength.color }}
                                >
                                    {passwordStrength.level}
                                </span>
                            </div>
                            <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-300 ease-out"
                                    style={{
                                        width: passwordStrength.width,
                                        backgroundColor: passwordStrength.color,
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    {data.password && (
                        <div className="mt-2 space-y-1 animate-fade-in">
                            <p className="text-xs font-medium text-muted mb-1">Password must include:</p>
                            {[
                                { key: 'minLength', label: 'At least 8 characters' },
                                { key: 'uppercase', label: 'One uppercase letter' },
                                { key: 'lowercase', label: 'One lowercase letter' },
                                { key: 'number', label: 'One number' },
                                { key: 'special', label: 'One special character' },
                            ].map((rule) => (
                                <label key={rule.key} className="flex items-center gap-2 text-xs cursor-pointer select-none">
                                    <span
                                        className={`inline-flex items-center justify-center w-4 h-4 rounded-full border transition-colors ${passwordRules[rule.key] ? 'bg-success border-success text-white' : 'border-gray-300'}`}
                                    >
                                        {passwordRules[rule.key] && (
                                            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </span>
                                    <span className={passwordRules[rule.key] ? 'text-muted line-through' : 'text-muted'}>
                                        {rule.label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    )}

                    <InputError message={touched.password && errors.password} className="mt-2" />
                </div>

                <div>
                    <InputLabel htmlFor="password_confirmation" value="Confirm Password" />
                    <div className="mt-1 relative">
                        <TextInput
                            id="password_confirmation"
                            type={showConfirmPassword ? 'text' : 'password'}
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="block w-full pr-10"
                            autoComplete="new-password"
                            onChange={handleChange}
                            onBlur={handleBlur}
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
                    <InputError message={touched.password_confirmation && errors.password_confirmation} className="mt-2" />
                </div>

                <div className="space-y-3">
                    <label className="flex items-start cursor-pointer group">
                        <input
                            type="checkbox"
                            name="terms"
                            checked={data.terms}
                            onChange={handleChange}
                            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-brand-blue shadow-sm focus:ring-brand-blue transition-colors"
                        />
                        <span className="ms-2 text-sm text-muted group-hover:text-charcoal transition-colors select-none leading-relaxed">
                            I agree to the{' '}
                            <Link href={route('public.terms')} className="font-medium text-brand-blue hover:text-accent-blue underline underline-offset-2">
                                Terms of Service
                            </Link>{' '}
                            and{' '}
                            <Link href={route('public.privacy')} className="font-medium text-brand-blue hover:text-accent-blue underline underline-offset-2">
                                Privacy Policy
                            </Link>
                        </span>
                    </label>
                    <InputError message={touched.terms && errors.terms} className="mt-1" />

                    <label className="flex items-start cursor-pointer group">
                        <input
                            type="checkbox"
                            name="newsletter"
                            checked={data.newsletter}
                            onChange={handleChange}
                            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-brand-blue shadow-sm focus:ring-brand-blue transition-colors"
                        />
                        <span className="ms-2 text-sm text-muted group-hover:text-charcoal transition-colors select-none">
                            Subscribe to our newsletter for exclusive offers and updates
                        </span>
                    </label>
                </div>

                <PrimaryButton
                    type="submit"
                    disabled={processing}
                    className="w-full justify-center py-3 text-sm tracking-wide"
                >
                    {processing && (
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                    )}
                    {processing ? 'Creating Account...' : 'Create Account'}
                </PrimaryButton>
            </form>

            <p className="mt-6 text-center text-sm text-muted">
                Already have an account?{' '}
                <Link href={route('login')} className="font-medium text-brand-blue hover:text-accent-blue transition-colors">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
}