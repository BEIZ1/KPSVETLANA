/* ═══════════════ SLIDE 4 — PORTFOLIO GRID ═══════════════ */
document.getElementById('s4').innerHTML = `
<div class="slide slide--soft full" style="padding:88px 96px; display:flex; flex-direction:column;">

  <div class="flex items-end justify-between" style="margin-bottom:48px;">
    <div>
      <div class="eyebrow" style="margin-bottom:20px;">Портфолио · избранное</div>
      <h2 class="h1" style="font-size:72px;">500+ проектов<br>в&nbsp;Дубае и&nbsp;ОАЭ</h2>
    </div>
    <div style="display:flex; gap:40px; align-items:flex-end;">
      <div>
        <div class="num" style="font-size:52px;">180<span style="color:#C9A961;">+</span></div>
        <div class="body-sm">отелей</div>
      </div>
      <div>
        <div class="num" style="font-size:52px;">220<span style="color:#C9A961;">+</span></div>
        <div class="body-sm">ресторанов</div>
      </div>
      <div>
        <div class="num" style="font-size:52px;">100<span style="color:#C9A961;">+</span></div>
        <div class="body-sm">застройщиков</div>
      </div>
    </div>
  </div>

  <!-- Portfolio grid 3×2 -->
  <div class="grid" style="grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, 1fr); gap:24px; flex:1;">

    ${[
      {tag:'Отель · 5★', title:'Premium Hotel · Palm Jumeirah', scope:'320 окон · замена уплотнителей, реставрация фурнитуры', city:'Dubai · Palm Jumeirah'},
      {tag:'Ресторан',   title:'Fine Dining · Downtown',        scope:'Панорамное остекление 48 м², раздвижные двери',      city:'Dubai · Downtown'},
      {tag:'Вилла',      title:'Private Villa · Emirates Hills',scope:'Замена стеклопакетов, москитные сетки плиссе',        city:'Dubai · Emirates Hills'},
      {tag:'Застройщик', title:'Residential Tower · Business Bay',scope:'240 москитных сеток для сдачи объекта',             city:'Dubai · Business Bay'},
      {tag:'Отель · 4★', title:'Boutique Hotel · JBR',          scope:'Реставрация балконных дверей — 96 номеров',           city:'Dubai · JBR'},
      {tag:'HoReCa',     title:'Rooftop Lounge · DIFC',         scope:'Алюминиевое остекление террасы 72 м²',                city:'Dubai · DIFC'},
    ].map((p,i)=>`
      <div class="card" style="padding:0; overflow:hidden; display:flex; flex-direction:column; box-shadow:0 10px 32px rgba(15,42,82,0.08); cursor:pointer;">
        <!-- Photo placeholder -->
        <div class="placeholder" style="flex:1; border-radius:0; min-height:220px;">
          <div class="placeholder-label">
            <div>
              <div style="margin-bottom:6px; font-size:11px;">PHOTO ${String(i+1).padStart(2,'0')}</div>
              <div style="font-size:9px; opacity:0.7;">замените на фото объекта</div>
            </div>
          </div>
          <!-- Small brand mark on photo -->
          <div style="position:absolute; top:16px; right:16px; background:rgba(255,255,255,0.95); padding:6px 12px; border-radius:100px; font-size:10px; letter-spacing:0.16em; color:#1E4A8C; font-weight:700; text-transform:uppercase;">
            ${p.tag}
          </div>
        </div>
        <!-- Caption -->
        <div style="padding:22px 24px 24px;">
          <div style="font-family:Manrope; font-weight:700; font-size:18px; color:#1E4A8C; line-height:1.25; margin-bottom:8px;">
            ${p.title}
          </div>
          <div style="font-size:13px; color:#5A6B82; line-height:1.5; margin-bottom:12px;">
            ${p.scope}
          </div>
          <div style="display:flex; align-items:center; gap:6px; font-size:12px; color:#A9B4C3; font-weight:600;">
            <span style="width:14px; height:14px; color:#C9A961;" data-icon="pin"></span>
            <span style="letter-spacing:0.04em;">${p.city}</span>
          </div>
        </div>
      </div>
    `).join('')}

  </div>

  <div class="slide-footer">
    <div class="logo-mark">RS GROUP · КП 2026</div>
    <div>04 / 09 · Портфолио</div>
  </div>
</div>
`;
