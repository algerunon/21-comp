// Semua data toko terpusat di sini. Ubah di satu tempat, seluruh halaman ikut berubah.

const STORE = {
  name: "21 Computer",
  wa: "089679318678", // ditulis apa adanya, otomatis diformat ke 62... oleh script
  address: "Jl. Tanjung Manis No.46, Manisrejo, Kec. Taman, Kota Madiun, Jawa Timur 63138",
  hours: "Buka 24 Jam",
  hoursNote: "Konfirmasi kedatangan via WhatsApp",
  mapsQuery: "Jl. Tanjung Manis No.46, Manisrejo, Kec. Taman, Kota Madiun",
};

const ICONS = {
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  motherboard: '<rect x="3" y="4" width="18" height="16" rx="2"/><rect x="7" y="8" width="5" height="5" rx="1"/><path d="M15 8h2M15 11h2M7 16h10"/>',
  ram: '<rect x="2" y="7" width="20" height="10" rx="1.5"/><path d="M6 17v2M10 17v2M14 17v2M18 17v2M5 10v4M9 10v4M13 10v4M17 10v4"/>',
  ssd: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h7"/><circle cx="17" cy="10" r="1"/>',
  cooler: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v5M12 15v5M4 12h5M15 12h5"/>',
  psu: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="9" cy="12" r="3"/><path d="M16 10h3M16 14h3"/>',
  casing: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="8" r="2"/><path d="M9 14h6M9 17h6"/>',
  gpu: '<rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="8" cy="12" r="2.5"/><circle cx="15" cy="12" r="2.5"/><path d="M5 17v2M9 17v2"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8 11h8M8 15h5"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L11 20l-3-3z"/><path d="M14.7 6.3l3-3a4 4 0 0 1 2.3 6.6"/>',
  whatsapp: '<path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>',
  map: '<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};

// 8 kategori x 3 item. Harga ilustratif "mulai dari" — wajib dicek pemilik toko.
const CATALOG = [
  {
    key: "cpu", name: "Processor (CPU)", icon: "cpu",
    items: [
      { name: "Intel Core i3-14100", spec: "4 core 8 thread · socket LGA1700", price: 1450000 },
      { name: "AMD Ryzen 5 7600", spec: "6 core 12 thread · socket AM5", price: 2850000 },
      { name: "Intel Core i7-14700K", spec: "20 core 28 thread · unlocked", price: 5900000 },
    ],
  },
  {
    key: "motherboard", name: "Motherboard", icon: "motherboard",
    items: [
      { name: "ASUS H610M", spec: "mATX · LGA1700 · DDR4", price: 1150000 },
      { name: "MSI B760M", spec: "mATX · LGA1700 · DDR5", price: 1850000 },
      { name: "ASRock B650M", spec: "mATX · AM5 · DDR5", price: 2100000 },
    ],
  },
  {
    key: "ram", name: "RAM", icon: "ram",
    items: [
      { name: "Kingston 8GB DDR4", spec: "3200MHz · single stick", price: 285000 },
      { name: "Corsair 16GB DDR4", spec: "2x8GB · 3200MHz", price: 550000 },
      { name: "TeamGroup 32GB DDR5", spec: "2x16GB · 6000MHz", price: 1250000 },
    ],
  },
  {
    key: "ssd", name: "SSD (NVMe / SATA)", icon: "ssd",
    items: [
      { name: "NVMe 512GB", spec: "PCIe Gen3 · read 2100MB/s", price: 450000 },
      { name: "NVMe 1TB", spec: "PCIe Gen4 · read 5000MB/s", price: 780000 },
      { name: "SATA 1TB", spec: "2.5 inch · untuk storage tambahan", price: 650000 },
    ],
  },
  {
    key: "cooler", name: "Cooler (Air / AIO)", icon: "cooler",
    items: [
      { name: "Air Cooler Tower", spec: "4 heatpipe · 120mm fan", price: 250000 },
      { name: "AIO 240mm", spec: "liquid cooler · RGB", price: 850000 },
      { name: "AIO 360mm", spec: "liquid cooler · untuk CPU high-end", price: 1450000 },
    ],
  },
  {
    key: "psu", name: "Power Supply (PSU)", icon: "psu",
    items: [
      { name: "PSU 450W 80+ Bronze", spec: "non-modular · untuk PC harian", price: 380000 },
      { name: "PSU 650W 80+ Bronze", spec: "non-modular · untuk GPU mid-range", price: 650000 },
      { name: "PSU 750W 80+ Gold", spec: "full modular · untuk GPU high-end", price: 1050000 },
    ],
  },
  {
    key: "casing", name: "Casing PC", icon: "casing",
    items: [
      { name: "Casing mATX Basic", spec: "3 fan slot · mesh depan", price: 350000 },
      { name: "Mid Tower Airflow", spec: "ATX · 4 fan included", price: 650000 },
      { name: "Mid Tower Tempered Glass", spec: "ATX · side glass · RGB", price: 950000 },
    ],
  },
  {
    key: "gpu", name: "VGA / GPU", icon: "gpu",
    items: [
      { name: "GTX 1650 4GB", spec: "entry gaming · esports 1080p", price: 2100000 },
      { name: "RTX 3060 12GB", spec: "gaming 1080p high · editing", price: 3900000 },
      { name: "RTX 4060 Ti 8GB", spec: "gaming 1440p · DLSS 3", price: 6500000 },
    ],
  },
];

// 4 tier rakit PC. total = harga paket (ilustratif).
const TIERS = [
  {
    name: "Hemat", tagline: "Cocok untuk: kerja kantor, sekolah, multimedia",
    price: 5000000, popular: false,
    parts: ["AMD Ryzen 5 5600G + iGPU", "Motherboard A520M", "RAM 16GB DDR4", "SSD NVMe 512GB", "PSU 450W 80+ Bronze", "Casing mATX + 3 fan"],
  },
  {
    name: "Seimbang", tagline: "Cocok untuk: gaming 1080p, desain, kerja produktif",
    price: 10000000, popular: true,
    parts: ["AMD Ryzen 5 7600", "Motherboard B650M", "RAM 16GB DDR5", "SSD NVMe 1TB", "RTX 3060 12GB", "PSU 650W 80+ Bronze", "Casing mid tower airflow"],
  },
  {
    name: "Kencang", tagline: "Cocok untuk: gaming 1440p, editing video, streaming",
    price: 15000000, popular: false,
    parts: ["AMD Ryzen 7 7700", "Motherboard B650M", "RAM 32GB DDR5", "SSD NVMe 1TB", "RTX 4060 Ti 8GB", "PSU 750W 80+ Gold", "AIO 240mm + casing airflow"],
  },
  {
    name: "Premium", tagline: "Cocok untuk: gaming 4K, rendering, workstation",
    price: 25000000, popular: false,
    parts: ["AMD Ryzen 7 7800X3D", "Motherboard B650E", "RAM 32GB DDR5 6000", "SSD NVMe 2TB", "RTX 4070 Super 12GB", "PSU 850W 80+ Gold", "AIO 360mm + casing premium"],
  },
];

// 5 layanan servis. Harga ilustratif "mulai dari".
const SERVICES = [
  { name: "Instal Ulang OS & Driver", desc: "Windows/Linux, driver lengkap, siap pakai.", price: 75000 },
  { name: "Bersih Debu + Ganti Pasta Thermal", desc: "Suhu turun, fan lebih senyap, performa stabil.", price: 100000 },
  { name: "Upgrade Part (RAM / SSD)", desc: "Pasang dan cek kompatibilitas part baru.", price: 50000 },
  { name: "Diagnosa Kerusakan", desc: "Cek menyeluruh, dapat rekomendasi perbaikan.", price: 50000 },
  { name: "Rakit Ulang / Cable Management", desc: "Rapikan kabel dan alur udara casing.", price: 150000 },
];

const WHY = [
  { icon: "shield", title: "Part Bergaransi", text: "Semua part yang kami jual bergaransi resmi distributor." },
  { icon: "chat", title: "Konsultasi Gratis", text: "Bingung pilih part? Tanya dulu via WhatsApp, tanpa biaya." },
  { icon: "wrench", title: "Garansi Rakit", text: "PC rakitan kami dicek dan dites sebelum diserahkan." },
];
