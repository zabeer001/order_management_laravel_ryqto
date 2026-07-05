import { router } from '@inertiajs/react';
import { getAccessToken } from '../apiClient';

const VISITOR_KEY = 'tapedb_analytics_visitor_id';
const SESSION_KEY = 'tapedb_analytics_session';
const PUBLIC_IP_KEY = 'tapedb_analytics_public_ip';
const SESSION_TTL_MS = 30 * 60 * 1000;
const HEARTBEAT_MS = 15000;
const PUBLIC_IP_TTL_MS = 24 * 60 * 60 * 1000;
const PUBLIC_IP_LOOKUP_URL = import.meta.env.VITE_PUBLIC_IP_LOOKUP_URL || '';

let initialized = false;
let currentPath = '';
let activeSince = Date.now();
let heartbeatTimer = null;
let publicIpPromise = null;

function randomId(prefix) {
    const bytes = new Uint8Array(16);
    window.crypto?.getRandomValues(bytes);
    const value = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

    return `${prefix}_${value || Math.random().toString(36).slice(2)}`;
}

function getVisitorId() {
    const existing = localStorage.getItem(VISITOR_KEY);

    if (existing) {
        return existing;
    }

    const visitorId = randomId('visitor');
    localStorage.setItem(VISITOR_KEY, visitorId);

    return visitorId;
}

function getSessionId() {
    const now = Date.now();
    const existing = localStorage.getItem(SESSION_KEY);

    if (existing) {
        try {
            const parsed = JSON.parse(existing);

            if (parsed?.id && now - Number(parsed.updated_at || 0) < SESSION_TTL_MS) {
                localStorage.setItem(SESSION_KEY, JSON.stringify({ id: parsed.id, updated_at: now }));
                return parsed.id;
            }
        } catch {
            localStorage.removeItem(SESSION_KEY);
        }
    }

    const sessionId = randomId('session');
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: sessionId, updated_at: now }));

    return sessionId;
}

export function getAnalyticsIdentity() {
    return {
        analytics_visitor_id: getVisitorId(),
        analytics_session_id: getSessionId(),
    };
}

function currentUrlPath() {
    return `${window.location.pathname}${window.location.search || ''}`;
}

function utmParams() {
    const params = new URLSearchParams(window.location.search);

    return {
        utm_source: params.get('utm_source') || undefined,
        utm_medium: params.get('utm_medium') || undefined,
        utm_campaign: params.get('utm_campaign') || undefined,
    };
}

function cachedPublicIp() {
    const existing = localStorage.getItem(PUBLIC_IP_KEY);

    if (!existing) {
        return null;
    }

    try {
        const parsed = JSON.parse(existing);

        if (parsed?.ip && Date.now() - Number(parsed.updated_at || 0) < PUBLIC_IP_TTL_MS) {
            return parsed.ip;
        }
    } catch {
        localStorage.removeItem(PUBLIC_IP_KEY);
    }

    return null;
}

async function loadPublicIp() {
    const cached = cachedPublicIp();

    if (cached || publicIpPromise || !PUBLIC_IP_LOOKUP_URL) {
        return cached;
    }

    publicIpPromise = fetch(PUBLIC_IP_LOOKUP_URL)
        .then(async (response) => {
            if (!response.ok) {
                return null;
            }

            const contentType = response.headers.get('content-type') || '';
            const payload = contentType.includes('application/json') ? await response.json() : await response.text();
            const ip = typeof payload === 'string' ? payload.trim() : payload?.ip;

            if (ip) {
                localStorage.setItem(PUBLIC_IP_KEY, JSON.stringify({ ip, updated_at: Date.now() }));
            }

            return ip || null;
        })
        .catch(() => null)
        .finally(() => {
            publicIpPromise = null;
        });

    return publicIpPromise;
}

function buildPayload(event, durationSeconds = 0) {
    return {
        event,
        visitor_id: getVisitorId(),
        session_id: getSessionId(),
        path: currentUrlPath(),
        title: document.title,
        referrer: document.referrer || undefined,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        duration_seconds: durationSeconds,
        client_ip: cachedPublicIp() || undefined,
        ...utmParams(),
    };
}

function sendAnalytics(event, durationSeconds = 0, keepalive = false) {
    const token = getAccessToken();

    fetch('/api/analytics/events', {
        method: 'POST',
        keepalive,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(buildPayload(event, durationSeconds)),
    }).catch(() => {});
}

function flushTime(keepalive = false) {
    if (!currentPath || (!keepalive && document.visibilityState === 'hidden')) {
        return;
    }

    const now = Date.now();
    const durationSeconds = Math.max(0, Math.min(3600, Math.round((now - activeSince) / 1000)));

    if (durationSeconds > 0) {
        sendAnalytics('heartbeat', durationSeconds, keepalive);
        activeSince = now;
    }
}

function trackPageView() {
    const nextPath = currentUrlPath();

    if (currentPath && currentPath !== nextPath) {
        flushTime();
    }

    currentPath = nextPath;
    activeSince = Date.now();
    sendAnalytics('pageview');
}

function handleVisibilityChange() {
    if (document.visibilityState === 'hidden') {
        flushTime(true);
        return;
    }

    activeSince = Date.now();
}

export function initializeSiteAnalytics() {
    if (initialized || typeof window === 'undefined') {
        return;
    }

    initialized = true;
    loadPublicIp().then(() => {
        if (currentPath) {
            sendAnalytics('heartbeat');
        }
    });
    trackPageView();

    router.on('success', () => {
        window.setTimeout(trackPageView, 0);
    });

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', () => flushTime(true));

    heartbeatTimer = window.setInterval(() => flushTime(), HEARTBEAT_MS);
}

export function stopSiteAnalytics() {
    if (heartbeatTimer) {
        window.clearInterval(heartbeatTimer);
        heartbeatTimer = null;
    }
}
