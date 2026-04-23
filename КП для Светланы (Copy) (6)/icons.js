/* Inline SVG icon library — stroke-based, line-weight 1.8, 48×48 viewBox.
   Usage: document.querySelector('.my-icon').innerHTML = ICONS.window;
   Or:    <span data-icon="window"></span>  (hydrated on DOMContentLoaded)
*/
window.ICONS = {
  /* Core — windows & tools */
  window: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="6" width="36" height="36" rx="2"/>
    <path d="M24 6v36M6 24h36"/>
  </svg>`,

  windowOpen: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="6" width="18" height="36" rx="1"/>
    <path d="M24 6l18 4v28l-18 4"/>
    <path d="M15 6v36M33 10v28"/>
  </svg>`,

  sliding: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="10" width="40" height="28" rx="1"/>
    <path d="M24 10v28"/>
    <path d="M16 14v20M32 14v20"/>
    <path d="M10 24h8M30 24h8" stroke-width="1.3" opacity="0.6"/>
  </svg>`,

  door: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M10 42V8a2 2 0 0 1 2-2h20l4 4v32"/>
    <path d="M8 42h32"/>
    <circle cx="31" cy="25" r="1.2" fill="currentColor"/>
  </svg>`,

  balcony: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="8" width="40" height="28" rx="1"/>
    <path d="M12 8v28M20 8v28M28 8v28M36 8v28"/>
    <path d="M2 36h44M10 40v4M24 40v4M38 40v4"/>
  </svg>`,

  villa: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 24L24 8l20 16"/>
    <path d="M8 22v20h32V22"/>
    <rect x="20" y="28" width="8" height="14"/>
    <rect x="12" y="26" width="5" height="5"/>
    <rect x="31" y="26" width="5" height="5"/>
  </svg>`,

  mesh: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
    <rect x="6" y="6" width="36" height="36" rx="2" stroke-width="1.8"/>
    <path d="M14 6v36M22 6v36M30 6v36M38 6v36M6 14h36M6 22h36M6 30h36M6 38h36" opacity="0.55"/>
  </svg>`,

  handle: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="10" y="18" width="14" height="12" rx="2"/>
    <path d="M24 24h14"/>
    <circle cx="38" cy="24" r="3"/>
    <path d="M17 18v-4M17 30v4"/>
  </svg>`,

  glass: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="8" y="6" width="32" height="36" rx="2"/>
    <path d="M14 12l20 24M14 30l12 12" opacity="0.5" stroke-width="1.2"/>
  </svg>`,

  /* Process & services */
  measure: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="18" width="40" height="12" rx="2"/>
    <path d="M10 18v5M16 18v7M22 18v5M28 18v7M34 18v5M40 18v7"/>
  </svg>`,

  doc: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M10 6h20l8 8v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/>
    <path d="M30 6v8h8"/>
    <path d="M14 22h20M14 28h20M14 34h14"/>
  </svg>`,

  pay: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="12" width="40" height="26" rx="2"/>
    <path d="M4 20h40"/>
    <path d="M10 30h6M20 30h10"/>
  </svg>`,

  install: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M32 6l10 10-4 4-10-10z"/>
    <path d="M28 14l-20 20 6 6 20-20"/>
    <path d="M6 42l4-1 1-4"/>
  </svg>`,

  check: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="24" r="18"/>
    <path d="M16 24l6 6 12-12"/>
  </svg>`,

  phone: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M10 8h8l4 10-5 3a22 22 0 0 0 10 10l3-5 10 4v8a4 4 0 0 1-4 4A32 32 0 0 1 6 12a4 4 0 0 1 4-4z"/>
  </svg>`,

  mail: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="10" width="40" height="28" rx="2"/>
    <path d="M4 12l20 14 20-14"/>
  </svg>`,

  pin: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 4c-8 0-14 6-14 14 0 11 14 26 14 26s14-15 14-26c0-8-6-14-14-14z"/>
    <circle cx="24" cy="18" r="5"/>
  </svg>`,

  /* Clients / segments */
  hotel: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 42V10l18-4 18 4v32"/>
    <path d="M2 42h44"/>
    <rect x="14" y="18" width="6" height="6"/>
    <rect x="28" y="18" width="6" height="6"/>
    <rect x="14" y="28" width="6" height="6"/>
    <rect x="28" y="28" width="6" height="6"/>
    <path d="M20 42v-6h8v6"/>
  </svg>`,

  restaurant: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 4v16a4 4 0 0 1-8 0V4M10 20v24"/>
    <path d="M34 4c-4 0-6 4-6 10s2 10 6 10v20"/>
  </svg>`,

  building: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 42V14l16-8 16 8v28"/>
    <path d="M4 42h40"/>
    <rect x="14" y="20" width="5" height="5"/>
    <rect x="29" y="20" width="5" height="5"/>
    <rect x="14" y="30" width="5" height="5"/>
    <rect x="29" y="30" width="5" height="5"/>
    <path d="M20 42v-7h8v7"/>
  </svg>`,

  /* Benefits */
  shield: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 4L8 10v12c0 11 7 18 16 22 9-4 16-11 16-22V10L24 4z"/>
    <path d="M17 24l5 5 10-10"/>
  </svg>`,

  clock: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="24" r="18"/>
    <path d="M24 12v12l8 5"/>
  </svg>`,

  factory: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 42V22l12 8V22l12 8V14l4-6h4l4 6v28"/>
    <path d="M4 42h40"/>
    <path d="M12 36h4M22 36h4M34 36h4"/>
  </svg>`,

  star: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z"/>
  </svg>`,

  award: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="18" r="12"/>
    <path d="M15 28l-4 14 13-6 13 6-4-14"/>
  </svg>`,

  team: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="18" cy="16" r="6"/>
    <circle cx="34" cy="18" r="5"/>
    <path d="M6 40c0-7 6-12 12-12s12 5 12 12"/>
    <path d="M30 40c0-5 4-9 9-9s9 4 9 9" opacity="0.6"/>
  </svg>`,

  europe: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="24" r="20"/>
    <path d="M24 4v40M4 24h40M24 4c7 6 7 34 0 40M24 4c-7 6-7 34 0 40" opacity="0.55"/>
  </svg>`,

  arrow: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 24h32M28 12l12 12-12 12"/>
  </svg>`,

  google: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M43.6 20.5H42V20H24v8h11.3c-1.7 4.7-6.2 8-11.3 8a12 12 0 1 1 0-24 12 12 0 0 1 8.5 3.5l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5z" fill="#FFC107"/>
    <path d="M5.3 14.7l6.6 4.8A12 12 0 0 1 24 12a12 12 0 0 1 8.5 3.5l5.7-5.7A20 20 0 0 0 5.3 14.7z" fill="#FF3D00"/>
    <path d="M24 44a20 20 0 0 0 13.4-5.2l-6.2-5.2A12 12 0 0 1 24 36c-5 0-9.5-3.3-11.2-7.9l-6.5 5A20 20 0 0 0 24 44z" fill="#4CAF50"/>
    <path d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.2 5.6l6.2 5.2C40.4 34.7 44 28.9 44 24c0-1.2-.1-2.4-.4-3.5z" fill="#1976D2"/>
  </svg>`,

  instagram: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="6" width="36" height="36" rx="10"/>
    <circle cx="24" cy="24" r="8"/>
    <circle cx="35" cy="13" r="1.5" fill="currentColor"/>
  </svg>`,

  whatsapp: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M42 24A18 18 0 1 1 10 36l-4 6 6-2A18 18 0 0 1 42 24z"/>
    <path d="M18 18c0 8 4 12 12 12l2-4-4-2-2 2c-2-1-4-3-5-5l2-2-2-4-3 3z"/>
  </svg>`,

  tiktok: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M30 6v22a8 8 0 1 1-8-8"/>
    <path d="M30 6a8 8 0 0 0 8 8"/>
  </svg>`,

  linkedin: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="6" width="36" height="36" rx="4"/>
    <rect x="13" y="20" width="5" height="16"/>
    <circle cx="15.5" cy="14" r="2"/>
    <path d="M24 36V20h5v3c1-2 3-3 6-3 5 0 7 3 7 8v8h-5v-7c0-3-1-4-3-4s-5 1-5 5v6h-5z" fill="currentColor" stroke="none"/>
  </svg>`,

  /* Misc */
  quote: `<svg viewBox="0 0 48 48" fill="currentColor">
    <path d="M14 10c-6 0-10 5-10 11s4 9 8 9c-1 5-5 7-8 8l1 2c8-2 14-8 14-19 0-6-2-11-5-11z"/>
    <path d="M34 10c-6 0-10 5-10 11s4 9 8 9c-1 5-5 7-8 8l1 2c8-2 14-8 14-19 0-6-2-11-5-11z"/>
  </svg>`,

  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>`,
};

// Auto-hydrate any [data-icon]
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-icon]').forEach(el => {
    const name = el.getAttribute('data-icon');
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });
});
// Also observe for later-added icons (deck slides may be injected after load)
new MutationObserver(muts => {
  muts.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.hasAttribute && n.hasAttribute('data-icon') && !n.innerHTML) {
      const name = n.getAttribute('data-icon');
      if (ICONS[name]) n.innerHTML = ICONS[name];
    }
    if (n.querySelectorAll) {
      n.querySelectorAll('[data-icon]').forEach(el => {
        if (!el.innerHTML) {
          const name = el.getAttribute('data-icon');
          if (ICONS[name]) el.innerHTML = ICONS[name];
        }
      });
    }
  }));
}).observe(document.documentElement, { childList: true, subtree: true });
