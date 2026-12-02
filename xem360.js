// Trình xem 360: Photo Sphere Viewer + nhãn + mặt bằng căn hộ đặt lên nóc toà (lưới 3D trong cảnh)
import * as THREE from "three";
import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { EquirectangularTilesAdapter } from "@photo-sphere-viewer/equirectangular-tiles-adapter";

let viewer = null, markers = null, luoiMB = null, lanCuoi = performance.now(), dangTu = false;
let goiBam = () => {}, goiCan = () => {}, goiMB = () => {};
let rongHien = 4096, coMB = false;

// Ảnh 8K cắt thành ô 1024 px (anh/360/o/<ảnh>/<cột>_<hàng>.jpg): phóng gần mới tải ô, xa thì dùng bản 4K.
// Ảnh 4K: không có ô, dùng nguyên bản.
function cauHinhAnh(canh) {
  const goc = `anh/360/${canh.anh}.jpg`;
  if ((canh.rong || 4096) > 4096) {
    return {
      baseUrl: goc,
      levels: [{ width: 4096, cols: 8, rows: 4 }, { width: 8192, cols: 8, rows: 4 }],
      tileUrl: (c, r, muc) => (muc === 1 ? `anh/360/o/${canh.anh}/${c}_${r}.jpg` : null),
    };
  }
  return { baseUrl: goc, width: 4096, cols: 8, rows: 4, tileUrl: () => null };
}
// Phóng tối đa ~1,6 lần độ nét thật của ảnh, để không thấy vỡ hạt
function fovNhoNhat(rong) {
  const h = viewer?.container?.clientHeight || window.innerHeight;
  return Math.min(70, Math.max(25, h / ((rong / 360) * 1.6)));
}
function datGioiHan(rong) {
  rongHien = rong;
  viewer.setOption("minFov", fovNhoNhat(rong));
}
// Mức phóng trong du-lieu tính theo khung cũ 25°–100°: đổi sang góc nhìn rồi sang mức của ảnh hiện tại
const fovTheoMuc = (z) => 100 - (z / 100) * 75;
const mucTheoFov = (fov) => Math.max(0, Math.min(100, ((100 - fov) / (100 - viewer.config.minFov)) * 100));

function tao(el) {
  viewer = new Viewer({
    container: el,
    navbar: false,
    loadingTxt: "",
    defaultZoomLvl: 30,
    minFov: 25,
    maxFov: 100,
    mousewheelCtrlKey: false,
    touchmoveTwoFingers: false,
    moveInertia: true,
    adapter: [EquirectangularTilesAdapter, { baseBlur: false, showErrorTile: false }],
    plugins: [[MarkersPlugin, {}]],
  });
  markers = viewer.getPlugin(MarkersPlugin);
  markers.addEventListener("select-marker", ({ marker }) => {
    const d = marker.data || {};
    if (d.can) goiCan(d.can);
    else if (d.mb) goiMB();
    else if (d.toa) goiBam(d.toa);
  });
  const cham = () => (lanCuoi = performance.now());
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach((e) => el.addEventListener(e, cham, { passive: true }));
  // Tự quay chậm khi để yên
  (function quay() {
    if (viewer && dangTu && performance.now() - lanCuoi > 4000 && !document.hidden) {
      const p = viewer.getPosition();
      viewer.rotate({ yaw: p.yaw + 0.0007, pitch: p.pitch });
    }
    requestAnimationFrame(quay);
  })();
  // Nhãn số căn chỉ hiện khi đã phóng gần
  // Nhãn số căn hiện khi góc nhìn hẹp hơn ~66° (tương đương mức 45 của khung cũ)
  const ganNoc = () => document.body.classList.toggle("gan-noc", coMB && viewer.dataHelper.zoomLevelToFov(viewer.getZoomLevel()) <= 66.5);
  window.addEventListener("resize", () => viewer.setOption("minFov", fovNhoNhat(rongHien)));
  viewer.addEventListener("zoom-updated", ganNoc);
  viewer.addEventListener("position-updated", ganNoc);
  window.Xem360.viewer = viewer;
}

