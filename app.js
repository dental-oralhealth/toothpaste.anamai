// ============================================================
// app.js — ยาสีฟันฟลูออไรด์ | กรมอนามัย
// ============================================================

(function () {
  const grid       = document.getElementById('product-grid');
  const sortSel    = document.getElementById('sort-select');
  const benefitSel = document.getElementById('benefit-select');
  const counter    = document.getElementById('result-count');
  const header     = document.querySelector('.site-header');

  // ── ตรึง FILTER BAR ไว้ใต้ HEADER ─────────────────────────────
  // ตั้งค่า --header-h ตามความสูง header จริง (เปลี่ยนตามขนาดจอ/ข้อความได้)
  function syncHeaderHeight() {
    if (!header) return;
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('load', syncHeaderHeight);
  if (window.ResizeObserver && header) new ResizeObserver(syncHeaderHeight).observe(header);

  // ── ข้อมูล: เฉพาะ ≥1400 ppm ───────────────────────────────────
  const products = PRODUCTS.filter(p => p.fluoride >= 1400);

  // ── รวมสรรพคุณที่เขียนต่างกันเล็กน้อยให้เป็นข้อเดียวกัน ───────────
  // (ในฐานข้อมูลเดิมมีคำสะกดต่างกัน เช่น "ฟัันผุ", "ลดการเสียวฟัน")
  const BENEFIT_ALIAS = {
    'ป้องกันฟัันผุ':   'ป้องกันฟันผุ',
    'ลดการเสียวฟัน':   'ลดอาการเสียวฟัน',
    'ทำให้ฟันขาวขึ้น': 'ทำให้ฟันขาว'
  };
  const normBenefit = b => {
    const t = String(b).trim();
    return BENEFIT_ALIAS[t] || t;
  };

  // ── สร้างตัวเลือก dropdown สรรพคุณจากข้อมูลจริง (เรียงตามจำนวนมาก→น้อย) ──
  function buildBenefitOptions() {
    const count = {};
    products.forEach(p => {
      new Set(p.props.map(normBenefit)).forEach(b => { count[b] = (count[b] || 0) + 1; });
    });
    Object.entries(count)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'th'))
      .forEach(([b, n]) => {
        const opt = document.createElement('option');
        opt.value = b;
        opt.textContent = `${b} (${n})`;
        benefitSel.appendChild(opt);
      });
  }

  // ── กรอง + เรียงลำดับ ───────────────────────────────────────
  function filterProducts(arr, benefit) {
    if (!benefit) return arr;
    return arr.filter(p => p.props.some(b => normBenefit(b) === benefit));
  }

  function sortProducts(arr, mode) {
    const full = p => (p.brand + ' ' + (p.name || '')).trim();
    return [...arr].sort((a, b) => {
      if (mode === 'fluoride-desc') return b.fluoride - a.fluoride;
      if (mode === 'fluoride-asc')  return a.fluoride - b.fluoride;
      if (mode === 'name-asc')      return full(a).localeCompare(full(b), 'th');
      if (mode === 'name-desc')     return full(b).localeCompare(full(a), 'th');
      return 0;
    });
  }

  // ── card builder ────────────────────────────────────────────
  function buildCard(p, idx) {
    const propsHtml = p.props.map(pr => `<li>${pr}</li>`).join('');

    const img = p.image
      ? `<img src="${p.image}" alt="${p.imageAlt || ''}" loading="lazy" />`
      : `<div class="img-placeholder">🦷</div>`;

    return `
    <article class="card" style="animation-delay:${Math.min(idx, 12) * 0.05}s">
      <div class="card-img-wrap">
        ${img}
        <span class="fluoride-badge">${p.fluoride} ppm</span>
      </div>
      <div class="card-body">
        <div class="brand-name">${p.brand}</div>
        ${p.name ? `<div class="product-name">${p.name}</div>` : ''}
        <table class="info-table">
          <tr>
            <td class="lbl">อายุ:</td>
            <td class="val">${p.age}</td>
          </tr>
          <tr>
            <td class="lbl">ปริมาณฟลูออไรด์:</td>
            <td class="val fluoride-val">${p.fluoride} ppm</td>
          </tr>
          <tr>
            <td class="lbl" style="padding-top:8px">สรรพคุณ:</td>
            <td class="val">
              <ul class="props-list">${propsHtml}</ul>
            </td>
          </tr>
        </table>
        ${p.note ? `<p style="font-size:.78rem;color:#999;margin-top:6px">${p.note}</p>` : ''}
      </div>
    </article>`;
  }

  // ── render ──────────────────────────────────────────────────
  function render() {
    const list = sortProducts(filterProducts(products, benefitSel.value), sortSel.value);

    grid.innerHTML = list.length
      ? list.map((p, i) => buildCard(p, i)).join('')
      : `<div class="empty-state">ไม่พบรายการยาสีฟัน</div>`;

    counter.textContent = `รวม ${list.length} รายการ`;
  }

  // ── events / init ───────────────────────────────────────────
  sortSel.addEventListener('change', render);
  benefitSel.addEventListener('change', render);

  buildBenefitOptions();
  render();
})();
