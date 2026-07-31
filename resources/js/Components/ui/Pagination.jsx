import { router } from '@inertiajs/react';
import { cn } from '@/lib/utils';

export default function Pagination({ links, onPageChange }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="flex items-center justify-center sm:justify-between">
            <div className="flex items-center gap-1">
                {links.map((link, index) => {
                    const label = link.label
                        .replace('&laquo;', '')
                        .replace('&raquo;', '')
                        .replace('Previous', '‹')
                        .replace('Next', '›')
                        .trim() || link.label;

                    const isMobileHidden = index > 0 && index < links.length - 1 && links.length > 5;

                    return (
                        <button
                            key={index}
                            onClick={() => {
                                if (link.url) {
                                    if (onPageChange) {
                                        onPageChange(link.url);
                                    } else {
                                        router.get(link.url);
                                    }
                                }
                            }}
                            disabled={!link.url}
                            aria-current={link.active ? 'page' : undefined}
                            aria-label={link.label.replace(/<[^>]*>/g, '').trim() || `Page ${index + 1}`}
                            className={cn(
                                'inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                link.active
                                    ? 'bg-primary text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300',
                                !link.url && 'opacity-50 cursor-not-allowed',
                                isMobileHidden && 'hidden sm:inline-flex'
                            )}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                })}
            </div>
        </nav>
    );
}
