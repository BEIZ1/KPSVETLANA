/* ═══════════════ SLIDE 1 — COVER ═══════════════ */
document.getElementById('s1').innerHTML = `
<div class="slide full" style="padding:80px 96px; display:flex; flex-direction:column;">

  <!-- Decorative window motif, top-right -->
  <svg viewBox="0 0 600 600" style="position:absolute; right:-120px; top:-80px; width:720px; opacity:0.04;" aria-hidden="true">
    <rect x="40" y="40" width="520" height="520" rx="8" fill="none" stroke="#1E4A8C" stroke-width="3"/>
    <rect x="60" y="60" width="240" height="240" fill="none" stroke="#1E4A8C" stroke-width="2"/>
    <rect x="300" y="60" width="240" height="240" fill="none" stroke="#1E4A8C" stroke-width="2"/>
    <rect x="60" y="300" width="240" height="240" fill="none" stroke="#1E4A8C" stroke-width="2"/>
    <rect x="300" y="300" width="240" height="240" fill="none" stroke="#1E4A8C" stroke-width="2"/>
  </svg>

  <!-- Top: RS Group wordmark -->
  <div class="flex items-center justify-between" style="position:relative; z-index:2;">
    <div class="flex items-center gap-16">
      <div style="width:54px; height:54px; border:2px solid #1E4A8C; border-radius:10px; display:grid; place-items:center;">
        <span style="font-family:Manrope; font-weight:900; font-size:22px; letter-spacing:-0.02em;">
          <span style="color:#1E4A8C;">R</span><span style="color:#C9A961;">S</span>
        </span>
      </div>
      <div>
        <div style="font-weight:800; font-size:16px; letter-spacing:0.2em; color:#1E4A8C;">RS GROUP</div>
        <div style="font-size:12px; letter-spacing:0.22em; color:#5A6B82; font-weight:500;">DUBAI · UAE · EST. 2014</div>
      </div>
    </div>
    <div class="chip chip--gold">
      <span class="chip-dot" style="background:#C9A961;"></span>
      Commercial Proposal · 2026
    </div>
  </div>

  <!-- Main content grid -->
  <div style="flex:1; display:grid; grid-template-columns: 1.05fr 0.95fr; gap:72px; align-items:center; margin-top:40px; position:relative; z-index:2;">

    <!-- Left: title -->
    <div>
      <div class="eyebrow" style="margin-bottom:28px;">A group of companies · 3 divisions</div>
      <h1 class="display" style="font-size:124px; margin-bottom:36px;">
        Windows.<br>
        Aluminum.<br>
        <span style="color:#C9A961;">Nets.</span>
      </h1>
      <p class="body-lg" style="max-width:560px; margin-bottom:40px;">
        Professional window repair, aluminum glazing and mosquito nets for&nbsp;hotels, restaurants and&nbsp;commercial developers across the&nbsp;UAE.
      </p>

      <!-- Key stats -->
      <div class="flex gap-48" style="margin-top:20px;">
        <div>
          <div class="num" style="font-size:68px;">10<span style="color:#C9A961;">+</span></div>
          <div class="body-sm" style="margin-top:4px;">years in business</div>
        </div>
        <div>
          <div class="num" style="font-size:68px;">500<span style="color:#C9A961;">+</span></div>
          <div class="body-sm" style="margin-top:4px;">projects</div>
        </div>
        <div>
          <div class="num" style="font-size:68px; display:flex; align-items:baseline; gap:8px;">
            4.9
            <span style="width:20px; height:20px; color:#C9A961;" data-icon="star"></span>
          </div>
          <div class="body-sm" style="margin-top:4px;">Google Maps</div>
        </div>
      </div>
    </div>

    <!-- Right: team card -->
    <div style="position:relative;">
      <!-- Window frame behind photo -->
      <div style="position:absolute; inset:-24px; border:1.5px solid #C9A961; border-radius:36px; opacity:0.5;"></div>

      <div style="position:relative; background:linear-gradient(180deg, #F4F8FC 0%, #E6EEF7 100%); border-radius:32px; height:720px; overflow:hidden; box-shadow:0 30px 80px rgba(15,42,82,0.18);">
        <!-- Two team members composed -->
        <img src="assets/team-senior.png" style="position:absolute; left:-28%; bottom:0; height:96%; object-fit:cover; object-position:center top;" alt="">
        <img src="assets/team-young.png"  style="position:absolute; right:-28%; bottom:0; height:92%; object-fit:cover; object-position:center top;" alt="">

        <!-- Top-left window badge -->
        <div style="position:absolute; top:24px; left:24px; background:#fff; border-radius:16px; padding:10px 16px; display:flex; align-items:center; gap:10px; box-shadow:0 4px 16px rgba(15,42,82,0.12);">
          <span style="width:22px; height:22px; color:#1E4A8C;" data-icon="windowOpen"></span>
          <span style="font-weight:700; font-size:14px; color:#1E4A8C; letter-spacing:0.05em;">Our team</span>
        </div>

        <!-- Bottom caption -->
        <div style="position:absolute; left:24px; right:24px; bottom:24px; background:rgba(30,74,140,0.92); backdrop-filter:blur(8px); color:#fff; border-radius:20px; padding:20px 24px;">
          <div style="font-size:13px; letter-spacing:0.18em; text-transform:uppercase; opacity:0.7; margin-bottom:6px;">European quality</div>
          <div style="font-weight:700; font-size:22px; line-height:1.2;">Certified craftsmen with&nbsp;experience across&nbsp;Europe and&nbsp;Russia</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Footer strip -->
  <div style="display:flex; align-items:center; justify-content:space-between; padding-top:32px; border-top:1px solid #E3E9F1; margin-top:32px; position:relative; z-index:2;">
    <div style="display:flex; gap:36px; align-items:center;">
      <img src="assets/logo-window-repair.svg" style="height:44px;" alt="Window Repair UAE">
      <div style="width:1px; height:32px; background:#E3E9F1;"></div>
      <img src="assets/logo-aluminum.svg" style="height:44px;" alt="Aluminum Windows UAE">
      <div style="width:1px; height:32px; background:#E3E9F1;"></div>
      <img src="assets/logo-mosquito.svg" style="height:44px;" alt="Mosquito Nets Dubai">
    </div>
    <div style="font-size:13px; letter-spacing:0.18em; color:#A9B4C3; font-weight:600; text-transform:uppercase;">
      rsgroup-ae.com
    </div>
  </div>

</div>
`;
