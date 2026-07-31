import { cn } from '@/lib/utils';

export default function Label({ className, children, required, ...props }) {
    return (
        <label className={cn('block text-sm font-medium text-gray-700 mb-1', className)} {...props}>
            {children}
            {required && <span className="text-red-500 ml-1">*</span>}
        </label>
    );
}
