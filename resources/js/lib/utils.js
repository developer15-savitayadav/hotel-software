import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    }).format(amount);
}

export function formatDate(date) {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

export function formatDateTime(date) {
    if (!date) return '';
    return new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function getStatusBadgeClass(status) {
    const classes = {
        active: 'success',
        inactive: 'danger',
        maintenance: 'warning',
        pending: 'warning',
        confirmed: 'info',
        'checked-in': 'success',
        'checked-out': 'info',
        cancelled: 'danger',
        available: 'success',
        occupied: 'warning',
        reserved: 'info',
        clean: 'success',
        dirty: 'danger',
        'out-of-service': 'danger',
    };
    return classes[status?.toLowerCase()] || 'info';
}
