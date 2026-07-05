export function formatDate(value) {
    if (!value) {
        return '-';
    }

    return new Intl.DateTimeFormat('en', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
    }).format(new Date(value));
}

export function formatMoney(value, currency = 'BDT') {
    return new Intl.NumberFormat('en', {
        style: 'currency',
        currency,
        maximumFractionDigits: 2,
    }).format(Number(value || 0));
}

export function formatNumber(value) {
    return new Intl.NumberFormat('en', {
        maximumFractionDigits: 2,
    }).format(Number(value || 0));
}

export function titleize(value) {
    if (!value) {
        return '-';
    }

    return String(value)
        .replaceAll('_', ' ')
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function badgeClass(value) {
    const toneMap = {
        completed: 'badge-success',
        delivered: 'badge-success',
        paid: 'badge-success',
        confirmed: 'badge-info',
        processing: 'badge-warning',
        partial: 'badge-warning',
        unpaid: 'badge-warning',
        pending: 'badge-ghost',
        draft: 'badge-ghost',
        cancelled: 'badge-error',
    };

    return `badge ${toneMap[value] || 'badge-outline'} badge-outline whitespace-nowrap`;
}
