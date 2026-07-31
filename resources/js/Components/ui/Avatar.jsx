import { cn } from '@/lib/utils';

export default function Avatar({ src, alt = '', size = 'md', className, fallback }) {
    const sizeClasses = {
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
    };

    if (!src) {
        return (
            <div className={cn(
                'inline-flex items-center justify-center rounded-full bg-primary text-white font-medium',
                sizeClasses[size],
                className
            )}>
                {fallback || '?'}
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={cn('inline-block rounded-full object-cover', sizeClasses[size], className)}
        />
    );
}
