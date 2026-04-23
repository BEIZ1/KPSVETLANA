/* ═══════════════ SLIDE 3 — SERVICES (4 expertise blocks) ═══════════════ */
document.getElementById('s3').innerHTML = `
<div class="slide full" style="padding:72px 96px; display:flex; flex-direction:column;">

  <div class="flex items-end justify-between" style="margin-bottom:40px;">
    <div>
      <div class="eyebrow" style="margin-bottom:16px;">Наши услуги · 4 направления</div>
      <h2 class="h1" style="font-size:60px; line-height:1.04;">Полный цикл работ<br>с&nbsp;окнами и&nbsp;фасадами</h2>
    </div>
    <div style="text-align:right;">
      <div style="font-size:14px; letter-spacing:0.18em; color:#A9B4C3; text-transform:uppercase; font-weight:600; margin-bottom:4px;">Slide 03</div>
      <div style="font-family:Manrope; font-weight:800; font-size:28px; color:#1E4A8C;">Services</div>
    </div>
  </div>

  <!-- 4-column grid of expertise blocks -->
  <div class="grid" style="grid-template-columns: repeat(4, 1fr); gap:20px; flex:1;">

    <!-- 1. Installation -->
    <div class="card" style="padding:28px; display:flex; flex-direction:column; gap:18px;">
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <div class="icon-tile"><span style="width:40px; height:40px;" data-icon="sliding"></span></div>
        <span style="font-family:Manrope; font-weight:800; font-size:32px; color:#E6EEF7; line-height:1;">01</span>
      </div>
      <div>
        <div style="font-family:Manrope; font-weight:800; font-size:24px; color:#1E4A8C; line-height:1.15; margin-bottom:4px;">
          Установка алюминиевых окон
        </div>
        <div style="font-size:12px; letter-spacing:0.16em; color:#C9A961; text-transform:uppercase; font-weight:700;">
          Монтаж и&nbsp;продажа
        </div>
      </div>
      <div style="height:1px; background:#E3E9F1;"></div>
      <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:12px; font-size:15px; color:#2A3B54; line-height:1.45;">
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Schüco, Reynaers, Gutmann, Alutech</span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Раздвижные, панорамные, портальные, коммерческие системы</span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Индивидуальные проекты любой сложности</span>
        </li>
      </ul>
    </div>

    <!-- 2. Repair -->
    <div class="card" style="padding:28px; display:flex; flex-direction:column; gap:18px;">
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <div class="icon-tile"><span style="width:40px; height:40px;" data-icon="handle"></span></div>
        <span style="font-family:Manrope; font-weight:800; font-size:32px; color:#E6EEF7; line-height:1;">02</span>
      </div>
      <div>
        <div style="font-family:Manrope; font-weight:800; font-size:24px; color:#1E4A8C; line-height:1.15; margin-bottom:4px;">
          Ремонт окон любой сложности
        </div>
        <div style="font-size:12px; letter-spacing:0.16em; color:#C9A961; text-transform:uppercase; font-weight:700;">
          Реставрация
        </div>
      </div>
      <div style="height:1px; background:#E3E9F1;"></div>
      <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:12px; font-size:15px; color:#2A3B54; line-height:1.45;">
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>ПВХ, алюминий, дерево, раздвижные и&nbsp;панорамные</span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Замена фурнитуры, уплотнителей, стеклопакетов</span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Регулировка, герметизация, восстановление геометрии</span>
        </li>
      </ul>
    </div>

    <!-- 3. Soundproofing — flagship -->
    <div class="card card--navy" style="padding:28px; display:flex; flex-direction:column; gap:18px; position:relative; overflow:hidden;">
      <!-- Gold corner flag -->
      <div style="position:absolute; top:0; right:0; background:#C9A961; color:#15366A; font-family:Manrope; font-weight:800; font-size:10px; letter-spacing:0.16em; padding:6px 14px; border-bottom-left-radius:14px; text-transform:uppercase;">
        Флагман
      </div>
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <div class="icon-tile" style="background:rgba(201,169,97,0.2); color:#C9A961;">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:40px; height:40px;">
            <path d="M6 18v12h8l10 8V10L14 18H6z"/>
            <path d="M30 18a8 8 0 0 1 0 12M36 14a14 14 0 0 1 0 20" opacity="0.7"/>
          </svg>
        </div>
        <span style="font-family:Manrope; font-weight:800; font-size:32px; color:rgba(255,255,255,0.15); line-height:1;">03</span>
      </div>
      <div>
        <div style="font-family:Manrope; font-weight:800; font-size:24px; color:#fff; line-height:1.15; margin-bottom:4px;">
          Шумоизоляция окон
        </div>
        <div style="font-size:12px; letter-spacing:0.16em; color:#C9A961; text-transform:uppercase; font-weight:700;">
          Наша экспертиза
        </div>
      </div>
      <div style="height:1px; background:rgba(255,255,255,0.15);"></div>
      <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:12px; font-size:15px; color:rgba(255,255,255,0.82); line-height:1.45;">
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Акустические стеклопакеты — снижение шума <b style="color:#C9A961;">40–60%</b></span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Secondary glazing — снижение до&nbsp;<b style="color:#C9A961;">85%</b></span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Диагностика источников (трасса, стройка, кондиционеры)</span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span><b style="color:#C9A961;">Бесплатный</b> замер уровня шума с&nbsp;отчётом</span>
        </li>
      </ul>
    </div>

    <!-- 4. Mosquito nets -->
    <div class="card" style="padding:28px; display:flex; flex-direction:column; gap:18px;">
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <div class="icon-tile"><span style="width:40px; height:40px;" data-icon="mesh"></span></div>
        <span style="font-family:Manrope; font-weight:800; font-size:32px; color:#E6EEF7; line-height:1;">04</span>
      </div>
      <div>
        <div style="font-family:Manrope; font-weight:800; font-size:24px; color:#1E4A8C; line-height:1.15; margin-bottom:4px;">
          Москитные сетки
        </div>
        <div style="font-size:12px; letter-spacing:0.16em; color:#C9A961; text-transform:uppercase; font-weight:700;">
          Своё производство
        </div>
      </div>
      <div style="height:1px; background:#E3E9F1;"></div>
      <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:12px; font-size:15px; color:#2A3B54; line-height:1.45;">
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Рамочные, рулонные, раздвижные, плиссированные</span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Сетки «Антипыль» — защита от&nbsp;песка и&nbsp;насекомых</span>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="width:6px; height:6px; background:#C9A961; border-radius:100px; margin-top:8px; flex-shrink:0;"></span>
          <span>Изготовление на&nbsp;заказ под любой проём</span>
        </li>
      </ul>
    </div>

  </div>

  <!-- Bottom bar -->
  <div style="margin-top:28px; background:linear-gradient(90deg, #1E4A8C 0%, #15366A 100%); border-radius:24px; padding:24px 40px; display:flex; align-items:center; justify-content:space-between; color:#fff;">
    <div style="display:flex; align-items:center; gap:20px;">
      <div style="width:48px; height:48px; border-radius:14px; background:rgba(255,255,255,0.12); display:grid; place-items:center;">
        <span style="width:26px; height:26px; color:#C9A961;" data-icon="check"></span>
      </div>
      <div>
        <div style="font-family:Manrope; font-weight:700; font-size:20px;">Собственная бригада, без&nbsp;субподряда</div>
        <div style="font-size:14px; opacity:0.75; margin-top:2px;">Все процессы и&nbsp;контроль качества — в&nbsp;рамках одной компании</div>
      </div>
    </div>
    <div class="chip chip--gold" style="background:#C9A961; border-color:#C9A961; color:#15366A;">
      <span class="chip-dot" style="background:#15366A;"></span>
      Гарантия 2 года
    </div>
  </div>
</div>
`;
