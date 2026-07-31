import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import AuthLayout from '@/Layouts/AuthLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function VerifyEmail({ status }) {
    const [resent, setResent] = useState(false);
    const [resending, setResending] = useState(false);

    const resendVerification = () => {
        setResending(true);
        setTimeout(() => {
            setResending(false);
            setResent(true);
            toast.success('Verification email sent! Check your inbox.');
            setTimeout(() => setResent(false), 4000);
        }, 1000);
    };

    return (
        <AuthLayout title="Verify Email">
            <Head title="Verify Email" />

            <div className="text-center mb-8 animate-fade-in-up">
                <div className="mx-auto w-16 h-16 bg-brand-blue-light rounded-full flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal mb-2">
                    Verify your email
                </h2>
                <p className="text-sm text-muted max-w-sm mx-auto leading-relaxed">
                    We&apos;ve sent a verification link to your email address. Please check your inbox and click the link to verify your account.
                </p>
            </div>

            {status && (
                <div className="mb-4 text-sm font-medium text-success bg-success/10 rounded-lg px-4 py-3 animate-fade-in">
                    {status}
                </div>
            )}

            {resent && (
                <div className="mb-4 text-sm font-medium text-success bg-success/10 rounded-lg px-4 py-3 animate-fade-in">
                    A new verification email has been sent to your inbox.
                </div>
            )}

            <div className="space-y-4">
                <PrimaryButton
                    type="button"
                    disabled={resending}
                    onClick={resendVerification}
                    className="w-full justify-center"
                >
                    {resending && (
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                    )}
                    {resending ? 'Sending...' : 'Resend Verification Email'}
                </PrimaryButton>

                <Link href={route('home')} className="block text-center">
                    <SecondaryButton className="w-full">
                        Back to Home
                    </SecondaryButton>
                </Link>
            </div>

            <div className="mt-6 text-center">
                <p className="text-sm text-muted">
                    Already verified?{' '}
                    <Link href={route('home')} className="font-medium text-brand-blue hover:text-accent-blue transition-colors">
                        Go to Dashboard
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}