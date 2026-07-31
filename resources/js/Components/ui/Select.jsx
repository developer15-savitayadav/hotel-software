import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Select = forwardRef(({ className, error, children, ...props }, ref) => {
    return (
        <div className="w-full">
            <select
                className={cn(
                    'block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
                    error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
                    className
                )}
                ref={ref}
                {...props}
            >
                {children}
            </select>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
});

Select.displayName = 'Select';
export default Select;
