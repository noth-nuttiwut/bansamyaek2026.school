/**
 * Dismissed informational notices are remembered in localStorage (ids only) and hidden with a CSS rule,
 * so the server-rendered markup never changes and hydration is unaffected. The inline script runs
 * before the notices are parsed, so a dismissed notice does not flash on later page loads.
 */
export const DISMISSED_KEY = 'dismissedAlerts';
export const MAX_DISMISSED = 50;

/** Inline script (no user input): adds a hiding rule for every dismissed id. */
export const hideDismissedScript = `(function(){try{var d=JSON.parse(localStorage.getItem("${DISMISSED_KEY}")||"[]");if(!Array.isArray(d)||!d.length)return;var s=document.createElement("style");s.textContent=d.map(function(i){return '[data-alert-id="'+String(i).replace(/[^\\w-]/g,"")+'"]'}).join(",")+"{display:none}";document.head.appendChild(s)}catch(e){}})()`;
