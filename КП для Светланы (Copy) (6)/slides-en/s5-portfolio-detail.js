/* ═══════════════ SLIDE 5 — PORTFOLIO DETAIL (hero case) ═══════════════ */
document.getElementById('s5').innerHTML = `
<div class="slide full" style="padding:0; display:grid; grid-template-columns: 1.05fr 0.95fr;">

  <!-- LEFT: Hero image placeholder -->
  <div style="position:relative; overflow:hidden; background:linear-gradient(180deg, #15366A 0%, #1E4A8C 100%);">
    <!-- Window grid pattern -->
    <svg viewBox="0 0 100 140" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; opacity:0.12;" aria-hidden="true">
      <defs><pattern id="wg5" x="0" y="0" width="20" height="28" patternUnits="userSpaceOnUse">
        <rect x="1" y="1" width="18" height="26" fill="none" stroke="#fff" stroke-width="0.3"/>
        <line x1="10" y1="1" x2="10" y2="27" stroke="#fff" stroke-width="0.2"/>
        <line x1="1" y1="14" x2="19" y2="14" stroke="#fff" stroke-width="0.2"/>
      </pattern></defs>
      <rect width="100" height="140" fill="url(#wg5)"/>
    </svg>

    <div class="placeholder-label" style="color:#fff; opacity:0.35;">
      <div>
        <div style="font-size:13px;">HERO PHOTO</div>
        <div style="font-size:11px; opacity:0.7; margin-top:4px;">фасад объекта</div>
      </div>
    </div>

    <!-- Floating case card (top-right) -->
    <div style="position:absolute; top:56px; left:56px; background:rgba(255,255,255,0.96); backdrop-filter:blur(12px); border-radius:20px; padding:24px 28px; max-width:380px; box-shadow:0 20px 50px rgba(0,0,0,0.25);">
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
        <span style="width:10px; height:10px; background:#C9A961; border-radius:100px;"></span>
        <span style="font-size:12px; letter-spacing:0.22em; color:#1E4A8C; font-weight:700;">CASE STUDY · 2025</span>
      </div>
      <div style="font-family:Manrope; font-weight:800; font-size:26px; color:#1E4A8C; line-height:1.15; margin-bottom:10px;">
        Premium Hotel Palm Jumeirah
      </div>
      <div style="font-size:14px; color:#5A6B82; line-height:1.5;">
        Full restoration of windows and&nbsp;balcony doors across the&nbsp;room inventory — with rooms kept in&nbsp;service throughout.
      </div>
    </div>

    <!-- Bottom meta strip -->
    <div style="position:absolute; left:0; right:0; bottom:0; background:linear-gradient(180deg, transparent 0%, rgba(10,22,40,0.85) 100%); padding:64px 56px 44px; color:#fff;">
      <div style="display:flex; gap:48px;">
        <div>
          <div style="font-size:12px; letter-spacing:0.2em; opacity:0.7; text-transform:uppercase; margin-bottom:8px;">Scope</div>
          <div style="font-family:Manrope; font-weight:800; font-size:34px;">320 windows</div>
        </div>
        <div>
          <div style="font-size:12px; letter-spacing:0.2em; opacity:0.7; text-transform:uppercase; margin-bottom:8px;">Timeline</div>
          <div style="font-family:Manrope; font-weight:800; font-size:34px;">28 days</div>
        </div>
        <div>
          <div style="font-size:12px; letter-spacing:0.2em; opacity:0.7; text-transform:uppercase; margin-bottom:8px;">Team</div>
          <div style="font-family:Manrope; font-weight:800; font-size:34px;">8 craftsmen</div>
        </div>
      </div>
    </div>
  </div>

  <!-- RIGHT: Case details -->
  <div style="padding:88px 72px 88px; display:flex; flex-direction:column; background:#fff;">
    <div class="flex items-end justify-between" style="margin-bottom:48px;">
      <div>
        <div class="eyebrow" style="margin-bottom:16px;">How it went</div>
        <h2 class="h2" style="font-size:48px; line-height:1.08;">Case·<br>in&nbsp;full detail</h2>
      </div>
      <div style="text-align:right;">
        <div style="font-size:14px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Slide 05</div>
        <div style="font-family:Manrope; font-weight:800; font-size:28px; color:#1E4A8C;">Case</div>
      </div>
    </div>

    <!-- Address line -->
    <div style="display:flex; align-items:center; gap:12px; padding:16px 20px; background:#F4F8FC; border-radius:14px; margin-bottom:32px;">
      <span style="width:22px; height:22px; color:#C9A961;" data-icon="pin"></span>
      <div style="font-size:15px; color:#1E4A8C; font-weight:600;">Palm Jumeirah, Crescent Road · Dubai, UAE</div>
    </div>

    <!-- Scope of work -->
    <div style="margin-bottom:32px;">
      <div class="eyebrow eyebrow--navy" style="margin-bottom:16px;">Completed</div>
      <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:14px;">
        ${[
          'Window seal replacement across the&nbsp;entire room inventory',
          'Restoration фурнитуры Roto &amp; Maco — 640 единиц',
          'Adjustment and&nbsp;lubrication of tilt-and-turn mechanisms',
          'Replacement of 42 damaged glazing units',
          'Pleated mosquito net installation in&nbsp;rooms with&nbsp;balconies',
        ].map(line=>`
          <li style="display:flex; gap:14px; align-items:flex-start;">
            <span style="width:24px; height:24px; color:#C9A961; flex-shrink:0; margin-top:2px;" data-icon="check"></span>
            <span style="font-size:17px; color:#2A3B54; line-height:1.5;">${line}</span>
          </li>
        `).join('')}
      </ul>
    </div>

    <!-- Testimonial -->
    <div style="background:#F4F8FC; border-radius:24px; padding:32px; margin-top:auto; position:relative;">
      <span style="position:absolute; top:-8px; left:24px; width:36px; height:36px; color:#C9A961; background:#fff; border-radius:50%; padding:8px;" data-icon="quote"></span>
      <div style="font-size:18px; color:#2A3B54; line-height:1.55; font-style:italic; margin-bottom:20px; margin-top:6px;">
        «Team работала поэтапно, по&nbsp;10&nbsp;номеров в&nbsp;день. Мы не&nbsp;закрывали отель и&nbsp;не&nbsp;теряли выручку — это было главное условие, и&nbsp;они его выполнили.»
      </div>
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:40px; height:40px; border-radius:100px; background:linear-gradient(135deg, #1E4A8C, #15366A); display:grid; place-items:center; color:#fff; font-weight:700; font-size:14px;">AM</div>
        <div>
          <div style="font-weight:700; font-size:14px; color:#1E4A8C;">A. Martinez</div>
          <div style="font-size:12px; color:#5A6B82;">Chief Engineer, Premium Hotel</div>
        </div>
      </div>
    </div>
  </div>


</div>
`;
