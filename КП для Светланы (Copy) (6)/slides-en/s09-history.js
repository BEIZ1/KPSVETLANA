/* ═══════════════ SLIDE 9 — COMPANY HISTORY (RS Spb) ═══════════════ */
document.getElementById('s9').innerHTML = `
<div class="slide slide--soft full" style="padding:72px 96px; display:flex; flex-direction:column;">

  <div class="flex items-end justify-between" style="margin-bottom:40px;">
    <div style="max-width:1100px;">
      <div class="eyebrow" style="margin-bottom:16px;">История компании · с&nbsp;2010 years</div>
      <h2 class="h1" style="font-size:58px; line-height:1.04;">Our foundation — <span class="accent">"RS Window Company"</span><br>Saint Petersburg</h2>
    </div>
    <div style="text-align:right;">
      <div style="font-size:14px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Slide 09</div>
      <div style="font-family:Manrope; font-weight:800; font-size:28px; color:#1E4A8C;">History</div>
    </div>
  </div>

  <!-- Two column -->
  <div style="flex:1; display:grid; grid-template-columns: 1.4fr 1fr; gap:32px;">

    <!-- LEFT: facts -->
    <div style="display:flex; flex-direction:column; gap:16px;">

      <!-- Top stats row -->
      <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:12px;">
        <div class="card" style="padding:20px; text-align:left;">
          <div class="num" style="font-size:44px; line-height:1;">15<span style="color:#C9A961;">+</span></div>
          <div style="font-size:13px; color:#5A6B82; margin-top:4px; line-height:1.3;">years in<br>business</div>
        </div>
        <div class="card" style="padding:20px;">
          <div class="num" style="font-size:44px; line-height:1; display:flex; align-items:baseline; gap:4px;">5.0 <span style="width:18px; height:18px; color:#C9A961;" data-icon="star"></span></div>
          <div style="font-size:13px; color:#5A6B82; margin-top:4px; line-height:1.3;">рейтинг<br>Saint Petersburg</div>
        </div>
        <div class="card" style="padding:20px;">
          <div class="num" style="font-size:44px; line-height:1;">10K<span style="color:#C9A961;">+</span></div>
          <div style="font-size:13px; color:#5A6B82; margin-top:4px; line-height:1.3;">customer<br>reviews</div>
        </div>
        <div class="card" style="padding:20px;">
          <div class="num" style="font-size:44px; line-height:1;">86</div>
          <div style="font-size:13px; color:#5A6B82; margin-top:4px; line-height:1.3;">branches<br>across Russia</div>
        </div>
      </div>

      <!-- Facts list -->
      <div class="card" style="padding:28px; flex:1;">
        <div class="eyebrow eyebrow--navy" style="margin-bottom:16px;">What stands behind us</div>
        <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:14px;">
          ${[
            {icon:'factory', title:'Our own factory', desc:'Automated REHAU, Alutech and KRAUSS lines'},
            {icon:'shield',  title:'Warranty up to 20 years', desc:'Up to&nbsp;10&nbsp;years on&nbsp;installation · up to&nbsp;20&nbsp;years on&nbsp;structures'},
            {icon:'award',   title:'Official REHAU partner', desc:'And leading global window-industry brands'},
            {icon:'building',title:'Largest showroom in St. Petersburg', desc:'Suvorovsky Ave., 54 — two floors of product samples'},
            {icon:'clock',   title:'Production 7 days a week', desc:'Lead time — up to&nbsp;14&nbsp;days, 500+ projects per&nbsp;craftsman'},
          ].map(f=>`
            <li style="display:flex; gap:16px; align-items:flex-start;">
              <div style="width:44px; height:44px; background:#F4F8FC; border-radius:12px; display:grid; place-items:center; flex-shrink:0;">
                <span style="width:26px; height:26px; color:#1E4A8C;" data-icon="${f.icon}"></span>
              </div>
              <div>
                <div style="font-family:Manrope; font-weight:700; font-size:17px; color:#1E4A8C; line-height:1.25;">${f.title}</div>
                <div style="font-size:14px; color:#5A6B82; line-height:1.45; margin-top:3px;">${f.desc}</div>
              </div>
            </li>
          `).join('')}
        </ul>
      </div>

      <!-- Bridge to UAE -->
      <div style="background:linear-gradient(90deg, #1E4A8C 0%, #15366A 100%); border-radius:22px; padding:22px 28px; display:flex; align-items:center; justify-content:space-between; color:#fff; gap:24px;">
        <div style="display:flex; align-items:center; gap:18px; flex:1;">
          <div style="width:52px; height:52px; background:#C9A961; border-radius:14px; display:grid; place-items:center; color:#15366A; flex-shrink:0;">
            <span style="width:28px; height:28px;" data-icon="arrowRight"></span>
          </div>
          <div>
            <div style="font-family:Manrope; font-weight:800; font-size:20px; line-height:1.15;">
              Now the&nbsp;same standards — and&nbsp;the same craftsmen — work in&nbsp;the UAE
            </div>
            <div style="font-size:13px; opacity:0.72; margin-top:4px;">Saint Petersburg → Dubai · один подход к&nbsp;качеству</div>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT: photo collage -->
    <div style="display:grid; grid-template-rows: 1.3fr 1fr; gap:16px;">

      <!-- Big photo: factory -->
      <div style="position:relative; border-radius:24px; overflow:hidden; background:linear-gradient(135deg, #15366A 0%, #1E4A8C 100%);">
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; opacity:0.14;" aria-hidden="true">
          <path d="M0 220 L0 160 L40 180 L40 140 L80 160 L80 110 L120 100 L140 70 L160 100 L160 220 Z" fill="#fff"/>
          <path d="M160 220 L160 140 L200 160 L200 110 L240 130 L240 80 L280 100 L280 60 L320 80 L320 40 L360 60 L400 50 L400 220 Z" fill="#C9A961"/>
          <g stroke="#fff" stroke-width="1" opacity="0.5" fill="none">
            <line x1="40" y1="180" x2="40" y2="220"/>
            <line x1="80" y1="160" x2="80" y2="220"/>
            <line x1="240" y1="130" x2="240" y2="220"/>
            <line x1="280" y1="100" x2="280" y2="220"/>
          </g>
        </svg>
        <div style="position:absolute; inset:0; display:grid; place-items:center; color:rgba(255,255,255,0.5); text-align:center;">
          <div>
            <span style="width:48px; height:48px; color:rgba(255,255,255,0.6); display:inline-block;" data-icon="factory"></span>
            <div style="font-size:13px; letter-spacing:0.2em; margin-top:12px; opacity:0.8;">FACTORY PHOTO</div>
            <div style="font-size:11px; opacity:0.6; margin-top:4px;">automated REHAU lines</div>
          </div>
        </div>
        <!-- Label -->
        <div style="position:absolute; top:20px; left:20px; background:rgba(255,255,255,0.95); padding:8px 14px; border-radius:100px; font-size:11px; letter-spacing:0.16em; color:#1E4A8C; font-weight:700; text-transform:uppercase;">
          Factory · SPb
        </div>
        <!-- Corner frames -->
        <div style="position:absolute; bottom:16px; left:16px; right:16px; display:flex; justify-content:space-between; color:#fff; font-size:11px; letter-spacing:0.16em; font-weight:600; text-transform:uppercase; opacity:0.7;">
          <span>Est. 2010</span>
          <span>Saint Petersburg</span>
        </div>
      </div>

      <!-- Two small photos -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
        <!-- Showroom -->
        <div style="position:relative; border-radius:20px; overflow:hidden; background:linear-gradient(180deg, #F4F8FC 0%, #E6EEF7 100%); border:1px solid #E3E9F1;">
          <svg viewBox="0 0 200 200" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; opacity:0.3;" aria-hidden="true">
            <rect x="20" y="20" width="70" height="70" fill="none" stroke="#1E4A8C" stroke-width="1.5"/>
            <line x1="55" y1="20" x2="55" y2="90" stroke="#1E4A8C" stroke-width="1"/>
            <line x1="20" y1="55" x2="90" y2="55" stroke="#1E4A8C" stroke-width="1"/>
            <rect x="110" y="20" width="70" height="70" fill="none" stroke="#1E4A8C" stroke-width="1.5"/>
            <line x1="145" y1="20" x2="145" y2="90" stroke="#1E4A8C" stroke-width="1"/>
            <rect x="20" y="110" width="70" height="70" fill="none" stroke="#1E4A8C" stroke-width="1.5"/>
            <rect x="110" y="110" width="70" height="70" fill="none" stroke="#1E4A8C" stroke-width="1.5"/>
            <line x1="110" y1="145" x2="180" y2="145" stroke="#1E4A8C" stroke-width="1"/>
          </svg>
          <div style="position:absolute; inset:0; display:grid; place-items:center; color:#1E4A8C; text-align:center; opacity:0.55;">
            <div>
              <span style="width:32px; height:32px; display:inline-block;" data-icon="building"></span>
              <div style="font-size:10px; letter-spacing:0.2em; margin-top:8px; font-weight:700;">SHOWROOM</div>
            </div>
          </div>
          <div style="position:absolute; bottom:12px; left:12px; right:12px; font-size:10px; letter-spacing:0.14em; color:#1E4A8C; font-weight:700; text-transform:uppercase;">
            Suvorovsky, 54
          </div>
        </div>
        <!-- Production line -->
        <div style="position:relative; border-radius:20px; overflow:hidden; background:linear-gradient(180deg, #15366A 0%, #1E4A8C 100%);">
          <svg viewBox="0 0 200 200" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; opacity:0.2;" aria-hidden="true">
            <line x1="0" y1="100" x2="200" y2="100" stroke="#C9A961" stroke-width="2"/>
            <rect x="20" y="70" width="40" height="30" fill="#fff"/>
            <rect x="80" y="70" width="40" height="30" fill="#fff"/>
            <rect x="140" y="70" width="40" height="30" fill="#fff"/>
            <circle cx="40" cy="120" r="6" fill="none" stroke="#fff" stroke-width="1.5"/>
            <circle cx="100" cy="120" r="6" fill="none" stroke="#fff" stroke-width="1.5"/>
            <circle cx="160" cy="120" r="6" fill="none" stroke="#fff" stroke-width="1.5"/>
          </svg>
          <div style="position:absolute; inset:0; display:grid; place-items:center; color:rgba(255,255,255,0.6); text-align:center;">
            <div>
              <span style="width:32px; height:32px; color:#C9A961; display:inline-block;" data-icon="sliding"></span>
              <div style="font-size:10px; letter-spacing:0.2em; margin-top:8px; font-weight:700;">WORKSHOP</div>
            </div>
          </div>
          <div style="position:absolute; bottom:12px; left:12px; right:12px; font-size:10px; letter-spacing:0.14em; color:#C9A961; font-weight:700; text-transform:uppercase;">
            REHAU · Alutech
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
`;
