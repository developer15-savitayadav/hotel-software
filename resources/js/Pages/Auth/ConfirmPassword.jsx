import { Head, useForm } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors } = useForm({
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.confirm'));
    };

    return (
        <AuthLayout>
            <Head title="Confirm Password" />
            <div className="max-w-md mx-auto">
                <h2 className="font-display text-2xl font-bold text-charcoal mb-2">Confirm Password</h2>
                <p className="text-muted text-sm mb-6">
                    This is a secure area. Please confirm your password before continuing.
                </p>
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-1">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all"
                            autoComplete="current-password"
                        />
                        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-brand-blue text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-brand-blue/90 transition-all disabled:opacity-50"
                    >
                        {processing ? 'Confirming...' : 'Confirm'}
                    </button>
                </form>
            </div>
        </AuthLayout>
    );
}