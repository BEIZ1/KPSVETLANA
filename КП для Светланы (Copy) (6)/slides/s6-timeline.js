/* ═══════════════ SLIDE 6 — TIMELINE / HOW WE WORK ═══════════════ */
document.getElementById('s6').innerHTML = `
<div class="slide slide--soft full" style="padding:88px 96px; display:flex; flex-direction:column;">

  <div class="flex items-end justify-between" style="margin-bottom:64px;">
    <div>
      <div class="eyebrow" style="margin-bottom:20px;">Процесс · 6 шагов</div>
      <h2 class="h1" style="font-size:72px;">Как мы работаем<br>с&nbsp;партнёрами</h2>
    </div>
    <div style="text-align:right;">
      <div style="font-size:14px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Slide 06</div>
      <div style="font-family:Manrope; font-weight:800; font-size:32px; color:#1E4A8C;">Process</div>
    </div>
  </div>

  <!-- Timeline -->
  <div style="flex:1; position:relative; display:flex; flex-direction:column; justify-content:center;">
    <!-- Horizontal line -->
    <div style="position:absolute; top:60px; left:60px; right:60px; height:2px; background:linear-gradient(90deg, #C9A961 0%, #C9A961 100%); opacity:0.4;"></div>

    <div style="display:grid; grid-template-columns: repeat(6, 1fr); gap:24px; position:relative;">
      ${[
        {icon:'doc',     num:'01', title:'Запрос', desc:'Вы оставляете заявку — мы готовим первичное КП в&nbsp;течение 1&nbsp;дня'},
        {icon:'measure', num:'02', title:'Замер',  desc:'Выезжаем на&nbsp;объект, оцениваем объём работ и&nbsp;нюансы'},
        {icon:'pay',     num:'03', title:'Прайс',  desc:'Фиксируем финальный прайс — без&nbsp;скрытых доплат'},
        {icon:'shield',  num:'04', title:'Договор',desc:'Подписание договора и&nbsp;предоплата 50%'},
        {icon:'install', num:'05', title:'Монтаж', desc:'Работы выполняются в&nbsp;согласованные сроки'},
        {icon:'check',   num:'06', title:'Сдача',  desc:'Приёмка объекта и&nbsp;финальная оплата 50%'},
      ].map((step,i)=>`
        <div style="display:flex; flex-direction:column; align-items:center; text-align:center;">
          <!-- Circle with icon -->
          <div style="width:120px; height:120px; background:#fff; border-radius:100px; display:grid; place-items:center; box-shadow:0 12px 32px rgba(15,42,82,0.1); position:relative; z-index:2; border:2px solid ${i===0?'#C9A961':'#E3E9F1'}; margin-bottom:24px;">
            <span style="width:48px; height:48px; color:#1E4A8C;" data-icon="${step.icon}"></span>
            <div style="position:absolute; top:-6px; right:-6px; background:#C9A961; color:#15366A; font-family:Manrope; font-weight:800; font-size:13px; padding:4px 10px; border-radius:100px; letter-spacing:0.04em;">${step.num}</div>
          </div>
          <div style="font-family:Manrope; font-weight:700; font-size:22px; color:#1E4A8C; margin-bottom:10px;">${step.title}</div>
          <div style="font-size:14px; color:#5A6B82; line-height:1.5; max-width:200px;">${step.desc}</div>
        </div>
      `).join('')}
    </div>

    <!-- Bottom: SLAs -->
    <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:20px; margin-top:72px;">
      <div style="background:#fff; border-radius:20px; padding:24px 28px; display:flex; align-items:center; gap:20px; border:1px solid #E3E9F1;">
        <span style="width:40px; height:40px; color:#C9A961;" data-icon="clock"></span>
        <div>
          <div style="font-family:Manrope; font-weight:800; font-size:24px; color:#1E4A8C;">КП за 24 часа</div>
          <div style="font-size:13px; color:#5A6B82; margin-top:2px;">с момента запроса</div>
        </div>
      </div>
      <div style="background:#fff; border-radius:20px; padding:24px 28px; display:flex; align-items:center; gap:20px; border:1px solid #E3E9F1;">
        <span style="width:40px; height:40px; color:#C9A961;" data-icon="measure"></span>
        <div>
          <div style="font-family:Manrope; font-weight:800; font-size:24px; color:#1E4A8C;">Замер за 48 часов</div>
          <div style="font-size:13px; color:#5A6B82; margin-top:2px;">в удобное для вас время</div>
        </div>
      </div>
      <div style="background:#1E4A8C; border-radius:20px; padding:24px 28px; display:flex; align-items:center; gap:20px; color:#fff;">
        <span style="width:40px; height:40px; color:#C9A961;" data-icon="install"></span>
        <div>
          <div style="font-family:Manrope; font-weight:800; font-size:24px;">Монтаж 7–30 дней</div>
          <div style="font-size:13px; opacity:0.75; margin-top:2px;">зависит от&nbsp;объёма работ</div>
        </div>
      </div>
    </div>
  </div>

  <div class="slide-footer">
    <div class="logo-mark">RS GROUP · КП 2026</div>
    <div>06 / 09 · Процесс</div>
  </div>
</div>
`;
