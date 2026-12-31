// Analytics et Clarity ne sont chargés qu'après accord explicite du visiteur.
const STORAGE_KEY = 'portfolio-consent';
const GA_ID = 'G-VF58WDFHTB';
const CLARITY_ID = 'v66ec09a4v';

let loaded = false;

const addScript = (src) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
};

const loadTrackers = () => {
    if (loaded) return;
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

    window.clarity = window.clarity || function clarity() {
        (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
};

const clearTrackingCookies = () => {
    const host = window.location.hostname;
    document.cookie.split(';').forEach((cookie) => {
        const name = cookie.split('=')[0].trim();
        if (!/^(_ga|_clck|_clsk)/.test(name)) return;
        ['', `; domain=${host}`, `; domain=.${host}`].forEach((domain) => {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        });
    });
};

export const getConsent = () => localStorage.getItem(STORAGE_KEY);

export const applyStoredConsent = () => {
    if (getConsent() === 'granted') loadTrackers();
};

export const saveConsent = (granted) => {
    localStorage.setItem(STORAGE_KEY, granted ? 'granted' : 'denied');
    if (granted) {
        loadTrackers();
        return;
    }
    clearTrackingCookies();
    // Les scripts déjà exécutés ne peuvent être arrêtés que par un rechargement.
    if (loaded) window.location.reload();
};
