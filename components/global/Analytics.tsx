import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();

/*
 * Keeps bots out of Analytics. Runs before gtag's config, using Google's own
 * per-property opt-out flag, so the snippet itself stays in <head>.
 *
 * 1. Skipped: automated browsers, plus two fake desktop screen sizes. Up to
 *    22/12/2026, Windows at 1280x1200 made 919 sessions with 9 engaged, all of
 *    them direct. Anyone arriving from another site or a tagged link is counted
 *    whatever their screen size.
 * 2. Marked: `human_visit` fires once per session on the first real mouse, touch
 *    or key action. Bots with ordinary screen sizes still count as sessions, so
 *    use sessions with `human_visit` as the count of real visitors.
 */
const botGuard = (id: string) => `(function(){try{
var n=navigator,u=n.userAgent,z=screen.width+'x'+screen.height;
var r=document.referrer,ext=r&&new URL(r).host!==location.host;
var tagged=/[?&](utm_|gclid|fbclid|li_fat_id)/.test(location.search);
var auto=n.webdriver===true||/Headless|PhantomJS|Puppeteer|Playwright/i.test(u);
var fake=(/Windows/.test(u)&&z==='1280x1200')||(/Windows|X11/.test(u)&&z==='800x600');
if(auto||(fake&&!ext&&!tagged)){window['ga-disable-${id}']=true;return;}
var k='human_visit',ev=['pointermove','pointerdown','touchstart','wheel','keydown'];
if(sessionStorage.getItem(k))return;
function go(e){if(!e.isTrusted)return;ev.forEach(function(t){removeEventListener(t,go,true);});
try{sessionStorage.setItem(k,'1');}catch(_){}
gtag('event',k,{input:e.type});}
ev.forEach(function(t){addEventListener(t,go,{capture:true,passive:true});});
}catch(_){}})();`;

export default function Analytics() {
  if (!GA_ID) return null;

  return (
    <>
      {/*
        strategy="beforeInteractive" → Next injects these into the <head> of the
        initial server HTML. Google Search Console's "Google Analytics"
        verification requires the gtag snippet to live in <head>, and it gives
        more reliable tracking (runs before hydration). GA_ID is .trim()'d to
        guard against a stray newline in the env value.
      */}
      <Script
        id="ga-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="beforeInteractive"
      />
      <Script id="ga-init" strategy="beforeInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${botGuard(GA_ID)}gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
