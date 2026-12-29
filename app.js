// ============================================================
// app.js — ยาสีฟันฟลูออไรด์ | กรมอนามัย
// ============================================================

(function () {
  const grid        = document.getElementById('product-grid');
  const sortSel     = document.getElementById('sort-select');
  const fluorideSel = document.getElementById('fluoride-select');
  const benefitSel  = document.getElementById('benefit-select');
  const counter     = document.getElementById('result-count');
  const header      = document.querySelector('.site-header');

  // ── ตรึง FILTER BAR ไว้ใต้ HEADER ─────────────────────────────
  function syncHeaderHeight() {
    if (!header) return;
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('load', syncHeaderHeight);
  if (window.ResizeObserver && header) new ResizeObserver(syncHeaderHeight).observe(header);

  // ── ข้อมูล ──────────────────────────────────────────────────
  const products = PRODUCTS;

  // ── ระดับฟลูออไรด์ 4 ระดับ ──────────────────────────────────
  //   fluoride = ตัวเลข ppm | null (= "มี (ไม่ระบุ)") | 0 (= "ไม่มี")
  function fluorideLevel(p) {
    if (p.fluoride === null || p.fluoride === undefined) return 'unknown';
    if (p.fluoride === 0) return 'none';
    return p.fluoride >= 1500 ? 'high' : 'low';
  }
  function fluorideText(p) {
    if (p.fluorideLabel) return p.fluorideLabel;
    const lv = fluorideLevel(p);
    if (lv === 'unknown') return 'มี (ไม่ระบุ)';
    if (lv === 'none')    return 'ไม่มี';
    return `${p.fluoride} ppm`;
  }
  // ค่าเรียงลำดับ: ไม่มี < มี(ไม่ระบุ) < ตัวเลข
  function fluorideRank(p) {
    const lv = fluorideLevel(p);
    if (lv === 'none')    return -2;
    if (lv === 'unknown') return -1;
    return p.fluoride;
  }

  // ── รวมสรรพคุณที่สะกดต่างกันเล็กน้อยให้เป็นข้อเดียวกัน ─────────
  const BENEFIT_ALIAS = {
    'ป้องกันฟัันผุ':   'ป้องกันฟันผุ',
    'ลดการเสียวฟัน':   'ลดอาการเสียวฟัน',
    'ทำให้ฟันขาวขึ้น': 'ทำให้ฟันขาว'
  };
  const normBenefit = b => {
    const t = String(b).trim();
    return BENEFIT_ALIAS[t] || t;
  };

  // ── เติมจำนวนในตัวเลือกฟลูออไรด์ ─────────────────────────────
  function addFluorideCounts() {
    const count = { high: 0, low: 0, unknown: 0, none: 0 };
    products.forEach(p => { count[fluorideLevel(p)]++; });
    Array.from(fluorideSel.options).forEach(opt => {
      const n = opt.value ? count[opt.value] : products.length;
      opt.textContent = `${opt.textContent} (${n})`;
    });
  }

  // ── สร้างตัวเลือก dropdown สรรพคุณจากข้อมูลจริง ───────────────
  function buildBenefitOptions() {
    const count = {};
    products.forEach(p => {
      new Set(p.props.map(normBenefit)).forEach(b => {
        if (b !== 'ไม่ระบุ') count[b] = (count[b] || 0) + 1;
      });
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
  function filterProducts(arr, level, benefit) {
    return arr.filter(p =>
      (!level   || fluorideLevel(p) === level) &&
      (!benefit || p.props.some(b => normBenefit(b) === benefit))
    );
  }

  function sortProducts(arr, mode) {
    const full = p => (p.brand + ' ' + (p.name || '')).trim();
    return [...arr].sort((a, b) => {
      if (mode === 'fluoride-desc') return fluorideRank(b) - fluorideRank(a);
      if (mode === 'fluoride-asc')  return fluorideRank(a) - fluorideRank(b);
      if (mode === 'name-asc')      return full(a).localeCompare(full(b), 'th');
      if (mode === 'name-desc')     return full(b).localeCompare(full(a), 'th');
      return 0;
    });
  }

  // ── card builder ────────────────────────────────────────────
  function buildCard(p, idx) {
    const propsHtml = p.props.map(pr => `<li>${pr}</li>`).join('');
    const fText = fluorideText(p);
    const badge = fluorideLevel(p) === 'none' ? 'ไม่มีฟลูออไรด์' : fText;

    // ถ้ารูปโหลดไม่ได้ (เช่น ยังไม่ได้อัปโหลด) ให้แสดงไอคอนแทน
    const img = p.image
      ? `<img src="${p.image}" alt="${p.imageAlt || ''}" loading="lazy"
              onerror="this.outerHTML='<div class=&quot;img-placeholder&quot;>🦷</div>'" />`
      : `<div class="img-placeholder">🦷</div>`;

    return `
    <article class="card" style="animation-delay:${Math.min(idx, 12) * 0.05}s">
      <div class="card-img-wrap">
        ${img}
        <span class="fluoride-badge">${badge}</span>
      </div>
      <div class="card-body">
        <div class="brand-name">${p.brand}</div>
        ${p.name ? `<div class="product-name">${p.name}</div>` : ''}
        <table class="info-table">
          ${p.type ? `<tr><td class="lbl">ประเภท:</td><td class="val">${p.type}</td></tr>` : ''}
          <tr>
            <td class="lbl">อายุ:</td>
            <td class="val">${p.age}</td>
          </tr>
          <tr>
            <td class="lbl">ปริมาณฟลูออไรด์:</td>
            <td class="val fluoride-val">${fText}</td>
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
    const list = sortProducts(
      filterProducts(products, fluorideSel.value, benefitSel.value),
      sortSel.value
    );

    grid.innerHTML = list.length
      ? list.map((p, i) => buildCard(p, i)).join('')
      : `<div class="empty-state">ไม่พบรายการยาสีฟัน</div>`;

    counter.textContent = `รวม ${list.length} รายการ`;
  }

  // ── events / init ───────────────────────────────────────────
  sortSel.addEventListener('change', render);
  fluorideSel.addEventListener('change', render);
  benefitSel.addEventListener('change', render);

  addFluorideCounts();
  buildBenefitOptions();
  render();
})();
