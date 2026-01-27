import { isCookieAllowed } from '$lib/stores/cookieStore';

// Google Analytics
export function initializeGoogleAnalytics(measurementId: string) {
	if (!isCookieAllowed('analytics')) return;

	// Cargar Google Analytics solo si el usuario ha dado consentimiento
	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
	document.head.appendChild(script);

	// Inicializar gtag
	(globalThis as any).gtag = function() {
		(globalThis as any).dataLayer = (globalThis as any).dataLayer || [];
		(globalThis as any).dataLayer.push(arguments);
	};

	(globalThis as any).gtag('js', new Date());
	(globalThis as any).gtag('config', measurementId, {
		anonymize_ip: true,
		cookie_flags: 'SameSite=None;Secure'
	});
}

// Meta Pixel
export function initializeMetaPixel(pixelId: string) {
	if (!isCookieAllowed('marketing')) return;

	const script = document.createElement('script');
	script.innerHTML = `
		!function(f,b,e,v,n,t,s)
		{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
		n.callMethod.apply(n,arguments):n.queue.push(arguments)};
		if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
		n.queue=[];t=b.createElement(e);t.async=!0;
		t.src=v;s=b.getElementsByTagName(e)[0];
		s.parentNode.insertBefore(t,s)}(window, document,'script',
		'https://connect.facebook.net/en_US/fbevents.js');
		fbq('init', '${pixelId}');
		fbq('track', 'PageView');
	`;
	document.head.appendChild(script);

	// Crear noscript para fallback
	const noscript = document.createElement('noscript');
	noscript.innerHTML = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1"/>`;
	document.body.appendChild(noscript);
}

// Hotjar
export function initializeHotjar(hotjarId: number, hotjarVersion: number) {
	if (!isCookieAllowed('analytics')) return;

	const script = document.createElement('script');
	script.innerHTML = `
		(function(h,o,t,j,a,r){
			h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
			h._hjSettings={hjid:${hotjarId},hjsv:${hotjarVersion}};
			a=o.getElementsByTagName('head')[0];
			r=o.createElement('script');r.async=1;
			r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
			a.appendChild(r);
		})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
	`;
	document.head.appendChild(script);
}

// Función para trackear eventos personalizados
export function trackEvent(eventName: string, parameters?: Record<string, any>) {
	if (!isCookieAllowed('analytics')) return;

	if ((globalThis as any).gtag) {
		(globalThis as any).gtag('event', eventName, parameters);
	}

	if ((globalThis as any).fbq && isCookieAllowed('marketing')) {
		(globalThis as any).fbq('trackCustom', eventName, parameters);
	}
}

// Función para trackear página vista
export function trackPageView(path: string) {
	if (!isCookieAllowed('analytics')) return;

	if ((globalThis as any).gtag) {
		(globalThis as any).gtag('config', 'GA_MEASUREMENT_ID', {
			page_path: path
		});
	}

	if ((globalThis as any).fbq && isCookieAllowed('marketing')) {
		(globalThis as any).fbq('track', 'PageView');
	}
}
