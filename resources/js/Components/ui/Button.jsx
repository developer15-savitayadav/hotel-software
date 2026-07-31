import { cn } from '@/lib/utils';

const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark shadow-sm',
    secondary: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 shadow-sm',
    danger: 'bg-red-600 text-white hover:bg-red-500 shadow-sm',
    warning: 'bg-amber-500 text-white hover:bg-amber-600 shadow-sm',
    success: 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm',
    ghost: 'text-gray-700 hover:bg-gray-100',
    link: 'text-primary underline-offset-4 hover:underline',
};

const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-9 px-4 text-sm',
    lg: 'h-10 px-6 text-sm',
    icon: 'h-9 w-9',
};

export default function Button({ variant = 'primary', size = 'md', className, children, ...props }) {
    return (
        <button
            className={cn(
                'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
