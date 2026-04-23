/* ═══════════════ SLIDE 9 — CONTACTS ═══════════════ */
document.getElementById('s11').innerHTML = `
<div class="slide full" style="padding:0; display:grid; grid-template-columns: 0.95fr 1.05fr;">

  <!-- LEFT: Manager card -->
  <div style="background:linear-gradient(180deg, #F4F8FC 0%, #E6EEF7 100%); padding:88px 72px; display:flex; flex-direction:column; position:relative; overflow:hidden;">

    <!-- Decorative window -->
    <svg viewBox="0 0 300 400" style="position:absolute; right:-60px; bottom:-40px; width:400px; opacity:0.1;" aria-hidden="true">
      <rect x="20" y="20" width="260" height="360" rx="4" fill="none" stroke="#1E4A8C" stroke-width="2"/>
      <line x1="150" y1="20" x2="150" y2="380" stroke="#1E4A8C" stroke-width="2"/>
      <line x1="20" y1="200" x2="280" y2="200" stroke="#1E4A8C" stroke-width="2"/>
    </svg>

    <div class="eyebrow" style="margin-bottom:20px;">Ваш менеджер</div>
    <h2 class="h1" style="font-size:60px; margin-bottom:48px;">Светлана<br><span class="accent">Иванова</span></h2>

    <!-- Photo placeholder -->
    <div style="position:relative; aspect-ratio:1/1; max-width:360px; border-radius:28px; overflow:hidden; background:linear-gradient(135deg, #1E4A8C, #15366A); box-shadow:0 24px 60px rgba(15,42,82,0.2); margin-bottom:32px;">
      <div style="position:absolute; inset:0; display:grid; place-items:center; color:rgba(255,255,255,0.7); text-align:center;">
        <div>
          <div style="font-family:Manrope; font-weight:300; font-size:96px; letter-spacing:-0.04em; line-height:1;">СИ</div>
          <div style="font-size:12px; letter-spacing:0.2em; margin-top:16px; opacity:0.6;">ФОТО МЕНЕДЖЕРА</div>
        </div>
      </div>
      <!-- Frame corners -->
      <div style="position:absolute; top:16px; left:16px; width:28px; height:28px; border-top:2px solid #C9A961; border-left:2px solid #C9A961;"></div>
      <div style="position:absolute; top:16px; right:16px; width:28px; height:28px; border-top:2px solid #C9A961; border-right:2px solid #C9A961;"></div>
      <div style="position:absolute; bottom:16px; left:16px; width:28px; height:28px; border-bottom:2px solid #C9A961; border-left:2px solid #C9A961;"></div>
      <div style="position:absolute; bottom:16px; right:16px; width:28px; height:28px; border-bottom:2px solid #C9A961; border-right:2px solid #C9A961;"></div>
    </div>

    <div style="position:relative; z-index:2;">
      <div style="font-family:Manrope; font-weight:700; font-size:22px; color:#1E4A8C; margin-bottom:6px;">
        Менеджер по&nbsp;ключевым клиентам
      </div>
      <div style="font-size:15px; color:#5A6B82; line-height:1.55; max-width:360px;">
        Я&nbsp;отвечу на&nbsp;все вопросы по&nbsp;предложению, согласую выезд на&nbsp;замер и&nbsp;помогу подобрать оптимальное решение для&nbsp;вашего объекта.
      </div>
    </div>
  </div>

  <!-- RIGHT: Contact info -->
  <div style="padding:88px 72px; display:flex; flex-direction:column; background:#fff;">

    <div class="flex items-end justify-between" style="margin-bottom:56px;">
      <div>
        <div class="eyebrow" style="margin-bottom:16px;">Контакты</div>
        <h2 class="h1" style="font-size:60px;">Давайте <br>на&nbsp;связи</h2>
      </div>
      <div style="text-align:right;">
        <div style="font-size:14px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Slide 11</div>
        <div style="font-family:Manrope; font-weight:800; font-size:28px; color:#1E4A8C;">Contacts</div>
      </div>
    </div>

    <!-- Contact rows -->
    <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:40px;">

      <div style="display:flex; align-items:center; gap:20px; padding:22px 26px; background:#F4F8FC; border-radius:20px;">
        <div class="icon-tile"><span style="width:32px; height:32px;" data-icon="phone"></span></div>
        <div style="flex:1;">
          <div style="font-size:12px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Телефон / WhatsApp</div>
          <div style="font-family:Manrope; font-weight:700; font-size:22px; color:#1E4A8C;">+971&nbsp;XX&nbsp;XXX&nbsp;XXXX</div>
        </div>
      </div>

      <div style="display:flex; align-items:center; gap:20px; padding:22px 26px; background:#F4F8FC; border-radius:20px;">
        <div class="icon-tile"><span style="width:32px; height:32px;" data-icon="mail"></span></div>
        <div style="flex:1;">
          <div style="font-size:12px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">E-mail</div>
          <div style="font-family:Manrope; font-weight:700; font-size:22px; color:#1E4A8C;">info@rsgroup-ae.com</div>
        </div>
      </div>

      <div style="display:flex; align-items:center; gap:20px; padding:22px 26px; background:#F4F8FC; border-radius:20px;">
        <div class="icon-tile"><span style="width:32px; height:32px;" data-icon="pin"></span></div>
        <div style="flex:1;">
          <div style="font-size:12px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Офис</div>
          <div style="font-family:Manrope; font-weight:700; font-size:22px; color:#1E4A8C;">Downtown Dubai, UAE</div>
        </div>
      </div>

    </div>

    <!-- Socials -->
    <div style="margin-bottom:32px;">
      <div class="eyebrow eyebrow--navy" style="margin-bottom:20px;">Мы в&nbsp;соцсетях</div>
      <div style="display:flex; gap:14px; flex-wrap:wrap;">
        ${[
          {icon:'instagram', label:'Instagram', handle:'@windowrepairuae'},
          {icon:'whatsapp',  label:'WhatsApp',  handle:'Быстрая связь'},
          {icon:'tiktok',    label:'TikTok',    handle:'@windowrepairuae'},
          {icon:'linkedin',  label:'LinkedIn',  handle:'RS Group Dubai'},
        ].map(s=>`
          <div style="display:flex; align-items:center; gap:12px; padding:12px 18px 12px 12px; background:#fff; border:1px solid #E3E9F1; border-radius:100px;">
            <div style="width:40px; height:40px; background:#1E4A8C; border-radius:100px; display:grid; place-items:center; color:#fff;">
              <span style="width:22px; height:22px;" data-icon="${s.icon}"></span>
            </div>
            <div>
              <div style="font-weight:700; font-size:14px; color:#1E4A8C;">${s.label}</div>
              <div style="font-size:11px; color:#5A6B82;">${s.handle}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Bottom: websites -->
    <div style="margin-top:auto; padding-top:32px; border-top:1px solid #E3E9F1;">
      <div class="eyebrow eyebrow--navy" style="margin-bottom:16px;">Сайты группы</div>
      <div style="display:flex; gap:28px; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="width:8px; height:8px; background:#C9A961; border-radius:100px;"></span>
          <span style="font-weight:700; font-size:15px; color:#1E4A8C;">windowrepairuae.com</span>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="width:8px; height:8px; background:#C9A961; border-radius:100px;"></span>
          <span style="font-weight:700; font-size:15px; color:#1E4A8C;">aluminumwindows.ae</span>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="width:8px; height:8px; background:#C9A961; border-radius:100px;"></span>
          <span style="font-weight:700; font-size:15px; color:#1E4A8C;">mosquitonets.ae</span>
        </div>
      </div>
    </div>

  </div>

  <div class="slide-footer" style="color:#A9B4C3;">
    <div class="logo-mark">RS GROUP · КП 2026 · DUBAI</div>
    <div>11 / 11 · Спасибо</div>
  </div>
</div>
`;
