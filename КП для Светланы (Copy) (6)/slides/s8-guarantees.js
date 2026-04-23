/* ═══════════════ SLIDE 8 — GUARANTEES / COMMITMENTS ═══════════════ */
document.getElementById('s8').innerHTML = `
<div class="slide slide--navy full" style="padding:88px 96px; display:flex; flex-direction:column; position:relative; overflow:hidden;">

  <!-- Big window motif -->
  <svg viewBox="0 0 600 600" style="position:absolute; right:-80px; top:50%; transform:translateY(-50%); width:720px; opacity:0.08;" aria-hidden="true">
    <rect x="40" y="40" width="520" height="520" rx="8" fill="none" stroke="#C9A961" stroke-width="2"/>
    <rect x="60" y="60" width="240" height="240" fill="none" stroke="#fff" stroke-width="1"/>
    <rect x="300" y="60" width="240" height="240" fill="none" stroke="#fff" stroke-width="1"/>
    <rect x="60" y="300" width="240" height="240" fill="none" stroke="#fff" stroke-width="1"/>
    <rect x="300" y="300" width="240" height="240" fill="none" stroke="#fff" stroke-width="1"/>
    <line x1="300" y1="40" x2="300" y2="560" stroke="#C9A961" stroke-width="1"/>
    <line x1="40" y1="300" x2="560" y2="300" stroke="#C9A961" stroke-width="1"/>
  </svg>

  <div class="flex items-end justify-between" style="margin-bottom:64px; position:relative; z-index:2;">
    <div style="max-width:900px;">
      <div class="eyebrow" style="color:#C9A961; margin-bottom:20px;">Наши обязательства</div>
      <h2 class="h1" style="font-size:72px; color:#fff;">Что мы <span style="color:#C9A961;">гарантируем</span><br>каждому&nbsp;партнёру</h2>
    </div>
    <div style="text-align:right;">
      <div style="font-size:14px; letter-spacing:0.18em; color:rgba(255,255,255,0.5); text-transform:uppercase; font-weight:600; margin-bottom:4px;">Slide 08</div>
      <div style="font-family:Manrope; font-weight:800; font-size:32px; color:#fff;">Warranty</div>
    </div>
  </div>

  <!-- Commitments grid -->
  <div style="flex:1; display:grid; grid-template-columns: repeat(2, 1fr); gap:24px; position:relative; z-index:2;">

    ${[
      {
        num:'01',
        icon:'shield',
        title:'Фиксированная цена',
        desc:'Стоимость, зафиксированная в&nbsp;договоре, не&nbsp;меняется. Скрытых доплат и&nbsp;«сюрпризов» в&nbsp;счёте не&nbsp;будет.'
      },
      {
        num:'02',
        icon:'clock',
        title:'Соблюдение сроков',
        desc:'Каждый этап прописан в&nbsp;графике работ. При задержке по&nbsp;нашей вине — компенсация по&nbsp;договору.'
      },
      {
        num:'03',
        icon:'award',
        title:'Гарантия 24 месяца',
        desc:'На все виды работ и&nbsp;установленные материалы. Сервисные выезды по&nbsp;гарантии — бесплатно.'
      },
      {
        num:'04',
        icon:'team',
        title:'Один менеджер на&nbsp;проекте',
        desc:'Персональный аккаунт-менеджер ведёт вас от&nbsp;первого запроса до&nbsp;сдачи объекта.'
      },
    ].map(c=>`
      <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:28px; padding:40px; display:flex; gap:28px; backdrop-filter:blur(8px);">
        <div style="flex-shrink:0;">
          <div style="width:88px; height:88px; background:#C9A961; border-radius:24px; display:grid; place-items:center; color:#15366A; margin-bottom:16px;">
            <span style="width:48px; height:48px;" data-icon="${c.icon}"></span>
          </div>
          <div style="font-family:Manrope; font-weight:800; font-size:28px; color:rgba(255,255,255,0.35); text-align:center;">${c.num}</div>
        </div>
        <div style="flex:1;">
          <div style="font-family:Manrope; font-weight:800; font-size:30px; line-height:1.1; color:#fff; margin-bottom:14px;">${c.title}</div>
          <div style="font-size:17px; color:rgba(255,255,255,0.72); line-height:1.55;">${c.desc}</div>
        </div>
      </div>
    `).join('')}
  </div>

  <!-- Bottom CTA strip -->
  <div style="margin-top:40px; background:#C9A961; border-radius:28px; padding:32px 44px; display:flex; align-items:center; justify-content:space-between; color:#15366A; position:relative; z-index:2;">
    <div style="font-family:Manrope; font-weight:800; font-size:32px; line-height:1.1;">
      Готовы обсудить ваш проект?
    </div>
    <div style="display:flex; align-items:center; gap:16px;">
      <div style="font-size: 30px; opacity:0.8; font-weight:600;">Готовы обсудить ваш проект?</div>
      <div style="width:56px; height:56px; background:#15366A; border-radius:100px; display:grid; place-items:center; color:#C9A961;">
        <span style="width:24px; height:24px;" data-icon="arrowRight"></span>
      </div>
    </div>
  </div>

  <div class="slide-footer" style="color:rgba(255,255,255,0.55);">
    <div class="logo-mark" style="color:#fff;">RS GROUP · КП 2026</div>
    <div>08 / 09 · Гарантии</div>
  </div>
</div>
`;
