// Tour tham quan Greenera Southmark — xem ảnh kéo/phóng có nhãn, kiểu tour 360
(() => {
  const D = window.DU_LIEU;
  const $ = (s, g = document) => g.querySelector(s);
  const $$ = (s, g = document) => [...g.querySelectorAll(s)];
  const anh = (ten) => `anh/${ten}.jpg`;
  const nho = (ten) => `anh/${ten}-nho.jpg`;

  // ---------- Bộ kéo/phóng dùng chung ----------
  function taoXem(khung, lop, { phu = false, onDoi } = {}) {
    const t = { s: 1, x: 0, y: 0, W: 1, H: 1, min: 1, max: 4 };
    const tro = new Map();
    let keo = null, daKeo = false, lanCuoi = performance.now();

    const vung = () => khung.getBoundingClientRect();
    function chan() {
      const v = vung();
      const w = t.W * t.s, h = t.H * t.s;
      t.x = w <= v.width ? (v.width - w) / 2 : Math.min(0, Math.max(v.width - w, t.x));
      t.y = h <= v.height ? (v.height - h) / 2 : Math.min(0, Math.max(v.height - h, t.y));
    }
    function ve() {
      chan();
      lop.style.transform = `translate(${t.x}px,${t.y}px) scale(${t.s})`;
      lop.style.setProperty("--nguoc", (1 / t.s).toFixed(4));
      onDoi && onDoi(t);
    }
    function vua(cx = 0.5, cy = 0.5, them = 1) {
      const v = vung();
      const phu1 = Math.max(v.width / t.W, v.height / t.H);
      const chua = Math.min(v.width / t.W, v.height / t.H);
      t.min = phu ? chua : phu1;
      t.max = Math.max(t.min * 5, 1.6);
      t.s = Math.min(t.max, t.min * them);
      t.x = v.width / 2 - cx * t.W * t.s;
      t.y = v.height / 2 - cy * t.H * t.s;
      ve();
    }
    function phong(he, px, py) {
      const s2 = Math.min(t.max, Math.max(t.min, t.s * he));
      const k = s2 / t.s;
      t.x = px - (px - t.x) * k;
      t.y = py - (py - t.y) * k;
      t.s = s2;
      ve();
    }
    function denDiem(fx, fy, s) {
      const v = vung();
      const dau = { x: t.x, y: t.y, s: t.s };
      const s2 = Math.min(t.max, Math.max(t.min, s || t.s));
      const cuoi = { s: s2, x: v.width / 2 - fx * t.W * s2, y: v.height / 2 - fy * t.H * s2 };
      const t0 = performance.now();
      (function buoc(n) {
        const p = Math.min(1, (n - t0) / 900), e = 1 - Math.pow(1 - p, 3);
        t.s = dau.s + (cuoi.s - dau.s) * e; t.x = dau.x + (cuoi.x - dau.x) * e; t.y = dau.y + (cuoi.y - dau.y) * e;
        ve(); if (p < 1) requestAnimationFrame(buoc);
      })(t0);
      lanCuoi = performance.now();
    }

    khung.addEventListener("pointerdown", (e) => {
      tro.set(e.pointerId, { x: e.clientX, y: e.clientY });
      // không giữ con trỏ khi bấm vào nhãn, để nhãn nhận được click
      if (!e.target.closest(".d")) khung.setPointerCapture?.(e.pointerId);
      daKeo = false;
      keo = { x: e.clientX, y: e.clientY, tx: t.x, ty: t.y };
      khung.classList.add("dang-keo");
      lanCuoi = performance.now();
    });
    khung.addEventListener("pointermove", (e) => {
      if (!tro.has(e.pointerId)) return;
      const cu = tro.get(e.pointerId);
      tro.set(e.pointerId, { x: e.clientX, y: e.clientY });
      lanCuoi = performance.now();
      if (tro.size === 2) {
        const [a, b] = [...tro.values()];
        const kc = Math.hypot(a.x - b.x, a.y - b.y);
        const kcCu = keo?.kc || kc;
        const v = vung();
        phong(kc / kcCu, (a.x + b.x) / 2 - v.left, (a.y + b.y) / 2 - v.top);
        keo = { ...keo, kc };
        daKeo = true;
        return;
      }
      if (!keo) return;
      const dx = e.clientX - keo.x, dy = e.clientY - keo.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) daKeo = true;
      t.x = keo.tx + dx; t.y = keo.ty + dy;
      ve();
      void cu;
    });
    const tha = (e) => {
      tro.delete(e.pointerId);
      if (tro.size === 1) { const [p] = [...tro.values()]; keo = { x: p.x, y: p.y, tx: t.x, ty: t.y }; }
      else if (!tro.size) { keo = null; khung.classList.remove("dang-keo"); }
    };
    khung.addEventListener("pointerup", tha);
    khung.addEventListener("pointercancel", tha);
    khung.addEventListener("wheel", (e) => {
      e.preventDefault();
      const v = vung();
      phong(Math.exp(-e.deltaY * 0.0015), e.clientX - v.left, e.clientY - v.top);
      lanCuoi = performance.now();
    }, { passive: false });
    khung.addEventListener("dblclick", (e) => {
      const v = vung(); phong(1.8, e.clientX - v.left, e.clientY - v.top);
    });
    window.addEventListener("resize", () => vua(0.5, 0.5));

    return {
      t, vua, denDiem, ve,
      datAnh(W, H) { t.W = W; t.H = H; lop.style.width = W + "px"; lop.style.height = H + "px"; },
      daKeo: () => daKeo,
      ranhTu: () => performance.now() - lanCuoi,
      cham() { lanCuoi = performance.now(); },
    };
  }

  // ---------- Khung chính ----------
  const khung = $("#khung"), lop = $("#lop"), img = $("#anhCanh"), diem = $("#diem");

  // Mặt bằng căn hộ đặt lên nóc toà (phóng theo ảnh, nằm dưới lớp nhãn)
  const MB = D.matBangNoc;
  const NOCS = [D.matBangNoc, D.matBangNoc3].filter(Boolean); // Lavish SM2 + Seren SM3
  const nocCua = (ma) => NOCS.find((n) => n.can[ma]) || MB;
  NOCS.forEach((N) => {
    const noc = document.createElement("img");
    noc.className = "noc"; noc.alt = ""; noc.draggable = false; noc.src = `anh/${N.anh}.webp`;
    Object.assign(noc.style, { left: N.khung[0] * 100 + "%", top: N.khung[1] * 100 + "%", width: N.khung[2] * 100 + "%", height: N.khung[3] * 100 + "%" });
    lop.insertBefore(noc, diem);
    // Đường bao từng căn: khoanh vùng khi rê chuột vào số căn
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "noc-vung"); svg.setAttribute("viewBox", "0 0 1 1"); svg.setAttribute("preserveAspectRatio", "none");
    Object.assign(svg.style, { left: noc.style.left, top: noc.style.top, width: noc.style.width, height: noc.style.height });
    svg.innerHTML = Object.entries(N.vung || {}).map(([ma, p]) => `<polygon data-can="${ma}" points="${p.map((q) => q.join(",")).join(" ")}"/>`).join("");
    lop.insertBefore(svg, diem);
    noc.onload = () => (N.tiLe = noc.naturalWidth / noc.naturalHeight);
  });
  // Rê chuột vào số căn (Top view + Bird view): khoanh vùng căn, làm mờ căn khác, hiện thẻ layout
  const coRe = matchMedia("(hover: hover)").matches;
  const theCan = document.createElement("div");
  theCan.id = "theCan";
  document.body.appendChild(theCan);
  function hinhCan(ma, N) {
    if (N.toa === "SM2") return `<img src="${nho(anhLavish(ma))}" alt="">`;
    const L = D.layoutSeren.find((l) => l.can.includes(ma));
    if (L) return `<img src="${nho(L.anh)}" alt="">`;
    const p = N.vung?.[ma];
    if (!p) return "";
    // Không có ảnh layout riêng: cắt đúng vùng căn trên mặt bằng tầng
    const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), le = 0.01;
    const x0 = Math.max(0, Math.min(...xs) - le), y0 = Math.max(0, Math.min(...ys) - le);
    const bw = Math.min(1, Math.max(...xs) + le) - x0, bh = Math.min(1, Math.max(...ys) + le) - y0;
    const vt = (a, b) => (b >= 1 ? 0 : (a / (1 - b)) * 100);
    const tl = (bw * (N.tiLe || 1)) / bh; // tỉ lệ rộng/cao của khung cắt
    return `<div class="cat" style="background-image:url(anh/${N.anh}.webp);background-size:${100 / bw}% ${100 / bh}%;background-position:${vt(x0, bw)}% ${vt(y0, bh)}%;aspect-ratio:${tl.toFixed(3)};width:min(100%, ${Math.round(190 * tl)}px)"></div>`;
  }
  function reCan(ma, el) {
    if (!ma || !coRe || !el) {
      theCan.classList.remove("mo"); theCan.dataset.ma = "";
      apLoc();
      return;
    }
    $$(".noc-vung").forEach((v) => v.classList.add("co-sang"));
    $$(".noc-vung polygon").forEach((v) => v.classList.toggle("sang", v.dataset.can === ma));
    const N = nocCua(ma), [, , loai, tim, thong] = N.can[ma];
    theCan.innerHTML = `${hinhCan(ma, N)}<div class="tt"><b>${ma}</b><span style="background:${N.mau[loai]}">${loai}</span></div>
      <div class="dt">${so1(tim)} m² tim tường · ${so1(thong)} m² thông thuỷ</div><div class="goi">Bấm để xem chi tiết</div>`;
    // Vùng căn trên màn hình: top view lấy từ đường bao, bird view lấy quanh số căn
    const vu = document.body.classList.contains("o-360") ? null : $(`.noc-vung polygon[data-can="${ma}"]`);
    const so = el.getBoundingClientRect();
    const r = vu ? vu.getBoundingClientRect() : { left: so.left - 45, right: so.right + 45, top: so.top - 45, bottom: so.bottom + 45 };
    const w = 230, h = theCan.offsetHeight, k = 14, day = innerHeight - 110;
    const giua = (a, lo, hi) => Math.max(lo, Math.min(hi, a));
    let x, y;
    if (innerWidth - r.right >= w + k + 8) x = r.right + k;
    else if (r.left >= w + k + 8) x = r.left - k - w;
    if (x !== undefined) y = giua((r.top + r.bottom) / 2 - h / 2, 70, day - h);
    else {
      x = giua((r.left + r.right) / 2 - w / 2, 8, innerWidth - w - 8);
      y = r.top - 70 >= h + k ? r.top - k - h : giua(r.bottom + k, 70, day - h);
    }
    theCan.style.left = x + "px"; theCan.style.top = y + "px"; theCan.style.bottom = "";
    theCan.classList.add("mo");
    // ảnh layout tải xong thì đặt lại cho đúng chiều cao thẻ
    theCan.dataset.ma = ma;
    const im = theCan.querySelector("img");
    if (im && !im.complete) im.onload = () => theCan.dataset.ma === ma && theCan.classList.contains("mo") && reCan(ma, el);
  }
  let hienNoc = true;
  document.body.classList.add("co-noc");

  // Gần đủ để đọc số căn thì hiện số căn + chú thích
  const xem = taoXem(khung, lop, {
    onDoi: (t) => !document.body.classList.contains("o-360") && document.body.classList.toggle("gan-noc", t.s * t.W * MB.khung[2] > 240),
  });
  let canhHien = null;

  // Trôi chậm khi để yên (cảm giác như quay 360)
  let huong = 1;
  (function troi() {
    if (canhHien && xem.ranhTu() > 3500 && !document.hidden && !$("#phu").classList.contains("mo") && !theCan.classList.contains("mo")) { // đang xem thẻ căn thì đứng yên
      const v = khung.getBoundingClientRect();
      const truoc = xem.t.x;
      xem.t.x -= 0.25 * huong;
      xem.ve();
      if (xem.t.x === truoc && xem.t.W * xem.t.s > v.width + 2) huong *= -1;
    }
    requestAnimationFrame(troi);
  })();

  function veNhan(canh) {
    diem.innerHTML = "";
    const them = (x, y, html, cls, bam) => {
      const el = document.createElement(bam ? "button" : "div");
      el.className = "d " + cls;
      el.style.left = x * 100 + "%"; el.style.top = y * 100 + "%";
      el.innerHTML = html;
      if (bam) el.addEventListener("click", (e) => { if (xem.daKeo()) return; e.stopPropagation(); bam(el); });
      diem.appendChild(el);
      return el;
    };
    if (canh.id === "top_view") {
      D.diemTopView.forEach((p) => {
        if (D.toa[p.k]) {
          const toa = D.toa[p.k];
          them(p.x, p.y, `<span class="the">${toa.ten}<small>${toa.ma}</small></span><span class="que"></span><span class="cham"></span>`, "d-toa" + (NOCS.some((n) => n.toa === p.k) ? " toa-noc" : ""), () => moCanHo(p.k));
        } else if (p.k === "NT") {
          them(p.x, p.y, "Trường mẫu giáo", "d-nho");
        } else if (D.tienIch[p.k]) {
          const el = them(p.x, p.y, `${p.k}<span class="meo">${D.tienIch[p.k]}</span>`, "d-so", (el) => {
            $$(".d-so.sang").forEach((x) => x !== el && x.classList.remove("sang"));
            el.classList.toggle("sang");
          });
          el.dataset.so = p.k;
          // tiện ích trong toà hoặc nằm đè lên mặt bằng nóc: ẩn khi hiện mặt bằng căn
          const le = 0.01, deNoc = NOCS.some(({ khung: [x, y, w, h] }) => p.x > x - le && p.x < x + w + le && p.y > y - le && p.y < y + h + le);
          if (+p.k <= 8 || deNoc) el.classList.add("trong-nha");
        }
      });
      // Số căn trên mặt bằng nóc
      NOCS.forEach((N) => Object.entries(N.can).forEach(([ma, [x, y, loai]]) => {
        const el = them(x, y, `<b style="background:${N.mau[loai]}"></b>${ma.slice(4)}<span class="meo">${ma} · ${loai}</span>`, "d-can" + (N.toa === "SM3" ? " gon" : ""), () => moCan(ma));
        el.dataset.can = ma; el.dataset.loai = loai;
        el.addEventListener("mouseenter", () => reCan(ma, el));
        el.addEventListener("mouseleave", () => reCan(null));
      }));
      apLoc(); // giữ lọc loại căn khi đổi cảnh
    }
    (canh.nhan || []).forEach((n) => {
      if (n.kieu === "duong") them(n.x, n.y, n.t, "d-duong");
      else if (n.kieu === "nho") them(n.x, n.y, n.t, "d-nho");
      else if (n.kieu === "mb") them(n.x, n.y, `<span class="vong"></span><span class="gach"></span><span class="chu">${n.t}</span>`, "d-mb" + (n.x > 0.7 ? " trai" : ""), () => denMatBangNoc());
      else them(n.x, n.y, `<span class="the">${n.t}${n.phu ? `<small>${n.phu}</small>` : ""}</span><span class="que"></span><span class="cham"></span>`,
        "d-toa lon", n.mo ? () => moCanHo(n.mo) : null);
    });
  }

  const TIEU_DIEM = { top_view: [0.47, 0.42, 1.35], toan_canh: [0.55, 0.45, 1.05] };

  // ---------- Cảnh 360 ----------
  const la360 = (id) => D.canh360.find((c) => c.id === id);
  function cho360(fn) {
    if (window.Xem360) fn(); else window.addEventListener("xem360-san-sang", fn, { once: true });
  }
  cho360(() => window.Xem360.dangKy({
    bamToa: (ma) => moCanHo(ma),
    bamCan: (ma) => moCan(ma),
    bamMB: () => denMatBangNoc(),
    reCan: (ma, el) => reCan(ma, el),
  }));
  function hienTen(canh) {
    const ten = $("#tenCanh");
    ten.innerHTML = canh.ten + (canh.thucTe ? ` <small>Ảnh thực tế</small>` : "");
    ten.style.opacity = 1;
    clearTimeout(hienTen.t); hienTen.t = setTimeout(() => (ten.style.opacity = 0), 2600);
  }
  let moXong = Promise.resolve();
  function moCanh360(canh) {
    canhHien = canh;
    document.body.classList.add("o-360");
    document.body.classList.remove("o-top", "gan-noc");
    $$(".o").forEach((o) => o.classList.toggle("chon", o.dataset.id === canh.id));
    $$(".menu button").forEach((b) => b.classList.toggle("chon", b.dataset.mo === canh.id));
    document.body.classList.add("dang-tai");
    const xongTai = () => { if (canhHien === canh) document.body.classList.remove("dang-tai"); };
    return (moXong = new Promise((xong) => cho360(() => window.Xem360.mo($("#khung360"), canh, D)
      .then(() => { xongTai(); hienTen(canh); xong(); }, xongTai))));
  }

  function moCanh(id, tieuDiem) {
    if (la360(id)) return moCanh360(la360(id));
    document.body.classList.remove("o-360", "dang-tai");
    window.Xem360?.dung();
    const canh = D.canh.find((c) => c.id === id) || D.canh[0];
    const doi = canhHien && canhHien.id !== canh.id;
    canhHien = canh;
    $$(".o").forEach((o) => o.classList.toggle("chon", o.dataset.id === canh.id));
    $$(".menu button").forEach((b) => b.classList.toggle("chon", b.dataset.mo === canh.id));
    const ten = $("#tenCanh"); ten.style.opacity = 0;
    if (doi) lop.classList.add("doi");
    const moi = new Image();
    // Ảnh lớn chưa có sẵn: hiện ảnh nhỏ làm mờ + vòng tải trong lúc chờ
    // (ảnh nhỏ đã có sẵn ở dải ảnh dưới nên hiện ngay)
    khung.style.setProperty("--nen-cho", `url(${nho(canh.anh)})`); khung.classList.add("cho");
    const cho = setTimeout(() => document.body.classList.add("dang-tai"), 150);
    moi.onload = () => moi.decode().catch(() => {}).then(() => {
      clearTimeout(cho);
      setTimeout(() => {
        khung.classList.remove("cho"); document.body.classList.remove("dang-tai");
        img.src = moi.src;
        xem.datAnh(moi.naturalWidth, moi.naturalHeight);
        let [cx, cy, z] = tieuDiem || TIEU_DIEM[canh.id] || [0.5, 0.5, 1];
        if (!tieuDiem && window.innerWidth < window.innerHeight) z = 1; // màn dọc: ảnh đã phóng sẵn
        document.body.classList.toggle("o-top", canh.id === "top_view");
        xem.vua(cx, cy, z);
        veNhan(canh);
        lop.classList.remove("doi");
        ten.textContent = canh.ten; ten.style.opacity = 1;
        setTimeout(() => (ten.style.opacity = 0), 2600);
        xem.cham();
      }, doi ? 250 : 0);
    });
    moi.src = anh(canh.anh);
  }

  // Dải ảnh nhỏ: cảnh 360 + top view, cuối dải là bộ ảnh phối cảnh phẳng
  const dai = $("#dai");
  D.dai.forEach((id) => {
    const c = la360(id) || D.canh.find((x) => x.id === id);
    const b = document.createElement("button");
    b.className = "o"; b.dataset.id = c.id;
    const nhoAnh = la360(id) ? `anh/360/${c.anh}-nho.jpg` : nho(c.anh);
    b.innerHTML = `<img src="${nhoAnh}" alt="" loading="lazy">${la360(id) ? `<i class="nhan-360">360°</i>` : ""}<span>${c.ten}</span>`;
    b.onclick = () => (location.hash = veHash(c.id));
    dai.appendChild(b);
  });
  const nutAnh = document.createElement("button");
  nutAnh.className = "o"; nutAnh.innerHTML = `<img src="${nho("phoi-canh-3-toa")}" alt="" loading="lazy"><span>Ảnh phối cảnh</span>`;
  nutAnh.onclick = () => moAnhLon(D.canh.filter((c) => c.id !== "top_view").map((c) => ({ anh: c.anh, ten: c.ten })), 0);
  dai.appendChild(nutAnh);
  $("#nutGallery").onclick = () => $(".chan").classList.toggle("dong-dai");

  // ---------- Bảng bên ----------
  const bang = $("#bang"), bangNoi = $("#bangNoi");
  function moBang(html) {
    bangNoi.innerHTML = html; bang.classList.add("mo"); bang.setAttribute("aria-hidden", "false"); bang.scrollTop = 0;
  }
  function dongBang() { bang.classList.remove("mo"); bang.setAttribute("aria-hidden", "true"); }

  function moThongTin() {
    moBang(`<div class="phu-de">Tổng quan dự án</div><h2>${D.ten}</h2>
      <p>Dự án cao cấp đầu tiên định hình phong cách sống hạng sang phía Nam Hà Nội, theo đuổi chuẩn sống xanh quốc tế EDGE.</p>
      <dl>${D.thongTin.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
      <img class="anh-bang" src="${anh("phoi-canh-3-toa")}" alt="Phối cảnh 3 toà" data-phong="phoi-canh-3-toa">
      <p class="ghi">Thông tin tham khảo theo tài liệu chủ đầu tư, có thể thay đổi.</p>`);
  }
  const SANH = { SM1: "sanh_ivy", SM3: "sanh_seren" };
  function moCanHo(ma = "SM2") {
    const toa = D.toa[ma] || D.toa.SM2;
    const tab = Object.keys(D.toa).map((k) => `<span style="cursor:pointer;${k === ma ? "border-color:var(--dong-sang);color:var(--dong-sang)" : ""}" data-toa="${k}">${D.toa[k].ten}</span>`).join("");
    moBang(`<div class="the-nho" style="margin-bottom:24px">${tab}</div>
      <div class="phu-de">Toà ${toa.ma}</div><h2>${toa.ten}</h2><p>${toa.mo}</p>
      ${toa.so ? `<div class="so-lon">${toa.so.map(([a, b]) => `<div><b>${b}</b><span>${a}</span></div>`).join("")}</div>` : ""}
      ${toa.loai ? `<h3>Cơ cấu căn hộ</h3><div class="the-nho">${toa.loai.map((x) => `<span>${x}</span>`).join("")}</div>` : ""}
      ${toa.anh ? `<h3>Mặt bằng tầng điển hình ${toa.tang}</h3><img class="anh-bang" src="${anh(toa.anh)}" alt="Mặt bằng ${toa.ten}" data-phong="${toa.anh}">
        <button class="nut-vien" data-mb="${D.matBang.findIndex((m) => m.anh === toa.anh)}">XEM MẶT BẰNG LỚN</button>` : `<p class="ghi">Mặt bằng căn hộ toà này đang cập nhật.</p>`}
      ${LAY[ma] ? `<h3>Mặt bằng căn điển hình</h3><div class="luoi-can">${LAY[ma].ds.map((l) => `<button data-layout="${l.id}"><img src="${nho(l.anh)}" alt="" loading="lazy"><b>${l.ten.split(" · ")[0]}</b><span>${so1(l.tim)} m² · ${l.can.length} căn/sàn</span></button>`).join("")}</div>
        <h3>12 căn mỗi sàn</h3><div class="the-nho">${Object.entries(LAY[ma].N.can).map(([m, c]) => `<span data-can-mo="${m}" style="cursor:pointer"><i class="cham-mau" style="background:${LAY[ma].N.mau[c[2]]}"></i>${m.slice(4)} · ${c[2]}</span>`).join("")}</div>
        <button class="nut-vien" data-noc="1">XEM MẶT BẰNG TRÊN NÓC TOÀ</button>` : ""}
      ${SANH[ma] ? `<button class="nut-vien" data-canh="${SANH[ma]}">XEM SẢNH TOÀ 360°</button>` : ""}
      <button class="nut-vien" data-canh="bird_view">XEM TOÀ TRÊN BIRD VIEW 360°</button>`);
    $$("[data-canh]", bangNoi).forEach((b) => (b.onclick = () => { dongBang(); location.hash = veHash(b.dataset.canh); }));
    $$("[data-toa]", bangNoi).forEach((s) => (s.onclick = () => moCanHo(s.dataset.toa)));
    $$("[data-layout]", bangNoi).forEach((b) => (b.onclick = () => moLayout(b.dataset.layout)));
    $$("[data-can-mo]", bangNoi).forEach((s) => (s.onclick = () => moCan(s.dataset.canMo)));
    $$("[data-noc]", bangNoi).forEach((b) => (b.onclick = () => { dongBang(); denNocTopView(); }));
  }
  function moLayout(id) {
    const L = [...D.layoutSeren, ...layoutLavish].find((l) => l.id === id), lv = L.toa === "SM2";
    moBang(`<div class="phu-de">Toà ${lv ? "Lavish" : "Seren"} · Mặt bằng căn điển hình</div><h2>${L.ten}</h2>
      <div class="so-lon"><div><b>${so1(L.tim)} m²</b><span>Tim tường</span></div><div><b>${so1(L.thong)} m²</b><span>Thông thuỷ</span></div></div>
      <img class="anh-bang nen-kem" src="${anh(L.anh)}" alt="${L.ten}" data-phong="${L.anh}">
      ${bangPhong(L)}${lv ? `<p class="ghi">Ảnh là căn ${L.can[0]}. ${GHI_LAVISH}</p>` : ""}
      <h3>Căn cùng mặt bằng</h3><div class="the-nho">${L.can.map((m) => `<span data-can-mo="${m}" style="cursor:pointer">${m}</span>`).join("")}</div>
      <button class="nut-vien" data-toa-ve="${L.toa || "SM3"}">← TOÀ ${lv ? "LAVISH" : "SEREN"}</button>
      <p class="ghi">Căn đối xứng dùng chung mặt bằng, hướng có thể ngược lại. Thông số theo tài liệu chủ đầu tư, có thể thay đổi.</p>`);
    $$("[data-can-mo]", bangNoi).forEach((s) => (s.onclick = () => moCan(s.dataset.canMo)));
    $$("[data-toa-ve]", bangNoi).forEach((b) => (b.onclick = () => moCanHo(b.dataset.toaVe)));
  }
  // Top view, bật mặt bằng nóc (dùng từ bảng toà Seren — Seren chưa dán lên ảnh 360)
  function denNocTopView() {
    if (canhHien?.id !== "top_view") { history.replaceState(null, "", "#top-view"); moCanh("top_view"); setTimeout(() => denMatBangNoc(), 700); }
    else denMatBangNoc();
  }
  function moTienIch() {
    moBang(`<div class="phu-de">30+ tiện ích</div><h2>Sống cân bằng giữa mạch nguồn cảm hứng</h2>
      <p>Lõi cảnh quan Harmonia Oasis lấy cảm hứng từ ốc đảo Huacachina, nơi giao hoà ánh sáng, gió và nước. Bấm một tiện ích để xem vị trí trên mặt bằng.</p>
      ${D.nhomTienIch.map(([ten, ds]) => `<h3>${ten}</h3><ul class="ds-ti">${ds.map((k) => `<li><button data-ti="${k}"><i>${k}</i>${D.tienIch[k]}</button></li>`).join("")}</ul>`).join("")}
      <h3>Mặt bằng tiện ích tầng 2 · Toà Lavish</h3>
      <img class="anh-bang" src="${anh("mat-bang-tien-ich-t2")}" alt="Mặt bằng tiện ích tầng 2" data-phong="mat-bang-tien-ich-t2">
      <img class="anh-bang" src="${anh("gym")}" alt="Phòng gym" data-phong="gym">`);
    $$("[data-ti]", bangNoi).forEach((b) => (b.onclick = () => chiTienIch(b.dataset.ti)));
  }
  // ---------- Mặt bằng căn hộ trên nóc ----------
  function datNoc(bat) {
    hienNoc = bat;
    document.body.classList.toggle("co-noc", bat);
    $("#nutNoc").classList.toggle("tat", !bat);
    if (canhHien?.matBang && window.Xem360?.sanSang) bat ? Xem360.hienMatBang(D) : Xem360.anMatBang();
  }
  function denMatBangNoc() {
    // Kiểu vr360: bay tới nóc Lavish trong ảnh 360 bird view (trừ khi đang ở top view phẳng)
    if (canhHien?.id !== "top_view") {
      const bv = () => { datNoc(true); window.Xem360.bayToiMB(D); };
      if (canhHien?.id === "bird_view") bv();
      else { history.replaceState(null, "", "#bird-view"); moCanh("bird_view"); moXong.then(() => setTimeout(bv, 200)); }
      return;
    }
    datNoc(true);
    const x0 = Math.min(...NOCS.map((n) => n.khung[0])), y0 = Math.min(...NOCS.map((n) => n.khung[1]));
    const x1 = Math.max(...NOCS.map((n) => n.khung[0] + n.khung[2])), y1 = Math.max(...NOCS.map((n) => n.khung[1] + n.khung[3]));
    const k = [x0, y0, x1 - x0, y1 - y0], cx = k[0] + k[2] / 2, cy = k[1] + k[3] / 2;
    const bay = () => {
      const v = khung.getBoundingClientRect();
      // vừa khít toà trong khung nhìn, chừa chỗ cho đầu/chân trang
      // đặt toà giữa khoảng trống: dưới chú thích (hoặc đầu trang), trên thanh Gallery
      const ct = $("#chuThich"); ct.style.visibility = "hidden"; document.body.classList.add("gan-noc");
      const tren = Math.max(80, ct.getBoundingClientRect().bottom + 12) - v.top;
      ct.style.visibility = "";
      const duoi = $("#dai").getBoundingClientRect().top - 14 - v.top;
      const s = Math.min((v.width * 0.8) / (xem.t.W * k[2]), (duoi - tren) / (xem.t.H * k[3]));
      xem.denDiem(cx, cy + (v.height / 2 - (tren + duoi) / 2) / (s * xem.t.H), s);
    };
    if (canhHien?.id !== "top_view") { history.replaceState(null, "", "#top-view"); moCanh("top_view"); setTimeout(bay, 650); }
    else bay();
  }
  const so1 = (v) => v.toFixed(1).replace(".", ",");
  // Toà Lavish: CĐT không có bản vẽ riêng từng căn → ảnh cắt từ mặt bằng tầng (cong-cu/greenera_lavish_can.py), đúng hướng từng căn
  const anhLavish = (ma) => `can-lavish-${ma.slice(4)}`;
  const layoutLavish = [];
  Object.entries(D.matBangNoc.can).forEach(([m, [, , loai, tim, thong]]) => {
    const l = layoutLavish.find((x) => x.loai === loai && x.tim === tim);
    if (l) l.can.push(m);
    else layoutLavish.push({ id: `lv${layoutLavish.length + 1}`, toa: "SM2", loai, tim, thong, ten: `Căn hộ ${loai} · ${so1(tim)} m²`, anh: anhLavish(m), can: [m] });
  });
  const LAY = { SM2: { ds: layoutLavish, N: D.matBangNoc }, SM3: { ds: D.layoutSeren, N: D.matBangNoc3 } };
  const layoutCua = (ma) => (ma.startsWith("SM3") ? D.layoutSeren : layoutLavish).find((l) => l.can.includes(ma));
  const GHI_LAVISH = "Mặt bằng căn cắt từ mặt bằng tầng điển hình của chủ đầu tư, đúng hướng căn. Chủ đầu tư chưa công bố diện tích từng phòng của toà Lavish.";
  const bangPhong = (L) => L.phong ? `<h3>Diện tích từng phòng</h3><dl class="ds-phong">${L.phong.map(([a, b]) => `<div><dt>${a}</dt><dd>${so1(b)} m²</dd></div>`).join("")}</dl>` : "";
  function moCan(ma) {
    reCan(null);
    const N = nocCua(ma), toa = D.toa[N.toa];
    const [, , loai, tim, thong, tho] = N.can[ma];
    $$(".d-can").forEach((x) => x.classList.toggle("sang", x.dataset.can === ma));
    const L = layoutCua(ma), lv = N.toa === "SM2";
    const anhL = lv ? anhLavish(ma) : L?.anh;
    const cung = L ? L.can : [ma];
    moBang(`<div class="phu-de">Toà ${toa.ten.replace("Toà ", "").toLowerCase().replace(/^./, (c) => c.toUpperCase())} · ${N.tang}</div><h2>Căn ${ma}</h2>
      <div class="the-nho" style="margin-top:14px"><span style="background:${N.mau[loai]};color:#2f3222;border-color:transparent">${loai}</span>${tho ? "<span>Bàn giao thô</span>" : ""}</div>
      <div class="so-lon"><div><b>${so1(tim)} m²</b><span>Tim tường</span></div><div><b>${so1(thong)} m²</b><span>Thông thuỷ</span></div></div>
      ${L ? `<h3>Mặt bằng căn ${lv ? ma : "điển hình"}</h3><img class="anh-bang nen-kem" src="${anh(anhL)}" alt="Mặt bằng căn ${ma}" data-phong="${anhL}">${bangPhong(L)}
        ${lv ? `<p class="ghi">${GHI_LAVISH}</p>` : L.tim !== tim ? `<p class="ghi">Bảng phòng theo căn mẫu ${so1(L.tim)} m² cùng thiết kế.</p>` : ""}` : ""}
      <h3>Căn cùng mặt bằng</h3><div class="the-nho">${cung.map((m) => `<span data-can-mo="${m}" style="cursor:pointer;${m === ma ? "border-color:var(--dong-sang);color:var(--dong-sang)" : ""}">${m}</span>`).join("")}</div>
      <h3>Mặt bằng tầng điển hình</h3>
      <img class="anh-bang" src="${anh(toa.anh)}" alt="Mặt bằng ${toa.ten}" data-phong="${toa.anh}">
      <button class="nut-vang nut-bg-can" data-bao-gia="${ma}">NHẬN BÁO GIÁ CĂN ${ma}</button>
      <p class="ghi">${L && !lv ? "Căn đối xứng dùng chung mặt bằng, hướng có thể ngược lại. " : ""}Diện tích theo mặt bằng tham khảo của chủ đầu tư, có thể thay đổi.</p>`);
    $$("[data-can-mo]", bangNoi).forEach((s) => (s.onclick = () => moCan(s.dataset.canMo)));
    $$("[data-bao-gia]", bangNoi).forEach((b) => (b.onclick = () => moBaoGia(b.dataset.baoGia)));
  }

  // ---------- Nhận báo giá: form → Google Sheets ----------
  const LOAI_BG = ["1PN", "2PN", "3PN", "4PN", "Chưa rõ"];
  function moBaoGia(can = "") {
    const N = can ? nocCua(can) : null;
    const loai = N ? N.can[can][2].split(" ")[0] : "";
    moBang(`<div class="phu-de">Greenera Southmark</div><h2>Nhận báo giá</h2>
      <p>Để lại thông tin, chuyên viên sẽ gửi bảng giá, chính sách bán hàng và quỹ căn mới nhất.</p>
      <form id="formBG" class="form-bg" novalidate>
        <label>Họ và tên<input name="ten" autocomplete="name" maxlength="80" required></label>
        <label>Số điện thoại<input name="sdt" type="tel" inputmode="tel" autocomplete="tel" maxlength="15" required></label>
        <fieldset><legend>Loại căn quan tâm</legend><div class="chon-bg">${LOAI_BG.map((l) => `<label><input type="radio" name="loai" value="${l}"${l === loai ? " checked" : ""}><span>${l}</span></label>`).join("")}</div></fieldset>
        <label>Căn quan tâm<input name="can" value="${can}" maxlength="40" placeholder="Ví dụ SM3.05"></label>
        <label>Lời nhắn<textarea name="nhan" rows="3" maxlength="500" placeholder="Thời gian tiện gọi, ngân sách…"></textarea></label>
        <input name="web" class="bay" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="loi-bg" role="alert"></p>
        <button class="nut-vang" type="submit">GỬI THÔNG TIN</button>
        <p class="ghi">Thông tin chỉ dùng để tư vấn dự án này.</p>
      </form>`);
    const f = $("#formBG"), loi = $(".loi-bg", f);
    f.onsubmit = async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      if (d.web) return; // ô bẫy: máy spam điền vào
      const sdt = d.sdt.replace(/[\s.\-()]/g, "").replace(/^\+?84/, "0");
      if (d.ten.trim().length < 2) { loi.textContent = "Anh/chị vui lòng nhập họ tên."; f.ten.focus(); return; }
      if (!/^0\d{9}$/.test(sdt)) { loi.textContent = "Số điện thoại chưa đúng (10 số, bắt đầu bằng 0)."; f.sdt.focus(); return; }
      loi.textContent = "";
      const nut = $("button[type=submit]", f);
      nut.disabled = true; nut.textContent = "ĐANG GỬI…";
      const goi = new URLSearchParams({ ten: d.ten.trim(), sdt, loai: d.loai || "", can: d.can.trim(), nhan: d.nhan.trim(), trang: location.href.split("#")[0] + (location.hash || ""), canh: canhHien?.ten || "" });
      try {
        if (!D.linkSheets) { nut.disabled = false; nut.textContent = "GỬI THÔNG TIN"; loi.textContent = "Bản xem thử: form sẽ gửi về Google Sheets khi tour được gắn lên web chính thức."; return; }
        // Apps Script không trả CORS: gửi kiểu no-cors, gửi đi được là coi như xong
        await fetch(D.linkSheets, { method: "POST", mode: "no-cors", body: goi });
        bangNoi.innerHTML = `<div class="phu-de">Greenera Southmark</div><h2>Đã nhận thông tin</h2>
          <p>Cảm ơn anh/chị ${d.ten.trim().split(" ").pop()}. Chuyên viên sẽ liên hệ trong thời gian sớm nhất.</p>
          <button class="nut-vien" data-dong-bg>TIẾP TỤC THAM QUAN</button>`;
        $("[data-dong-bg]", bangNoi).onclick = dongBang;
      } catch {
        nut.disabled = false; nut.textContent = "GỬI THÔNG TIN";
        loi.textContent = "Chưa gửi được. Anh/chị vui lòng thử lại sau ít phút.";
      }
    };
  }
  $("#nutBaoGia").onclick = () => moBaoGia();
  // Lọc theo loại căn: sáng mọi căn cùng loại ở cả 2 toà (Top view + Bird view)
  let locLoai = null;
  const dem = (l) => NOCS.reduce((n, N) => n + Object.values(N.can).filter((c) => c[2] === l).length, 0);
  function apLoc() {
    const ds = locLoai ? NOCS.flatMap((N) => Object.entries(N.can).filter(([, c]) => c[2] === locLoai).map(([m]) => m)) : [];
    $$(".noc-vung").forEach((v) => v.classList.toggle("co-sang", !!locLoai));
    $$(".noc-vung polygon").forEach((v) => v.classList.toggle("sang", ds.includes(v.dataset.can)));
    $$(".d-can").forEach((v) => v.classList.toggle("mo-loc", !!locLoai && !ds.includes(v.dataset.can)));
    $$("#chuThich [data-loai]").forEach((b) => b.classList.toggle("chon", b.dataset.loai === locLoai));
    $("#chuThich").classList.toggle("dang-loc", !!locLoai);
    window.Xem360?.loc?.(ds);
  }
  // chú thích màu loại căn
  const MAU = Object.assign({}, ...NOCS.slice().reverse().map((n) => n.mau));
  $("#chuThich").innerHTML = `<div class="ct-dau">Mặt bằng căn hộ điển hình<small>${NOCS.map((n) => `${D.toa[n.toa].ten.replace("Toà ", "")} ${n.tang.replace("Tầng ", "")}`).join(" · ")}</small></div>
    ${["1PN", "2PN", "2PN Sân vườn", "3PN", "3PN Dual-key", "3PN Sân vườn", "4PN", "4PN Sân vườn"].filter((l) => MAU[l]).map((l) => `<button type="button" data-loai="${l}"><i style="background:${MAU[l]}"></i>${l}<b>${dem(l)}</b></button>`).join("")}
    <small class="ct-goi">Bấm loại căn để lọc</small>`;
  $$("#chuThich [data-loai]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); locLoai = locLoai === b.dataset.loai ? null : b.dataset.loai; apLoc(); }));
  $("#nutNoc").onclick = () => { datNoc(!hienNoc); if (hienNoc) denMatBangNoc(); };

  function chiTienIch(so) {
    if (+so <= 8 && hienNoc) datNoc(false);
    const toi = () => {
      const ds = D.diemTopView.filter((p) => p.k === so);
      $$(".d-so").forEach((x) => x.classList.toggle("sang", x.dataset.so === so));
      if (ds.length) xem.denDiem(ds[0].x, ds[0].y, xem.t.min * 2.2);
    };
    if (window.innerWidth < 900) { dongBang(); history.replaceState(null, "", "#top-view"); }
    if (canhHien?.id !== "top_view") { history.replaceState(null, "", "#top-view"); moCanh("top_view"); setTimeout(toi, 700); }
    else toi();
  }

  // ---------- Lớp phủ: mặt bằng / bản đồ / ảnh lớn ----------
  const phu = $("#phu"), phuNoi = $("#phuNoi");
  let banDo = null;
  function moPhu() { phu.classList.add("mo"); phu.setAttribute("aria-hidden", "false"); }
  function dongPhu() { phu.classList.remove("mo"); phu.setAttribute("aria-hidden", "true"); phuNoi.innerHTML = ""; if (banDo) { banDo.remove(); banDo = null; } }

  function moAnhLon(ds, chon = 0) {
    phuNoi.innerHTML = `<div class="phu-tab">${ds.map((m, i) => `<button data-i="${i}">${m.ten}</button>`).join("")}</div>
      <div class="phu-anh"><img alt=""></div>`;
    moPhu();
    const vung = $(".phu-anh", phuNoi), im = $("img", vung);
    const x = taoXem(vung, im, { phu: true });
    const chonAnh = (i) => {
      $$(".phu-tab button", phuNoi).forEach((b) => b.classList.toggle("chon", +b.dataset.i === i));
      const m = new Image();
      m.onload = () => { im.src = m.src; im.style.width = m.naturalWidth + "px"; im.style.height = m.naturalHeight + "px"; x.datAnh(m.naturalWidth, m.naturalHeight); x.vua(0.5, 0.5, 0.96); };
      m.src = anh(ds[i].anh);
    };
    $$(".phu-tab button", phuNoi).forEach((b) => (b.onclick = () => chonAnh(+b.dataset.i)));
    chonAnh(chon);
  }

  function moViTri() {
    phuNoi.innerHTML = `<div class="phu-tab"><button class="chon" data-v="map">Bản đồ</button><button data-v="ve">Bản đồ liên kết vùng</button></div>
      <div id="banDo"></div>`;
    moPhu();
    $$("[data-v]", phuNoi).forEach((b) => (b.onclick = () => {
      if (b.dataset.v === "ve") { dongPhu(); moAnhLon([{ anh: "vi-tri-ban-do", ten: "Bản đồ liên kết vùng" }]); }
    }));
    if (!window.L) {
      $("#banDo").innerHTML = `<p style="padding:40px;text-align:center">Không tải được bản đồ. Kiểm tra kết nối mạng.</p>`;
      return;
    }
    const V = D.viTri;
    banDo = L.map("banDo", { zoomControl: false, attributionControl: true }).setView(V.duAn, 14);
    L.control.zoom({ position: "topright" }).addTo(banDo);
    const duong = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" });
    const veTinh = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "Ảnh vệ tinh © Esri" });
    duong.addTo(banDo);
    let loi = 0;
    duong.on("tileerror", () => {
      if (++loi !== 4) return;
      banDo.remove(); banDo = null;
      $("#banDo").innerHTML = `<img class="ban-do-thay" src="${anh("vi-tri-ban-do")}" alt="Bản đồ liên kết vùng">`;
      $("#banDo").appendChild(box);
    });
    L.control.layers({ "Bản đồ": duong, "Vệ tinh": veTinh }, null, { position: "topright" }).addTo(banDo);
    L.marker(V.duAn, { icon: L.divIcon({ className: "", html: `<div class="ghim"><b>GREENERA SOUTHMARK</b><i></i><u></u></div>`, iconSize: [0, 0], iconAnchor: [0, 0] }) })
      .addTo(banDo);
    V.diem.forEach((d) => L.marker(d.ll, { icon: L.divIcon({ className: "", html: `<div class="nhan-bd">${d.t}</div>`, iconSize: [0, 0] }) }).addTo(banDo));
    const box = document.createElement("div");
    box.className = "ban-do-chu";
    box.classList.toggle("thu", window.innerWidth < 900 || window.innerHeight < 700);
    box.innerHTML = `<h3 role="button" tabindex="0">HẠ TẦNG PHÍA NAM<i></i></h3>${V.hạTang.map(([a, b]) => `<div>${a}<span>${b}</span></div>`).join("")}`;
    $("#banDo").appendChild(box);
    L.DomEvent.disableClickPropagation(box);
    box.querySelector("h3").onclick = () => box.classList.toggle("thu");
  }

  // ---------- Điều hướng ----------
  // Đường link dùng gạch ngang (bird-view), dữ liệu dùng gạch dưới (bird_view)
  function veHash(id) { return id.replace(/_/g, "-"); }
  function tuHash(h) { return h.replace(/-/g, "_"); }
  const MO = {
    can_ho: () => moCanHo("SM2"),
    tien_ich: moTienIch,
    thong_tin: moThongTin,
    mat_bang: () => moAnhLon(D.matBang, 0),
    vi_tri: moViTri,
  };
  function theoHash() {
    const h = tuHash(location.hash.slice(1)) || "bird_view";
    if (D.canh.some((c) => c.id === h) || la360(h)) { dongPhu(); dongBang(); moCanh(h); return; }
    if (!canhHien) moCanh("bird_view");
    if (MO[h]) {
      if (["mat_bang", "vi_tri"].includes(h)) { dongBang(); MO[h](); } else { dongPhu(); MO[h](); }
      $$(".menu button").forEach((b) => b.classList.toggle("chon", b.dataset.mo === h));
    }
  }
  window.addEventListener("hashchange", theoHash);

  $$(".menu button").forEach((b) => (b.onclick = () => {
    $("#menu").classList.remove("mo");
    if (location.hash === "#" + veHash(b.dataset.mo)) theoHash(); else location.hash = veHash(b.dataset.mo);
  }));
  $("#nutMenu").onclick = () => $("#menu").classList.toggle("mo");
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-dong]")) {
      const trongPhu = e.target.closest("#phu");
      trongPhu ? dongPhu() : dongBang();
      history.replaceState(null, "", "#" + veHash(canhHien?.id || "bird_view"));
      $$(".menu button").forEach((b) => b.classList.toggle("chon", b.dataset.mo === canhHien?.id));
    }
    const p = e.target.closest("[data-phong]");
    if (p) {
      const ten = p.dataset.phong;
      const LS = D.layoutSeren.map((l) => ({ anh: l.anh, ten: l.ten }));
      const LV = Object.entries(D.matBangNoc.can).map(([m, c]) => ({ anh: anhLavish(m), ten: `Căn ${m} · ${c[2]} · ${so1(c[3])} m²` }));
      const ds = [D.matBang, LS, LV].find((d) => d.some((m) => m.anh === ten)) || [{ anh: ten, ten: p.alt || "Ảnh" }];
      moAnhLon(ds, Math.max(0, ds.findIndex((m) => m.anh === ten)));
    }
    const mb = e.target.closest("[data-mb]");
    if (mb) moAnhLon(D.matBang, +mb.dataset.mb);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { dongPhu(); dongBang(); } });

  // Công cụ
  $("#nutNhan").onclick = (e) => { document.body.classList.toggle("an-nhan"); e.currentTarget.classList.toggle("tat"); };
  $("#nutToan").onclick = () => {
    const d = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (d.requestFullscreen) d.requestFullscreen().catch(() => {});
    else bao("Trình duyệt này chưa hỗ trợ toàn màn hình");
  };
  $("#nutChia").onclick = async () => {
    let trongKhung = true;
    try { trongKhung = window.top !== window; } catch { /* khác nguồn */ }
    const url = trongKhung && D.linkChiaSe ? D.linkChiaSe + location.hash : location.href;
    try {
      if (navigator.share) { await navigator.share({ title: D.ten, url }); return; }
    } catch (e) { if (e?.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); bao("Đã chép đường link"); }
    catch { bao(url); }
  };
  function bao(chu) { const t = $("#thongBao"); t.textContent = chu; t.classList.add("hien"); setTimeout(() => t.classList.remove("hien"), 2200); }

  // Tải sẵn ảnh Top view trong lúc khách xem màn chào / Bird view
  setTimeout(() => { const t = new Image(); t.src = anh("top-view"); }, 1500);
  // Màn chào
  $("#batDau").onclick = () => {
    $("#chao").classList.add("an");
    const g = $("#goiY"); g.classList.add("hien"); setTimeout(() => g.classList.remove("hien"), 4200);
  };
  if (location.hash && !["#bird-view", "#bird_view"].includes(location.hash)) $("#chao").classList.add("an");
  theoHash();
})();
