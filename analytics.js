/* Google Analytics (GA4) initialization.
   Kept in an external, same-origin file on purpose so the site's
   Content-Security-Policy does NOT need 'unsafe-inline' in script-src.
   The gtag.js loader itself is added per page via a <script async src>. */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag("js", new Date());
gtag("config", "G-07TFSY6VMT");
