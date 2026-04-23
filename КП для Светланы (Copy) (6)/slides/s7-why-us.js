/* ═══════════════ SLIDE 7 — WHY US ═══════════════ */
document.getElementById('s7').innerHTML = `
<div class="slide full" style="padding:88px 96px; display:flex; flex-direction:column;">

  <div class="flex items-end justify-between" style="margin-bottom:56px;">
    <div>
      <div class="eyebrow" style="margin-bottom:20px;">Почему выбирают нас</div>
      <h2 class="h1" style="font-size:72px;">Европейское&nbsp;качество.<br><span class="accent">Локальная экспертиза.</span></h2>
    </div>
    <div style="text-align:right;">
      <div style="font-size:14px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Slide 07</div>
      <div style="font-family:Manrope; font-weight:800; font-size:32px; color:#1E4A8C;">Why us</div>
    </div>
  </div>

  <!-- Bento grid -->
  <div style="flex:1; display:grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(2, 1fr); gap:20px;">

    <!-- Big: European masters -->
    <div class="card card--navy" style="grid-column:span 2; grid-row:span 1; padding:44px; display:flex; flex-direction:column; justify-content:space-between; position:relative; overflow:hidden;">
      <svg viewBox="0 0 200 200" style="position:absolute; right:-40px; bottom:-40px; width:260px; opacity:0.08;" aria-hidden="true">
        <circle cx="100" cy="100" r="98" fill="none" stroke="#fff" stroke-width="1"/>
        <circle cx="100" cy="100" r="70" fill="none" stroke="#fff" stroke-width="1"/>
        <circle cx="100" cy="100" r="42" fill="none" stroke="#fff" stroke-width="1"/>
        <line x1="100" y1="2" x2="100" y2="198" stroke="#fff" stroke-width="0.5"/>
        <line x1="2" y1="100" x2="198" y2="100" stroke="#fff" stroke-width="0.5"/>
      </svg>
      <div class="icon-tile" style="background:rgba(255,255,255,0.12); color:#C9A961;"><span style="width:40px; height:40px;" data-icon="europe"></span></div>
      <div style="position:relative; z-index:2;">
        <div style="font-family:Manrope; font-weight:800; font-size:40px; line-height:1.08; color:#fff; margin-bottom:12px;">
          Мастера из&nbsp;Европы и&nbsp;России
        </div>
        <div style="font-size:17px; color:rgba(255,255,255,0.78); line-height:1.55;">
          Наши специалисты работали на&nbsp;объектах в&nbsp;Германии, Чехии и&nbsp;России. Они знают европейскую фурнитуру и&nbsp;стандарты изнутри.
        </div>
      </div>
    </div>

    <!-- 10+ years -->
    <div class="card" style="padding:40px; display:flex; flex-direction:column; justify-content:space-between;">
      <div class="icon-tile icon-tile--gold"><span style="width:40px; height:40px;" data-icon="award"></span></div>
      <div>
        <div class="num" style="font-size:72px; line-height:1; margin-bottom:8px;">10<span style="color:#C9A961;">+</span></div>
        <div style="font-family:Manrope; font-weight:700; font-size:18px; color:#1E4A8C; margin-top:8px;">лет на&nbsp;рынке</div>
        <div style="font-size:14px; color:#5A6B82; margin-top:4px;">накопленный опыт в&nbsp;России, теперь в&nbsp;ОАЭ</div>
      </div>
    </div>

    <!-- Own production -->
    <div class="card" style="padding:40px; display:flex; flex-direction:column; justify-content:space-between;">
      <div class="icon-tile"><span style="width:40px; height:40px;" data-icon="factory"></span></div>
      <div>
        <div style="font-family:Manrope; font-weight:700; font-size:24px; color:#1E4A8C; margin-bottom:8px;">Собственное производство</div>
        <div style="font-size:14px; color:#5A6B82; line-height:1.55;">Москитные сетки и&nbsp;нестандартные элементы — на&nbsp;своих&nbsp;мощностях в&nbsp;Дубае</div>
      </div>
    </div>

    <!-- 4.9 Google -->
    <div class="card" style="padding:40px; display:flex; flex-direction:column; justify-content:space-between;">
      <div style="width:64px; height:64px;" data-icon="google"></div>
      <div>
        <div class="num" style="font-size:72px; line-height:1; display:flex; align-items:baseline; gap:8px;">
          4.9
          <span style="width:24px; height:24px; color:#C9A961;" data-icon="star"></span>
        </div>
        <div style="font-family:Manrope; font-weight:700; font-size:18px; color:#1E4A8C; margin-top:8px;">рейтинг Google Maps</div>
        <div style="font-size:14px; color:#5A6B82; margin-top:4px;">на основе 120+ отзывов</div>
      </div>
    </div>

    <!-- 2 years warranty -->
    <div class="card" style="padding:40px; display:flex; flex-direction:column; justify-content:space-between; background:linear-gradient(135deg, #F4F8FC 0%, #E6EEF7 100%);">
      <div class="icon-tile icon-tile--navy"><span style="width:40px; height:40px;" data-icon="shield"></span></div>
      <div>
        <div class="num" style="font-size:72px; line-height:1;">2<span style="font-size:40px; color:#5A6B82;"> года</span></div>
        <div style="font-family:Manrope; font-weight:700; font-size:18px; color:#1E4A8C; margin-top:8px;">гарантия на&nbsp;работы</div>
        <div style="font-size:14px; color:#5A6B82; margin-top:4px;">полная ответственность исполнителя</div>
      </div>
    </div>

    <!-- Speed -->
    <div class="card" style="padding:40px; display:flex; flex-direction:column; justify-content:space-between;">
      <div class="icon-tile icon-tile--gold"><span style="width:40px; height:40px;" data-icon="clock"></span></div>
      <div>
        <div style="font-family:Manrope; font-weight:800; font-size:28px; color:#1E4A8C; margin-bottom:6px;">Срочный выезд</div>
        <div style="font-size:14px; color:#5A6B82; line-height:1.55;">В&nbsp;пределах Дубая — в&nbsp;день обращения, без&nbsp;доплат за&nbsp;срочность</div>
      </div>
    </div>

    <!-- No subcontract -->
    <div class="card" style="padding:40px; display:flex; flex-direction:column; justify-content:space-between;">
      <div class="icon-tile"><span style="width:40px; height:40px;" data-icon="team"></span></div>
      <div>
        <div style="font-family:Manrope; font-weight:800; font-size:28px; color:#1E4A8C; margin-bottom:6px;">Своя&nbsp;бригада</div>
        <div style="font-size:14px; color:#5A6B82; line-height:1.55;">Никаких субподрядчиков. Все мастера — штатные сотрудники&nbsp;RS Group</div>
      </div>
    </div>

  </div>

  <div class="slide-footer">
    <div class="logo-mark">RS GROUP · КП 2026</div>
    <div>07 / 09 · Преимущества</div>
  </div>
</div>
`;
