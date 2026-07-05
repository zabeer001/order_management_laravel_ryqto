export function formatDateTime(value) {
    if (!value) {
        return '';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return '';
    }

    return date.toLocaleString();
}

export function sentimentClassName(sentiment) {
    if (sentiment === 'good') {
        return 'badge badge-success badge-outline';
    }

    if (sentiment === 'bad') {
        return 'badge badge-error badge-outline';
    }

    return 'badge badge-ghost';
}

export function getErrorMessage(error, fallbackMessage) {
    const firstValidationError = Object.values(error?.payload?.errors || {})[0];

    if (Array.isArray(firstValidationError) && firstValidationError[0]) {
        return firstValidationError[0];
    }

    return error?.message || fallbackMessage;
}