// Mặt bằng: 4 góc trên mặt cầu → chiếu xuống mặt phẳng nằm ngang (nóc toà) cho đúng phối cảnh
function datMatBang(cfg) {
  boMatBang();
  const k = 3;
  const diem = cfg.goc.map(([yaw, pitch]) => {
    const v = viewer.dataHelper.sphericalCoordsToVector3({ yaw, pitch });
    return v.multiplyScalar(k / -v.y);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(diem.flatMap((p) => [p.x, p.y, p.z]), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2));
  g.setIndex([0, 3, 1, 1, 3, 2]);
  const tex = new THREE.TextureLoader().load(`anh/${cfg.anh}.webp`, () => viewer.needsUpdate());
  tex.anisotropy = 8;
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthTest: false });
  luoiMB = new THREE.Mesh(g, m);
  luoiMB.renderOrder = 10;
  viewer.renderer.addObject(luoiMB);
  viewer.needsUpdate();
}
function boMatBang() {
  if (!luoiMB) return;
  viewer.renderer.removeObject(luoiMB);
  luoiMB.geometry.dispose(); luoiMB.material.map?.dispose(); luoiMB.material.dispose();
  luoiMB = null;
}

function nhanHtml(n) {
  if (n.kieu === "mb") return `<div class="d-mb${n.trai ? " trai" : ""}"><span class="vong"></span><span class="gach"></span><span class="chu">${n.t}</span></div>`;
  return `<div class="d-toa lon"><span class="the">${n.t}${n.phu ? `<small>${n.phu}</small>` : ""}</span><span class="que"></span><span class="cham"></span></div>`;
}

window.Xem360 = {
  dangKy({ bamToa, bamCan, bamMB }) { goiBam = bamToa; goiCan = bamCan; goiMB = bamMB; },
  async mo(el, canh, D) {
    if (!viewer) tao(el);
    dangTu = true;
    lanCuoi = performance.now() - 2000;
    markers.clearMarkers();
    boMatBang();
    document.body.classList.remove("gan-noc");
    coMB = !!canh.matBang;
    datGioiHan(canh.rong || 4096);
    await viewer.setPanorama(cauHinhAnh(canh), {
      position: { yaw: canh.nhin.yaw, pitch: canh.nhin.pitch },
      zoom: mucTheoFov(fovTheoMuc(canh.nhin.zoom)),
      transition: { speed: 900, rotation: false, effect: "fade" },
      showLoader: false,
    });
    (canh.nhan || []).forEach((n, i) => markers.addMarker({
      id: `n${i}`, position: { yaw: n.yaw, pitch: n.pitch }, html: nhanHtml(n),
      anchor: n.kieu === "mb" ? (n.trai ? "center right" : "center left") : "bottom center",
      data: { toa: n.toa, mb: n.kieu === "mb" }, zIndex: 20,
    }));
    if (canh.matBang && document.body.classList.contains("co-noc")) this.hienMatBang(D);
  },
  hienMatBang(D) {
    const MB = D.matBang360, L = D.matBangNoc;
    if (!viewer) return;
    this.anMatBang();
    datMatBang(MB);
    Object.entries(MB.can).forEach(([ma, [yaw, pitch]]) => {
      const loai = L.can[ma][2];
      markers.addMarker({
        id: `can-${ma}`, position: { yaw, pitch }, anchor: "center center", zIndex: 30, data: { can: ma },
        html: `<div class="d-can" data-can="${ma}"><b style="background:${L.mau[loai]}"></b>${ma.slice(4)}<span class="meo">${ma} · ${loai}</span></div>`,
      });
    });
  },
  anMatBang() {
    boMatBang();
    markers?.getMarkers().filter((m) => m.id.startsWith("can-")).forEach((m) => markers.removeMarker(m.id));
    viewer?.needsUpdate();
  },
  // Bay tới nóc Lavish
  bayToiMB(D) {
    if (!viewer) return;
    const MB = D.matBang360;
    const yaw = MB.goc.reduce((s, g) => s + g[0], 0) / 4, pitch = MB.goc.reduce((s, g) => s + g[1], 0) / 4;
    viewer.animate({ yaw, pitch, zoom: mucTheoFov(fovTheoMuc(55)), speed: "8rpm" })
      .then(() => document.body.classList.toggle("gan-noc", coMB && viewer.dataHelper.zoomLevelToFov(viewer.getZoomLevel()) <= 66.5));
    lanCuoi = performance.now() + 4000;
  },
  dung() { dangTu = false; },
  sanSang: true,
};
window.dispatchEvent(new Event("xem360-san-sang"));
