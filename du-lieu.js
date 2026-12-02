// Dữ liệu tour Greenera Southmark — lấy từ tài liệu CĐT (Hé lộ thông tin, Tài liệu đào tạo đại lý 03/06/2025)
window.DU_LIEU = {
  ten: "Greenera Southmark",
  linkChiaSe: "",
  diaChi: "486 Ngọc Hồi, Thanh Trì, Hà Nội",
  tagline: "Sống giá trị từng khoảnh khắc",

  thongTin: [
    ["Vị trí", "486 Ngọc Hồi, Thanh Trì, Hà Nội"],
    ["Tổng diện tích", "24.282 m²"],
    ["Quy mô", "3 toà tháp · 830 căn hộ · 25–30 tầng"],
    ["Loại hình", "Căn hộ cao cấp · Sân vườn · Duplex · Shophouse"],
    ["Mật độ xây dựng", "33,1%"],
    ["Pháp lý", "Sở hữu lâu dài"],
    ["Chủ đầu tư", "CTCP Tổng Bách Hoá"],
    ["Tư vấn & phát triển", "Ramond Holdings"],
    ["Thiết kế", "Stellar Corp."],
    ["Chứng chỉ xanh", "EDGE cấp độ 1 — tiết kiệm 23,17% năng lượng, 30,89% nước, 22% vật liệu"],
  ],

  toa: {
    SM1: { ten: "Toà IVY", ma: "SM1", mo: "Toà tháp IVY trong cụm 3 toà Greenera Southmark." },
    SM2: {
      ten: "Toà LAVISH", ma: "SM2",
      mo: "Vị trí “hồng tâm” kết nối toàn khu, ôm trọn tầm nhìn nội khu ra suối Harmonia. Kiến trúc cảm hứng nghỉ dưỡng 5 sao.",
      so: [["Số tầng", "30 tầng"], ["Số căn", "324 căn"], ["Diện tích", "78 – 290 m²"], ["Mật độ", "12 căn/sàn"]],
      loai: ["2PN", "3PN", "4PN", "3PN Dual-key", "3PN Sân vườn", "4PN Sân vườn", "Duplex"],
      anh: "mat-bang-lavish",
    },
    SM3: { ten: "Toà SEREN", ma: "SM3", mo: "Toà tháp SEREN trong cụm 3 toà Greenera Southmark." },
  },

  // Số trên tổng mặt bằng → tên tiện ích (theo chú thích của CĐT)
  tienIch: {
    "01": "Bể bơi bốn mùa", "02": "Gym", "03": "Kid Cafe", "04": "Gaming Zone",
    "05": "Tổ hợp Aerobic & Yoga", "06": "Sinh hoạt cộng đồng", "07": "Khu thư giãn", "08": "Khu đọc sách",
    "09": "Đài phun nước", "10": "Artwork", "11": "Suối Harmonia", "12": "Gym ngoài trời",
    "13": "Sân Pickleball", "14": "Sân bóng rổ", "15": "Điểm thư giãn ngoài trời", "16": "Cầu ánh sáng",
    "17": "Vườn thư giãn", "18": "Chòi nghỉ Rhythm", "19": "Vườn cảnh quan", "20": "Lala Camping BBQ",
    "21": "Đường dạo", "22": "Sân chơi liên hoàn", "23": "Suối nước", "24": "Vườn thiền",
    "25": "Thang bộ", "26": "Đường dạo cảnh quan", "27": "Cầu Sunset", "28": "Cổng chào",
    "29": "Vườn nhiệt đới", "30": "Sân chơi nước", "31": "Suối nước decor",
  },
  nhomTienIch: [
    ["Trong nhà", ["01", "02", "03", "04", "05", "06", "07", "08"]],
    ["Ngoài trời", ["09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31"]],
  ],

  // Cảnh: ảnh + nhãn (x, y theo tỉ lệ 0–1 của ảnh)
  diemTopView: [{"k": "09", "x": 0.537, "y": 0.5734}, {"k": "01", "x": 0.4359, "y": 0.3157}, {"k": "05", "x": 0.4245, "y": 0.389}, {"k": "02", "x": 0.405, "y": 0.4042}, {"k": "13", "x": 0.4937, "y": 0.6528}, {"k": "14", "x": 0.4971, "y": 0.6069}, {"k": "12", "x": 0.4982, "y": 0.5665}, {"k": "12", "x": 0.5413, "y": 0.464}, {"k": "11", "x": 0.4897, "y": 0.5187}, {"k": "16", "x": 0.5696, "y": 0.5653}, {"k": "21", "x": 0.5839, "y": 0.5276}, {"k": "22", "x": 0.5631, "y": 0.5009}, {"k": "23", "x": 0.5698, "y": 0.4005}, {"k": "23", "x": 0.3861, "y": 0.5088}, {"k": "29", "x": 0.4046, "y": 0.4822}, {"k": "24", "x": 0.5083, "y": 0.4661}, {"k": "25", "x": 0.5744, "y": 0.4837}, {"k": "17", "x": 0.4578, "y": 0.499}, {"k": "30", "x": 0.4425, "y": 0.4837}, {"k": "27", "x": 0.4283, "y": 0.4669}, {"k": "31", "x": 0.4425, "y": 0.524}, {"k": "31", "x": 0.5557, "y": 0.4399}, {"k": "18", "x": 0.4974, "y": 0.4036}, {"k": "25", "x": 0.4758, "y": 0.3852}, {"k": "27", "x": 0.5, "y": 0.3303}, {"k": "19", "x": 0.581, "y": 0.244}, {"k": "19", "x": 0.6395, "y": 0.2901}, {"k": "20", "x": 0.5529, "y": 0.6404}, {"k": "15", "x": 0.47, "y": 0.5187}, {"k": "25", "x": 0.4761, "y": 0.5788}, {"k": "10", "x": 0.477, "y": 0.4315}, {"k": "03", "x": 0.4426, "y": 0.3678}, {"k": "06", "x": 0.537, "y": 0.3439}, {"k": "08", "x": 0.5427, "y": 0.3861}, {"k": "07", "x": 0.5493, "y": 0.3186}, {"k": "04", "x": 0.4579, "y": 0.297}, {"k": "26", "x": 0.8398, "y": 0.7309}, {"k": "26", "x": 0.6003, "y": 0.768}, {"k": "28", "x": 0.5493, "y": 0.7258}, {"k": "19", "x": 0.454, "y": 0.7887}, {"k": "25", "x": 0.4876, "y": 0.1646}, {"k": "SM2", "x": 0.4179, "y": 0.3032}, {"k": "SM3", "x": 0.535, "y": 0.2899}, {"k": "SM1", "x": 0.4277, "y": 0.5794}, {"k": "NT", "x": 0.6248, "y": 0.3741}],

  // Cảnh 360 (ảnh Akai gửi 2/12/2026 từ 2 bộ Kuula: 11 ảnh phối cảnh CĐT + 3 ảnh flycam thực tế)
  // nhin = hướng nhìn lúc mở (radian): yaw quay phải, pitch ngẩng lên; zoom 0–100
  canh360: [
    { id: "bird_view", ten: "Bird view", anh: "render-03", rong: 8192, nhin: { yaw: -2.16, pitch: -0.95, zoom: 30 }, matBang: true,
      nhan: [
        { yaw: -1.46124, pitch: -1.28815, t: "Toà SEREN", phu: "SM3", toa: "SM3" },
        { yaw: 2.8534, pitch: -1.20688, t: "Toà IVY", phu: "SM1", toa: "SM1" },
        { yaw: -2.40, pitch: -0.875, t: "Mặt bằng căn hộ điển hình", kieu: "mb" },
      ] },
    { id: "hoang_hon", ten: "Toàn cảnh hoàng hôn", anh: "render-01", rong: 8192, nhin: { yaw: 0, pitch: -0.12, zoom: 35 } },
    { id: "ven_song", ten: "Toàn cảnh ven sông", anh: "render-02", rong: 8192, nhin: { yaw: 0, pitch: -0.1, zoom: 35 } },
    { id: "noi_khu_cao", ten: "Nội khu trên cao", anh: "render-06", nhin: { yaw: 0, pitch: -0.15, zoom: 25 } },
    { id: "chan_de_360", ten: "Chân đế & công viên", anh: "render-08", nhin: { yaw: 0, pitch: -0.1, zoom: 20 } },
    { id: "ho_canh_quan", ten: "Hồ cảnh quan", anh: "render-04", nhin: { yaw: 0, pitch: -0.08, zoom: 20 } },
    { id: "dai_phun_nuoc", ten: "Vườn đài phun nước", anh: "render-05", nhin: { yaw: 0, pitch: -0.1, zoom: 20 } },
    { id: "loi_dao", ten: "Lối dạo chân đế", anh: "render-07", nhin: { yaw: 0.6, pitch: 0.05, zoom: 15 } },
    { id: "pho_thuong_mai", ten: "Phố thương mại", anh: "render-09", nhin: { yaw: 0, pitch: 0.05, zoom: 15 } },
    { id: "sanh_seren", ten: "Sảnh toà Seren", anh: "render-10", rong: 8192, nhin: { yaw: 0, pitch: 0.05, zoom: 15 } },
    { id: "sanh_ivy", ten: "Sảnh toà Ivy", anh: "render-11", nhin: { yaw: 0, pitch: 0.05, zoom: 15 } },
    { id: "thuc_te_1", ten: "Flycam thực tế 1", anh: "flycam-1", nhin: { yaw: 0, pitch: -0.25, zoom: 25 }, thucTe: true },
    { id: "thuc_te_2", ten: "Flycam thực tế 2", anh: "flycam-2", nhin: { yaw: 0, pitch: -0.3, zoom: 25 }, thucTe: true },
    { id: "thuc_te_3", ten: "Flycam thực tế 3", anh: "flycam-3", nhin: { yaw: 0, pitch: -0.25, zoom: 25 }, thucTe: true },
  ],

  // Mặt bằng Lavish đặt lên nóc toà trong ảnh Bird view: 4 góc ảnh (trên-trái, trên-phải, dưới-phải, dưới-trái)
  // đo bằng khung nhìn thẳng xuống của render-03, mặt bằng giữ hướng gốc của CĐT
  matBang360: {
    anh: "mat-bang-lavish-360",
    goc: [[-1.89765, -1.02134], [-2.62066, -1.34789], [-2.97323, -0.97825], [-2.42347, -0.84836]],
    can: {
      "SM2.01": [-2.12598, -1.00873], "SM2.02": [-2.00557, -1.05473], "SM2.03": [-2.13192, -1.14871], "SM2.04": [-2.31694, -1.10981],
      "SM2.05": [-2.64231, -1.09639], "SM2.06": [-2.80988, -1.12031], "SM2.07": [-2.88195, -1.02051], "SM2.08": [-2.76193, -0.98504],
      "SM2.09": [-2.60172, -1.01286], "SM2.10": [-2.5031, -1.02163], "SM2.11": [-2.39888, -1.02363], "SM2.12": [-2.30688, -1.02283],
    },
  },

  // Thứ tự dải ảnh dưới cùng
  dai: ["bird_view", "top_view", "hoang_hon", "ven_song", "noi_khu_cao", "chan_de_360", "ho_canh_quan", "dai_phun_nuoc", "loi_dao",
    "pho_thuong_mai", "sanh_seren", "sanh_ivy", "thuc_te_1", "thuc_te_2", "thuc_te_3"],

  canh: [
    {
      id: "top_view", ten: "Top view", anh: "top-view",
      nhan: [
        { x: 0.60, y: 0.905, t: "Đường Ngọc Hồi", kieu: "duong" },
        { x: 0.935, y: 0.30, t: "Đường 70 · Phan Trọng Tuệ", kieu: "duong" },
        { x: 0.58, y: 0.13, t: "Hồ cảnh quan", kieu: "nho" },
      ],
    },
    {
      id: "toan_canh", ten: "Toàn cảnh", anh: "toan-canh-ho",
      nhan: [
        { x: 0.545, y: 0.21, t: "Greenera Southmark", phu: "3 toà · 25–30 tầng", kieu: "toa-lon" },
        { x: 0.655, y: 0.34, t: "Mặt bằng căn hộ điển hình", kieu: "mb" },
      ],
    },
    { id: "lavish", ten: "Toà Lavish", anh: "toan-canh-lavish", nhan: [{ x: 0.815, y: 0.42, t: "Mặt bằng căn hộ điển hình", kieu: "mb" }] },
    {
      id: "ba_toa", ten: "3 toà tháp", anh: "phoi-canh-3-toa",
      nhan: [
        { x: 0.545, y: 0.06, t: "Toà LAVISH", phu: "SM2 · 30 tầng", kieu: "toa-lon", mo: "SM2" },
        { x: 0.70, y: 0.30, t: "Mặt bằng căn hộ điển hình", kieu: "mb" },
      ],
    },
    { id: "chan_de", ten: "Chân đế & cảnh quan", anh: "chan-de-lavish", nhan: [] },
    { id: "duong_pho", ten: "Mặt đường", anh: "phoi-canh-duong", nhan: [] },
    { id: "gym", ten: "Gym", anh: "gym", nhan: [] },
  ],

  // Mặt bằng căn hộ điển hình tầng 03–28 Toà Lavish đặt lên nóc toà trên Top view
  // (ảnh mặt bằng CĐT tách nền, xoay 90° theo la bàn; khung = x, y, rộng, cao theo tỉ lệ ảnh top view)
  matBangNoc: {
    toa: "SM2", anh: "mat-bang-lavish-noc", khung: [0.3823, 0.222, 0.101, 0.2298],
    tang: "Tầng 03 – 28",
    // mã: [x, y, loại, DT tim tường, DT thông thuỷ, bàn giao thô (vùng nét đứt đỏ trên mặt bằng CĐT)]
    can: {
      "SM2.01": [0.454, 0.2439, "3PN Dual-key", 133.2, 124.4],
      "SM2.02": [0.4741, 0.2541, "4PN Sân vườn", 155.3, 145.6],
      "SM2.03": [0.4741, 0.3202, "4PN", 156.4, 145.7],
      "SM2.04": [0.4529, 0.3278, "3PN", 138.4, 128.8],
      "SM2.05": [0.4283, 0.3863, "3PN", 138.4, 128.8, true],
      "SM2.06": [0.4269, 0.4297, "4PN", 156.4, 145.7, true],
      "SM2.07": [0.3976, 0.4297, "4PN Sân vườn", 155.3, 144.6, true],
      "SM2.08": [0.3926, 0.3863, "3PN Sân vườn", 132.7, 124.2, true],
      "SM2.09": [0.41, 0.3494, "2PN", 85.0, 78.4],
      "SM2.10": [0.4195, 0.3278, "2PN", 85.8, 78.9],
      "SM2.11": [0.4288, 0.3046, "2PN", 85.8, 78.9],
      "SM2.12": [0.4372, 0.2847, "2PN", 85.0, 78.4],
    },
    // màu loại căn theo chú thích của CĐT
    mau: { "2PN": "#d8d4a0", "3PN": "#ebe7dc", "3PN Dual-key": "#c2ad8f", "3PN Sân vườn": "#9a8b66", "4PN": "#a9b9a0", "4PN Sân vườn": "#a3a46e" },
  },

  matBang: [
    { anh: "top-view", ten: "Tổng mặt bằng tiện ích" },
    { anh: "mat-bang-tien-ich-t2", ten: "Mặt bằng tiện ích tầng 2 · Toà Lavish" },
    { anh: "mat-bang-lavish", ten: "Mặt bằng tầng điển hình 03–28 · Toà Lavish" },
  ],

  viTri: {
    duAn: [20.9433, 105.8432], // gần đúng theo OSM, CẦN VERIFY với CĐT
    diem: [
      { ll: [20.9680, 105.8314], t: "Hồ Linh Đàm" },
      { ll: [20.9802, 105.8412], t: "Bến xe Giáp Bát" },
      { ll: [21.0287, 105.8524], t: "Hồ Hoàn Kiếm" },
    ],
    hạTang: [
      ["Tổ hợp ga Ngọc Hồi", "Lớn nhất miền Bắc · 251 ha · 19.000 tỷ đồng"],
      ["Cầu Ngọc Hồi", "11.700 tỷ đồng · 6 làn xe · nối Hà Nội – Hưng Yên"],
      ["Đường 70 kéo dài", "Mặt cắt 50 m · 2.500 tỷ đồng"],
    ],
  },
};
