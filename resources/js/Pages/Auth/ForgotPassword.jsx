import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthLayout from '@/Layouts/AuthLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function ForgotPassword({ status }) {
    const [touched, setTouched] = useState({});

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
    });

    const validateEmail = (email) => {
        if (!email) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Email is invalid';
        return null;
    };

    const handleChange = (e) => {
        setData('email', e.target.value);
        setTouched((prev) => ({ ...prev, email: true }));
    };

    const handleBlur = () => {
        setTouched((prev) => ({ ...prev, email: true }));
    };

    const submit = (e) => {
        e.preventDefault();
        setTouched({ email: true });

        const emailError = validateEmail(data.email);
        if (emailError) return;

        post(route('password.email'), {
            onFinish: () => reset('email'),
        });
    };

    return (
        <AuthLayout title="Forgot Password" glass>
            <Head title="Forgot Password" />

            {status && (
                <div className="mb-4 text-sm font-medium text-success bg-success/10 rounded-lg px-4 py-3 animate-fade-in">
                    {status}
                </div>
            )}

            <p className="mb-4 text-sm text-muted">
                Forgot your password? No problem. Just let us know your email address and we will email you a password reset link that will allow you to choose a new one.
            </p>

            {errors.email && (
                <div className="mb-4 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 animate-fade-in">
                    {errors.email}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <InputLabel htmlFor="email" value="Email Address" />
                    <div className="mt-1">
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className={`mt-1 block w-full ${touched.email && validateEmail(data.email) && !errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                            autoComplete="username"
                            isFocused={true}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        {touched.email && validateEmail(data.email) && !errors.email && (
                            <p className="mt-1 text-sm text-red-600 animate-fade-in">{validateEmail(data.email)}</p>
                        )}
                        <InputError message={errors.email} className="mt-2" />
                    </div>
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
                    {processing ? 'Sending...' : 'Send Reset Link'}
                </PrimaryButton>
            </form>

            <p className="mt-6 text-center text-sm text-muted">
                Remembered your password?{' '}
                <Link href={route('login')} className="font-medium text-brand-blue hover:text-accent-blue transition-colors">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
}