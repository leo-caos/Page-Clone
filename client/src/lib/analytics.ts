declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
    _fbq: any;
  }
}

const GA_ID = 'G-PKLSPLG01L';
const FB_PIXEL_ID = '1160128632546332';

let analyticsLoaded = false;

export function loadAnalytics() {
  if (analyticsLoaded) return;
  
  const consent = localStorage.getItem('cookie_consent');
  if (!consent) return;
  
  const parsed = JSON.parse(consent);
  if (!parsed.analytics && !parsed.marketing) return;

  if (parsed.analytics) {
    loadGoogleAnalytics();
  }
  
  if (parsed.marketing) {
    loadMetaPixel();
  }
  
  analyticsLoaded = true;
}

function loadGoogleAnalytics() {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function(...args: any[]) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}

function loadMetaPixel() {
  (function(f: any, b: Document, e: string, v: string) {
    let n: any, t: HTMLScriptElement, s: Element | null;
    if (f.fbq) return;
    n = f.fbq = function(...args: any[]) {
      n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e) as HTMLScriptElement;
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    if (s && s.parentNode) {
      s.parentNode.insertBefore(t, s);
    }
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  
  window.fbq('init', FB_PIXEL_ID);
  window.fbq('track', 'PageView');
}

export function trackEvent(eventName: string, params?: Record<string, any>) {
  if (window.gtag) {
    window.gtag('event', eventName, params);
  }
  if (window.fbq) {
    window.fbq('track', eventName, params);
  }
}

export function trackLead(contentName: string) {
  if (window.gtag) {
    window.gtag('event', 'generate_lead', {
      event_category: 'engagement',
      event_label: contentName,
    });
  }
  if (window.fbq) {
    window.fbq('track', 'Lead', { content_name: contentName });
  }
}
