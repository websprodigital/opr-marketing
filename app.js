import { ICONS } from './icons.js';
import { api } from './api.js';

const MENU_ITEMS = [
  { key: 'stok_promosi', label: 'Stok Promosi', icon: ICONS.stok_promosi },
  { key: 'content_promosi', label: 'Content Promosi', icon: ICONS.content_promosi },
  { key: 'e_katalog', label: 'E-Katalog', icon: ICONS.e_katalog },
  { key: 'stok_bahan_aps_tukang', label: 'Stok APD Tukang', icon: ICONS.stok_bahan_aps_tukang },
  { key: 'stok_pentaris_promosi', label: 'Stok Pentaris Promosi', icon: ICONS.stok_pentaris_promosi },
  { key: 'stiker_material', label: 'Edit Stiker Material', icon: ICONS.stiker_material },
  { key: 'rencana_pameran', label: 'Rencana Pameran', icon: ICONS.rencana_pameran },
  { key: 'sample_proyek', label: 'Sample Proyek', icon: ICONS.sample_proyek || ICONS.rencana_pameran },
  { key: 'id_tukang', label: 'ID/Kartu Nama Tukang', icon: ICONS.id_tukang },
];

const STOCK_MODULES = ['stok_promosi', 'stok_promosi_wavin', 'stok_promosi_conwood', 'stok_bahan_aps_tukang', 'stok_pentaris_promosi'];
const STOK_PROMOSI_SUB_MODULES = ['stok_promosi', 'stok_promosi_wavin', 'stok_promosi_conwood'];

const COMPANY_LOGO_URL = 'https://lh3.googleusercontent.com/d/1NOclyCdqAdZ6PgTsd-KTMYW--zJ9XV9s';
const COMPANY_LOGO_FALLBACK = '/assets/logo-manual.png';

const ID_TUKANG_SUPERVISORS = {
  'Pak Joko': {
    name: 'Pak Joko',
    folderId: '1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
    folderUrl: 'https://drive.google.com/drive/folders/1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
  },
  'Pak Mahir': {
    name: 'Pak Mahir',
    folderId: '1Qa12zay553Z9RODvXau1q9kvGboDEDVx',
    folderUrl: 'https://drive.google.com/drive/folders/1Qa12zay553Z9RODvXau1q9kvGboDEDVx',
  },
  'Pak Andi': {
    name: 'Pak Andi',
    folderId: '1AsUDV4sozaiLrcifz29qMlbmxMmjCqJ3',
    folderUrl: 'https://drive.google.com/drive/folders/1AsUDV4sozaiLrcifz29qMlbmxMmjCqJ3',
  },
  'Pak Eko': {
    name: 'Pak Eko',
    folderId: '1Ap4r0mlfnGvsBhmgCMcqB-goIQR6mBoJ',
    folderUrl: 'https://drive.google.com/drive/folders/1Ap4r0mlfnGvsBhmgCMcqB-goIQR6mBoJ',
  },
  'Pak Kohar': {
    name: 'Pak Kohar',
    folderId: '16_s-dsvwYRu1XBTa9Iig4x-q4G-0yv_A',
    folderUrl: 'https://drive.google.com/drive/folders/16_s-dsvwYRu1XBTa9Iig4x-q4G-0yv_A',
  },
  'Koh Andre': {
    name: 'Koh Andre',
    folderId: '1kHO0D9mMU0AlTS8UuGH6HjQSZcUygap2',
    folderUrl: 'https://drive.google.com/drive/folders/1kHO0D9mMU0AlTS8UuGH6HjQSZcUygap2',
  },
};

const ROOT_DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1cMvAKbo0Eir9w5fYIdbasdEUvDfCxuKU';

const MENU_DRIVE_LINKS = {
  stok_promosi: 'https://drive.google.com/drive/folders/1ZOJQic_4ipO8E8RtFTop_fbJn4thGRqQ',
  stok_promosi_wavin: 'https://drive.google.com/drive/folders/1ICkfNS3X7eOup9WY2pGoF1hl8pFWj-z-',
  stok_promosi_conwood: 'https://drive.google.com/drive/folders/1pacUpYUFVmrc3rB-lnjR_0nnWNy1pO45',
  content_promosi: 'https://drive.google.com/drive/folders/14DpWnTTTnlTe0bWAHOYzRvqf8qARWE48',
  e_katalog: 'https://drive.google.com/drive/folders/1AnFxtSCokHFWR7pQpStIeu7G94MevdbT',
  stok_bahan_aps_tukang: 'https://drive.google.com/drive/folders/1xz3qJBjkJz-gxyFsMvf7AIVCspsviKLS',
  stok_pentaris_promosi: ROOT_DRIVE_FOLDER_URL,
  sample_proyek: 'https://drive.google.com/drive/folders/1THMxbC8HP1FL5JxtD_0IjtyIhfTigFpc',
  id_tukang: 'https://drive.google.com/drive/folders/1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
};

const MENU_SHEET_LINKS = {
  stok_promosi: {
    name: 'Stok Promosi',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=0#gid=0',
  },
  stok_promosi_wavin: {
    name: 'Stok Promosi Wavin',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=813175984#gid=813175984',
  },
  stok_promosi_conwood: {
    name: 'Stok Promosi Conwood',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=1430505794#gid=1430505794',
  },
  content_promosi: {
    name: 'Content Promosi',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=1150498880#gid=1150498880',
  },
  e_katalog: {
    name: 'E-Katalog',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=1664971073#gid=1664971073',
  },
  stok_bahan_aps_tukang: {
    name: 'Stok APD Tukang',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=512330756#gid=512330756',
  },
  stok_pentaris_promosi: {
    name: 'Stok Pentaris Promosi',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=902737220#gid=902737220',
  },
  sample_proyek: {
    name: 'Data Sample',
    url: 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit?gid=1766903304#gid=1766903304',
  },
};

const BADGE_CLASS_MAP = {
  'Content Selesai Terposting': 'badge-success',
  'Sedang Edit': 'badge-info',
  'Revisi Content': 'badge-warning',
  'Belum Edit': 'badge-slate',

  'Sudah Publish': 'badge-success',
  'Siap Tayang': 'badge-info',
  'Sedang Produksi': 'badge-warning',
  Review: 'badge-purple',
  'Ide / Brief': 'badge-slate',

  Unggulan: 'badge-purple',
  Aktif: 'badge-success',
  Draft: 'badge-warning',
  Arsip: 'badge-slate',

  'Stok Aman': 'badge-success',
  'Stok Menipis': 'badge-warning',
  'Stok Habis': 'badge-danger',

  Terpasang: 'badge-success',
  'Siap Cetak': 'badge-info',
  'Siap Kirim': 'badge-info',
  'Proses Cetak': 'badge-warning',
  'Desain & Layout': 'badge-purple',
  'Permintaan Baru': 'badge-slate',

  Selesai: 'badge-success',
  Berlangsung: 'badge-info',
  'Persiapan Booth': 'badge-warning',
  Perencanaan: 'badge-purple',
  Ditunda: 'badge-danger',

  'Sudah di terima': 'badge-success',
  'Belum Sampai (Expedisi)': 'badge-warning',
  'Masih di siapkan': 'badge-info',
  'Nunggu Material Lain': 'badge-purple',
};

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeSosmedUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^(javascript|data|vbscript):/i.test(s)) return '';
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(s)) return `https://${s}`;
  return '';
}

function getSosmedLinkPlaceholder(platform) {
  const p = String(platform || '').toLowerCase();
  if (p.includes('instagram')) return 'Tempel link Instagram (contoh: https://www.instagram.com/reel/...)';
  if (p.includes('facebook')) return 'Tempel link Facebook (contoh: https://www.facebook.com/...)';
  if (p.includes('tiktok')) return 'Tempel link TikTok (contoh: https://www.tiktok.com/@akun/video/...)';
  if (p.includes('youtube')) return 'Tempel link YouTube (contoh: https://www.youtube.com/watch?v=...)';
  return 'Tempel link postingan sosial media (https://...)';
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function formatDateID(isoDate) {
  if (!isoDate) return '-';
  const parts = String(isoDate).slice(0, 10).split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function formatDateTimeID(isoStr) {
  if (!isoStr) return '-';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatRupiah(num) {
  const n = Number(num) || 0;
  return 'Rp ' + n.toLocaleString('id-ID');
}

function computeStockStatusLabel(sisaStok) {
  if (sisaStok <= 0) return 'Stok Habis';
  if (sisaStok <= 30) return 'Stok Menipis';
  return 'Stok Aman';
}

function renderLinkCell(url, label = 'Lihat File') {
  if (!url) return '<span style="color:#94a3b8;font-size:11.5px;">Belum ada</span>';
  const safeUrl = esc(url);
  return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="link-chip">${esc(label)} ↗</a>`;
}

function renderDocPreviewButton(url, label = 'Lihat Dokumen', subtitle = 'Pratinjau Dokumen Transaksi Stok') {
  if (!url) return '<span style="color:#94a3b8;font-size:11.5px;">Belum ada</span>';
  return `<button type="button" class="btn-inline-doc-preview" data-doc-action="view-mutasi-doc" data-doc-url="${esc(url)}" data-doc-label="${esc(label)}" data-doc-subtitle="${esc(subtitle)}">${ICONS.eye} <span>${esc(label)}</span></button>`;
}

function bindMutasiDocPreviewButtons(container) {
  if (!container) return;
  container.querySelectorAll('[data-doc-action="view-mutasi-doc"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openMutasiDocViewer(
        btn.dataset.docUrl || '',
        btn.dataset.docLabel || 'Lihat Dokumen',
        btn.dataset.docSubtitle || 'Pratinjau Dokumen Transaksi Stok'
      );
    });
  });
}

const PROMOSI_STATUS_EDIT_MODULES = ['stok_promosi', 'stok_promosi_wavin', 'stok_promosi_conwood'];
const STATUS_TANPA_KETERANGAN = 'Tanpa Keterangan';

function createStockModuleConfig(key, title, subtitle, ctaLabel) {
  const isApd = key === 'stok_bahan_aps_tukang';
  const isPentaris = key === 'stok_pentaris_promosi';
  const hasManualStatus = PROMOSI_STATUS_EDIT_MODULES.includes(key);
  const itemHeader = isApd ? 'NAMA ITEM APD TUKANG' : 'NAMA ITEM BAHAN PROMOSI';
  const photoLinkLabel = isApd ? 'Lihat Foto Item APD Tukang' : 'Lihat Foto Item Promosi';
  const computeStockRupiahSummary = (r) => {
    const hs = Number(r.hargaSatuan) || 0;
    const hmRaw = Number(r.hargaMasuk) || 0;
    const sm = Number(r.stokMasuk) || 0;
    const unitPrice = hs > 0 ? hs : sm > 0 && hmRaw > 0 ? Math.round(hmRaw / sm) : 0;
    const rpMasuk = hmRaw > 0 ? hmRaw : sm * unitPrice;

    const totalOutQty = Number(r.stokKeluar) || 0;
    const logsOut = Array.isArray(r.mutasiLog) ? r.mutasiLog.filter((l) => l.tipe === 'keluar') : [];
    const loggedOutQty = logsOut.reduce((s, l) => s + (Number(l.jumlah) || 0), 0);
    const loggedOutRp = logsOut.reduce(
      (s, l) => s + (Number(l.hargaTotalKeluar) || (Number(l.jumlah) || 0) * (Number(l.hargaSatuan) || unitPrice)),
      0
    );
    const hasExplicitHargaKeluar = r.hargaKeluar !== undefined && r.hargaKeluar !== null && r.hargaKeluar !== '';
    const explicitHargaKeluar = hasExplicitHargaKeluar ? Number(r.hargaKeluar) || 0 : 0;
    const explicitUnitKeluar = Number(r.hargaSatuanKeluar) || 0;
    let rpKeluar;
    if (totalOutQty <= 0) {
      rpKeluar = 0;
    } else if (hasExplicitHargaKeluar) {
      rpKeluar = explicitHargaKeluar;
    } else if (explicitUnitKeluar > 0) {
      rpKeluar = totalOutQty * explicitUnitKeluar;
    } else if (loggedOutQty === totalOutQty && loggedOutRp > 0) {
      rpKeluar = loggedOutRp;
    } else if (loggedOutQty > 0 && totalOutQty > loggedOutQty) {
      rpKeluar = loggedOutRp + (totalOutQty - loggedOutQty) * unitPrice;
    } else {
      rpKeluar = totalOutQty * unitPrice;
    }
    const rpSisa = (Number(r.sisaStok) || 0) * unitPrice;
    return { unitPrice, rpMasuk, rpKeluar, rpSisa };
  };

  return {
    title,
    subtitle,
    ctaLabel,
    formTitle: `Form ${ctaLabel}`,
    tableTitle: `Data ${title} Terkini`,
    categories: [],
    categoryField: '',
    categoryLabel: 'Semua Item',
    statuses: isPentaris
      ? []
      : hasManualStatus
        ? ['Stok Menipis', 'Stok Aman', 'Stok Habis', STATUS_TANPA_KETERANGAN]
        : ['Stok Aman', 'Stok Menipis', 'Stok Habis'],
    formFields: [],
    kpis(records) {
      const totalSisa = records.reduce((acc, r) => acc + (Number(r.sisaStok) || 0), 0);
      const totalMasuk = records.reduce((acc, r) => acc + (Number(r.stokMasuk) || 0), 0);
      const totalKeluar = records.reduce((acc, r) => acc + (Number(r.stokKeluar) || 0), 0);
      const totalHargaMasuk = records.reduce((acc, r) => acc + computeStockRupiahSummary(r).rpMasuk, 0);
      const totalHargaKeluar = records.reduce((acc, r) => acc + computeStockRupiahSummary(r).rpKeluar, 0);
      const totalHargaSisa = records.reduce((acc, r) => acc + computeStockRupiahSummary(r).rpSisa, 0);
      const aman = records.filter((r) => r.statusStok === 'Stok Aman').length;
      const menipis = records.filter((r) => r.statusStok === 'Stok Menipis').length;
      const habis = records.filter((r) => r.statusStok === 'Stok Habis').length;
      const kpiCards = [
        { label: 'TOTAL JENIS ITEM', value: records.length, caption: isApd ? 'Item APD Tukang terdaftar' : 'Item bahan promosi terdaftar', accent: '#2563eb', soft: '#eff6ff', statusFilter: '' },
        { label: 'TOTAL STOK MASUK', value: `${totalMasuk.toLocaleString('id-ID')} Pcs`, priceText: formatRupiah(totalHargaMasuk), caption: 'Total nilai harga stok masuk', accent: '#059669', soft: '#d1fae5', statusFilter: '' },
        { label: 'TOTAL STOK KELUAR', value: `${totalKeluar.toLocaleString('id-ID')} Pcs`, priceText: formatRupiah(totalHargaKeluar), caption: 'Total nilai harga stok keluar', accent: '#7c3aed', soft: '#ede9fe', statusFilter: '' },
        { label: 'TOTAL SISA STOK', value: `${totalSisa.toLocaleString('id-ID')} Pcs`, priceText: formatRupiah(totalHargaSisa), caption: `Masuk +${totalMasuk} | Keluar -${totalKeluar}`, accent: '#0284c7', soft: '#e0f2fe', statusFilter: '' },
        { label: 'STOK AMAN (> 30)', value: aman, caption: 'Sisa stok di atas 30 pcs', accent: '#16a34a', soft: '#dcfce7', statusFilter: 'Stok Aman' },
        { label: 'STOK MENIPIS (20-30)', value: menipis, caption: 'Sisa stok 1 s/d 30 pcs — segera restock', accent: '#d97706', soft: '#fef3c7', statusFilter: 'Stok Menipis' },
        { label: 'STOK HABIS (0)', value: habis, caption: 'Sisa stok 0 — perlu pengadaan baru', accent: '#dc2626', soft: '#fee2e2', statusFilter: 'Stok Habis' },
      ];
      return isPentaris ? kpiCards.slice(0, 4) : kpiCards;
    },
    columns: [
      { header: 'TGL UPDATE STOK', render: (r) => esc(formatDateID(r.tanggal)) },
      {
        header: itemHeader,
        render: (r) =>
          `<strong>${esc(r.namaItem)}</strong><div><button type="button" class="btn-inline-photo-link" data-action="view-item-photo" data-id="${esc(r.id)}">${ICONS.eye} <span>${esc(photoLinkLabel)}</span></button></div>`,
      },
      {
        header: 'STOK MASUK',
        render: (r) => {
          const { unitPrice, rpMasuk } = computeStockRupiahSummary(r);
          return `<div class="stock-cell-stack" title="Harga Satuan: ${esc(formatRupiah(unitPrice))}"><span class="num-cell num-in">+${Number(r.stokMasuk || 0).toLocaleString('id-ID')} <small>${esc(r.satuan || 'Pcs')}</small></span><span class="table-rp-mini rp-in">${esc(formatRupiah(rpMasuk))}</span></div>`;
        },
      },
      {
        header: 'STOK KELUAR',
        render: (r) => {
          const { rpKeluar } = computeStockRupiahSummary(r);
          return `<div class="stock-cell-stack"><span class="num-cell num-out">-${Number(r.stokKeluar || 0).toLocaleString('id-ID')} <small>${esc(r.satuan || 'Pcs')}</small></span><span class="table-rp-mini rp-out">${esc(formatRupiah(rpKeluar))}</span></div>`;
        },
      },
      {
        header: 'SISA STOK',
        render: (r) => {
          const { rpSisa } = computeStockRupiahSummary(r);
          return `<div class="stock-cell-stack"><span class="sisa-highlight">${Number(r.sisaStok || 0).toLocaleString('id-ID')} <small style="font-weight:600;color:#64748b;">${esc(r.satuan || 'Pcs')}</small></span><span class="table-rp-mini rp-sisa">${esc(formatRupiah(rpSisa))}</span></div>`;
        },
      },
      ...(isPentaris
        ? []
        : [
            {
              header: 'STATUS STOK',
              render: (r) =>
                r.statusStok
                  ? `<span class="badge ${BADGE_CLASS_MAP[r.statusStok] || 'badge-slate'}">${esc(r.statusStok)}</span>`
                  : '<span class="status-dash">-</span>',
            },
          ]),
    ],
  };
}

const MODULE_CONFIGS = {
  stok_promosi: createStockModuleConfig(
    'stok_promosi',
    'Stok Promosi Agra',
    '',
    'Input Stok Promosi Agra'
  ),

  stok_promosi_wavin: createStockModuleConfig(
    'stok_promosi_wavin',
    'Stok Promosi Wavin',
    '',
    'Input Stok Promosi Wavin'
  ),

  stok_promosi_conwood: createStockModuleConfig(
    'stok_promosi_conwood',
    'Stok Promosi Conwood',
    '',
    'Input Stok Promosi Conwood'
  ),

  stok_bahan_aps_tukang: createStockModuleConfig(
    'stok_bahan_aps_tukang',
    'Stok APD Tukang',
    '',
    'Input Stok APD Tukang'
  ),

  stok_pentaris_promosi: createStockModuleConfig(
    'stok_pentaris_promosi',
    'Stok Pentaris Promosi',
    '',
    'Input Stok Pentaris Promosi'
  ),

  content_promosi: {
    title: 'Content Promosi',
    subtitle: '',
    ctaLabel: 'Input Content Promosi',
    formTitle: 'Form Input Content Promosi',
    tableTitle: 'Daftar Content Promosi Terkini',
    categories: ['Reels Instagram', 'Feeds Instagram', 'Reels Facebook', 'Feeds Facebook', 'Reels Tiktok', 'Reels Youtube', 'Youtube'],
    categoryField: 'sosialMedia',
    categoryLabel: 'Semua Sosial Media',
    statuses: ['Belum Edit', 'Sedang Edit', 'Revisi Content', 'Content Selesai Terposting'],
    formFields: [
      { name: 'tanggal', label: 'Tanggal Update *', type: 'date', required: true },
      { name: 'tglTargetPosting', label: 'Tgl Target Posting *', type: 'date', required: true },
      { name: 'kegiatanLainnya', label: 'Kegiatan Lainnya', type: 'text', span: 'span-2', placeholder: 'Contoh: Event Pameran, Roadshow, Promo Musiman' },
      { name: 'namaContent', label: 'Nama Content *', type: 'text', required: true, span: 'span-2', placeholder: 'Contoh: Video Edukasi Keunggulan Produk Unggulan' },
      { name: 'namaProyek', label: 'Nama Proyek', type: 'text', span: 'span-2', placeholder: 'Contoh: Proyek Perumahan Agratruss BSD' },
      {
        name: 'sosialMedia',
        label: 'Sosial Media *',
        type: 'select',
        required: true,
        placeholderOption: '-- Pilih Sosial Media --',
        options: ['Reels Instagram', 'Feeds Instagram', 'Reels Facebook', 'Feeds Facebook', 'Reels Tiktok', 'Reels Youtube', 'Youtube'],
      },
      {
        name: 'linkSosmed',
        label: 'Masukkan Link Sosial Media',
        type: 'text',
        span: 'span-2',
        placeholder: 'Tempel link postingan sosial media (https://...)',
        visibleWhenField: 'sosialMedia',
        dynamicLabelPrefix: 'Masukkan Link ',
        helperText: 'Masukkan tautan postingan agar tombol Sosial Media di tabel dapat diklik dan dibuka.',
      },
      {
        name: 'statusContent',
        label: 'Status Content *',
        type: 'select',
        options: ['Belum Edit', 'Sedang Edit', 'Revisi Content', 'Content Selesai Terposting'],
      },
      {
        name: 'linkAsset',
        label: 'Upload Video / Gambar Content atau Link',
        type: 'upload',
        accept: 'image/*,video/*',
        span: 'span-2',
      },
    ],
    kpis(records) {
      const countStatus = (s) => records.filter((r) => (r.statusContent || r.status) === s).length;
      return [
        { label: 'TOTAL CONTENT', value: records.length, caption: 'Seluruh rencana & arsip content', accent: '#2563eb', soft: '#eff6ff', statusFilter: '' },
        { label: 'BELUM EDIT', value: countStatus('Belum Edit'), caption: 'Menunggu proses editing', accent: '#64748b', soft: '#f1f5f9', statusFilter: 'Belum Edit' },
        { label: 'SEDANG EDIT', value: countStatus('Sedang Edit'), caption: 'Sedang dalam proses produksi', accent: '#0284c7', soft: '#e0f2fe', statusFilter: 'Sedang Edit' },
        { label: 'REVISI CONTENT', value: countStatus('Revisi Content'), caption: 'Perlu penyesuaian & review', accent: '#d97706', soft: '#fef3c7', statusFilter: 'Revisi Content' },
        { label: 'SELESAI TERPOSTING', value: countStatus('Content Selesai Terposting'), caption: 'Content sudah terposting', accent: '#16a34a', soft: '#dcfce7', statusFilter: 'Content Selesai Terposting' },
      ];
    },
    columns: [
      { header: 'TANGGAL UPDATE', render: (r) => esc(formatDateID(r.tanggal)) },
      { header: 'NAMA CONTENT', render: (r) => `<strong>${esc(r.namaContent || r.judul || '-')}</strong>` },
      { header: 'KEGIATAN LAINNYA', render: (r) => esc(r.kegiatanLainnya || '-') },
      { header: 'NAMA PROYEK', render: (r) => esc(r.namaProyek || '-') },
      {
        header: 'LIHAT CONTENT',
        render: (r) =>
          `<button type="button" class="btn-katalog-view" data-action="view-content" data-id="${esc(r.id)}">${ICONS.eye} <span>Lihat Content</span></button>`,
      },
      {
        header: 'STATUS CONTENT',
        render: (r) => {
          const st = r.statusContent || r.status || 'Belum Edit';
          return `<span class="badge ${BADGE_CLASS_MAP[st] || 'badge-slate'}">${esc(st)}</span>`;
        },
      },
      { header: 'TGL POSTING', render: (r) => esc(formatDateID(r.tglTargetPosting || r.tanggal)) },
      {
        header: 'SOSIAL MEDIA',
        render: (r) => {
          const sosmedLabel = String(r.sosialMedia || r.platform || '-').trim() || '-';
          const href = normalizeSosmedUrl(r.linkSosmed);
          if (href) {
            return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="btn-katalog-view btn-sosmed-view" data-action="open-sosmed" data-id="${esc(r.id)}" title="Buka link ${esc(sosmedLabel)}">${ICONS.eye} <span>${esc(sosmedLabel)}</span></a>`;
          }
          return `<button type="button" class="btn-katalog-view btn-sosmed-view btn-sosmed-empty" data-action="open-sosmed" data-id="${esc(r.id)}" title="Link Sosial Media belum diisi">${ICONS.eye} <span>${esc(sosmedLabel)}</span></button>`;
        },
      },
      { header: 'AKSI', isActions: true },
    ],
  },

  e_katalog: {
    title: 'E-Katalog',
    subtitle: '',
    ctaLabel: 'Upload E-KATALOG',
    formTitle: 'Form Upload E-KATALOG & Material',
    tableTitle: 'Daftar E-Katalog & Material',
    categories: ['Material Konstruksi', 'Brosur Produk', 'Katalog Produk', 'Profil Perusahaan', 'Paket Promo', 'Katalog Tahunan', 'Pricelist'],
    categoryField: 'kategori',
    categoryLabel: 'Semua Kategori',
    statuses: [],
    formFields: [
      { name: 'tanggal', label: 'Tanggal Update *', type: 'date', required: true },
      {
        name: 'jenisKatalog',
        label: 'Jenis Brosur / Katalog *',
        type: 'select',
        required: true,
        defaultValue: 'Brosur/katalog APS Dan AKN',
        options: ['Brosur/katalog APS Dan AKN', 'Brosur/Katalog Rekanan'],
      },
      { name: 'namaProduk', label: 'Nama E-Katalog & Material *', type: 'text', required: true, span: 'span-2', placeholder: 'Contoh: E-Katalog Baja Ringan Agratruss C75.70' },
      { name: 'kategori', label: 'Kategori', type: 'select', options: ['Material Konstruksi', 'Brosur Produk', 'Katalog Produk', 'Profil Perusahaan', 'Paket Promo', 'Katalog Tahunan', 'Pricelist'] },
      { name: 'linkFile', label: 'File Katalog (PDF/Gambar)', type: 'upload', span: 'span-2' },
    ],
    kpis(records) {
      const apsCount = records.filter((r) => (r.jenisKatalog || 'Brosur/katalog APS Dan AKN') !== 'Brosur/Katalog Rekanan').length;
      const rekananCount = records.filter((r) => r.jenisKatalog === 'Brosur/Katalog Rekanan').length;
      return [
        { label: 'TOTAL E-KATALOG', value: records.length, caption: 'Seluruh katalog & material', accent: '#2563eb', soft: '#eff6ff', statusFilter: '' },
        { label: 'BROSUR/KATALOG APS DAN AKN', value: apsCount, caption: 'Katalog internal APS & AKN', accent: '#20409a', soft: '#eff4ff', statusFilter: '' },
        { label: 'BROSUR/EKATALOG REKANAN', value: rekananCount, caption: 'Katalog & brosur rekanan', accent: '#0284c7', soft: '#e0f2fe', statusFilter: '' },
      ];
    },
    columns: [
      {
        header: 'NAMA E-KATALOG & MATERIAL',
        render: (r) => `<strong>${esc(r.namaProduk)}</strong>`,
      },
      {
        header: 'LIHAT KATALOG',
        render: (r) =>
          `<button type="button" class="btn-katalog-view" data-action="view-katalog" data-id="${esc(r.id)}">${ICONS.eye} <span>Lihat Katalog</span></button>`,
      },
      {
        header: 'DOWNLOAD KATALOG',
        render: (r) =>
          `<button type="button" class="btn-katalog-dl" data-action="dl-katalog" data-id="${esc(r.id)}">${ICONS.download} <span>Download Katalog</span></button>`,
      },
      { header: 'AKSI', isActions: true },
      { header: 'TANGGAL UPDATE', render: (r) => esc(formatDateID(r.tanggal)) },
    ],
  },

  stiker_material: {
    title: 'Edit Stiker Material',
    subtitle: '',
    ctaLabel: 'Buka Canva',
    formTitle: '',
    tableTitle: '',
    categories: [],
    categoryField: 'jenisStiker',
    categoryLabel: '',
    statuses: [],
    formFields: [],
    kpis: () => [],
    columns: [],
  },

  rencana_pameran: {
    title: 'Rencana Pameran',
    subtitle: '',
    ctaLabel: 'Input Rencana Pameran',
    formTitle: 'Form Input Rencana Pameran & Event',
    tableTitle: 'Daftar Rencana Pameran & Expo',
    categories: ['3x3m Standard', '6x3m Corner', 'Island Booth', 'Pop-Up Booth', 'Outdoor Tent'],
    categoryField: 'tipeBooth',
    categoryLabel: 'Semua Tipe Booth',
    statuses: ['Perencanaan', 'Persiapan Booth', 'Berlangsung', 'Selesai', 'Ditunda'],
    formFields: [
      { name: 'kode', label: 'Kode Event', type: 'text', placeholder: 'Otomatis (mis. PMR-2026-003)' },
      { name: 'tanggal', label: 'Tanggal Mulai *', type: 'date', required: true },
      { name: 'tanggalSelesai', label: 'Tanggal Selesai *', type: 'date', required: true },
      { name: 'tipeBooth', label: 'Tipe / Ukuran Booth', type: 'select', options: ['3x3m Standard', '6x3m Corner', 'Island Booth', 'Pop-Up Booth', 'Outdoor Tent'] },
      { name: 'namaPameran', label: 'Nama Pameran / Event *', type: 'text', required: true, span: 'span-2', placeholder: 'Contoh: Expo Bahan Bangunan Surabaya 2027' },
      { name: 'lokasi', label: 'Lokasi / Venue & Kota', type: 'text', span: 'span-2', placeholder: 'Contoh: Grand City Convention Hall, Surabaya' },
      { name: 'estimasiAnggaran', label: 'Estimasi Anggaran (Rp)', type: 'number', min: 0, defaultValue: 0 },
      { name: 'targetLeads', label: 'Target Prospek / Leads', type: 'text', placeholder: 'Contoh: 250 Prospek Kontraktor' },
      { name: 'status', label: 'Status Event', type: 'select', options: ['Perencanaan', 'Persiapan Booth', 'Berlangsung', 'Selesai', 'Ditunda'] },
      { name: 'pic', label: 'PIC Event', type: 'text', placeholder: 'Nama PIC' },
      { name: 'kebutuhanMaterial', label: 'Kebutuhan Material & Booth', type: 'text', span: 'span-2', placeholder: 'Daftar banner, brosur, sample kit, & perlengkapan booth' },
      { name: 'catatan', label: 'Catatan Teknis / Jadwal Loading', type: 'text', span: 'span-2', placeholder: 'Waktu loading barang, tim jaga booth, dll.' },
    ],
    kpis(records) {
      const totalBudget = records.reduce((acc, r) => acc + (Number(r.estimasiAnggaran) || 0), 0);
      const countStatus = (s) => records.filter((r) => r.status === s).length;
      return [
        { label: 'TOTAL PAMERAN', value: records.length, caption: 'Seluruh agenda expo & roadshow', accent: '#2563eb', soft: '#eff6ff', statusFilter: '' },
        { label: 'ESTIMASI ANGGARAN', value: `Rp ${(totalBudget / 1_000_000).toFixed(1)} Jt`, caption: formatRupiah(totalBudget), accent: '#0284c7', soft: '#e0f2fe', statusFilter: '' },
        { label: 'PERENCANAAN', value: countStatus('Perencanaan'), caption: 'Pengajuan lokasi & RAB booth', accent: '#7e22ce', soft: '#f3e8ff', statusFilter: 'Perencanaan' },
        { label: 'PERSIAPAN BOOTH', value: countStatus('Persiapan Booth') + countStatus('Berlangsung'), caption: 'Produksi booth & jadwal aktif', accent: '#d97706', soft: '#fef3c7', statusFilter: 'Persiapan Booth' },
        { label: 'SELESAI', value: countStatus('Selesai'), caption: 'Event telah terlaksana', accent: '#16a34a', soft: '#dcfce7', statusFilter: 'Selesai' },
      ];
    },
    columns: [
      { header: 'JADWAL EVENT', render: (r) => `${esc(formatDateID(r.tanggal))}<div style="font-size:11px;color:#64748b;">s/d ${esc(formatDateID(r.tanggalSelesai))}</div>` },
      { header: 'NAMA PAMERAN / EVENT', render: (r) => `<strong>${esc(r.namaPameran)}</strong>` },
      { header: 'LOKASI / VENUE', render: (r) => esc(r.lokasi || '-') },
      { header: 'TIPE BOOTH', render: (r) => esc(r.tipeBooth) },
      { header: 'ESTIMASI ANGGARAN', render: (r) => `<span class="num-cell">${esc(formatRupiah(r.estimasiAnggaran))}</span>` },
      { header: 'STATUS', render: (r) => `<span class="badge ${BADGE_CLASS_MAP[r.status] || 'badge-slate'}">${esc(r.status)}</span>` },
      { header: 'KEBUTUHAN & TARGET', render: (r) => `<div>${esc(r.kebutuhanMaterial || '-')}</div><div style="font-size:11.5px;color:#1d4ed8;">Target: ${esc(r.targetLeads || '-')}</div>` },
      { header: 'PIC', render: (r) => esc(r.pic) },
    ],
  },

  sample_proyek: {
    title: 'Sample Proyek',
    subtitle: '',
    ctaLabel: 'Input Data Sample Proyek',
    formTitle: 'INPUT DATA SAMPLE PROYEK',
    tableTitle: 'Daftar Data Sample Proyek',
    categories: [],
    categoryField: 'untukProyek',
    categoryLabel: 'Semua Nama Proyek',
    statuses: ['Sudah di terima', 'Belum Sampai (Expedisi)', 'Masih di siapkan', 'Nunggu Material Lain'],
    formFields: [],
    kpis(records) {
      const total = records.length;
      const diterima = records.filter((r) => r.statusSample === 'Sudah di terima').length;
      const belum = records.filter((r) =>
        ['Belum Sampai (Expedisi)', 'Masih di siapkan', 'Nunggu Material Lain'].includes(r.statusSample)
      ).length;
      return [
        { label: 'JUMLAH SAMPLE', value: total, caption: 'Total data input sample proyek', accent: '#20409a', soft: '#eff4ff', statusFilter: '' },
        { label: 'JUMLAH SUDAH DI TERIMA PROYEK', value: diterima, caption: 'Status: Sudah di terima', accent: '#16a34a', soft: '#dcfce7', statusFilter: 'Sudah di terima' },
        { label: 'JUMLAH BELUM DI TERIMA PROYEK', value: belum, caption: 'Belum Sampai, Masih di siapkan, Nunggu Material Lain', accent: '#d97706', soft: '#fef3c7', statusFilter: '__belum_diterima__' },
      ];
    },
    columns: [
      { header: 'NAMA MATERIAL', render: (r) => `<strong>${esc(r.namaMaterial || '-')}</strong>` },
      { header: 'FOTO MATERIAL', render: (r) => renderDocPreviewButton(r.fotoSample || r._syncedAttachments?.fotoSample?.fileUrl || '', 'Lihat Foto', `Foto Sample — ${r.namaMaterial || ''}`) },
      { header: 'UNTUK PROYEK', render: (r) => esc(r.untukProyek || '-') },
      { header: 'NAMA PENERIMA', render: (r) => esc(r.namaPenerima || '-') },
      { header: 'NOMOR WA PENERIMA', render: (r) => esc(r.waPenerima || '-') },
      { header: 'FOTO BUKTI PENERIMA', render: (r) => renderDocPreviewButton(r.buktiPenerima || r._syncedAttachments?.buktiPenerima?.fileUrl || '', 'Lihat Bukti', `Bukti Penerima — ${r.namaPenerima || r.untukProyek || ''}`) },
      { header: 'TGL SAMPLE SAMPAI', render: (r) => (r.tglSampai ? esc(formatDateID(r.tglSampai)) : '-') },
      { header: 'TGL KIRIM SAMPLE', render: (r) => (r.tglKirim ? esc(formatDateID(r.tglKirim)) : '-') },
      {
        header: 'NAMA DISTRIBUTOR/PABRIK',
        render: (r) => `<div>${esc(r.namaDistributor || '-')}</div>${r.namaPengirim ? `<div style="font-size:11.5px;color:#64748b;">Pengirim: ${esc(r.namaPengirim)}</div>` : ''}`,
      },
      { header: 'EXPEDISI PENGIRIMAN', render: (r) => esc(r.expedisi || '-') },
      { header: 'STATUS SAMPLE', render: (r) => `<span class="badge ${BADGE_CLASS_MAP[r.statusSample] || 'badge-slate'}">${esc(r.statusSample || '-')}</span>` },
      { header: 'EDIT DATA', isActions: true },
    ],
  },

  id_tukang: {
    title: 'ID/Kartu Nama Tukang',
    subtitle: '',
    ctaLabel: 'Proyek ID Tukang Baru',
    tableTitle: 'Daftar Proyek ID / Kartu Nama Tukang',
    categories: Object.keys(ID_TUKANG_SUPERVISORS),
    categoryField: 'supervisor',
    categoryLabel: 'Semua Supervisor Proyek',
    statuses: [],
    formFields: [],
    kpis(records) {
      return [
        { label: 'TOTAL PROYEK ID', value: records.length, caption: 'Proyek kartu nama tukang tersimpan', accent: '#2563eb', soft: '#eff6ff', statusFilter: '' },
      ];
    },
    columns: [
      { header: 'TANGGAL UPDATE', render: (r) => esc(formatDateID(r.tanggal)) },
      { header: 'NAMA PROYEK', render: (r) => `<strong>${esc(r.namaProyek || '-')}</strong>` },
      { header: 'SUPERVISOR PROYEK', render: (r) => `<span class="badge badge-info">${esc(r.supervisor || '-')}</span>` },
      {
        header: 'TERISI / FOTO',
        render: (r) => {
          const slots = Array.isArray(r.slots) ? r.slots : [];
          const namesCount = slots.filter((s) => String(s?.nama || '').trim()).length;
          const photosCount = slots.filter((s) => String(s?.foto || '').trim()).length;
          return `<div><strong>${namesCount}</strong> / 8 Nama</div><div style="font-size:11px;color:#1d4ed8;"><strong>${photosCount}</strong> Foto Tukang</div>`;
        },
      },
      {
        header: 'GAMBAR & CETAK',
        render: (r) => `
          <div class="lihat-stok-actions">
            <button class="btn-lihat-masuk" data-action="view-id-tukang" data-id="${esc(r.id)}" type="button">Lihat Gambar</button>
            <button class="btn-lihat-keluar" data-action="print-id-tukang" data-id="${esc(r.id)}" type="button">Print/Cetak</button>
          </div>
        `,
      },
    ],
  },
};

function createEmptyIdTukangSlots() {
  return Array.from({ length: 16 }, (_, idx) => ({
    slot: idx + 1,
    nama: '',
    foto: '',
    fotoFileName: '',
    rawDataUrl: '',
    crop: { scale: 1, offsetX: 0, offsetY: 0 },
  }));
}

function createEmptyIdTukangDraft() {
  return {
    editingId: null,
    kode: '',
    namaProyek: '',
    supervisor: '',
    driveFolderId: '',
    driveFolderUrl: '',
    stage: 'form',
    activeSlot: 0,
    slots: createEmptyIdTukangSlots(),
  };
}

const CANVA_STIKER_SHARE_URL = 'https://canva.link/1a06c9s3jljdiov';
const CANVA_STIKER_EMBED_URL = 'https://www.canva.com/design/DAG1YkkUODE/-V5wiG9OMKKINJr07EXUdA/view?embed';

// =========================================================
// APPLICATION STATE
// =========================================================
const state = {
  db: null,
  driveStatus: null,
  accessMode: 'full',
  activeMenu: localStorage.getItem('opr_active_menu') || 'stok_promosi',
  stokPromosiSubModule: STOK_PROMOSI_SUB_MODULES.includes(localStorage.getItem('opr_stok_sub_module'))
    ? localStorage.getItem('opr_stok_sub_module')
    : 'stok_promosi',
  sidebarCollapsed: localStorage.getItem('opr_sidebar_collapsed') === '1',
  sidebarWidth: Number.parseInt(localStorage.getItem('opr_sidebar_width') || '268', 10) || 268,
  picOnlyActive: false,
  dateFrom: '',
  dateTo: '',
  searchQuery: '',
  selectedItemNames: [],
  selectedProjectNames: [],
  categoryFilter: '',
  statusFilter: '',
  editingId: null,
  inlineFormOpen: true,
  stockFormMode: 'masuk', // 'masuk' | 'keluar'
  selectedOutItemId: '',
  mutasiModule: 'stok_promosi',
  mutasiType: 'masuk',
  idTukangDraft: createEmptyIdTukangDraft(),
};

if (!MODULE_CONFIGS[state.activeMenu] || STOK_PROMOSI_SUB_MODULES.includes(state.activeMenu)) {
  if (STOK_PROMOSI_SUB_MODULES.includes(state.activeMenu)) {
    state.stokPromosiSubModule = state.activeMenu;
  }
  state.activeMenu = 'stok_promosi';
}

function getActiveDataModule() {
  if (state.activeMenu === 'stok_promosi') {
    return STOK_PROMOSI_SUB_MODULES.includes(state.stokPromosiSubModule)
      ? state.stokPromosiSubModule
      : 'stok_promosi';
  }
  return state.activeMenu;
}

// =========================================================
// DOM REFERENCES
// =========================================================
const els = {
  loginScreen: document.getElementById('loginScreen'),
  loginForm: document.getElementById('loginForm'),
  loginUsernameInput: document.getElementById('loginUsernameInput'),
  loginPasswordInput: document.getElementById('loginPasswordInput'),
  togglePasswordBtn: document.getElementById('togglePasswordBtn'),
  loginErrorBox: document.getElementById('loginErrorBox'),
  loginSubmitBtn: document.getElementById('loginSubmitBtn'),
  quickStokBtn: document.getElementById('quickStokBtn'),
  quickIdTukangBtn: document.getElementById('quickIdTukangBtn'),
  appShell: document.getElementById('appShell'),
  logoutBtn: document.getElementById('logoutBtn'),
  logoutIcon: document.getElementById('logoutIcon'),

  sidebar: document.getElementById('sidebar'),
  sidebarResizer: document.getElementById('sidebarResizer'),
  toggleSidebarBtn: document.getElementById('toggleSidebarBtn'),
  toggleSidebarIcon: document.getElementById('toggleSidebarIcon'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileCloseBtn: document.getElementById('mobileCloseBtn'),
  mobileBackdrop: document.getElementById('mobileBackdrop'),
  navMenuList: document.getElementById('navMenuList'),

  loginLogoImg: document.getElementById('loginLogoImg'),
  brandLogoImg: document.getElementById('brandLogoImg'),
  sidebarAvatarImg: document.getElementById('sidebarAvatarImg'),
  sidebarProfileName: document.getElementById('sidebarProfileName'),
  sidebarProfileRole: document.getElementById('sidebarProfileRole'),
  profileAvatarTrigger: document.getElementById('profileAvatarTrigger'),
  openProfileModalBtn: document.getElementById('openProfileModalBtn'),
  profileBtnIcon: document.getElementById('profileBtnIcon'),
  sidebarDriveLink: document.getElementById('sidebarDriveLink'),
  sidebarDriveIcon: document.getElementById('sidebarDriveIcon'),
  sidebarDriveState: document.getElementById('sidebarDriveState'),
  sidebarSheetLink: document.getElementById('sidebarSheetLink'),
  sidebarSheetIcon: document.getElementById('sidebarSheetIcon'),
  sidebarSheetName: document.getElementById('sidebarSheetName'),
  sidebarSyncBtn: document.getElementById('sidebarSyncBtn'),
  sidebarSyncIcon: document.getElementById('sidebarSyncIcon'),
  sidebarGasBtn: document.getElementById('sidebarGasBtn'),
  sidebarGasIcon: document.getElementById('sidebarGasIcon'),
  sidebarGasText: document.getElementById('sidebarGasText'),

  pageTitle: document.getElementById('pageTitle'),
  pageSubtitle: document.getElementById('pageSubtitle'),
  driveStatusBadge: document.getElementById('driveStatusBadge'),
  driveStatusText: document.getElementById('driveStatusText'),
  headerSyncBtn: document.getElementById('headerSyncBtn'),
  headerSyncIcon: document.getElementById('headerSyncIcon'),
  headerGasBtn: document.getElementById('headerGasBtn'),
  headerGasIcon: document.getElementById('headerGasIcon'),
  headerGasText: document.getElementById('headerGasText'),
  gasConfigModal: document.getElementById('gasConfigModal'),
  closeGasModalBtn: document.getElementById('closeGasModalBtn'),
  cancelGasModalBtn: document.getElementById('cancelGasModalBtn'),
  gasConfigForm: document.getElementById('gasConfigForm'),
  gasStatusBanner: document.getElementById('gasStatusBanner'),
  gasStatusText: document.getElementById('gasStatusText'),
  gasWebAppUrlInput: document.getElementById('gasWebAppUrlInput'),
  saveGasConfigBtn: document.getElementById('saveGasConfigBtn'),
  copyGasCodeBtn: document.getElementById('copyGasCodeBtn'),
  downloadGasCodeBtn: document.getElementById('downloadGasCodeBtn'),
  gasCodePreview: document.getElementById('gasCodePreview'),
  primaryCtaBtn: document.getElementById('primaryCtaBtn'),
  primaryCtaIcon: document.getElementById('primaryCtaIcon'),
  primaryCtaText: document.getElementById('primaryCtaText'),
  idTukangBackLoginBtn: document.getElementById('idTukangBackLoginBtn'),

  dateBanner: document.getElementById('dateBanner'),
  calendarIcon: document.getElementById('calendarIcon'),
  filterDateFromWrap: document.getElementById('filterDateFromWrap'),
  filterDateToWrap: document.getElementById('filterDateToWrap'),
  filterDateFrom: document.getElementById('filterDateFrom'),
  filterDateTo: document.getElementById('filterDateTo'),
  itemMultiSelectWrap: document.getElementById('itemMultiSelectWrap'),
  itemMultiSelectBtn: document.getElementById('itemMultiSelectBtn'),
  itemMultiSelectLabel: document.getElementById('itemMultiSelectLabel'),
  itemMultiSelectHeadTitle: document.getElementById('itemMultiSelectHeadTitle'),
  itemMultiSelectMenu: document.getElementById('itemMultiSelectMenu'),
  itemMultiSelectList: document.getElementById('itemMultiSelectList'),
  itemMultiClearBtn: document.getElementById('itemMultiClearBtn'),
  projectMultiSelectWrap: document.getElementById('projectMultiSelectWrap'),
  projectMultiSelectBtn: document.getElementById('projectMultiSelectBtn'),
  projectMultiSelectLabel: document.getElementById('projectMultiSelectLabel'),
  projectMultiSelectHeadTitle: document.getElementById('projectMultiSelectHeadTitle'),
  projectMultiSelectMenu: document.getElementById('projectMultiSelectMenu'),
  projectMultiSelectList: document.getElementById('projectMultiSelectList'),
  projectMultiClearBtn: document.getElementById('projectMultiClearBtn'),

  kpiGrid: document.getElementById('kpiGrid'),

  recordFormModal: document.getElementById('recordFormModal'),
  closeRecordFormModalBtn: document.getElementById('closeRecordFormModalBtn'),
  cancelRecordFormBtn: document.getElementById('cancelRecordFormBtn'),
  inlineFormTitle: document.getElementById('inlineFormTitle'),
  inlineFormSubtitle: document.getElementById('inlineFormSubtitle'),
  inlineFormModeBadge: document.getElementById('inlineFormModeBadge'),
  inlineModuleForm: document.getElementById('inlineModuleForm'),
  inlineFormFields: document.getElementById('inlineFormFields'),
  resetInlineFormBtn: document.getElementById('resetInlineFormBtn'),
  submitInlineFormBtn: document.getElementById('submitInlineFormBtn'),

  stickerStudioSection: document.getElementById('stickerStudioSection'),
  idTukangSection: document.getElementById('idTukangSection'),
  printSheetContainer: document.getElementById('printSheetContainer'),

  idPhotoAdjustModal: document.getElementById('idPhotoAdjustModal'),
  closeIdCropModalBtn: document.getElementById('closeIdCropModalBtn'),
  cancelIdCropModalBtn: document.getElementById('cancelIdCropModalBtn'),
  idCropSlotTitle: document.getElementById('idCropSlotTitle'),
  idCropFrame: document.getElementById('idCropFrame'),
  idCropImg: document.getElementById('idCropImg'),
  idCropZoomRange: document.getElementById('idCropZoomRange'),
  idCropZoomLabel: document.getElementById('idCropZoomLabel'),
  idCropResetBtn: document.getElementById('idCropResetBtn'),
  idCropApplyBtn: document.getElementById('idCropApplyBtn'),

  cameraCaptureModal: document.getElementById('cameraCaptureModal'),
  closeCameraModalBtn: document.getElementById('closeCameraModalBtn'),
  cancelCameraModalBtn: document.getElementById('cancelCameraModalBtn'),
  cameraModalTitle: document.getElementById('cameraModalTitle'),
  cameraModalSubtitle: document.getElementById('cameraModalSubtitle'),
  cameraVideoBox: document.getElementById('cameraVideoBox'),
  cameraVideoPreview: document.getElementById('cameraVideoPreview'),
  cameraFallbackOverlay: document.getElementById('cameraFallbackOverlay'),
  cameraStreamStatus: document.getElementById('cameraStreamStatus'),
  cameraShutterBtn: document.getElementById('cameraShutterBtn'),
  cameraSwitchBtn: document.getElementById('cameraSwitchBtn'),
  cameraDocFileInput: document.getElementById('cameraDocFileInput'),
  cameraNativeFileInput: document.getElementById('cameraNativeFileInput'),

  dataTableCard: document.getElementById('dataTableCard'),
  tableCardHeader: document.getElementById('tableCardHeader'),
  stokPromosiBrandBar: document.getElementById('stokPromosiBrandBar'),
  tableTitleIcon: document.getElementById('tableTitleIcon'),
  tableSectionTitle: document.getElementById('tableSectionTitle'),
  tableSectionSubtitle: document.getElementById('tableSectionSubtitle'),
  tableSearchInput: document.getElementById('tableSearchInput'),
  tableCategoryFilter: document.getElementById('tableCategoryFilter'),
  tableStatusFilter: document.getElementById('tableStatusFilter'),
  resetTableFilterBtn: document.getElementById('resetTableFilterBtn'),
  tableCountBadge: document.getElementById('tableCountBadge'),
  tableWrapper: document.getElementById('tableWrapper'),
  dataTableHead: document.getElementById('dataTableHead'),
  dataTableBody: document.getElementById('dataTableBody'),
  katalogApsHeader: document.getElementById('katalogApsHeader'),
  katalogRekananSection: document.getElementById('katalogRekananSection'),
  tableWrapperRekanan: document.getElementById('tableWrapperRekanan'),
  dataTableHeadRekanan: document.getElementById('dataTableHeadRekanan'),
  dataTableBodyRekanan: document.getElementById('dataTableBodyRekanan'),

  profileModal: document.getElementById('profileModal'),
  closeProfileModalBtn: document.getElementById('closeProfileModalBtn'),
  cancelProfileModalBtn: document.getElementById('cancelProfileModalBtn'),
  profileForm: document.getElementById('profileForm'),
  modalAvatarPreview: document.getElementById('modalAvatarPreview'),
  profileAvatarFileInput: document.getElementById('profileAvatarFileInput'),
  profileUploadHint: document.getElementById('profileUploadHint'),
  profNama: document.getElementById('profNama'),
  profJabatan: document.getElementById('profJabatan'),
  profDivisi: document.getElementById('profDivisi'),
  profEmail: document.getElementById('profEmail'),
  profTelepon: document.getElementById('profTelepon'),
  profLokasi: document.getElementById('profLokasi'),
  saveProfileBtn: document.getElementById('saveProfileBtn'),

  mutasiModal: document.getElementById('mutasiModal'),
  closeMutasiModalBtn: document.getElementById('closeMutasiModalBtn'),
  cancelMutasiBtn: document.getElementById('cancelMutasiBtn'),
  mutasiForm: document.getElementById('mutasiForm'),
  mutasiRecordId: document.getElementById('mutasiRecordId'),
  mutasiItemSubtitle: document.getElementById('mutasiItemSubtitle'),
  mutasiTabMasuk: document.getElementById('mutasiTabMasuk'),
  mutasiTabKeluar: document.getElementById('mutasiTabKeluar'),
  mutasiDynamicBody: document.getElementById('mutasiDynamicBody'),

  lihatDataStokModal: document.getElementById('lihatDataStokModal'),
  closeLihatDataStokBtn: document.getElementById('closeLihatDataStokBtn'),
  lihatDataStokTitle: document.getElementById('lihatDataStokTitle'),
  lihatDataStokSubtitle: document.getElementById('lihatDataStokSubtitle'),
  lihatTabMasuk: document.getElementById('lihatTabMasuk'),
  lihatTabKeluar: document.getElementById('lihatTabKeluar'),
  lihatDataStokBody: document.getElementById('lihatDataStokBody'),

  katalogViewerModal: document.getElementById('katalogViewerModal'),
  closeKatalogViewerBtn: document.getElementById('closeKatalogViewerBtn'),
  katalogViewerTitle: document.getElementById('katalogViewerTitle'),
  katalogViewerSubtitle: document.getElementById('katalogViewerSubtitle'),
  katalogViewerBody: document.getElementById('katalogViewerBody'),
  katalogViewerDownloadBtn: document.getElementById('katalogViewerDownloadBtn'),

  deleteConfirmModal: document.getElementById('deleteConfirmModal'),
  closeDeleteModalBtn: document.getElementById('closeDeleteModalBtn'),
  cancelDeleteBtn: document.getElementById('cancelDeleteBtn'),
  deleteConfirmForm: document.getElementById('deleteConfirmForm'),
  deleteTargetSubtitle: document.getElementById('deleteTargetSubtitle'),
  deleteMotionWrap: document.getElementById('deleteMotionWrap'),
  deleteWarningIcon: document.getElementById('deleteWarningIcon'),
  deleteConfirmQuestion: document.getElementById('deleteConfirmQuestion'),
  deleteItemSummary: document.getElementById('deleteItemSummary'),
  deletePasswordInput: document.getElementById('deletePasswordInput'),
  toggleDeletePasswordBtn: document.getElementById('toggleDeletePasswordBtn'),
  deleteErrorBox: document.getElementById('deleteErrorBox'),
  confirmDeleteBtn: document.getElementById('confirmDeleteBtn'),

  editPasswordModal: document.getElementById('editPasswordModal'),
  closeEditPasswordModalBtn: document.getElementById('closeEditPasswordModalBtn'),
  cancelEditPasswordBtn: document.getElementById('cancelEditPasswordBtn'),
  editPasswordForm: document.getElementById('editPasswordForm'),
  editPasswordSubtitle: document.getElementById('editPasswordSubtitle'),
  editPasswordIcon: document.getElementById('editPasswordIcon'),
  editPasswordItemSummary: document.getElementById('editPasswordItemSummary'),
  editPasswordInput: document.getElementById('editPasswordInput'),
  toggleEditPasswordBtn: document.getElementById('toggleEditPasswordBtn'),
  editPasswordErrorBox: document.getElementById('editPasswordErrorBox'),
  confirmEditPasswordBtn: document.getElementById('confirmEditPasswordBtn'),

  successPopupModal: document.getElementById('successPopupModal'),
  successPopupMessage: document.getElementById('successPopupMessage'),
  closeSuccessPopupBtn: document.getElementById('closeSuccessPopupBtn'),
  successPopupBar: document.getElementById('successPopupBar'),

  authRequiredModal: document.getElementById('authRequiredModal'),
  authRequiredCloseBtn: document.getElementById('authRequiredCloseBtn'),
  authRequiredLoginBtn: document.getElementById('authRequiredLoginBtn'),

  toastContainer: document.getElementById('toastContainer'),
};

let successPopupTimer = null;

function closeSuccessPopup() {
  if (successPopupTimer) {
    clearTimeout(successPopupTimer);
    successPopupTimer = null;
  }
  if (els.successPopupModal) {
    els.successPopupModal.classList.add('hidden');
  }
  if (els.successPopupBar) {
    els.successPopupBar.classList.remove('is-animating');
  }
}

function showSuccessPopup(message, durationMs = 2800, options = {}) {
  if (!els.successPopupModal || !els.successPopupMessage) {
    showToast(message, 'success');
    return;
  }
  closeSuccessPopup();
  els.successPopupMessage.textContent = message;

  const motionHost = els.successPopupModal.querySelector('.success-motion-wrap');
  if (motionHost) {
    const freshMotion = motionHost.cloneNode(true);
    motionHost.replaceWith(freshMotion);
  }
  const card = els.successPopupModal.querySelector('.success-popup-card');
  if (card) {
    card.classList.toggle('is-blue', Boolean(options?.blueTheme));
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
  }
  if (els.successPopupBar) {
    els.successPopupBar.style.setProperty('--success-duration', `${durationMs}ms`);
    void els.successPopupBar.offsetWidth;
    els.successPopupBar.classList.add('is-animating');
  }

  els.successPopupModal.classList.remove('hidden');
  successPopupTimer = setTimeout(() => {
    closeSuccessPopup();
  }, durationMs);
}

const DELETE_PASSWORD = '909090';
const EDIT_PASSWORD = '909090';
let pendingDeleteTarget = null;
let pendingEditTarget = null;

function getDeleteItemLabel(item) {
  if (!item) return '-';
  return (
    item.namaItem ||
    item.namaProyek ||
    item.namaContent ||
    item.judul ||
    item.namaProduk ||
    item.namaMaterial ||
    item.namaPameran ||
    item.kode ||
    '-'
  );
}

function replayDeleteCheckMotion() {
  if (!els.deleteMotionWrap) return;
  const host = els.deleteMotionWrap.querySelector('.delete-motion-circle-box');
  if (host) {
    const fresh = host.cloneNode(true);
    host.replaceWith(fresh);
  }
}

function openDeleteConfirmModal(moduleName, id, item) {
  if (!requireFullAuthPopup()) return;
  const cfg = MODULE_CONFIGS[moduleName];
  pendingDeleteTarget = { kind: 'record', moduleName, id };
  if (els.deleteMotionWrap) {
    els.deleteMotionWrap.classList.add('hidden');
  }
  if (els.deleteWarningIcon) {
    els.deleteWarningIcon.classList.remove('hidden');
  }
  if (els.deleteConfirmQuestion) {
    els.deleteConfirmQuestion.textContent = 'Apakah kamu yakin akan menghapus data ini';
  }
  if (els.deleteTargetSubtitle) {
    els.deleteTargetSubtitle.textContent = `Menu: ${cfg?.title || moduleName}`;
  }
  if (els.deleteItemSummary) {
    els.deleteItemSummary.textContent = getDeleteItemLabel(item);
  }
  els.deletePasswordInput.value = '';
  els.deletePasswordInput.type = 'password';
  els.toggleDeletePasswordBtn.innerHTML = ICONS.eye;
  els.toggleDeletePasswordBtn.setAttribute('aria-label', 'Tampilkan Password');
  els.deleteErrorBox.classList.add('hidden');
  els.deleteErrorBox.textContent = '';
  els.confirmDeleteBtn.disabled = false;
  els.deleteConfirmModal.classList.remove('hidden');
  setTimeout(() => els.deletePasswordInput.focus(), 40);
}

function openDeleteMutasiConfirmModal({ moduleName, id, item, tipe, mutasiId, mutasiIndex, qty, tanggal }) {
  if (!requireFullAuthPopup()) return;
  pendingDeleteTarget = {
    kind: 'mutasi',
    moduleName,
    id,
    tipe,
    mutasiId: String(mutasiId || ''),
    mutasiIndex: Number(mutasiIndex),
  };
  if (els.deleteMotionWrap) {
    els.deleteMotionWrap.classList.remove('hidden');
    replayDeleteCheckMotion();
  }
  if (els.deleteWarningIcon) {
    els.deleteWarningIcon.classList.add('hidden');
  }
  if (els.deleteConfirmQuestion) {
    els.deleteConfirmQuestion.textContent = 'Apakah Data Ini Akan Di Hapus';
  }
  if (els.deleteTargetSubtitle) {
    els.deleteTargetSubtitle.textContent = tipe === 'masuk' ? 'Hapus Data Stok Masuk' : 'Hapus Data Stok Keluar';
  }
  const satuan = item?.satuan || 'Pcs';
  const sign = tipe === 'masuk' ? '+' : '-';
  const qtyText = `${sign}${Number(qty || 0).toLocaleString('id-ID')} ${satuan}`;
  const tglText = tanggal ? formatDateID(tanggal) : '-';
  if (els.deleteItemSummary) {
    els.deleteItemSummary.textContent = `${getDeleteItemLabel(item)} • ${qtyText} (${tglText})`;
  }
  els.deletePasswordInput.value = '';
  els.deletePasswordInput.type = 'password';
  els.toggleDeletePasswordBtn.innerHTML = ICONS.eye;
  els.toggleDeletePasswordBtn.setAttribute('aria-label', 'Tampilkan Password');
  els.deleteErrorBox.classList.add('hidden');
  els.deleteErrorBox.textContent = '';
  els.confirmDeleteBtn.disabled = false;
  els.deleteConfirmModal.classList.remove('hidden');
  setTimeout(() => els.deletePasswordInput.focus(), 40);
}

function closeDeleteConfirmModal() {
  pendingDeleteTarget = null;
  if (els.deleteConfirmModal) {
    els.deleteConfirmModal.classList.add('hidden');
  }
  if (els.deleteMotionWrap) {
    els.deleteMotionWrap.classList.add('hidden');
  }
  if (els.deletePasswordInput) els.deletePasswordInput.value = '';
  if (els.deleteErrorBox) {
    els.deleteErrorBox.classList.add('hidden');
    els.deleteErrorBox.textContent = '';
  }
}

function openEditPasswordModal({ moduleName, id, item, payload }) {
  if (!requireFullAuthPopup()) return;
  const cfg = MODULE_CONFIGS[moduleName];
  pendingEditTarget = { moduleName, id, item, payload };
  if (els.editPasswordSubtitle) {
    els.editPasswordSubtitle.textContent = `Menu: ${cfg?.title || moduleName}`;
  }
  if (els.editPasswordItemSummary) {
    els.editPasswordItemSummary.textContent = getDeleteItemLabel(item || payload);
  }
  if (els.editPasswordIcon) {
    els.editPasswordIcon.innerHTML = ICONS.lock;
  }
  if (els.editPasswordInput) {
    els.editPasswordInput.value = '';
    els.editPasswordInput.type = 'password';
  }
  if (els.toggleEditPasswordBtn) {
    els.toggleEditPasswordBtn.innerHTML = ICONS.eye;
    els.toggleEditPasswordBtn.setAttribute('aria-label', 'Tampilkan Password');
  }
  if (els.editPasswordErrorBox) {
    els.editPasswordErrorBox.classList.add('hidden');
    els.editPasswordErrorBox.textContent = '';
  }
  if (els.confirmEditPasswordBtn) {
    els.confirmEditPasswordBtn.disabled = false;
  }
  if (els.editPasswordModal) {
    els.editPasswordModal.classList.remove('hidden');
  }
  setTimeout(() => els.editPasswordInput?.focus(), 40);
}

function closeEditPasswordModal() {
  pendingEditTarget = null;
  if (els.editPasswordModal) {
    els.editPasswordModal.classList.add('hidden');
  }
  if (els.editPasswordInput) {
    els.editPasswordInput.value = '';
  }
  if (els.editPasswordErrorBox) {
    els.editPasswordErrorBox.classList.add('hidden');
    els.editPasswordErrorBox.textContent = '';
  }
  if (els.confirmEditPasswordBtn) {
    els.confirmEditPasswordBtn.disabled = false;
  }
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}

// =========================================================
// SIDEBAR COLLAPSE & DRAG RESIZE
// =========================================================
function applySidebarState() {
  document.documentElement.style.setProperty('--sidebar-width', `${state.sidebarWidth}px`);
  els.sidebar.classList.toggle('is-collapsed', state.sidebarCollapsed);
  const labelSpan = els.toggleSidebarBtn.querySelector('.toggle-label');
  if (state.sidebarCollapsed) {
    els.toggleSidebarIcon.innerHTML = ICONS.expand;
    if (labelSpan) labelSpan.textContent = 'Besarkan Menu';
    els.toggleSidebarBtn.title = 'Besarkan Menu (Tampilkan Icon & Nama Menu)';
  } else {
    els.toggleSidebarIcon.innerHTML = ICONS.collapse;
    if (labelSpan) labelSpan.textContent = 'Kecilkan Menu';
    els.toggleSidebarBtn.title = 'Kecilkan Menu (Icon Saja)';
  }
  localStorage.setItem('opr_sidebar_collapsed', state.sidebarCollapsed ? '1' : '0');
  localStorage.setItem('opr_sidebar_width', String(state.sidebarWidth));
}

function initSidebarControls() {
  applySidebarState();

  els.toggleSidebarBtn.addEventListener('click', () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    if (!state.sidebarCollapsed && state.sidebarWidth < 210) {
      state.sidebarWidth = 268;
    }
    applySidebarState();
  });

  let isDragging = false;
  const onPointerMove = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clamped = Math.max(74, Math.min(380, Math.round(clientX)));
    if (clamped < 150) {
      state.sidebarCollapsed = true;
    } else {
      state.sidebarCollapsed = false;
      state.sidebarWidth = clamped;
    }
    applySidebarState();
  };

  const stopDragging = () => {
    if (!isDragging) return;
    isDragging = false;
    els.sidebar.classList.remove('is-resizing');
    document.body.style.cursor = '';
    document.removeEventListener('mousemove', onPointerMove);
    document.removeEventListener('mouseup', stopDragging);
    document.removeEventListener('touchmove', onPointerMove);
    document.removeEventListener('touchend', stopDragging);
  };

  els.sidebarResizer.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isDragging = true;
    els.sidebar.classList.add('is-resizing');
    document.body.style.cursor = 'col-resize';
    document.addEventListener('mousemove', onPointerMove);
    document.addEventListener('mouseup', stopDragging);
  });

  els.sidebarResizer.addEventListener('touchstart', () => {
    isDragging = true;
    els.sidebar.classList.add('is-resizing');
    document.addEventListener('touchmove', onPointerMove, { passive: true });
    document.addEventListener('touchend', stopDragging);
  });

  els.sidebarResizer.addEventListener('dblclick', () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    if (!state.sidebarCollapsed && state.sidebarWidth < 210) state.sidebarWidth = 268;
    applySidebarState();
  });

  const openMobile = () => {
    els.sidebar.classList.add('mobile-open');
    els.mobileBackdrop.classList.add('open');
  };
  const closeMobile = () => {
    els.sidebar.classList.remove('mobile-open');
    els.mobileBackdrop.classList.remove('open');
  };
  els.mobileMenuBtn.addEventListener('click', openMobile);
  els.mobileCloseBtn.addEventListener('click', closeMobile);
  els.mobileBackdrop.addEventListener('click', closeMobile);
}

// =========================================================
// RENDERING HELPERS
// =========================================================
function renderStaticIcons() {
  els.profileBtnIcon.innerHTML = ICONS.user;
  els.sidebarDriveIcon.innerHTML = ICONS.drive;
  if (els.sidebarSheetIcon) els.sidebarSheetIcon.innerHTML = ICONS.form;
  if (els.logoutIcon) els.logoutIcon.innerHTML = ICONS.logout;
  if (els.deleteWarningIcon) els.deleteWarningIcon.innerHTML = ICONS.alertTriangle;
  if (els.toggleDeletePasswordBtn) els.toggleDeletePasswordBtn.innerHTML = ICONS.eye;
  if (els.editPasswordIcon) els.editPasswordIcon.innerHTML = ICONS.lock;
  if (els.toggleEditPasswordBtn) els.toggleEditPasswordBtn.innerHTML = ICONS.eye;
  if (els.sidebarSyncIcon) els.sidebarSyncIcon.innerHTML = ICONS.sync;
  if (els.sidebarGasIcon) els.sidebarGasIcon.innerHTML = ICONS.cloud;
  els.headerSyncIcon.innerHTML = ICONS.sync;
  if (els.headerGasIcon) els.headerGasIcon.innerHTML = ICONS.cloud;
  els.primaryCtaIcon.innerHTML = ICONS.plus;
  els.calendarIcon.innerHTML = ICONS.calendar;
  els.tableTitleIcon.innerHTML = ICONS.activity;
}

function renderSidebarNav() {
  els.navMenuList.innerHTML = MENU_ITEMS.map((item) => {
    const isActive = state.activeMenu === item.key;
    return `
      <li>
        <button
          type="button"
          class="nav-item-btn ${isActive ? 'active' : ''}"
          data-menu="${item.key}"
          data-tooltip="${esc(item.label)}"
        >
          <span class="nav-icon">${item.icon}</span>
          <span class="nav-label">${esc(item.label)}</span>
        </button>
      </li>
    `;
  }).join('');

  els.navMenuList.querySelectorAll('.nav-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.menu;
      if (target && MODULE_CONFIGS[target]) {
        switchMenu(target);
        els.sidebar.classList.remove('mobile-open');
        els.mobileBackdrop.classList.remove('open');
      }
    });
  });
}

function extractDriveFileId(url) {
  const s = String(url || '');
  if (!/drive\.google\.com|docs\.google\.com|googleusercontent\.com/i.test(s)) return '';
  const m = s.match(/\/d\/([a-zA-Z0-9_-]{10,})/) || s.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  return m ? m[1] : '';
}

function isBrokenAvatarUrl(url) {
  const s = String(url || '').trim();
  if (!s) return true;
  if (s.startsWith('data:image/')) return false;
  // URL lama yang terpotong: "/api.php" tanpa query "?action=file&name=..."
  if (/(^|\/)api\.php$/i.test(s)) return true;
  if (/api\.php\?/i.test(s) && !/[?&]name=[^&]+/i.test(s)) return true;
  return false;
}

function resolveAvatarSrc(url, driveUrl = '') {
  const legacyDefault = '/assets/' + 'avatar-default.jpg';
  if (!url || url === legacyDefault || isBrokenAvatarUrl(url)) {
    const driveId = extractDriveFileId(driveUrl);
    if (driveId) return `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveId)}&sz=w400`;
    return '/assets/avatar-default.jpg';
  }
  return url;
}

function bindAvatarFallback(img) {
  if (!img || img.dataset.fallbackBound === '1') return;
  img.dataset.fallbackBound = '1';
  img.addEventListener('error', () => {
    const fallback = '/assets/avatar-default.jpg';
    if (img.dataset.usingFallback === '1') return;
    img.dataset.usingFallback = '1';
    img.src = fallback;
  });
  img.addEventListener('load', () => {
    if (img.src && !img.src.endsWith('/assets/avatar-default.jpg')) {
      img.dataset.usingFallback = '';
    }
  });
}

function setAvatarImgSrc(img, src) {
  if (!img) return;
  bindAvatarFallback(img);
  img.dataset.usingFallback = '';
  img.src = src;
}

/**
 * Normalisasi foto profil sebelum upload: potong tengah (square center-crop),
 * perkecil ke 400x400 JPEG agar tampil proporsional & ringan di semua mode.
 */
function prepareAvatarImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !String(file.type || '').startsWith('image/')) {
      reject(new Error('File harus berupa gambar (JPG / PNG / WEBP).'));
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) throw new Error('Ukuran gambar tidak valid.');
        const side = Math.min(w, h);
        const sx = Math.round((w - side) / 2);
        const sy = Math.round((h - side) / 2);
        const out = Math.min(400, side);
        const canvas = document.createElement('canvas');
        canvas.width = out;
        canvas.height = out;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, out, out);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, side, side, 0, 0, out, out);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(objectUrl);
          if (!blob) {
            reject(new Error('Gagal memproses foto profil.'));
            return;
          }
          const processed = new File([blob], `foto_profil_${Date.now()}.jpg`, { type: 'image/jpeg' });
          resolve({ file: processed, dataUrl });
        }, 'image/jpeg', 0.9);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Format foto tidak didukung browser. Gunakan foto JPG / PNG.'));
    };
    img.src = objectUrl;
  });
}

function renderProfile() {
  const p = state.db?.profile;
  if (!p) return;
  els.sidebarProfileName.textContent = p.nama;
  els.sidebarProfileRole.textContent = p.jabatan;
  setAvatarImgSrc(els.sidebarAvatarImg, resolveAvatarSrc(p.avatarUrl, p.avatarDriveUrl));
  els.profileAvatarTrigger.title = `${p.nama} — ${p.jabatan} (Klik untuk lihat/edit profil)`;
}

function renderDriveStatus(overrideState = null) {
  const ds = state.driveStatus || {};
  const mode = overrideState || ds.state || 'idle';
  els.driveStatusBadge.classList.remove('status-pill-green', 'status-pill-syncing', 'status-pill-error');

  if (mode === 'syncing') {
    els.driveStatusBadge.classList.add('status-pill-syncing');
    els.driveStatusText.textContent = 'Menyimpan Data...';
    els.sidebarDriveState.textContent = 'Menyinkronkan...';
  } else if (mode === 'error') {
    els.driveStatusBadge.classList.add('status-pill-error');
    els.driveStatusText.textContent = 'Sync Tertunda';
    els.sidebarDriveState.textContent = ds.lastError ? 'Periksa koneksi' : 'Error sinkron';
  } else {
    els.driveStatusBadge.classList.add('status-pill-green');
    const syncTime = ds.lastSync ? formatDateTimeID(ds.lastSync) : 'Aktif';
    const isBackend = typeof api.isBackend === 'function' ? api.isBackend() : true;
    const isPhp = typeof api.isPhpMode === 'function' && api.isPhpMode();
    if (!isBackend) {
      els.driveStatusText.textContent = ds.gasConnected ? 'Google Script Aktif' : 'Mode Lokal (Offline)';
      els.sidebarDriveState.textContent = ds.gasConnected ? `Sync: ${syncTime}` : 'Simpan Lokal';
    } else if (isPhp) {
      els.driveStatusText.textContent = ds.gasConnected ? 'Online + Google Script' : 'Online Server (api.php)';
      els.sidebarDriveState.textContent = ds.gasConnected ? `Drive & Sheet: ${syncTime}` : 'Online Multi-Perangkat';
    } else {
      els.driveStatusText.textContent = ds.gasConnected ? 'Drive & Sheet Aktif' : 'Drive Tersinkron';
      els.sidebarDriveState.textContent = `Sync: ${syncTime}`;
    }
  }

  const isGas = Boolean(ds.gasConnected);
  const gasLabel = isGas ? 'Google Script ✓' : 'Google Script';
  if (els.headerGasBtn) {
    els.headerGasBtn.classList.toggle('is-connected', isGas);
    if (els.headerGasText) {
      els.headerGasText.textContent = gasLabel;
    }
  }
  if (els.sidebarGasBtn) {
    els.sidebarGasBtn.classList.toggle('is-connected', isGas);
    if (els.sidebarGasText) {
      els.sidebarGasText.textContent = gasLabel;
    }
  }

  if (els.sidebarDriveLink) {
    const dataMod = getActiveDataModule();
    let driveHref = MENU_DRIVE_LINKS[dataMod] || ROOT_DRIVE_FOLDER_URL;
    if (dataMod === 'id_tukang') {
      const supName = state.idTukangDraft?.supervisor || '';
      driveHref =
        state.idTukangDraft?.driveFolderUrl ||
        ID_TUKANG_SUPERVISORS[supName]?.folderUrl ||
        MENU_DRIVE_LINKS.id_tukang ||
        ROOT_DRIVE_FOLDER_URL;
    }
    els.sidebarDriveLink.href = driveHref;
    const cfgTitle = MODULE_CONFIGS[dataMod]?.title || 'Operasional Marketing';
    els.sidebarDriveLink.title = `Buka Folder Google Drive: ${cfgTitle}`;
  }
  if (els.sidebarSheetLink) {
    const dataMod = getActiveDataModule();
    const sheetMeta = MENU_SHEET_LINKS[dataMod];
    if (sheetMeta) {
      els.sidebarSheetLink.classList.remove('hidden');
      els.sidebarSheetLink.href = sheetMeta.url;
      if (els.sidebarSheetName) els.sidebarSheetName.textContent = `Sheet: ${sheetMeta.name}`;
    } else {
      els.sidebarSheetLink.classList.add('hidden');
    }
  }
}

function getMultiSelectFilterConfig(dataMod) {
  if (STOCK_MODULES.includes(dataMod)) {
    return {
      field: 'namaItem',
      defaultLabel: 'Pilih Nama Item Bahan Promosi',
      countSuffix: 'Item Bahan Promosi Dipilih',
      menuHeading: 'NAMA ITEM BAHAN PROMOSI (Bisa pilih > 1)',
    };
  }
  if (dataMod === 'content_promosi') {
    return {
      field: 'namaContent',
      defaultLabel: 'Pilih Nama Content',
      countSuffix: 'Nama Content Dipilih',
      menuHeading: 'NAMA CONTENT (Pilih salah satu / > 1)',
    };
  }
  if (dataMod === 'rencana_pameran') {
    return {
      field: 'namaPameran',
      defaultLabel: 'Pilih Nama Pameran / Event',
      countSuffix: 'Nama Pameran Dipilih',
      menuHeading: 'NAMA PAMERAN / EVENT (Pilih salah satu / > 1)',
    };
  }
  if (dataMod === 'sample_proyek') {
    return {
      field: 'namaMaterial',
      defaultLabel: 'Semua Nama Material',
      countSuffix: 'Material Dipilih',
      menuHeading: 'NAMA MATERIAL (Pilih salah satu / > 1)',
    };
  }
  return null;
}

function getFilteredRecords() {
  const dataMod = getActiveDataModule();
  const cfg = MODULE_CONFIGS[dataMod];
  const all = state.db?.records?.[dataMod] || [];
  if (dataMod === 'e_katalog') return all;
  const q = state.searchQuery.trim().toLowerCase();
  const isStock = STOCK_MODULES.includes(dataMod);
  const msCfg = getMultiSelectFilterConfig(dataMod);

  return all.filter((r) => {
    const recDate = dataMod === 'sample_proyek' ? (r.tglKirim || r.tglSampai || r.tanggal || '') : (r.tanggal || '');
    if (state.dateFrom && recDate && recDate < state.dateFrom) return false;
    if (state.dateTo && recDate && recDate > state.dateTo) return false;
    if (msCfg && state.selectedItemNames.length > 0) {
      if (!state.selectedItemNames.includes(String(r[msCfg.field] || ''))) return false;
    }
    if (dataMod === 'sample_proyek' && state.selectedProjectNames.length > 0) {
      if (!state.selectedProjectNames.includes(String(r.untukProyek || ''))) return false;
    }
    if (state.categoryFilter && cfg.categoryField) {
      const catVal = r[cfg.categoryField] ?? (dataMod === 'content_promosi' ? r.platform : '');
      if (String(catVal || '') !== state.categoryFilter) return false;
    }
    if (state.statusFilter === STATUS_TANPA_KETERANGAN && isStock) {
      if (String(r.statusStok || '') !== '') return false;
    } else if (state.statusFilter === '__belum_diterima__' && dataMod === 'sample_proyek') {
      if (!['Belum Sampai (Expedisi)', 'Masih di siapkan', 'Nunggu Material Lain'].includes(String(r.statusSample || ''))) {
        return false;
      }
    } else if (state.statusFilter) {
      const statusField = isStock
        ? 'statusStok'
        : dataMod === 'content_promosi'
        ? 'statusContent'
        : dataMod === 'sample_proyek'
        ? 'statusSample'
        : 'status';
      const statusVal = r[statusField] ?? (dataMod === 'content_promosi' ? r.status : '');
      if (String(statusVal || '') !== state.statusFilter) return false;
    }
    if (!msCfg && q) {
      const hay = JSON.stringify(r).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderKPIs() {
  if (state.activeMenu === 'stiker_material' || !els.kpiGrid) {
    if (els.kpiGrid) els.kpiGrid.innerHTML = '';
    return;
  }
  const dataMod = getActiveDataModule();
  const cfg = MODULE_CONFIGS[dataMod];
  const allRecords = state.db?.records?.[dataMod] || [];
  const cards = cfg.kpis(allRecords);

  els.kpiGrid.classList.toggle('kpi-grid-stock', STOCK_MODULES.includes(dataMod));
  els.kpiGrid.classList.toggle('kpi-grid-stock-4', STOCK_MODULES.includes(dataMod) && cards.length === 4);

  els.kpiGrid.innerHTML = cards
    .map((c, idx) => {
      const isActive = c.statusFilter !== '' && state.statusFilter === c.statusFilter;
      return `
        <button
          type="button"
          class="kpi-card ${isActive ? 'active' : ''}"
          style="--kpi-accent:${c.accent};--kpi-soft:${c.soft};"
          data-kpi-status="${esc(c.statusFilter)}"
          data-kpi-idx="${idx}"
        >
          <div class="kpi-top">
            <span class="kpi-icon-box">${MENU_ITEMS.find((m) => m.key === state.activeMenu)?.icon || ICONS.activity}</span>
            <span class="kpi-pill">${esc(c.label)}</span>
          </div>
          <div class="kpi-value">${esc(c.value)}</div>
          ${c.priceText ? `<div class="kpi-price">${esc(c.priceText)}</div>` : ''}
          <div class="kpi-caption">${esc(c.caption)}</div>
        </button>
      `;
    })
    .join('');

  els.kpiGrid.querySelectorAll('.kpi-card').forEach((card) => {
    card.addEventListener('click', () => {
      const st = card.dataset.kpiStatus || '';
      state.statusFilter = state.statusFilter === st ? '' : st;
      els.tableStatusFilter.value = state.statusFilter;
      renderKPIs();
      renderTable();
    });
  });
}

// =========================================================
// STOCK FORM (STOK MASUK / STOK KELUAR + LOCKED KETERANGAN)
// =========================================================
function renderLockedStockInBox(item) {
  if (!item) {
    return `
      <div class="locked-info-box">
        <div class="locked-info-header">${ICONS.lock} <span>Keterangan Stok Masuk (Terkunci Otomatis)</span></div>
        <div style="font-size:12px;color:#64748b;">Pilih item bahan promosi terlebih dahulu pada dropdown di atas untuk menampilkan data stok masuk secara otomatis.</div>
      </div>
    `;
  }
  return `
    <div class="locked-info-box">
      <div class="locked-info-header">${ICONS.lock} <span>Keterangan Stok Masuk (Terkunci — Tidak Bisa Diedit)</span></div>
      <div class="locked-info-grid">
        <div class="locked-field"><small>Tanggal Stok Masuk</small><span>${esc(formatDateID(item.tanggal))}</span></div>
        <div class="locked-field"><small>Dari Vendor / Percetakan</small><span>${esc(item.vendorMasuk || '-')}</span></div>
        <div class="locked-field"><small>Nomor Whatsapp Vendor</small><span>${esc(item.nomorWhatsappVendor || '-')}</span></div>
        <div class="locked-field"><small>Invoice Pembelian</small><span>${item.invoiceMasuk ? renderDocPreviewButton(item.invoiceMasuk, 'Lihat Invoice', `Invoice Stok Masuk — ${item.namaItem || ''}`) : 'Tidak ada lampiran'}</span></div>
        <div class="locked-field"><small>Total Stok Masuk &amp; Sisa Stok</small><span>Masuk: ${Number(item.stokMasuk || 0).toLocaleString('id-ID')} | Sisa: ${Number(item.sisaStok || 0).toLocaleString('id-ID')} ${esc(item.satuan || 'Pcs')}</span></div>
        <div class="locked-field"><small>Harga Stok Masuk</small><span>${esc(formatRupiah(item.hargaMasuk || 0))}</span></div>
        <div class="locked-field"><small>Harga Satuan Stok Masuk</small><span>${esc(formatRupiah(item.hargaSatuan || 0))} / ${esc(item.satuan || 'Pcs')}</span></div>
      </div>
    </div>
  `;
}

async function uploadSelectedFileToField(container, targetName, file) {
  if (!container || !targetName || !file) return;
  const valueInput = container.querySelector(`input[name="${targetName}"]`);
  const fileNameInput = container.querySelector(`input[name="${targetName}FileName"]`);
  const statusBadge = container.querySelector(`[data-upload-status="${targetName}"]`);
  const nameInput = container.querySelector('[name="namaItem"], [name="namaContent"], [name="namaProduk"]');
  const submitBtn = container.closest('form')?.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  try {
    const uploadMod = container.closest('#mutasiModal') ? state.mutasiModule : getActiveDataModule();
    const uploadContext = {
      moduleName: uploadMod,
      itemName: nameInput?.value?.trim() || '',
      localOnly: true,
    };
    const res = await api.uploadFile(file, uploadContext);
    const resolvedName = res.fileName || file.name;
    if (valueInput) {
      valueInput.value = res.localUrl || res.driveUrl || '';
      valueInput.dataset.driveUrl = '';
      valueInput.dataset.fileName = resolvedName;
      valueInput.dataset.mimeType = res.mimeType || file.type || '';
    }
    if (fileNameInput) {
      fileNameInput.value = resolvedName;
    }
    if (statusBadge) {
      statusBadge.textContent = `✓ ${resolvedName}`;
      statusBadge.classList.add('has-file');
    }
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function bindUploadInputs(container) {
  container.querySelectorAll('.field-upload-input').forEach((inputEl) => {
    inputEl.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const targetName = inputEl.dataset.targetField;
      await uploadSelectedFileToField(container, targetName, file);
    });
  });

  container.querySelectorAll('[data-camera-trigger]').forEach((btnEl) => {
    btnEl.addEventListener('click', () => {
      if (!requireFullAuthPopup()) return;
      const targetName = btnEl.dataset.cameraTrigger;
      const hiddenInput = container.querySelector(`.field-upload-input[data-target-field="${targetName}"]`);
      openCameraCaptureModal({
        kind: 'form_field',
        container,
        targetName,
        accept: hiddenInput?.getAttribute('accept') || 'image/*',
      });
    });
  });
}

function openRecordFormModal() {
  if (!requireFullAuthPopup()) return;
  renderInlineForm();
  els.recordFormModal.classList.remove('hidden');
}

function closeRecordFormModal() {
  els.recordFormModal.classList.add('hidden');
  state.editingId = null;
  closeEditPasswordModal();
}

function renderStockInlineForm() {
  const dataMod = getActiveDataModule();
  const cfg = MODULE_CONFIGS[dataMod];
  const records = state.db?.records?.[dataMod] || [];
  const editingRecord = state.editingId ? records.find((r) => r.id === state.editingId) : null;
  const isApd = dataMod === 'stok_bahan_aps_tukang';
  const itemLabel = isApd ? 'Nama Item APD Tukang *' : 'Nama Item Bahan Promosi *';
  const selectOutLabel = isApd
    ? 'Pilih Item APD Tukang (Sudah Diinput Stok Masuk) *'
    : 'Pilih Item Bahan Promosi (Sudah Diinput Stok Masuk) *';
  const photoUploadLabel = isApd ? 'Upload Foto Item APD Tukang' : 'Upload Foto Item Promosi';
  const photoBtnLabel = isApd ? 'Upload Foto' : 'Upload Dokumen / Foto';

  const makeUploadButtonHtml = (fieldName, btnText, currentVal, acceptAttr = '', currentFileName = '') => {
    const hasVal = Boolean(String(currentVal || '').trim());
    if (fieldName === 'fotoItem') {
      return `
        <div class="upload-btn-group">
          <input type="hidden" name="${esc(fieldName)}" value="${esc(currentVal || '')}" />
          <input type="hidden" name="${esc(fieldName)}FileName" value="${esc(currentFileName || '')}" />
          <button type="button" class="btn-outline-sm upload-label upload-camera-trigger" data-camera-trigger="${esc(fieldName)}">
            ${ICONS.camera}
            <span>${esc(btnText)}</span>
          </button>
          <input type="file" class="field-upload-input" data-target-field="${esc(fieldName)}" ${acceptAttr ? `accept="${esc(acceptAttr)}"` : ''} hidden />
          <span class="upload-file-status ${hasVal ? 'has-file' : ''}" data-upload-status="${esc(fieldName)}">${hasVal ? `✓ ${esc(currentFileName || 'File terpasang')}` : ''}</span>
        </div>
      `;
    }
    return `
      <div class="upload-btn-group">
        <input type="hidden" name="${esc(fieldName)}" value="${esc(currentVal || '')}" />
        <input type="hidden" name="${esc(fieldName)}FileName" value="${esc(currentFileName || '')}" />
        <label class="btn-outline-sm upload-label">
          ${esc(btnText)}
          <input type="file" class="field-upload-input" data-target-field="${esc(fieldName)}" ${acceptAttr ? `accept="${esc(acceptAttr)}"` : ''} hidden />
        </label>
        <span class="upload-file-status ${hasVal ? 'has-file' : ''}" data-upload-status="${esc(fieldName)}">${hasVal ? `✓ ${esc(currentFileName || 'File terpasang')}` : ''}</span>
      </div>
    `;
  };

  if (editingRecord) {
    els.inlineFormTitle.textContent = `Edit Data ${cfg.title}: ${editingRecord.namaItem}`;
    els.inlineFormModeBadge.textContent = `Mode: Edit Data`;
    els.inlineFormModeBadge.classList.add('editing');
    els.submitInlineFormBtn.querySelector('span').textContent = 'Simpan & Sync ke Google Drive';

    const editStokMasuk = Number(editingRecord.stokMasuk || 0);
    const editStokKeluar = Number(editingRecord.stokKeluar || 0);
    const editHargaMasuk = Number(editingRecord.hargaMasuk || 0);
    const editHargaSatuan = Number(editingRecord.hargaSatuan || 0) || (editStokMasuk > 0 && editHargaMasuk > 0 ? Math.round(editHargaMasuk / editStokMasuk) : 0);
    const logsOutEdit = Array.isArray(editingRecord.mutasiLog) ? editingRecord.mutasiLog.filter((l) => l && l.tipe === 'keluar') : [];
    const loggedOutRpEdit = logsOutEdit.reduce(
      (s, l) => s + (Number(l.hargaTotalKeluar) || (Number(l.jumlah) || 0) * (Number(l.hargaSatuan) || editHargaSatuan)),
      0
    );
    const hasExplicitKeluarRp = editingRecord.hargaKeluar !== undefined && editingRecord.hargaKeluar !== null && editingRecord.hargaKeluar !== '';
    const editHargaKeluar = editStokKeluar <= 0
      ? 0
      : hasExplicitKeluarRp
        ? Number(editingRecord.hargaKeluar || 0)
        : loggedOutRpEdit > 0
          ? loggedOutRpEdit
          : editStokKeluar * editHargaSatuan;
    const editHargaSatuanKeluar = Number(editingRecord.hargaSatuanKeluar || 0) || (editStokKeluar > 0 && editHargaKeluar > 0 ? Math.round(editHargaKeluar / editStokKeluar) : editHargaSatuan);

    els.inlineFormFields.innerHTML = `
      <label class="field-group">
        <span>Tgl Update Stok *</span>
        <input type="date" name="tanggal" value="${esc(editingRecord.tanggal || todayISO())}" required />
      </label>
      <label class="field-group span-2">
        <span>${itemLabel}</span>
        <input type="text" name="namaItem" value="${esc(editingRecord.namaItem)}" required />
      </label>
      <label class="field-group">
        <span>Satuan</span>
        <select name="satuan">
          ${['Pcs', 'Lembar', 'Rim', 'Box', 'Set', 'Roll', 'Unit']
            .map((s) => `<option value="${s}" ${editingRecord.satuan === s ? 'selected' : ''}>${s}</option>`)
            .join('')}
        </select>
      </label>
      <div class="field-group span-4">
        <span>${photoUploadLabel}</span>
        ${makeUploadButtonHtml('fotoItem', photoBtnLabel, editingRecord.fotoItem || '', 'image/*', editingRecord.fotoItemFileName || editingRecord.fotoFileName || '')}
      </div>
      <label class="field-group">
        <span>Nama Penerima</span>
        <input type="text" name="namaPenerima" value="${esc(editingRecord.namaPenerima || '')}" placeholder="Nama penerima stok masuk" />
      </label>
      <label class="field-group">
        <span>Dari Vendor / Percetakan</span>
        <input type="text" name="vendorMasuk" value="${esc(editingRecord.vendorMasuk || '')}" placeholder="Nama vendor / percetakan" />
      </label>
      <label class="field-group">
        <span>Nomor Whatsapp Vendor</span>
        <input type="text" name="nomorWhatsappVendor" value="${esc(editingRecord.nomorWhatsappVendor || '')}" placeholder="Contoh: 0812-3456-7890" />
      </label>
      <label class="field-group">
        <span>Untuk Kebutuhan</span>
        <input type="text" name="kebutuhan" value="${esc(editingRecord.kebutuhan || '')}" placeholder="Kebutuhan pengadaan / promosi" />
      </label>
      <div class="field-group span-2">
        <span>Invoice Pembelian (Upload Dokumen)</span>
        ${makeUploadButtonHtml('invoiceMasuk', 'Upload Dokumen', editingRecord.invoiceMasuk || '', '', editingRecord.invoiceMasukFileName || editingRecord.invoiceFileName || '')}
      </div>
      <label class="field-group">
        <span>Jumlah Stok Masuk *</span>
        <input type="number" name="stokMasuk" min="0" value="${editStokMasuk}" required />
      </label>
      <label class="field-group">
        <span>Jumlah Stok Keluar</span>
        <input type="number" name="stokKeluar" min="0" value="${editStokKeluar}" />
      </label>
      ${
        PROMOSI_STATUS_EDIT_MODULES.includes(dataMod)
          ? `<label class="field-group span-4">
        <span>Status Stok</span>
        <select name="statusStokManual">
          ${['Stok Menipis', 'Stok Aman', 'Stok Habis', STATUS_TANPA_KETERANGAN]
            .map((st) => {
              const cur = editingRecord.statusStokManual === STATUS_TANPA_KETERANGAN ? STATUS_TANPA_KETERANGAN : editingRecord.statusStok || STATUS_TANPA_KETERANGAN;
              return `<option value="${esc(st)}" ${cur === st ? 'selected' : ''}>${esc(st)}</option>`;
            })
            .join('')}
        </select>
      </label>`
          : ''
      }
      <label class="field-group span-2">
        <span>Jumlah Rupiah Total Stok Masuk (Rp)</span>
        <input type="number" name="hargaMasuk" min="0" value="${editHargaMasuk}" />
      </label>
      <label class="field-group span-2">
        <span>Jumlah Rupiah Satuan Stok Masuk (Rp)</span>
        <input type="number" name="hargaSatuan" min="0" value="${editHargaSatuan}" />
      </label>
      <label class="field-group span-2">
        <span>Jumlah Rupiah Total Stok Keluar (Rp)</span>
        <input type="number" name="hargaKeluar" min="0" value="${editHargaKeluar}" />
      </label>
      <label class="field-group span-2">
        <span>Jumlah Rupiah Satuan Stok Keluar (Rp)</span>
        <input type="number" name="hargaSatuanKeluar" min="0" value="${editHargaSatuanKeluar}" />
      </label>
    `;

    bindUploadInputs(els.inlineFormFields);

    const qtyMasukEl = els.inlineFormFields.querySelector('[name="stokMasuk"]');
    const totalMasukEl = els.inlineFormFields.querySelector('[name="hargaMasuk"]');
    const unitMasukEl = els.inlineFormFields.querySelector('[name="hargaSatuan"]');
    const qtyKeluarEl = els.inlineFormFields.querySelector('[name="stokKeluar"]');
    const totalKeluarEl = els.inlineFormFields.querySelector('[name="hargaKeluar"]');
    const unitKeluarEl = els.inlineFormFields.querySelector('[name="hargaSatuanKeluar"]');

    if (qtyMasukEl && totalMasukEl && unitMasukEl) {
      qtyMasukEl.addEventListener('input', () => {
        const q = Math.max(0, Number.parseInt(qtyMasukEl.value || '0', 10) || 0);
        const u = Math.max(0, Number.parseInt(unitMasukEl.value || '0', 10) || 0);
        if (q === 0) totalMasukEl.value = '0';
        else if (u > 0) totalMasukEl.value = String(q * u);
      });
      totalMasukEl.addEventListener('input', () => {
        const q = Math.max(0, Number.parseInt(qtyMasukEl.value || '0', 10) || 0);
        const t = Math.max(0, Number.parseInt(totalMasukEl.value || '0', 10) || 0);
        if (q > 0) unitMasukEl.value = String(Math.round(t / q));
      });
      unitMasukEl.addEventListener('input', () => {
        const q = Math.max(0, Number.parseInt(qtyMasukEl.value || '0', 10) || 0);
        const u = Math.max(0, Number.parseInt(unitMasukEl.value || '0', 10) || 0);
        if (q > 0) totalMasukEl.value = String(q * u);
      });
    }

    if (qtyKeluarEl && totalKeluarEl && unitKeluarEl) {
      qtyKeluarEl.addEventListener('input', () => {
        const q = Math.max(0, Number.parseInt(qtyKeluarEl.value || '0', 10) || 0);
        const u = Math.max(0, Number.parseInt(unitKeluarEl.value || '0', 10) || 0);
        if (q === 0) totalKeluarEl.value = '0';
        else if (u > 0) totalKeluarEl.value = String(q * u);
      });
      totalKeluarEl.addEventListener('input', () => {
        const q = Math.max(0, Number.parseInt(qtyKeluarEl.value || '0', 10) || 0);
        const t = Math.max(0, Number.parseInt(totalKeluarEl.value || '0', 10) || 0);
        if (q > 0) unitKeluarEl.value = String(Math.round(t / q));
      });
      unitKeluarEl.addEventListener('input', () => {
        const q = Math.max(0, Number.parseInt(qtyKeluarEl.value || '0', 10) || 0);
        const u = Math.max(0, Number.parseInt(unitKeluarEl.value || '0', 10) || 0);
        if (q > 0) totalKeluarEl.value = String(q * u);
      });
    }

    return;
  }

  // Normal Input Mode with STOK MASUK vs STOK KELUAR selector
  els.inlineFormTitle.textContent = cfg.formTitle;
  els.inlineFormModeBadge.textContent = state.stockFormMode === 'masuk' ? 'STOK MASUK' : 'STOK KELUAR';
  els.inlineFormModeBadge.classList.remove('editing');

  const modeTabsHtml = `
    <div class="field-group span-4">
      <div class="stock-mode-tabs" role="tablist">
        <button type="button" class="stock-mode-tab ${state.stockFormMode === 'masuk' ? 'active' : ''}" data-stock-mode="masuk">+ STOK MASUK</button>
        <button type="button" class="stock-mode-tab ${state.stockFormMode === 'keluar' ? 'active' : ''}" data-stock-mode="keluar">- STOK KELUAR</button>
      </div>
    </div>
  `;

  if (state.stockFormMode === 'masuk') {
    els.submitInlineFormBtn.querySelector('span').textContent = 'Simpan Stok Masuk & Sync Drive';
    els.inlineFormFields.innerHTML =
      modeTabsHtml +
      `
      <label class="field-group">
        <span>Tgl Update Stok *</span>
        <input type="date" name="tanggal" value="${todayISO()}" required />
      </label>
      <label class="field-group span-2">
        <span>${itemLabel}</span>
        <input type="text" name="namaItem" placeholder="Contoh: Spanduk Event 3x1m / Brosur Produk" required />
      </label>
      <label class="field-group">
        <span>Satuan</span>
        <select name="satuan">
          <option value="Pcs" selected>Pcs</option>
          <option value="Lembar">Lembar</option>
          <option value="Unit">Unit</option>
          <option value="Roll">Roll</option>
          <option value="Box">Box</option>
          <option value="Set">Set</option>
        </select>
      </label>
      <div class="field-group span-4">
        <span>${photoUploadLabel}</span>
        ${makeUploadButtonHtml('fotoItem', photoBtnLabel, '', 'image/*')}
      </div>
      <label class="field-group">
        <span>Nama Penerima</span>
        <input type="text" name="namaPenerima" placeholder="Contoh: Ismail / Tim Gudang" />
      </label>
      <label class="field-group">
        <span>Dari Vendor / Percetakan</span>
        <input type="text" name="vendorMasuk" placeholder="Contoh: PT Warna Grafika Utama" />
      </label>
      <label class="field-group">
        <span>Nomor Whatsapp Vendor</span>
        <input type="text" name="nomorWhatsappVendor" placeholder="Contoh: 0812-3456-7890" />
      </label>
      <label class="field-group">
        <span>Untuk Kebutuhan</span>
        <input type="text" name="kebutuhan" placeholder="Contoh: Pengadaan stok promosi & event" />
      </label>
      <div class="field-group span-2">
        <span>Invoice Pembelian (Upload Dokumen)</span>
        ${makeUploadButtonHtml('invoiceMasuk', 'Upload Dokumen', '')}
      </div>
      <label class="field-group">
        <span>Jumlah Stok Masuk *</span>
        <input type="number" name="stokMasuk" min="0" value="0" required />
      </label>
      <label class="field-group">
        <span>Harga Stok Masuk (Rp)</span>
        <input type="number" name="hargaMasuk" min="0" value="0" placeholder="Total harga pembelian" />
      </label>
      <label class="field-group span-2">
        <span>Harga Satuan Stok Masuk (Rp)</span>
        <input type="number" name="hargaSatuan" min="0" value="0" placeholder="Otomatis dihitung dari Harga / Jumlah" />
      </label>
    `;

    bindUploadInputs(els.inlineFormFields);

    const qtyEl = els.inlineFormFields.querySelector('[name="stokMasuk"]');
    const totalEl = els.inlineFormFields.querySelector('[name="hargaMasuk"]');
    const unitEl = els.inlineFormFields.querySelector('[name="hargaSatuan"]');
    const satEl = els.inlineFormFields.querySelector('[name="satuan"]');

    const syncHarga = (source) => {
      const q = Math.max(0, Number.parseInt(qtyEl.value || '0', 10) || 0);
      if (source === 'total' || source === 'qty') {
        const t = Math.max(0, Number.parseInt(totalEl.value || '0', 10) || 0);
        if (q > 0 && t > 0) unitEl.value = String(Math.round(t / q));
      } else if (source === 'unit') {
        const u = Math.max(0, Number.parseInt(unitEl.value || '0', 10) || 0);
        if (q > 0 && u > 0) totalEl.value = String(u * q);
      }
    };

    qtyEl.addEventListener('input', () => syncHarga('qty'));
    totalEl.addEventListener('input', () => syncHarga('total'));
    unitEl.addEventListener('input', () => syncHarga('unit'));
    satEl.addEventListener('change', () => syncHarga('qty'));
    syncHarga('qty');
  } else {
    // STOK KELUAR MODE
    els.submitInlineFormBtn.querySelector('span').textContent = 'Simpan Stok Keluar & Sync Drive';
    const availableItems = records;
    if (!state.selectedOutItemId || !availableItems.some((r) => r.id === state.selectedOutItemId)) {
      state.selectedOutItemId = availableItems[0]?.id || '';
    }
    const selectedItem = availableItems.find((r) => r.id === state.selectedOutItemId) || null;
    const itemOptionsHtml = availableItems.length
      ? availableItems
          .map(
            (r) =>
              `<option value="${esc(r.id)}" ${r.id === state.selectedOutItemId ? 'selected' : ''}>${esc(r.namaItem)} (Sisa: ${r.sisaStok} ${esc(r.satuan || 'Pcs')})</option>`
          )
          .join('')
      : `<option value="">Belum ada item stok masuk</option>`;

    els.inlineFormFields.innerHTML =
      modeTabsHtml +
      `
      <label class="field-group span-3">
        <span>${selectOutLabel}</span>
        <select name="selectedOutItemId" required>${itemOptionsHtml}</select>
      </label>
      <label class="field-group">
        <span>Tanggal Stok Keluar *</span>
        <input type="date" name="tanggal" value="${todayISO()}" required />
      </label>
      <div class="field-group span-4">
        ${renderLockedStockInBox(selectedItem)}
      </div>
      <label class="field-group">
        <span>Nama Penerima *</span>
        <input type="text" name="namaPenerima" placeholder="Contoh: Budi / Tim Event" required />
      </label>
      <label class="field-group">
        <span>Untuk Vendor / Kontraktor</span>
        <input type="text" name="vendorPenerima" placeholder="Nama vendor / kontraktor penerima" />
      </label>
      <div class="field-group span-2">
        <span>Upload Bukti Stok Keluar</span>
        ${makeUploadButtonHtml('buktiKeluar', 'Upload Bukti Keluar', '')}
      </div>
      <label class="field-group span-3">
        <span>Untuk Kebutuhan</span>
        <input type="text" name="kebutuhan" placeholder="Contoh: Kebutuhan pameran BSD / pemasangan outlet" />
      </label>
      <label class="field-group">
        <span>Jumlah Stok Keluar *</span>
        <input type="number" name="jumlahKeluar" min="1" max="${selectedItem ? Math.max(1, selectedItem.sisaStok) : 1}" value="1" required />
      </label>
      <div class="field-group span-4">
        <div class="total-keluar-banner">
          <span>Harga Total dari Stok Keluar (<span id="outFormulaUnit">1 × ${esc(formatRupiah(selectedItem?.hargaSatuan || 0))}</span>):</span>
          <strong id="outTotalPriceText">${esc(formatRupiah(selectedItem?.hargaSatuan || 0))}</strong>
        </div>
      </div>
    `;

    bindUploadInputs(els.inlineFormFields);
    bindMutasiDocPreviewButtons(els.inlineFormFields);

    const selectEl = els.inlineFormFields.querySelector('[name="selectedOutItemId"]');
    selectEl.addEventListener('change', (e) => {
      state.selectedOutItemId = e.target.value;
      renderStockInlineForm();
    });

    const qtyOutEl = els.inlineFormFields.querySelector('[name="jumlahKeluar"]');
    const formulaUnitEl = document.getElementById('outFormulaUnit');
    const totalPriceEl = document.getElementById('outTotalPriceText');
    const unitPrice = selectedItem?.hargaSatuan || 0;
    const recalcOutTotal = () => {
      const q = Math.max(0, Number.parseInt(qtyOutEl.value || '0', 10) || 0);
      formulaUnitEl.textContent = `${q} × ${formatRupiah(unitPrice)}`;
      totalPriceEl.textContent = formatRupiah(q * unitPrice);
    };
    qtyOutEl.addEventListener('input', recalcOutTotal);
    recalcOutTotal();
  }

  // Bind STOK MASUK / STOK KELUAR mode tabs
  els.inlineFormFields.querySelectorAll('.stock-mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.stockFormMode = tab.dataset.stockMode;
      renderStockInlineForm();
    });
  });
}

// =========================================================
// EDIT STIKER MATERIAL — HALAMAN CANVA TERINTEGRASI
// =========================================================

function renderStickerStudio() {
  if (!els.stickerStudioSection) return;
  const isSticker = state.activeMenu === 'stiker_material';
  els.stickerStudioSection.classList.toggle('hidden', !isSticker);
  els.stickerStudioSection.classList.toggle('canva-page-card', isSticker);

  if (!isSticker) {
    const wrap = els.stickerStudioSection.querySelector('#canvaEmbedWrap');
    if (wrap?.classList.contains('is-fullscreen')) {
      wrap.classList.remove('is-fullscreen');
      if (document.fullscreenElement === wrap) {
        document.exitFullscreen?.().catch(() => {});
      }
    }
    if (els.stickerStudioSection.innerHTML !== '') {
      els.stickerStudioSection.innerHTML = '';
    }
    return;
  }

  if (els.stickerStudioSection.querySelector('#canvaEmbedIframe')) {
    return;
  }

  els.stickerStudioSection.innerHTML = `
    <div class="canva-toolbar-row">
      <div>
        <div style="font-size:16px;font-weight:800;color:#0f172a;letter-spacing:-0.01em;">
          Edit Stiker Material — Canva
        </div>
        <div style="font-size:12px;color:#475569;margin-top:2px;">
          Pratinjau langsung desain Canva (5 halaman) di dalam website — klik Edit di Canva untuk mengedit langsung
        </div>
      </div>
      <div class="canva-actions-group">
        <button id="canvaReloadBtn" type="button" class="btn-outline-sm" title="Muat ulang pratinjau Canva">
          Muat Ulang Pratinjau
        </button>
        <button id="canvaFullscreenBtn" type="button" class="btn-outline-sm" title="Tampilkan layar penuh">
          Layar Penuh
        </button>
        <a
          id="canvaOpenEditorBtn"
          href="${CANVA_STIKER_SHARE_URL}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-canva-edit"
          title="Buka editor Canva"
        >
          Edit di Canva ↗
        </a>
      </div>
    </div>

    <div id="canvaEmbedWrap" class="canva-embed-frame-wrap">
      <button id="canvaFsCloseBtn" type="button" class="canva-fs-close-float">
        ✕ Keluar Layar Penuh
      </button>
      <iframe
        id="canvaEmbedIframe"
        class="canva-embed-iframe"
        src="${CANVA_STIKER_EMBED_URL}"
        title="Canva Edit Stiker Material"
        allow="fullscreen; clipboard-write"
        loading="eager"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>

    <div class="canva-info-footer">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-weight:700;color:#0f172a;">Link Canva:</span>
        <a
          id="canvaDirectLinkAnchor"
          href="${CANVA_STIKER_SHARE_URL}"
          target="_blank"
          rel="noopener noreferrer"
          class="canva-link-pill"
        >${CANVA_STIKER_SHARE_URL}</a>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <button id="canvaCopyLinkBtn" type="button" class="btn-outline-sm">
          Salin Link Canva
        </button>
      </div>
    </div>
  `;

  const embedWrap = document.getElementById('canvaEmbedWrap');
  const reloadBtn = document.getElementById('canvaReloadBtn');
  const fsBtn = document.getElementById('canvaFullscreenBtn');
  const fsCloseBtn = document.getElementById('canvaFsCloseBtn');
  const openEditorBtn = document.getElementById('canvaOpenEditorBtn');
  const copyBtn = document.getElementById('canvaCopyLinkBtn');
  const directAnchor = document.getElementById('canvaDirectLinkAnchor');

  reloadBtn?.addEventListener('click', () => {
    const cur = document.getElementById('canvaEmbedIframe');
    if (!cur) return;
    const fresh = cur.cloneNode(false);
    fresh.src = CANVA_STIKER_EMBED_URL;
    cur.replaceWith(fresh);
    showToast('Pratinjau Canva dimuat ulang.', 'info');
  });

  const toggleFullscreen = (forceState) => {
    if (!embedWrap) return;
    const next = typeof forceState === 'boolean' ? forceState : !embedWrap.classList.contains('is-fullscreen');
    embedWrap.classList.toggle('is-fullscreen', next);
    if (fsBtn) {
      fsBtn.textContent = next ? 'Keluar Layar Penuh' : 'Layar Penuh';
    }
  };

  if (!window.__canvaFsEscBound) {
    window.__canvaFsEscBound = true;
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const w = document.getElementById('canvaEmbedWrap');
      if (w && w.classList.contains('is-fullscreen')) {
        w.classList.remove('is-fullscreen');
        const btn = document.getElementById('canvaFullscreenBtn');
        if (btn) btn.textContent = 'Layar Penuh';
      }
    });
  }

  fsBtn?.addEventListener('click', () => toggleFullscreen());
  fsCloseBtn?.addEventListener('click', () => toggleFullscreen(false));

  openEditorBtn?.addEventListener('click', (e) => {
    if (!requireFullAuthPopup()) {
      e.preventDefault();
    }
  });

  directAnchor?.addEventListener('click', (e) => {
    if (!requireFullAuthPopup()) {
      e.preventDefault();
    }
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CANVA_STIKER_SHARE_URL);
      } else {
        const tmp = document.createElement('input');
        tmp.value = CANVA_STIKER_SHARE_URL;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast('Link Canva berhasil disalin ke clipboard.', 'success');
    } catch (_) {
      showToast('Link Canva: ' + CANVA_STIKER_SHARE_URL, 'info');
    }
  });
}

// =========================================================
// ID / KARTU NAMA TUKANG STUDIO, CROPPER & 2 SHEET CETAK
// =========================================================
const pendingIdTukangUploads = new Map();
const idSlotApplyGen = new Array(16).fill(0);

function getIdTukangTemplateSrc() {
  return window.__ID_TUKANG_TPL_URI || '/assets/id-tukang-template.jpg';
}

function normalizeClientIdSlots(rawSlots) {
  const arr = [];
  for (let i = 0; i < 16; i += 1) {
    const s = Array.isArray(rawSlots) ? (rawSlots[i] || {}) : {};
    const c = s.crop && typeof s.crop === 'object' ? s.crop : {};
    arr.push({
      slot: i + 1,
      nama: String(s.nama || ''),
      foto: String(s.foto || ''),
      fotoFileName: String(s.fotoFileName || ''),
      rawDataUrl: String(s.rawDataUrl || ''),
      crop: {
        scale: Number.isFinite(Number(c.scale)) ? Math.max(1, Math.min(4, Number(c.scale))) : 1,
        offsetX: Number.isFinite(Number(c.offsetX)) ? Math.max(-1, Math.min(1, Number(c.offsetX))) : 0,
        offsetY: Number.isFinite(Number(c.offsetY)) ? Math.max(-1, Math.min(1, Number(c.offsetY))) : 0,
      },
    });
  }
  return arr;
}

const idCropSession = {
  slotIdx: 0,
  sourceSrc: '',
  fileName: '',
  scale: 1,
  offsetX: 0,
  offsetY: 0,
  natW: 1,
  natH: 1,
  modalBound: false,
};

function updateIdCropPreviewTransform() {
  if (!els.idCropFrame || !els.idCropImg) return;
  const fw = els.idCropFrame.clientWidth || 240;
  const fh = els.idCropFrame.clientHeight || 320;
  const nw = idCropSession.natW || els.idCropImg.naturalWidth || 240;
  const nh = idCropSession.natH || els.idCropImg.naturalHeight || 320;
  const baseRatio = Math.max(fw / nw, fh / nh);
  const dispW = nw * baseRatio * idCropSession.scale;
  const dispH = nh * baseRatio * idCropSession.scale;
  const maxDx = Math.max(0, (dispW - fw) / 2);
  const maxDy = Math.max(0, (dispH - fh) / 2);
  const dx = idCropSession.offsetX * maxDx;
  const dy = idCropSession.offsetY * maxDy;

  els.idCropImg.style.width = `${dispW.toFixed(2)}px`;
  els.idCropImg.style.height = `${dispH.toFixed(2)}px`;
  els.idCropImg.style.transform = `translate(calc(-50% + ${dx.toFixed(2)}px), calc(-50% + ${dy.toFixed(2)}px))`;

  if (els.idCropZoomRange) {
    els.idCropZoomRange.value = String(idCropSession.scale.toFixed(2));
  }
  if (els.idCropZoomLabel) {
    els.idCropZoomLabel.textContent = `${Math.round(idCropSession.scale * 100)}%`;
  }
}

function closeIdPhotoAdjustModal() {
  if (els.idPhotoAdjustModal) {
    els.idPhotoAdjustModal.classList.add('hidden');
  }
}

function bindIdPhotoAdjustModalEvents() {
  if (idCropSession.modalBound || !els.idCropFrame) return;
  idCropSession.modalBound = true;

  els.closeIdCropModalBtn?.addEventListener('click', closeIdPhotoAdjustModal);
  els.cancelIdCropModalBtn?.addEventListener('click', closeIdPhotoAdjustModal);
  els.idCropResetBtn?.addEventListener('click', () => {
    idCropSession.scale = 1;
    idCropSession.offsetX = 0;
    idCropSession.offsetY = 0;
    updateIdCropPreviewTransform();
  });

  els.idCropZoomRange?.addEventListener('input', (e) => {
    idCropSession.scale = Math.max(1, Math.min(3.5, Number(e.target.value) || 1));
    updateIdCropPreviewTransform();
  });

  const panByDelta = (deltaX, deltaY) => {
    const fw = els.idCropFrame.clientWidth || 240;
    const fh = els.idCropFrame.clientHeight || 320;
    const nw = idCropSession.natW || 240;
    const nh = idCropSession.natH || 320;
    const baseRatio = Math.max(fw / nw, fh / nh);
    const dispW = nw * baseRatio * idCropSession.scale;
    const dispH = nh * baseRatio * idCropSession.scale;
    const maxDx = Math.max(0, (dispW - fw) / 2);
    const maxDy = Math.max(0, (dispH - fh) / 2);
    if (maxDx > 0.5) {
      const nextDx = Math.max(-maxDx, Math.min(maxDx, idCropSession.offsetX * maxDx + deltaX));
      idCropSession.offsetX = nextDx / maxDx;
    }
    if (maxDy > 0.5) {
      const nextDy = Math.max(-maxDy, Math.min(maxDy, idCropSession.offsetY * maxDy + deltaY));
      idCropSession.offsetY = nextDy / maxDy;
    }
    updateIdCropPreviewTransform();
  };

  let draggingMouse = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  els.idCropFrame.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    draggingMouse = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!draggingMouse) return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    panByDelta(dx, dy);
  });

  window.addEventListener('mouseup', () => {
    draggingMouse = false;
  });

  els.idCropFrame.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.08 : 0.92;
      idCropSession.scale = Math.max(1, Math.min(3.5, idCropSession.scale * factor));
      updateIdCropPreviewTransform();
    },
    { passive: false }
  );

  let touchMode = 'none';
  let lastTouchX = 0;
  let lastTouchY = 0;
  let startPinchDist = 0;
  let startPinchScale = 1;

  els.idCropFrame.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        touchMode = 'pan';
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      } else if (e.touches.length >= 2) {
        touchMode = 'pinch';
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        startPinchDist = Math.max(10, Math.hypot(dx, dy));
        startPinchScale = idCropSession.scale;
        lastTouchX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        lastTouchY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      }
      e.preventDefault();
    },
    { passive: false }
  );

  els.idCropFrame.addEventListener(
    'touchmove',
    (e) => {
      if (touchMode === 'pan' && e.touches.length === 1) {
        const dx = e.touches[0].clientX - lastTouchX;
        const dy = e.touches[0].clientY - lastTouchY;
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
        panByDelta(dx, dy);
      } else if (e.touches.length >= 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.max(10, Math.hypot(dx, dy));
        idCropSession.scale = Math.max(1, Math.min(3.5, startPinchScale * (dist / startPinchDist)));
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const panDx = midX - lastTouchX;
        const panDy = midY - lastTouchY;
        lastTouchX = midX;
        lastTouchY = midY;
        panByDelta(panDx, panDy);
      }
      e.preventDefault();
    },
    { passive: false }
  );

  els.idCropFrame.addEventListener('touchend', (e) => {
    if (e.touches.length === 1) {
      touchMode = 'pan';
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    } else if (e.touches.length === 0) {
      touchMode = 'none';
    }
  });

  els.idCropApplyBtn?.addEventListener('click', async () => {
    if (!requireFullAuthPopup()) return;
    const idx = idCropSession.slotIdx;
    const slotObj = state.idTukangDraft.slots[idx];
    if (!slotObj) {
      closeIdPhotoAdjustModal();
      return;
    }

    const img = els.idCropImg;
    const outW = 480;
    const outH = 640;
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, outW, outH);

    const nw = idCropSession.natW || img.naturalWidth || outW;
    const nh = idCropSession.natH || img.naturalHeight || outH;
    const baseRatio = Math.max(outW / nw, outH / nh);
    const dispW = nw * baseRatio * idCropSession.scale;
    const dispH = nh * baseRatio * idCropSession.scale;
    const maxDx = Math.max(0, (dispW - outW) / 2);
    const maxDy = Math.max(0, (dispH - outH) / 2);
    const dx = idCropSession.offsetX * maxDx;
    const dy = idCropSession.offsetY * maxDy;

    ctx.drawImage(img, (outW - dispW) / 2 + dx, (outH - dispH) / 2 + dy, dispW, dispH);
    const previewDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const gen = ++idSlotApplyGen[idx];

    const origBase = String(idCropSession.fileName || `Foto_Tukang_${idx + 1}.jpg`)
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9._-]/g, '_') || `Foto_Tukang_${idx + 1}`;
    const finalFileName = `${origBase}.jpg`;

    slotObj.foto = previewDataUrl;
    slotObj.fotoFileName = finalFileName;
    slotObj.rawDataUrl = idCropSession.sourceSrc;
    slotObj.crop = {
      scale: idCropSession.scale,
      offsetX: idCropSession.offsetX,
      offsetY: idCropSession.offsetY,
    };

    closeIdPhotoAdjustModal();
    refreshIdTukangSlotUi(idx);
    renderIdTukangSheetsOnly();

    let uploadPromise = Promise.resolve(null);
    const isBackend = typeof api.isBackend === 'function' ? api.isBackend() : window.location.protocol.startsWith('http');
    if (isBackend) {
      const uploadTask = new Promise((resolve) => {
        canvas.toBlob(async (blob) => {
          if (!blob) {
            resolve(null);
            return;
          }
          try {
            const fileObj = new File([blob], finalFileName, { type: 'image/jpeg' });
            const res = await api.uploadFile(fileObj, { localOnly: true });
            if (idSlotApplyGen[idx] === gen && state.idTukangDraft.slots[idx]) {
              state.idTukangDraft.slots[idx].foto = res.localUrl || previewDataUrl;
              state.idTukangDraft.slots[idx].fotoFileName = res.fileName || finalFileName;
              refreshIdTukangSlotUi(idx);
              renderIdTukangSheetsOnly();
            }
            resolve(res);
          } catch (err) {
            showToast(`Foto ID #${idx + 1} gagal upload ke server: ${err.message}`, 'error');
            resolve(null);
          } finally {
            if (pendingIdTukangUploads.get(idx) === uploadTask) {
              pendingIdTukangUploads.delete(idx);
            }
          }
        }, 'image/jpeg', 0.9);
      });
      pendingIdTukangUploads.set(idx, uploadTask);
      uploadPromise = uploadTask;
    }

    const namaInput = document.getElementById('idTukangNamaProyek');
    const supSelect = document.getElementById('idTukangSupervisor');
    if (namaInput) state.idTukangDraft.namaProyek = namaInput.value.trim();
    if (supSelect) state.idTukangDraft.supervisor = supSelect.value.trim();

    if (state.idTukangDraft.stage !== 'studio') {

      state.idTukangDraft.pendingAutoSync = false;

    } else if (
      String(state.idTukangDraft.namaProyek || '').trim() &&
      ID_TUKANG_SUPERVISORS[String(state.idTukangDraft.supervisor || '').trim()]
    ) {
      state.idTukangDraft.pendingAutoSync = false;
      Promise.resolve(uploadPromise).then(() => {
        syncIdTukangProjectCore({
          showSuccessModal: false,
          toastMessage: `Foto ID #${idx + 1} diterapkan & otomatis tersimpan ke Folder Drive {supervisor} ({proyek})!`,
        }).catch((err) => {
          renderDriveStatus('error');
          showToast(err?.message || 'Gagal sinkronisasi otomatis ke Folder Drive.', 'error');
        });
      });
    } else {
      state.idTukangDraft.pendingAutoSync = true;
      showToast(
        `Foto ID #${idx + 1} diterapkan! Isi Nama Proyek & pilih Supervisor Proyek agar otomatis tersimpan ke Google Drive Supervisor.`,
        'info'
      );
    }
  });
}

function openIdPhotoAdjustModal(slotIdx, sourceSrc, fileName) {
  if (!els.idPhotoAdjustModal || !els.idCropImg) return;
  bindIdPhotoAdjustModalEvents();

  const existingSlot = state.idTukangDraft.slots[slotIdx] || {};
  idCropSession.slotIdx = slotIdx;
  idCropSession.sourceSrc = sourceSrc;
  idCropSession.fileName = fileName || existingSlot.fotoFileName || `Foto_Tukang_${slotIdx + 1}.jpg`;
  idCropSession.scale = existingSlot.rawDataUrl === sourceSrc && existingSlot.crop ? existingSlot.crop.scale : 1;
  idCropSession.offsetX = existingSlot.rawDataUrl === sourceSrc && existingSlot.crop ? existingSlot.crop.offsetX : 0;
  idCropSession.offsetY = existingSlot.rawDataUrl === sourceSrc && existingSlot.crop ? existingSlot.crop.offsetY : 0;

  if (els.idCropSlotTitle) {
    els.idCropSlotTitle.textContent = `Atur Posisi Foto Tukang — Gambar #${slotIdx + 1}`;
  }

  els.idCropImg.onload = () => {
    idCropSession.natW = els.idCropImg.naturalWidth || 240;
    idCropSession.natH = els.idCropImg.naturalHeight || 320;
    updateIdCropPreviewTransform();
  };
  els.idCropImg.src = sourceSrc;
  els.idPhotoAdjustModal.classList.remove('hidden');
}

const cameraCaptureSession = {
  context: null,
  stream: null,
  facingMode: 'environment',
  modalBound: false,
  isCapturing: false,
};

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file foto.'));
    reader.readAsDataURL(file);
  });
}

async function applyCapturedIdTukangPhotoDirect(slotIdx, sourceSrc, fileName) {
  if (!Number.isInteger(slotIdx) || !state.idTukangDraft?.slots?.[slotIdx]) return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Gagal memproses foto kamera untuk ID Tukang.'));
    img.src = sourceSrc;
  });

  const outW = 480;
  const outH = 640;
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, outW, outH);

  const nw = img.naturalWidth || outW;
  const nh = img.naturalHeight || outH;
  const baseRatio = Math.max(outW / nw, outH / nh);
  const dispW = nw * baseRatio;
  const dispH = nh * baseRatio;
  ctx.drawImage(img, (outW - dispW) / 2, (outH - dispH) / 2, dispW, dispH);

  const previewDataUrl = canvas.toDataURL('image/jpeg', 0.9);
  const gen = ++idSlotApplyGen[slotIdx];
  const origBase =
    String(fileName || `Foto_Tukang_${slotIdx + 1}.jpg`)
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9._-]/g, '_') || `Foto_Tukang_${slotIdx + 1}`;
  const finalFileName = `${origBase}.jpg`;

  const slotObj = state.idTukangDraft.slots[slotIdx];
  slotObj.foto = previewDataUrl;
  slotObj.fotoFileName = finalFileName;
  slotObj.rawDataUrl = sourceSrc;
  slotObj.crop = { scale: 1, offsetX: 0, offsetY: 0 };

  refreshIdTukangSlotUi(slotIdx);
  renderIdTukangSheetsOnly();

  let uploadPromise = Promise.resolve(null);
  const isBackend = typeof api.isBackend === 'function' ? api.isBackend() : window.location.protocol.startsWith('http');
  if (isBackend) {
    const uploadTask = new Promise((resolve) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          resolve(null);
          return;
        }
        try {
          const fileObj = new File([blob], finalFileName, { type: 'image/jpeg' });
          const res = await api.uploadFile(fileObj, { localOnly: true });
          if (idSlotApplyGen[slotIdx] === gen && state.idTukangDraft.slots[slotIdx]) {
            state.idTukangDraft.slots[slotIdx].foto = res.localUrl || previewDataUrl;
            state.idTukangDraft.slots[slotIdx].fotoFileName = res.fileName || finalFileName;
            refreshIdTukangSlotUi(slotIdx);
            renderIdTukangSheetsOnly();
          }
          resolve(res);
        } catch (err) {
          showToast(`Foto ID #${slotIdx + 1} gagal upload ke server: ${err.message}`, 'error');
          resolve(null);
        } finally {
          if (pendingIdTukangUploads.get(slotIdx) === uploadTask) {
            pendingIdTukangUploads.delete(slotIdx);
          }
        }
      }, 'image/jpeg', 0.9);
    });
    pendingIdTukangUploads.set(slotIdx, uploadTask);
    uploadPromise = uploadTask;
  }

  const namaInput = document.getElementById('idTukangNamaProyek');
  const supSelect = document.getElementById('idTukangSupervisor');
  if (namaInput) state.idTukangDraft.namaProyek = namaInput.value.trim();
  if (supSelect) state.idTukangDraft.supervisor = supSelect.value.trim();

  if (state.idTukangDraft.stage !== 'studio') {

    state.idTukangDraft.pendingAutoSync = false;

  } else if (
    String(state.idTukangDraft.namaProyek || '').trim() &&
    ID_TUKANG_SUPERVISORS[String(state.idTukangDraft.supervisor || '').trim()]
  ) {
    state.idTukangDraft.pendingAutoSync = false;
    Promise.resolve(uploadPromise).then(() => {
      syncIdTukangProjectCore({
        showSuccessModal: false,
        toastMessage: `Foto Tukang ID #${slotIdx + 1} diambil & otomatis tersimpan ke Folder Drive {supervisor} ({proyek})!`,
      }).catch((err) => {
        renderDriveStatus('error');
        showToast(err?.message || 'Gagal sinkronisasi otomatis ke Folder Drive.', 'error');
      });
    });
  } else {
    state.idTukangDraft.pendingAutoSync = true;
    showToast(`Foto Tukang ID #${slotIdx + 1} berhasil diambil & disimpan!`, 'success');
  }
}

function stopCameraCaptureStream() {
  if (cameraCaptureSession.stream) {
    try {
      cameraCaptureSession.stream.getTracks().forEach((track) => track.stop());
    } catch (e) {}
    cameraCaptureSession.stream = null;
  }
  if (els.cameraVideoPreview) {
    els.cameraVideoPreview.srcObject = null;
  }
}

function closeCameraCaptureModal() {
  stopCameraCaptureStream();
  cameraCaptureSession.context = null;
  cameraCaptureSession.isCapturing = false;
  if (els.cameraCaptureModal) {
    els.cameraCaptureModal.classList.add('hidden');
  }
}

async function startCameraCaptureStream() {
  if (!els.cameraVideoPreview || !els.cameraStreamStatus) return;
  stopCameraCaptureStream();
  if (els.cameraShutterBtn) els.cameraShutterBtn.disabled = true;
  if (els.cameraFallbackOverlay) els.cameraFallbackOverlay.classList.add('hidden');
  els.cameraStreamStatus.classList.remove('is-warn');
  els.cameraStreamStatus.textContent = 'Membuka kamera perangkat...';

  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    els.cameraStreamStatus.classList.add('is-warn');
    els.cameraStreamStatus.textContent = 'Kamera live browser tidak tersedia — pilih Buka Kamera HP atau Ambil Foto dari Dokumen.';
    if (els.cameraFallbackOverlay) els.cameraFallbackOverlay.classList.remove('hidden');
    return;
  }

  try {
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: cameraCaptureSession.facingMode },
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
    } catch (errFacing) {
      stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }

    if (!els.cameraCaptureModal || els.cameraCaptureModal.classList.contains('hidden')) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    cameraCaptureSession.stream = stream;
    els.cameraVideoPreview.srcObject = stream;
    await els.cameraVideoPreview.play().catch(() => {});
    if (els.cameraFallbackOverlay) els.cameraFallbackOverlay.classList.add('hidden');
    if (els.cameraShutterBtn) els.cameraShutterBtn.disabled = false;
    els.cameraStreamStatus.classList.remove('is-warn');
    els.cameraStreamStatus.textContent = 'Kamera aktif — arahkan objek lalu klik "Ambil / Jepret Foto".';
  } catch (err) {
    els.cameraStreamStatus.classList.add('is-warn');
    els.cameraStreamStatus.textContent = 'Izin kamera tidak aktif/tidak ditemukan — silakan pilih "Buka Kamera HP" atau "Ambil Foto dari Dokumen".';
    if (els.cameraFallbackOverlay) els.cameraFallbackOverlay.classList.remove('hidden');
  }
}

function bindCameraCaptureModalEvents() {
  if (cameraCaptureSession.modalBound || !els.cameraCaptureModal) return;
  cameraCaptureSession.modalBound = true;

  els.closeCameraModalBtn?.addEventListener('click', closeCameraCaptureModal);
  els.cancelCameraModalBtn?.addEventListener('click', closeCameraCaptureModal);
  els.cameraCaptureModal.addEventListener('click', (e) => {
    if (e.target === els.cameraCaptureModal) closeCameraCaptureModal();
  });

  els.cameraSwitchBtn?.addEventListener('click', () => {
    cameraCaptureSession.facingMode = cameraCaptureSession.facingMode === 'environment' ? 'user' : 'environment';
    startCameraCaptureStream();
  });

  els.cameraShutterBtn?.addEventListener('click', async () => {
    const ctx = cameraCaptureSession.context;
    const video = els.cameraVideoPreview;
    if (!ctx || !video || !video.srcObject || cameraCaptureSession.isCapturing) return;

    cameraCaptureSession.isCapturing = true;
    els.cameraShutterBtn.disabled = true;
    try {
      const vw = video.videoWidth || 1280;
      const vh = video.videoHeight || 720;
      const canvas = document.createElement('canvas');
      canvas.width = vw;
      canvas.height = vh;
      const cctx = canvas.getContext('2d');
      cctx.drawImage(video, 0, 0, vw, vh);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
      if (!blob) throw new Error('Gagal mengambil gambar dari kamera.');

      const stamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
      const fileName =
        ctx.kind === 'id_tukang_slot'
          ? `Foto_Tukang_${ctx.slotIdx + 1}_${stamp}.jpg`
          : `Foto_Item_${stamp}.jpg`;
      const capturedFile = new File([blob], fileName, { type: 'image/jpeg' });

      closeCameraCaptureModal();
      if (ctx.kind === 'form_field') {
        await uploadSelectedFileToField(ctx.container, ctx.targetName, capturedFile);
        showToast('Foto item berhasil diambil & tersimpan ke form!', 'success');
      } else if (ctx.kind === 'id_tukang_slot') {
        await applyCapturedIdTukangPhotoDirect(ctx.slotIdx, dataUrl, fileName);
      }
    } catch (err) {
      showToast(err?.message || 'Gagal mengambil foto dari kamera.', 'error');
      cameraCaptureSession.isCapturing = false;
      if (els.cameraShutterBtn && video.srcObject) els.cameraShutterBtn.disabled = false;
    }
  });

  els.cameraDocFileInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    const ctx = cameraCaptureSession.context;
    e.target.value = '';
    if (!file || !ctx) return;
    closeCameraCaptureModal();
    try {
      if (ctx.kind === 'form_field') {
        await uploadSelectedFileToField(ctx.container, ctx.targetName, file);
      } else if (ctx.kind === 'id_tukang_slot') {
        const dataUrl = await fileToDataUrl(file);
        openIdPhotoAdjustModal(ctx.slotIdx, dataUrl, file.name);
      }
    } catch (err) {
      showToast(err?.message || 'Gagal memuat file foto dari dokumen.', 'error');
    }
  });

  els.cameraNativeFileInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    const ctx = cameraCaptureSession.context;
    e.target.value = '';
    if (!file || !ctx) return;
    closeCameraCaptureModal();
    try {
      if (ctx.kind === 'form_field') {
        await uploadSelectedFileToField(ctx.container, ctx.targetName, file);
        showToast('Foto berhasil diambil & tersimpan ke form!', 'success');
      } else if (ctx.kind === 'id_tukang_slot') {
        const dataUrl = await fileToDataUrl(file);
        await applyCapturedIdTukangPhotoDirect(ctx.slotIdx, dataUrl, file.name);
      }
    } catch (err) {
      showToast(err?.message || 'Gagal memuat foto kamera HP.', 'error');
    }
  });
}

function openCameraCaptureModal(ctx) {
  if (!requireFullAuthPopup()) return;
  if (!els.cameraCaptureModal) return;
  bindCameraCaptureModalEvents();
  cameraCaptureSession.context = ctx;
  cameraCaptureSession.isCapturing = false;

  if (ctx?.kind === 'id_tukang_slot') {
    if (els.cameraModalTitle) els.cameraModalTitle.textContent = `Kamera Foto Tukang — ID #${ctx.slotIdx + 1}`;
    if (els.cameraModalSubtitle) els.cameraModalSubtitle.textContent = 'Ambil foto langsung dari kamera atau pilih foto dari dokumen';
    els.cameraVideoBox?.classList.add('is-portrait-guide');
  } else {
    if (els.cameraModalTitle) els.cameraModalTitle.textContent = 'Kamera Foto Item Promosi';
    if (els.cameraModalSubtitle) els.cameraModalSubtitle.textContent = 'Ambil foto langsung dari kamera atau pilih foto dari dokumen';
    els.cameraVideoBox?.classList.remove('is-portrait-guide');
  }

  if (els.cameraDocFileInput) {
    els.cameraDocFileInput.value = '';
    els.cameraDocFileInput.setAttribute('accept', ctx?.accept || 'image/*');
  }
  if (els.cameraNativeFileInput) {
    els.cameraNativeFileInput.value = '';
  }

  els.cameraCaptureModal.classList.remove('hidden');
  startCameraCaptureStream();
}





function loadCanvasImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

async function buildIdTukangSheetCanvasDataUrls(recordOrDraft) {
  const slots = normalizeClientIdSlots(recordOrDraft?.slots);
  let tplImg;
  try {
    tplImg = await loadCanvasImage(getIdTukangTemplateSrc());
  } catch {
    if (window.__ID_TUKANG_TPL_URI) {
      tplImg = await loadCanvasImage(window.__ID_TUKANG_TPL_URI);
    } else {
      throw new Error('Gagal memuat gambar template ID Tukang.');
    }
  }

  const slotImages = await Promise.all(
    slots.map(async (s) => {
      if (!s.foto) return null;
      try {
        return await loadCanvasImage(s.foto);
      } catch {
        return null;
      }
    })
  );

  const pageW = 1920;
  const pageH = 1358;
  const padX = 28;
  const padY = 28;
  const gapX = 18;
  const gapY = 18;
  const cardW = (pageW - padX * 2 - gapX * 3) / 4;
  const cardH = (pageH - padY * 2 - gapY) / 2;

  const drawSheet = (offset) => {
    const canvas = document.createElement('canvas');
    canvas.width = pageW;
    canvas.height = pageH;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pageW, pageH);

    for (let i = 0; i < 8; i += 1) {
      const slotIdx = offset + i;
      const slotObj = slots[slotIdx];
      const photoImg = slotImages[slotIdx];
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = padX + col * (cardW + gapX);
      const y = padY + row * (cardH + gapY);

      ctx.save();
      ctx.drawImage(tplImg, x, y, cardW, cardH);

      if (photoImg) {
        const px = x + cardW * 0.334;
        const py = y + cardH * 0.273;
        const pw = cardW * 0.332;
        const ph = cardH * 0.320;
        const rad = 8;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(px + rad, py);
        ctx.arcTo(px + pw, py, px + pw, py + ph, rad);
        ctx.arcTo(px + pw, py + ph, px, py + ph, rad);
        ctx.arcTo(px, py + ph, px, py, rad);
        ctx.arcTo(px, py, px + pw, py, rad);
        ctx.closePath();
        ctx.clip();

        const coverRatio = Math.max(pw / photoImg.naturalWidth, ph / photoImg.naturalHeight);
        const dw = photoImg.naturalWidth * coverRatio;
        const dh = photoImg.naturalHeight * coverRatio;
        ctx.drawImage(photoImg, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
        ctx.restore();

        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(px, py, pw, ph, rad) : ctx.rect(px, py, pw, ph);
        ctx.stroke();
      }

      const nameY = y + cardH * 0.616;
      const nameH = cardH * 0.062;
      const namaStr = slotObj.nama ? slotObj.nama.toUpperCase() : 'NAMA';
      ctx.fillStyle = '#0f172a';
      let fontSize = Math.round(cardW * 0.056);
      ctx.font = `800 ${fontSize}px sans-serif`;
      const maxTextW = cardW * 0.84;
      while (fontSize > 12 && ctx.measureText(namaStr).width > maxTextW) {
        fontSize -= 1;
        ctx.font = `800 ${fontSize}px sans-serif`;
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(namaStr, x + cardW / 2, nameY + nameH / 2);

      const compY = y + cardH * 0.707;
      ctx.fillStyle = '#FF6600';
      ctx.font = `800 ${Math.round(cardW * 0.054)}px sans-serif`;
      ctx.fillText('PT. AGRA PARAMA SARANA', x + cardW / 2, compY);

      const cLefts = [0.143, 0.330, 0.518, 0.704];
      const cSize = cardW * 0.152;
      const cRadius = cSize / 2;
      const cCenterY = y + cardH * 0.828 + cRadius;
      cLefts.forEach((lf, cIdx) => {
        const cx = x + cardW * lf + cRadius;
        ctx.beginPath();
        ctx.arc(cx, cCenterY, cRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#1e293b';
        ctx.stroke();
        if (cIdx === 0) {
          ctx.fillStyle = '#000000';
          ctx.font = `800 ${Math.round(cSize * 0.45)}px sans-serif`;
          ctx.fillText('AP', cx, cCenterY);
        }
      });

      // Garis tepi hitam tebal 2mm (13px pada kanvas A4 1920x1358) di semua 4 sisi kartu
      const borderPx = 13;
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = borderPx;
      ctx.strokeRect(x + borderPx / 2, y + borderPx / 2, cardW - borderPx, cardH - borderPx);

      ctx.restore();
    }

    return canvas.toDataURL('image/jpeg', 0.94);
  };

  return [drawSheet(0)];
}

function buildA4LandscapePdfBlob(jpegDataUrls, imgW = 1920, imgH = 1358) {
  const enc = new TextEncoder();
  const pageW = 841.89;
  const pageH = 595.28;
  const scale = Math.min(pageW / imgW, pageH / imgH);
  const drawW = (imgW * scale).toFixed(2);
  const drawH = (imgH * scale).toFixed(2);
  const offX = ((pageW - Number(drawW)) / 2).toFixed(2);
  const offY = ((pageH - Number(drawH)) / 2).toFixed(2);

  const chunks = [];
  let byteOffset = 0;
  const pushBytes = (u8) => {
    chunks.push(u8);
    byteOffset += u8.length;
  };
  const pushAscii = (str) => {
    pushBytes(enc.encode(str));
  };

  pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  const pageCount = jpegDataUrls.length;
  const totalObjs = 2 + pageCount * 3;
  const offsets = new Array(totalObjs + 1).fill(0);

  const kidsRefs = [];
  for (let i = 0; i < pageCount; i += 1) {
    kidsRefs.push(`${3 + i * 3} 0 R`);
  }

  offsets[1] = byteOffset;
  pushAscii('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = byteOffset;
  pushAscii(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs.join(' ')}] /Count ${pageCount} >>\nendobj\n`);

  const decodeJpegDataUrl = (dataUrl) => {
    const b64 = String(dataUrl || '').split(',')[1] || '';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let j = 0; j < bin.length; j += 1) {
      bytes[j] = bin.charCodeAt(j);
    }
    return bytes;
  };

  for (let i = 0; i < pageCount; i += 1) {
    const pageObj = 3 + i * 3;
    const contObj = pageObj + 1;
    const imgObj = pageObj + 2;
    const jpegBytes = decodeJpegDataUrl(jpegDataUrls[i]);
    const streamStr = `q\n${drawW} 0 0 ${drawH} ${offX} ${offY} cm\n/Im0 Do\nQ\n`;

    offsets[pageObj] = byteOffset;
    pushAscii(
      `${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 ${imgObj} 0 R >> >> /Contents ${contObj} 0 R >>\nendobj\n`
    );

    offsets[contObj] = byteOffset;
    pushAscii(
      `${contObj} 0 obj\n<< /Length ${streamStr.length} >>\nstream\n${streamStr}endstream\nendobj\n`
    );

    offsets[imgObj] = byteOffset;
    pushAscii(
      `${imgObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushAscii('\nendstream\nendobj\n');
  }

  const xrefOffset = byteOffset;
  let xref = `xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`;
  for (let objNum = 1; objNum <= totalObjs; objNum += 1) {
    xref += `${String(offsets[objNum]).padStart(10, '0')} 00000 n \n`;
  }
  pushAscii(xref);
  pushAscii(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  return new Blob(chunks, { type: 'application/pdf' });
}



let idTukangAutoSaveChain = Promise.resolve();
let pendingIdTukangOutOfOrderTimer = null;

async function syncIdTukangProjectCore({ showSuccessModal = false, toastMessage = '' } = {}) {
  const draft = state.idTukangDraft;
  const namaInput = document.getElementById('idTukangNamaProyek');
  const supSelect = document.getElementById('idTukangSupervisor');
  if (namaInput) draft.namaProyek = namaInput.value.trim();
  if (supSelect) draft.supervisor = supSelect.value.trim();

  els.idTukangSection?.querySelectorAll('.id-slot-nama-input').forEach((inp) => {
    const idx = Number.parseInt(inp.dataset.slotIdx, 10);
    if (Number.isInteger(idx) && draft.slots[idx]) {
      draft.slots[idx].nama = inp.value.trim();
    }
  });

  if (!draft.namaProyek || !draft.supervisor || !ID_TUKANG_SUPERVISORS[draft.supervisor]) {
    return null;
  }

  const runSave = async () => {
    if (pendingIdTukangOutOfOrderTimer) {
      clearTimeout(pendingIdTukangOutOfOrderTimer);
      pendingIdTukangOutOfOrderTimer = null;
    }
    if (pendingIdTukangUploads.size > 0) {
      await Promise.all([...pendingIdTukangUploads.values()]);
    }
    const latestDraft = state.idTukangDraft;
    const latestNama = document.getElementById('idTukangNamaProyek')?.value.trim() || String(latestDraft.namaProyek || '').trim();
    const latestSup = document.getElementById('idTukangSupervisor')?.value.trim() || String(latestDraft.supervisor || '').trim();
    latestDraft.namaProyek = latestNama;
    latestDraft.supervisor = latestSup;
    if (!latestNama || !latestSup || !ID_TUKANG_SUPERVISORS[latestSup]) {
      return null;
    }

    els.idTukangSection?.querySelectorAll('.id-slot-nama-input').forEach((inp) => {
      const idx = Number.parseInt(inp.dataset.slotIdx, 10);
      if (Number.isInteger(idx) && latestDraft.slots[idx]) {
        latestDraft.slots[idx].nama = inp.value.trim();
      }
    });

    renderDriveStatus('syncing');
    const cleanSlots = latestDraft.slots.map((s, idx) => ({
      slot: idx + 1,
      nama: String(s.nama || '').trim(),
      foto: String(s.foto || '').trim(),
      fotoFileName: String(s.fotoFileName || '').trim(),
      crop: s.crop || { scale: 1, offsetX: 0, offsetY: 0 },
    }));

    const payload = {
      namaProyek: latestNama,
      supervisor: latestSup,
      slots: cleanSlots,
    };
    const existingRec = latestDraft.editingId
      ? (state.db?.records?.id_tukang || []).find((r) => r.id === latestDraft.editingId)
      : null;
    if (existingRec && existingRec.supervisor && latestSup && existingRec.supervisor !== latestSup) {
      latestDraft.editingId = null;
      latestDraft.kode = '';
      latestDraft.driveFolderId = '';
      latestDraft.driveFolderUrl = '';
    }
    const wasEditing = Boolean(latestDraft.editingId);
    const res = wasEditing
      ? await api.updateRecord('id_tukang', latestDraft.editingId, payload)
      : await api.createRecord('id_tukang', payload);

    latestDraft.pendingAutoSync = false;
    state.db = res.db;
    state.driveStatus = res.driveStatus;
    if (res.item) {
      latestDraft.editingId = res.item.id;
      latestDraft.kode = res.item.kode;
      latestDraft.driveFolderId = res.item.driveFolderId || '';
      latestDraft.driveFolderUrl = res.item.driveFolderUrl || '';
      const serverSlots = normalizeClientIdSlots(res.item.slots);
      for (let i = 0; i < 16; i += 1) {
        serverSlots[i].rawDataUrl = latestDraft.slots[i]?.rawDataUrl || '';
      }
      latestDraft.slots = serverSlots;
    }

    renderDriveStatus();
    renderKPIs();
    renderTable();
    handleAfterFastSaveResponse(res);

    if (showSuccessModal) {
      renderIdTukangSheetsOnly();
      showSuccessPopup(getSaveSuccessMessage('id_tukang', wasEditing));
      document.getElementById('idTukangSheetsContainer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (toastMessage) {
      showToast(toastMessage.replace('{supervisor}', latestSup).replace('{proyek}', latestNama), 'success');
    }
    return res;
  };

  const chained = idTukangAutoSaveChain.then(runSave, runSave);
  idTukangAutoSaveChain = chained.catch(() => null);
  return chained;
}

async function saveIdTukangProject() {
  if (!requireFullAuthPopup()) return;
  const draft = state.idTukangDraft;
  const namaInput = document.getElementById('idTukangNamaProyek');
  const supSelect = document.getElementById('idTukangSupervisor');
  if (namaInput) draft.namaProyek = namaInput.value.trim();
  if (supSelect) draft.supervisor = supSelect.value.trim();

  if (!draft.namaProyek) {
    showToast('Nama Proyek wajib diisi terlebih dahulu.', 'error');
    namaInput?.focus();
    return;
  }
  if (!draft.supervisor || !ID_TUKANG_SUPERVISORS[draft.supervisor]) {
    showToast('Supervisor Proyek wajib dipilih.', 'error');
    supSelect?.focus();
    return;
  }

  draft.pendingAutoSync = false;
  if (pendingIdTukangOutOfOrderTimer) {
    clearTimeout(pendingIdTukangOutOfOrderTimer);
    pendingIdTukangOutOfOrderTimer = null;
  }

  const saveBtn = document.getElementById('idTukangSaveBtn');
  if (saveBtn) saveBtn.disabled = true;

  try {
    await syncIdTukangProjectCore({ showSuccessModal: true });
  } catch (err) {
    renderDriveStatus('error');
    showToast(err.message || 'Gagal menyimpan data ID Tukang.', 'error');
  } finally {
    if (saveBtn) saveBtn.disabled = false;
  }
}

// ===== ID / KARTU NAMA TUKANG — versi baru (3 pertanyaan -> 1 template -> 8 foto -> 1 lembar A4) =====
const IDT_MAX = 8;
let idtAdvanceTimer = null;

function idtFirstEmptySlot(d) {
  return d.slots.slice(0, IDT_MAX).findIndex((s) => !String(s.nama || '').trim() && !String(s.foto || '').trim());
}

function buildIdTukangCardHtml(slotObj, opts = {}) {
  const tplSrc = getIdTukangTemplateSrc();
  const hasPhoto = Boolean(String(slotObj?.foto || '').trim());
  const namaVal = String(slotObj?.nama || '').trim();
  const idx = Number(slotObj?.slot || 1) - 1;
  const uploadBtn = opts.interactive
    ? `<button type="button" class="id-card-upload-btn ${hasPhoto ? 'has-photo' : ''}" data-slot-upload="${idx}" aria-label="Upload Foto Tukang"><span class="idc-pill">${ICONS.camera}${hasPhoto ? 'Ganti Foto' : 'Upload Foto Tukang'}</span></button>`
    : '';
  return `
    <div class="id-card-cell" data-card-slot="${idx + 1}">
      <img src="${esc(tplSrc)}" alt="Template ID Tukang" class="id-card-bg-img" onerror="this.onerror=null;if(window.__ID_TUKANG_TPL_URI)this.src=window.__ID_TUKANG_TPL_URI;" />
      ${hasPhoto ? `<div class="id-card-photo-box"><img src="${esc(slotObj.foto)}" alt="${esc(namaVal || 'Foto Tukang')}" /></div>` : ''}
      <div class="id-card-name-box ${namaVal ? '' : 'is-placeholder'}">${esc(namaVal ? namaVal.toUpperCase() : 'NAMA')}</div>
      <div class="id-card-company-box">PT. AGRA PARAMA SARANA</div>
      <div class="id-card-circle id-card-circle-1">AP</div>
      <div class="id-card-circle id-card-circle-2"></div>
      <div class="id-card-circle id-card-circle-3"></div>
      <div class="id-card-circle id-card-circle-4"></div>
      ${uploadBtn}
    </div>
  `;
}

function buildIdTukangSheetPageHtml(slotsSlice, sheetNum, forPrint = false) {
  const cardsHtml = slotsSlice.map((s) => buildIdTukangCardHtml(s)).join('');
  if (forPrint) {
    return `<div class="id-tukang-print-sheet">${cardsHtml}</div>`;
  }
  return `
    <div class="id-tukang-sheet-card" data-sheet-num="${sheetNum}">
      <div class="id-tukang-sheet-label">
        <span>Kertas A4 — Foto Tukang Gambar #1 s/d #8</span>
        <span style="color:#64748b;font-weight:600;">A4 Landscape (8 Template)</span>
      </div>
      <div class="id-tukang-sheet-scroller">
        <div class="id-tukang-sheet-page">
          <div class="id-tukang-sheet-grid">
            ${cardsHtml}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderIdTukangSheetsOnly() {
  const host = document.getElementById('idTukangSheetsContainer');
  if (!host) return;
  const slots = normalizeClientIdSlots(state.idTukangDraft?.slots);
  host.innerHTML = buildIdTukangSheetPageHtml(slots.slice(0, IDT_MAX), 1, false);
}

function idtRowsHtml(d) {
  return Array.from({ length: IDT_MAX }, (_, i) => {
    const s = d.slots[i];
    const has = Boolean(String(s.foto || '').trim());
    const nm = String(s.nama || '').trim();
    const meta = has
      ? '<b class="idt-ok">&#10003; Foto sudah terupload</b>'
      : nm
        ? 'Belum ada foto'
        : 'Belum terisi';
    return `
      <div class="idt-row ${has ? 'is-done' : ''} ${i === d.activeSlot ? 'is-active' : ''}">
        <div class="idt-row-main">
          <span class="idt-row-label">Foto Tukang Tersimpan (${i + 1})</span>
          ${has ? `<img class="idt-row-thumb" src="${esc(s.foto)}" alt="Foto #${i + 1}" />` : ''}
          <span class="idt-row-meta">${meta}${nm ? ` &middot; ${esc(nm)}` : ''}</span>
        </div>
        <div class="idt-row-actions">
          <button type="button" class="idt-row-btn" data-row-open="${i}">${has || nm ? 'Buka' : 'Isi'}</button>
          <button type="button" class="idt-row-btn idt-row-reset" data-slot-reset="${i}" ${has || nm ? '' : 'disabled'}>Reset</button>
        </div>
      </div>
    `;
  }).join('');
}

// Dipanggil setelah foto diterapkan / slot berubah: segarkan kartu, kolom upload, daftar baris
function refreshIdTukangSlotUi() {
  const d = state.idTukangDraft;
  if (!d || !els.idTukangSection) return;
  d.slots = normalizeClientIdSlots(d.slots);
  const active = Math.max(0, Math.min(IDT_MAX - 1, Number(d.activeSlot) || 0));
  const s = d.slots[active];
  const inForm = d.stage !== 'studio';
  const cardHost = document.getElementById('idtCardHost');
  if (cardHost) cardHost.innerHTML = buildIdTukangCardHtml(s, { interactive: !inForm });
  document.getElementById('idtOverlay')?.classList.toggle('is-hidden', !inForm);
  const title = document.getElementById('idtFormTitle');
  if (title) title.classList.toggle('hidden', !inForm);
  const tNo = document.getElementById('idtFormNo');
  if (tNo) tNo.textContent = `Data Tukang (${active + 1})`;
  const hasPhoto = Boolean(String(s.foto || '').trim());
  const nmIn = document.getElementById('idTukangNamaTukang');
  if (nmIn) nmIn.placeholder = `Masukkan Nama Tukang #${active + 1}`;
  const up = document.getElementById('idtUploadField');
  if (up) {
    up.dataset.slotUpload = String(active);
    up.classList.toggle('is-filled', hasPhoto);
    up.innerHTML = hasPhoto
      ? `<img src="${esc(s.foto)}" alt="Foto" /><span>${esc(s.fotoFileName || 'Foto terpasang')}</span>`
      : `<span>${ICONS.camera} Ambil foto / pilih dari perangkat</span>`;
  }
  document.getElementById('idtAdjustLink')?.classList.toggle('hidden', !hasPhoto);
  const rowsHost = document.getElementById('idtRowsHost');
  if (rowsHost) rowsHost.innerHTML = idtRowsHtml(d);
  const head = document.getElementById('idtStudioHead');
  if (head) {
    const nm = String(s.nama || '').trim();
    head.innerHTML = `Tukang <strong>(${active + 1})</strong>${nm ? ` &mdash; ${esc(nm)}` : ''}`;
  }
  const nextBtn = document.getElementById('idtNextBtn');
  if (nextBtn) nextBtn.disabled = idtFirstEmptySlot(d) === -1;
  renderIdTukangSheetsOnly();
}

async function openIdTukangViewerModal(recordOrDraft) {
  if (!els.katalogViewerModal || !els.katalogViewerBody) return;
  const namaProyek = String(recordOrDraft?.namaProyek || 'Proyek ID Tukang').trim() || 'Proyek ID Tukang';
  const sup = String(recordOrDraft?.supervisor || '-').trim() || '-';
  els.katalogViewerTitle.textContent = `Pratinjau ID / Kartu Nama Tukang — ${namaProyek}`;
  els.katalogViewerSubtitle.textContent = `Supervisor Proyek: ${sup} • 1 Kertas A4 (8 Template)`;
  els.katalogViewerBody.innerHTML = '<div class="content-empty-preview">Menyiapkan pratinjau gambar ID Tukang resolusi tinggi...</div>';
  els.katalogViewerModal.classList.remove('hidden');

  const safeSlug = namaProyek.replace(/[^a-zA-Z0-9_-]/g, '_') || 'ID_Tukang';
  try {
    const [pageUrl] = await buildIdTukangSheetCanvasDataUrls(recordOrDraft);
    const dlPdf = () => {
      const pdfBlob = buildA4LandscapePdfBlob([pageUrl], 1920, 1358);
      const blobUrl = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `${safeSlug}_ID_Tukang.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    };
    els.katalogViewerBody.innerHTML = `
      <div class="id-viewer-sheets-stack">
        <div class="id-viewer-sheet-box">
          <div class="id-viewer-sheet-head"><span>Kertas A4 — Gambar #1 s/d #8</span></div>
          <img src="${pageUrl}" alt="ID Tukang A4" class="id-viewer-sheet-img" />
        </div>
      </div>`;
    els.katalogViewerDownloadBtn.textContent = 'Download Gambar (pdf)';
    els.katalogViewerDownloadBtn.onclick = dlPdf;
  } catch (err) {
    const slots = normalizeClientIdSlots(recordOrDraft?.slots);
    els.katalogViewerBody.innerHTML = `<div class="id-viewer-sheets-stack">${buildIdTukangSheetPageHtml(slots.slice(0, IDT_MAX), 1, false)}</div>`;
    els.katalogViewerDownloadBtn.textContent = 'Tutup';
    els.katalogViewerDownloadBtn.onclick = () => closeMediaViewerModal();
  }
}

async function triggerPrintIdTukang(recordOrDraft) {
  let printHtml = '';
  try {
    const [pageUrl] = await buildIdTukangSheetCanvasDataUrls(recordOrDraft);
    printHtml = `<div class="id-tukang-print-sheet"><img src="${pageUrl}" alt="Cetak ID Tukang A4" class="id-tukang-print-canvas-img" /></div>`;
  } catch {
    const slots = normalizeClientIdSlots(recordOrDraft?.slots);
    printHtml = buildIdTukangSheetPageHtml(slots.slice(0, IDT_MAX), 1, true);
  }
  els.printSheetContainer.innerHTML = printHtml;

  let pageStyle = document.getElementById('idTukangPrintPageStyle');
  if (!pageStyle) {
    pageStyle = document.createElement('style');
    pageStyle.id = 'idTukangPrintPageStyle';
    document.head.appendChild(pageStyle);
  }
  pageStyle.textContent = '@page { size: A4 landscape; margin: 4mm; }';
  document.body.classList.add('printing-id-tukang');

  const cleanup = () => {
    document.body.classList.remove('printing-id-tukang');
    if (pageStyle && pageStyle.parentNode) pageStyle.remove();
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  const imgs = Array.from(els.printSheetContainer.querySelectorAll('img'));
  await Promise.race([
    Promise.all(
      imgs.map((img) =>
        img.complete
          ? (img.decode ? img.decode().catch(() => {}) : Promise.resolve())
          : new Promise((res) => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
            })
      )
    ),
    new Promise((res) => setTimeout(res, 1500)),
  ]);
  setTimeout(() => {
    window.print();
    setTimeout(cleanup, 1500);
  }, 120);
}

function idtIntroValues() {
  const v = (id) => String(document.getElementById(id)?.value || '').trim();
  return { proyek: v('idTukangNamaProyek'), sup: v('idTukangSupervisor'), nama: v('idTukangNamaTukang') };
}

// Pindah tahap: 'form' (gradasi biru + isian) atau 'studio' (template terisi)
function idtSetStage(stage) {
  const d = state.idTukangDraft;
  d.stage = stage;
  if (stage === 'form') {
    const namaEl = document.getElementById('idTukangNamaTukang');
    if (namaEl) namaEl.value = String(d.slots[d.activeSlot]?.nama || '');
  }
  refreshIdTukangSlotUi();
  document.getElementById('idtStage')?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
}

async function idtSaveToIdCard() {
  if (!requireFullAuthPopup()) return;
  const d = state.idTukangDraft;
  const { proyek, sup, nama } = idtIntroValues();
  const idx = Math.max(0, Math.min(IDT_MAX - 1, Number(d.activeSlot) || 0));
  if (!proyek) { showToast('Nama Proyek wajib diisi.', 'error'); document.getElementById('idTukangNamaProyek')?.focus(); return; }
  if (!ID_TUKANG_SUPERVISORS[sup]) { showToast('Supervisor Proyek wajib dipilih.', 'error'); document.getElementById('idTukangSupervisor')?.focus(); return; }
  if (!nama) { showToast('Nama Tukang wajib diisi.', 'error'); document.getElementById('idTukangNamaTukang')?.focus(); return; }
  if (!String(d.slots[idx].foto || '').trim()) { showToast('Upload Foto Tukang terlebih dahulu.', 'error'); return; }

  d.namaProyek = proyek;
  d.supervisor = sup;
  d.slots[idx].nama = nama;
  const btn = document.getElementById('idtSaveBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Menyimpan ke Drive...'; }
  try {
    renderDriveStatus('syncing');
    await syncIdTukangProjectCore({ toastMessage: `ID Card #${idx + 1} tersimpan ke Google Drive ${sup} ({proyek}).` });
    renderDriveStatus();
    idtSetStage('studio');
  } catch (err) {
    renderDriveStatus('error');
    showToast(err?.message || 'Gagal menyimpan ke Google Drive.', 'error');
  } finally {
    const b2 = document.getElementById('idtSaveBtn');
    if (b2) { b2.disabled = false; b2.textContent = 'SIMPAN KE ID CARD'; }
  }
}

function renderIdTukangStudio() {
  if (!els.idTukangSection) return;
  const isActive = state.activeMenu === 'id_tukang';
  els.idTukangSection.classList.toggle('hidden', !isActive);
  if (!isActive) return;

  const d = state.idTukangDraft || (state.idTukangDraft = createEmptyIdTukangDraft());
  d.slots = normalizeClientIdSlots(d.slots);
  d.stage = d.stage === 'studio' ? 'studio' : 'form';
  d.activeSlot = Math.max(0, Math.min(IDT_MAX - 1, Number(d.activeSlot) || 0));

  els.idTukangSection.innerHTML = `
    <div class="card-header-row">
      <div class="card-title-group">
        <div class="card-title-icon">${ICONS.id_tukang}</div>
        <div><h2 class="card-title">ID / Kartu Nama Tukang</h2></div>
      </div>
      <div class="card-header-actions">
        <button id="idTukangResetAllBtn" type="button" class="btn-outline-sm">Proyek Baru / Reset Semua</button>
      </div>
    </div>

    <div id="idtFormTitle" class="idt-form-title">
      <div id="idtFormNo" class="idt-form-no">Data Tukang (${d.activeSlot + 1})</div>
      <div class="idt-form-sub">Isi ketiga data berikut, template ID akan muncul otomatis.</div>
    </div>

    <div class="idt-studio-top">
      <div id="idtStudioHead" class="idt-studio-head"></div>
      <div class="idt-studio-btns">
        <button id="idtBackBtn" type="button" class="btn-outline-sm">&larr; Ubah Data</button>
        <button id="idtNextBtn" type="button" class="btn-outline-sm">+ Tukang Berikutnya</button>
      </div>
    </div>

    <div class="idt-main-grid">
    <div id="idtStage" class="idt-stage">
      <div id="idtCardHost" class="idt-card-host"></div>
      <div id="idtOverlay" class="idt-overlay">
        <label class="idt-f"><span>Nama Proyek *</span>
          <input id="idTukangNamaProyek" type="text" autocomplete="off" value="${esc(d.namaProyek)}" placeholder="Contoh: Nama Cluster / Developer" /></label>
        <label class="idt-f"><span>Supervisor Proyek *</span>
          <select id="idTukangSupervisor">
            <option value="">-- Pilih Supervisor Proyek --</option>
            ${Object.keys(ID_TUKANG_SUPERVISORS).map((sup) => `<option value="${esc(sup)}" ${d.supervisor === sup ? 'selected' : ''}>${esc(sup)}</option>`).join('')}
          </select></label>
        <label class="idt-f"><span>Nama Tukang *</span>
          <input id="idTukangNamaTukang" type="text" autocomplete="off" value="${esc(d.slots[d.activeSlot].nama)}" placeholder="Masukkan Nama Tukang #${d.activeSlot + 1}" /></label>
        <div class="idt-f"><span>Upload Foto Tukang *</span>
          <button id="idtUploadField" type="button" class="idt-upload-field" data-slot-upload="${d.activeSlot}"></button>
          <a id="idtAdjustLink" class="idt-adjust-link hidden" role="button" tabindex="0">Atur Ulang Ukuran Foto</a>
        </div>
        <button id="idtSaveBtn" type="button" class="idt-save-btn">SIMPAN KE ID CARD</button>
      </div>
    </div>

    <div class="idt-rows" id="idtRowsHost"></div>
    </div>
    <div id="idTukangSheetsContainer" class="id-tukang-sheets-wrapper"></div>
    <div class="id-tukang-bottom-actions">
      <button id="idTukangViewerBtn" type="button" class="id-tukang-action-btn">${ICONS.eye} Lihat Gambar</button>
      <button id="idTukangPrintBtn" type="button" class="id-tukang-action-btn">${ICONS.printer} Print / Cetak</button>
    </div>
  `;

  const openAdjust = () => {
    if (!requireFullAuthPopup()) return;
    const dd = state.idTukangDraft;
    const slotObj = dd.slots[dd.activeSlot];
    const src = slotObj?.rawDataUrl || slotObj?.foto;
    if (src) openIdPhotoAdjustModal(dd.activeSlot, src, slotObj.fotoFileName);
  };
  document.getElementById('idtAdjustLink')?.addEventListener('click', openAdjust);
  document.getElementById('idtAdjustLink')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') openAdjust(); });

  els.idTukangSection.onclick = (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    const dd = state.idTukangDraft;

    if (t.matches('[data-slot-upload]')) {
      if (!requireFullAuthPopup()) return;
      const idx = Number.parseInt(t.dataset.slotUpload, 10);
      if (Number.isInteger(idx)) openCameraCaptureModal({ kind: 'id_tukang_slot', slotIdx: idx, accept: 'image/*' });
      return;
    }
    if (t.matches('[data-row-open]')) {
      const idx = Number.parseInt(t.dataset.rowOpen, 10);
      if (!Number.isInteger(idx)) return;
      dd.activeSlot = idx;
      const filled = String(dd.slots[idx].foto || '').trim() && String(dd.slots[idx].nama || '').trim();
      idtSetStage(filled ? 'studio' : 'form');
      return;
    }
    if (t.matches('[data-slot-reset]')) {
      if (!requireFullAuthPopup()) return;
      const idx = Number.parseInt(t.dataset.slotReset, 10);
      if (!Number.isInteger(idx) || !dd.slots[idx]) return;
      if (!window.confirm(`Reset Foto Tukang Gambar #${idx + 1}? Nama dan foto akan dihapus.`)) return;
      idSlotApplyGen[idx] += 1;
      pendingIdTukangUploads.delete(idx);
      dd.slots[idx] = { slot: idx + 1, nama: '', foto: '', fotoFileName: '', rawDataUrl: '', crop: { scale: 1, offsetX: 0, offsetY: 0 } };
      if (idx === dd.activeSlot) { idtSetStage('form'); } else { refreshIdTukangSlotUi(); }
      showToast(`Foto Tukang Gambar #${idx + 1} telah direset.`, 'info');
      if (String(dd.namaProyek || '').trim() && ID_TUKANG_SUPERVISORS[dd.supervisor] && dd.editingId) {
        syncIdTukangProjectCore({}).catch((err) => showToast(err?.message || 'Gagal memperbarui Drive.', 'error'));
      }
      return;
    }
    if (t.id === 'idtSaveBtn') { idtSaveToIdCard(); return; }
    if (t.id === 'idtBackBtn') { idtSetStage('form'); return; }
    if (t.id === 'idtNextBtn') {
      const next = idtFirstEmptySlot(dd);
      if (next === -1) { showToast('Kedelapan template sudah terisi. Reset salah satu baris untuk mengganti.', 'info'); return; }
      dd.activeSlot = next;
      idtSetStage('form');
      return;
    }
    if (t.id === 'idTukangViewerBtn') { openIdTukangViewerModal(dd); return; }
    if (t.id === 'idTukangPrintBtn') { triggerPrintIdTukang(dd); return; }
    if (t.id === 'idTukangResetAllBtn') {
      if (!requireFullAuthPopup()) return;
      if (pendingIdTukangOutOfOrderTimer) { clearTimeout(pendingIdTukangOutOfOrderTimer); pendingIdTukangOutOfOrderTimer = null; }
      state.idTukangDraft = createEmptyIdTukangDraft();
      renderIdTukangStudio();
      renderDriveStatus();
      showToast('Form ID Tukang direset untuk proyek baru.', 'info');
    }
  };

  const onProjInput = () => {
    const { proyek, sup } = idtIntroValues();
    const dd = state.idTukangDraft;
    if (dd.editingId && sup) {
      const existingRec = (state.db?.records?.id_tukang || []).find((r) => r.id === dd.editingId);
      if (existingRec && existingRec.supervisor && existingRec.supervisor !== sup) {
        dd.editingId = null;
        dd.kode = '';
        dd.driveFolderId = '';
        dd.driveFolderUrl = '';
      }
    }
    dd.namaProyek = proyek;
    dd.supervisor = sup;
  };
  ['idTukangNamaProyek', 'idTukangSupervisor'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', onProjInput);
    document.getElementById(id)?.addEventListener('change', onProjInput);
  });

  refreshIdTukangSlotUi();
}

// =========================================================
// POPUP MODAL FORM (Content Promosi, E-Katalog, Rencana Pameran)
// =========================================================
function renderSampleProyekInlineForm(editingRecord) {
  els.inlineFormTitle.textContent = editingRecord ? 'EDIT DATA SAMPLE PROYEK' : 'INPUT DATA SAMPLE PROYEK';
  if (els.inlineFormModeBadge) {
    els.inlineFormModeBadge.classList.add('hidden');
    els.inlineFormModeBadge.classList.remove('editing');
  }
  els.submitInlineFormBtn.classList.add('btn-primary-blue');
  els.submitInlineFormBtn.querySelector('span').textContent = 'Simpan Data Sample';

  const r = editingRecord || {};
  const presetExpedisi = ['JNE', 'JNT', 'Lalamove', 'Gosend'];
  const curExpedisi = String(r.expedisi || '').trim();
  const isCustomExpedisi = Boolean(curExpedisi && !presetExpedisi.includes(curExpedisi));
  const selectedExpedisi = isCustomExpedisi ? '__custom__' : curExpedisi;
  const curStatus = String(r.statusSample || 'Masih di siapkan').trim();

  const hasFotoSample = Boolean(String(r.fotoSample || '').trim());
  const hasBuktiPenerima = Boolean(String(r.buktiPenerima || '').trim());

  els.inlineFormFields.innerHTML = `
    <label class="field-group span-2">
      <span>Nama Material Sample *</span>
      <input type="text" name="namaMaterial" value="${esc(r.namaMaterial || '')}" placeholder="Contoh: Sample Baja Ringan C75 / Pipa Wavin AW" required />
    </label>

    <div class="field-group">
      <span>Upload Foto Sample</span>
      <div class="upload-btn-group">
        <input type="hidden" name="fotoSample" value="${esc(r.fotoSample || '')}" />
        <input type="hidden" name="fotoSampleFileName" value="${esc(r.fotoSampleFileName || '')}" />
        <label class="btn-outline-sm upload-label">
          Upload Foto
          <input type="file" class="field-upload-input" data-target-field="fotoSample" accept="image/*" hidden />
        </label>
        <span class="upload-file-status ${hasFotoSample ? 'has-file' : ''}" data-upload-status="fotoSample">${hasFotoSample ? `✓ ${esc(r.fotoSampleFileName || 'Foto terpasang')}` : ''}</span>
      </div>
    </div>

    <label class="field-group">
      <span>Untuk Proyek *</span>
      <input type="text" name="untukProyek" value="${esc(r.untukProyek || '')}" placeholder="Contoh: Proyek Cluster Harapan Indah" required />
    </label>

    <label class="field-group">
      <span>Nama Penerima</span>
      <input type="text" name="namaPenerima" value="${esc(r.namaPenerima || '')}" placeholder="Nama penerima di proyek" />
    </label>

    <label class="field-group">
      <span>Nomor WA Penerima</span>
      <input type="text" name="waPenerima" value="${esc(r.waPenerima || '')}" placeholder="Contoh: 0812-xxxx-xxxx" />
    </label>

    <div class="field-group">
      <span>Upload Bukti Penerima</span>
      <div class="upload-btn-group">
        <input type="hidden" name="buktiPenerima" value="${esc(r.buktiPenerima || '')}" />
        <input type="hidden" name="buktiPenerimaFileName" value="${esc(r.buktiPenerimaFileName || '')}" />
        <label class="btn-outline-sm upload-label">
          Upload Bukti
          <input type="file" class="field-upload-input" data-target-field="buktiPenerima" accept="image/*,.pdf" hidden />
        </label>
        <span class="upload-file-status ${hasBuktiPenerima ? 'has-file' : ''}" data-upload-status="buktiPenerima">${hasBuktiPenerima ? `✓ ${esc(r.buktiPenerimaFileName || 'Bukti terpasang')}` : ''}</span>
      </div>
    </div>

    <label class="field-group">
      <span>Tgl sample sampai</span>
      <input type="date" name="tglSampai" value="${esc(r.tglSampai || '')}" />
    </label>

    <hr class="sample-proyek-divider" />
    <div class="sample-proyek-subhead">DATA PENGIRIM SAMPLE</div>

    <label class="field-group">
      <span>Tgl Kirim Sample</span>
      <input type="date" name="tglKirim" value="${esc(r.tglKirim || todayISO())}" />
    </label>

    <label class="field-group">
      <span>Nama Pengirim</span>
      <input type="text" name="namaPengirim" value="${esc(r.namaPengirim || '')}" placeholder="Nama pengirim sample" />
    </label>

    <label class="field-group span-2">
      <span>Nama Pabrik/Suplier/Distributor</span>
      <input type="text" name="namaDistributor" value="${esc(r.namaDistributor || '')}" placeholder="Nama pabrik / supplier / distributor" />
    </label>

    <div class="field-group">
      <span>Expedisi Pengiriman</span>
      <select name="expedisiSelect" id="sampleExpedisiSelect">
        <option value="" ${!selectedExpedisi ? 'selected' : ''}>-- Pilih Expedisi --</option>
        ${presetExpedisi.map((ex) => `<option value="${esc(ex)}" ${selectedExpedisi === ex ? 'selected' : ''}>${esc(ex)}</option>`).join('')}
        <option value="__custom__" ${isCustomExpedisi ? 'selected' : ''}>Ketik Expedisi Lainnya...</option>
      </select>
      <input
        type="text"
        name="expedisiCustom"
        id="sampleExpedisiCustomInput"
        class="${isCustomExpedisi ? '' : 'hidden'}"
        style="margin-top:8px;"
        value="${esc(isCustomExpedisi ? curExpedisi : '')}"
        placeholder="Ketik nama expedisi pengiriman..."
      />
    </div>

    <label class="field-group">
      <span>Status Sample</span>
      <select name="statusSample">
        ${['Sudah di terima', 'Belum Sampai (Expedisi)', 'Masih di siapkan', 'Nunggu Material Lain']
          .map((st) => `<option value="${esc(st)}" ${curStatus === st ? 'selected' : ''}>${esc(st)}</option>`)
          .join('')}
      </select>
    </label>
  `;

  const expSel = document.getElementById('sampleExpedisiSelect');
  const expCustom = document.getElementById('sampleExpedisiCustomInput');
  if (expSel && expCustom) {
    expSel.addEventListener('change', () => {
      const showCustom = expSel.value === '__custom__';
      expCustom.classList.toggle('hidden', !showCustom);
      if (showCustom) expCustom.focus();
    });
  }

  bindUploadInputs(els.inlineFormFields);
}

function renderInlineForm() {
  const dataMod = getActiveDataModule();
  if (els.submitInlineFormBtn) {
    els.submitInlineFormBtn.classList.remove('btn-primary-blue');
  }
  if (els.inlineFormModeBadge) {
    els.inlineFormModeBadge.classList.remove('hidden');
  }
  if (STOCK_MODULES.includes(dataMod)) {
    renderStockInlineForm();
    return;
  }

  if (dataMod === 'stiker_material' || dataMod === 'id_tukang') {
    return;
  }

  const editingRecord = state.editingId
    ? (state.db?.records?.[dataMod] || []).find((r) => r.id === state.editingId)
    : null;

  if (dataMod === 'sample_proyek') {
    renderSampleProyekInlineForm(editingRecord);
    return;
  }

  const cfg = MODULE_CONFIGS[dataMod];
  els.inlineFormTitle.textContent = editingRecord ? `Edit Data ${cfg.title}` : cfg.formTitle;
  els.inlineFormModeBadge.textContent = editingRecord ? `Mode: Edit (${editingRecord.kode || ''})` : 'Mode: Input Baru';
  els.inlineFormModeBadge.classList.toggle('editing', Boolean(editingRecord));
  els.submitInlineFormBtn.querySelector('span').textContent = 'Simpan & Sync ke Google Drive';

  const defaultPic = state.db?.profile?.nama || 'Ismail';

  const fieldValues = {};
  cfg.formFields.forEach((f) => {
    fieldValues[f.name] = editingRecord
      ? editingRecord[f.name] ?? ''
      : f.type === 'date'
        ? todayISO()
        : f.name === 'pic'
          ? defaultPic
          : f.defaultValue ?? '';
  });

  els.inlineFormFields.innerHTML = cfg.formFields
    .map((f) => {
      const val = fieldValues[f.name] ?? '';
      const spanClass = f.span ? f.span : '';
      const reqAttr = f.required ? 'required' : '';
      const depVal = f.visibleWhenField ? String(fieldValues[f.visibleWhenField] || '').trim() : '';
      const hiddenClass = f.visibleWhenField && !depVal ? 'hidden' : '';
      const depAttr = f.visibleWhenField ? `data-visible-when="${esc(f.visibleWhenField)}"` : '';
      const dynAttr = f.dynamicLabelPrefix ? `data-dynamic-label-prefix="${esc(f.dynamicLabelPrefix)}"` : '';
      const dynLabel = f.dynamicLabelPrefix && depVal ? `${f.dynamicLabelPrefix}${depVal}` : f.label;
      const dynPlaceholder = f.name === 'linkSosmed' && depVal ? getSosmedLinkPlaceholder(depVal) : (f.placeholder || '');
      const helperHtml = f.helperText ? `<small class="field-helper-hint">${esc(f.helperText)}</small>` : '';

      if (f.type === 'select') {
        const placeholderOpt = f.placeholderOption
          ? `<option value="" ${!val ? 'selected' : ''}>${esc(f.placeholderOption)}</option>`
          : '';
        const opts = f.options
          .map((opt) => `<option value="${esc(opt)}" ${val === opt ? 'selected' : ''}>${esc(opt)}</option>`)
          .join('');
        return `
          <label class="field-group ${spanClass} ${hiddenClass}" ${depAttr}>
            <span ${dynAttr}>${esc(dynLabel)}</span>
            <select name="${esc(f.name)}" ${reqAttr}>${placeholderOpt}${opts}</select>
            ${helperHtml}
          </label>
        `;
      }

      if (f.type === 'upload') {
        const hasVal = Boolean(String(val || '').trim());
        const curFn = editingRecord?.[`${f.name}FileName`] || editingRecord?.fileName || '';
        return `
          <div class="field-group ${spanClass} ${hiddenClass}" ${depAttr}>
            <span ${dynAttr}>${esc(dynLabel)}</span>
            <div class="upload-btn-group">
              <input type="hidden" name="${esc(f.name)}" value="${esc(val)}" />
              <input type="hidden" name="${esc(f.name)}FileName" value="${esc(curFn)}" />
              <label class="btn-outline-sm upload-label">
                Upload File
                <input type="file" class="field-upload-input" data-target-field="${esc(f.name)}" accept="${esc(f.accept || '*/*')}" hidden />
              </label>
              <span class="upload-file-status ${hasVal ? 'has-file' : ''}" data-upload-status="${esc(f.name)}">${hasVal ? `✓ ${esc(curFn || 'File terpasang')}` : ''}</span>
            </div>
            ${helperHtml}
          </div>
        `;
      }

      const minAttr = f.min !== undefined ? `min="${f.min}"` : '';
      return `
        <label class="field-group ${spanClass} ${hiddenClass}" ${depAttr}>
          <span ${dynAttr}>${esc(dynLabel)}</span>
          <input
            type="${esc(f.type)}"
            name="${esc(f.name)}"
            value="${esc(val)}"
            placeholder="${esc(dynPlaceholder)}"
            ${minAttr}
            ${reqAttr}
          />
          ${helperHtml}
        </label>
      `;
    })
    .join('');

  els.inlineFormFields.querySelectorAll('[data-visible-when]').forEach((depWrap) => {
    const controllerName = depWrap.getAttribute('data-visible-when');
    const controllerEl = controllerName ? els.inlineFormFields.querySelector(`[name="${controllerName}"]`) : null;
    if (!controllerEl || controllerEl.dataset.depBound === '1') return;
    controllerEl.dataset.depBound = '1';
    const syncDependents = () => {
      const selectedVal = String(controllerEl.value || '').trim();
      els.inlineFormFields.querySelectorAll(`[data-visible-when="${controllerName}"]`).forEach((targetWrap) => {
        targetWrap.classList.toggle('hidden', !selectedVal);
        const labelEl = targetWrap.querySelector('[data-dynamic-label-prefix]');
        if (labelEl) {
          const prefix = labelEl.getAttribute('data-dynamic-label-prefix') || '';
          labelEl.textContent = selectedVal ? `${prefix}${selectedVal}` : `${prefix}Sosial Media`;
        }
        const sosmedInp = targetWrap.querySelector('input[name="linkSosmed"]');
        if (sosmedInp) {
          sosmedInp.placeholder = getSosmedLinkPlaceholder(selectedVal);
        }
      });
    };
    controllerEl.addEventListener('change', syncDependents);
  });

  bindUploadInputs(els.inlineFormFields);
}

// =========================================================
// FILTER OPTIONS & DATA TABLE
// =========================================================
function updateItemMultiSelectLabel() {
  if (!els.itemMultiSelectLabel) return;
  const dataMod = getActiveDataModule();
  const msCfg = getMultiSelectFilterConfig(dataMod);
  const defaultLabel = msCfg?.defaultLabel || 'Pilih Nama Item Bahan Promosi';
  const countSuffix = msCfg?.countSuffix || 'Item Dipilih';
  const count = state.selectedItemNames.length;
  if (count === 0) {
    els.itemMultiSelectLabel.textContent = defaultLabel;
  } else if (count === 1) {
    els.itemMultiSelectLabel.textContent = state.selectedItemNames[0];
  } else {
    els.itemMultiSelectLabel.textContent = `${count} ${countSuffix}`;
  }
}

function updateProjectMultiSelectLabel() {
  if (!els.projectMultiSelectLabel) return;
  const count = state.selectedProjectNames.length;
  if (count === 0) {
    els.projectMultiSelectLabel.textContent = 'Semua Nama Proyek';
  } else if (count === 1) {
    els.projectMultiSelectLabel.textContent = state.selectedProjectNames[0];
  } else {
    els.projectMultiSelectLabel.textContent = `${count} Proyek Dipilih`;
  }
}

function renderFilterOptions() {
  if (state.activeMenu === 'stiker_material') {
    return;
  }
  const dataMod = getActiveDataModule();
  const cfg = MODULE_CONFIGS[dataMod];
  const msCfg = getMultiSelectFilterConfig(dataMod);
  const useMultiSelect = Boolean(msCfg);
  const useProjectMultiSelect = dataMod === 'sample_proyek';
  const records = state.db?.records?.[dataMod] || [];
  const categoryOptions = !useProjectMultiSelect ? (cfg.categories || []) : [];
  const hasCategories = categoryOptions.length > 0;

  els.itemMultiSelectWrap.classList.toggle('hidden', !useMultiSelect);
  els.tableSearchInput.classList.toggle('hidden', useMultiSelect);
  els.tableCategoryFilter.classList.toggle('hidden', !hasCategories);
  if (els.projectMultiSelectWrap) {
    els.projectMultiSelectWrap.classList.toggle('hidden', !useProjectMultiSelect);
    if (!useProjectMultiSelect && els.projectMultiSelectMenu) {
      els.projectMultiSelectMenu.classList.add('hidden');
    }
  }

  if (useMultiSelect && msCfg) {
    if (els.itemMultiSelectHeadTitle) {
      els.itemMultiSelectHeadTitle.textContent = msCfg.menuHeading;
    }
    const uniqueNames = [...new Set(records.map((r) => String(r[msCfg.field] || '').trim()).filter(Boolean))];
    state.selectedItemNames = state.selectedItemNames.filter((n) => uniqueNames.includes(n));
    updateItemMultiSelectLabel();

    if (uniqueNames.length === 0) {
      els.itemMultiSelectList.innerHTML = `<div style="padding:10px;font-size:12px;color:#64748b;text-align:center;">Belum ada data tersedia</div>`;
    } else {
      els.itemMultiSelectList.innerHTML = uniqueNames
        .map((name) => {
          const checked = state.selectedItemNames.includes(name) ? 'checked' : '';
          return `
            <label class="multi-opt">
              <input type="checkbox" value="${esc(name)}" ${checked} />
              <span>${esc(name)}</span>
            </label>
          `;
        })
        .join('');

      els.itemMultiSelectList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const val = cb.value;
          if (cb.checked) {
            if (!state.selectedItemNames.includes(val)) state.selectedItemNames.push(val);
          } else {
            state.selectedItemNames = state.selectedItemNames.filter((n) => n !== val);
          }
          updateItemMultiSelectLabel();
          renderTable();
        });
      });
    }
  }

  if (useProjectMultiSelect && els.projectMultiSelectList) {
    const uniqueProjects = [...new Set(records.map((r) => String(r.untukProyek || '').trim()).filter(Boolean))];
    state.selectedProjectNames = state.selectedProjectNames.filter((p) => uniqueProjects.includes(p));
    updateProjectMultiSelectLabel();

    if (uniqueProjects.length === 0) {
      els.projectMultiSelectList.innerHTML = `<div style="padding:10px;font-size:12px;color:#64748b;text-align:center;">Belum ada data proyek tersedia</div>`;
    } else {
      els.projectMultiSelectList.innerHTML = uniqueProjects
        .map((proj) => {
          const checked = state.selectedProjectNames.includes(proj) ? 'checked' : '';
          return `
            <label class="multi-opt">
              <input type="checkbox" value="${esc(proj)}" ${checked} />
              <span>${esc(proj)}</span>
            </label>
          `;
        })
        .join('');

      els.projectMultiSelectList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const val = cb.value;
          if (cb.checked) {
            if (!state.selectedProjectNames.includes(val)) state.selectedProjectNames.push(val);
          } else {
            state.selectedProjectNames = state.selectedProjectNames.filter((p) => p !== val);
          }
          updateProjectMultiSelectLabel();
          renderTable();
        });
      });
    }
  }

  if (hasCategories) {
    if (state.categoryFilter && !categoryOptions.includes(state.categoryFilter)) {
      state.categoryFilter = '';
    }
    els.tableCategoryFilter.innerHTML =
      `<option value="">${esc(cfg.categoryLabel || 'Semua')}</option>` +
      categoryOptions.map((c) => `<option value="${esc(c)}" ${state.categoryFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
  }

  const hasStatuses = Array.isArray(cfg.statuses) && cfg.statuses.length > 0;
  els.tableStatusFilter.classList.toggle('hidden', !hasStatuses);
  els.tableStatusFilter.innerHTML =
    `<option value="">Semua Status</option>` +
    (cfg.statuses || []).map((s) => `<option value="${esc(s)}" ${state.statusFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('');
}

const TABLE_PANZOOM_MIN_SCALE = 0.35;
const TABLE_PANZOOM_MAX_SCALE = 3.0;
const tablePanZoomRegistry = new WeakMap();

function getScrollableVerticalAncestor(el) {
  let node = el ? el.parentElement : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 1) {
      return node;
    }
    node = node.parentElement;
  }
  return document.scrollingElement || document.documentElement || document.body;
}

function syncDateFilterPlaceholders() {
  if (els.filterDateFromWrap && els.filterDateFrom) {
    els.filterDateFromWrap.classList.toggle('has-value', Boolean(els.filterDateFrom.value));
  }
  if (els.filterDateToWrap && els.filterDateTo) {
    els.filterDateToWrap.classList.toggle('has-value', Boolean(els.filterDateTo.value));
  }
}

function updateFrozenTableOffsets(wrapEl) {
  const tbl = wrapEl?.querySelector('table.data-table.has-freeze-two');
  if (!tbl) return;
  const firstTh = tbl.querySelector('thead th:first-child');
  if (firstTh) {
    const w = firstTh.offsetWidth;
    if (w > 0) {
      tbl.style.setProperty('--freeze-col1-w', `${w}px`);
    }
  }
}

function attachTablePanZoom(wrapEl) {
  if (!wrapEl) return null;
  const existing = tablePanZoomRegistry.get(wrapEl);
  if (existing) {
    existing.syncLayout();
    return existing;
  }

  const table = wrapEl.querySelector('table.data-table, .panzoom-target');
  if (!table) return null;

  let stage = wrapEl.querySelector(':scope > .table-panzoom-stage');
  let content = stage ? stage.querySelector(':scope > .table-panzoom-content') : null;
  if (!stage || !content) {
    stage = document.createElement('div');
    stage.className = 'table-panzoom-stage';
    content = document.createElement('div');
    content.className = 'table-panzoom-content';
    wrapEl.insertBefore(stage, table);
    content.appendChild(table);
    stage.appendChild(content);
  }

  const ctrl = {
    scale: 1,
    baseWidth: 0,
    baseHeight: 0,
    zoomLockHeight: 0,
    suppressClickUntil: 0,
    momentumRaf: 0,
    lastTouchTime: 0,
  };

  function syncLayout(forceMeasure = false) {
    if (wrapEl.clientWidth === 0 && table.offsetWidth === 0) return;

    updateFrozenTableOffsets(wrapEl);

    if (ctrl.scale === 1) {
      content.style.transform = 'none';
      content.style.width = '';
      stage.style.width = '';
      stage.style.height = '';
      wrapEl.style.maxHeight = '';
      ctrl.zoomLockHeight = 0;

      ctrl.baseWidth = Math.max(wrapEl.clientWidth, table.scrollWidth, table.offsetWidth, 1);
      ctrl.baseHeight = Math.max(table.offsetHeight, table.scrollHeight, 1);
      stage.style.width = `${Math.ceil(ctrl.baseWidth)}px`;
      stage.style.height = `${Math.ceil(ctrl.baseHeight)}px`;
      return;
    }

    if (forceMeasure || !ctrl.baseWidth || !ctrl.baseHeight) {
      content.style.transform = 'none';
      content.style.width = '';
      stage.style.width = '';
      stage.style.height = '';
      ctrl.baseWidth = Math.max(wrapEl.clientWidth, table.scrollWidth, table.offsetWidth, 1);
      ctrl.baseHeight = Math.max(table.offsetHeight, table.scrollHeight, 1);
    } else {
      ctrl.baseHeight = Math.max(table.offsetHeight, 1);
    }

    if (ctrl.scale > 1.005) {
      if (!ctrl.zoomLockHeight) {
        const inModal = Boolean(wrapEl.closest('.modal-card'));
        const maxCap = Math.round(window.innerHeight * (inModal ? 0.56 : 0.7));
        const currentH = wrapEl.clientHeight || ctrl.baseHeight;
        ctrl.zoomLockHeight = Math.max(200, Math.min(currentH, maxCap));
      }
      wrapEl.style.maxHeight = `${ctrl.zoomLockHeight}px`;
    } else {
      ctrl.zoomLockHeight = 0;
      wrapEl.style.maxHeight = '';
    }

    const scaledW = Math.max(1, Math.ceil(ctrl.baseWidth * ctrl.scale));
    const scaledH = Math.max(1, Math.ceil(ctrl.baseHeight * ctrl.scale));
    content.style.width = `${ctrl.baseWidth}px`;
    content.style.transform = `scale(${ctrl.scale})`;
    stage.style.width = `${scaledW}px`;
    stage.style.height = `${scaledH}px`;
  }

  function panBy(dx, dy) {
    if (dx !== 0) {
      wrapEl.scrollLeft -= dx;
    }
    if (dy !== 0) {
      const prevTop = wrapEl.scrollTop;
      wrapEl.scrollTop -= dy;
      const consumedY = prevTop - wrapEl.scrollTop;
      const remainY = dy - consumedY;
      if (Math.abs(remainY) > 0.01) {
        const ancestor = getScrollableVerticalAncestor(wrapEl);
        if (ancestor) {
          ancestor.scrollTop -= remainY;
        }
      }
    }
  }

  function setZoomAt(nextScale, clientX, clientY) {
    if (ctrl.momentumRaf) {
      cancelAnimationFrame(ctrl.momentumRaf);
      ctrl.momentumRaf = 0;
    }
    const oldScale = ctrl.scale;
    let clamped = Math.max(TABLE_PANZOOM_MIN_SCALE, Math.min(TABLE_PANZOOM_MAX_SCALE, nextScale));
    const movingTowardOne = (oldScale > 1 && clamped <= 1.018) || (oldScale < 1 && clamped >= 0.982);
    if (movingTowardOne && Math.abs(clamped - 1) <= 0.018) {
      clamped = 1;
    }
    if (Math.abs(clamped - oldScale) < 0.0005) return;

    if (!ctrl.baseWidth || !ctrl.baseHeight) {
      syncLayout(true);
    }

    const rect = wrapEl.getBoundingClientRect();
    const px = typeof clientX === 'number' ? clientX - rect.left - wrapEl.clientLeft : wrapEl.clientWidth / 2;
    const py = typeof clientY === 'number' ? clientY - rect.top - wrapEl.clientTop : wrapEl.clientHeight / 2;
    const contentX = (wrapEl.scrollLeft + px) / oldScale;
    const contentY = (wrapEl.scrollTop + py) / oldScale;

    if (oldScale <= 1.005 && clamped > 1.005 && !ctrl.zoomLockHeight) {
      const inModal = Boolean(wrapEl.closest('.modal-card'));
      const maxCap = Math.round(window.innerHeight * (inModal ? 0.56 : 0.7));
      const currentH = wrapEl.clientHeight || ctrl.baseHeight;
      ctrl.zoomLockHeight = Math.max(200, Math.min(currentH, maxCap));
    }

    ctrl.scale = clamped;
    syncLayout(false);

    wrapEl.scrollLeft = Math.max(0, contentX * clamped - px);
    wrapEl.scrollTop = Math.max(0, contentY * clamped - py);
  }

  function reset() {
    if (ctrl.momentumRaf) {
      cancelAnimationFrame(ctrl.momentumRaf);
      ctrl.momentumRaf = 0;
    }
    ctrl.scale = 1;
    ctrl.baseWidth = 0;
    ctrl.baseHeight = 0;
    ctrl.zoomLockHeight = 0;
    wrapEl.scrollLeft = 0;
    wrapEl.scrollTop = 0;
    syncLayout(true);
  }

  // Capture click suppression after drag/pinch
  wrapEl.addEventListener(
    'click',
    (e) => {
      if (Date.now() < ctrl.suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
        ctrl.suppressClickUntil = 0;
      }
    },
    true
  );

  // Mouse cursor wheel zoom (Windows mouse wheel / precision touchpad pinch & horizontal scroll)
  wrapEl.addEventListener(
    'wheel',
    (e) => {
      if (ctrl.momentumRaf) {
        cancelAnimationFrame(ctrl.momentumRaf);
        ctrl.momentumRaf = 0;
      }
      let dx = e.deltaX;
      let dy = e.deltaY;
      if (e.deltaMode === 1) {
        dx *= 32;
        dy *= 32;
      } else if (e.deltaMode === 2) {
        dx *= 400;
        dy *= 400;
      }

      if (e.shiftKey) {
        const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
        if (delta !== 0) {
          e.preventDefault();
          wrapEl.scrollLeft += delta;
        }
        return;
      }

      if (!e.ctrlKey && !e.metaKey && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 0) {
        e.preventDefault();
        wrapEl.scrollLeft += dx;
        return;
      }

      if (dy !== 0) {
        e.preventDefault();
        let factor;
        if (e.ctrlKey && Math.abs(dy) < 40) {
          factor = Math.exp(-dy * 0.012);
        } else {
          const clampedDy = Math.sign(dy) * Math.min(Math.abs(dy), 120);
          factor = Math.exp(-clampedDy * 0.0014);
        }
        setZoomAt(ctrl.scale * factor, e.clientX, e.clientY);
      }
    },
    { passive: false }
  );

  // Mouse cursor drag panning (left, right, up, down)
  let mouseDown = false;
  let mouseStartX = 0;
  let mouseStartY = 0;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let pendingMouseDx = 0;
  let pendingMouseDy = 0;
  let mouseHasDragged = false;

  wrapEl.addEventListener('mousedown', (e) => {
    if (Date.now() - ctrl.lastTouchTime < 500) return;
    if (e.button !== 0 && e.button !== 1) return;
    if (e.shiftKey) return;
    if (e.button === 0 && e.target.closest('input, select, textarea, [contenteditable="true"]')) {
      return;
    }
    if (ctrl.momentumRaf) {
      cancelAnimationFrame(ctrl.momentumRaf);
      ctrl.momentumRaf = 0;
    }
    if (!e.target.closest('button, a, label, [role="button"]')) {
      e.preventDefault();
    }
    ctrl.suppressClickUntil = 0;
    mouseDown = true;
    mouseStartX = lastMouseX = e.clientX;
    mouseStartY = lastMouseY = e.clientY;
    pendingMouseDx = 0;
    pendingMouseDy = 0;
    mouseHasDragged = false;
  });

  wrapEl.addEventListener('dragstart', (e) => {
    if (mouseDown || e.target.closest('.table-panzoom-stage')) {
      e.preventDefault();
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (!mouseDown) return;
    const cx = e.clientX;
    const cy = e.clientY;
    if (!mouseHasDragged) {
      if (Math.hypot(cx - mouseStartX, cy - mouseStartY) < 5) return;
      mouseHasDragged = true;
      wrapEl.classList.add('is-panning');
      window.getSelection?.()?.removeAllRanges?.();
      lastMouseX = cx;
      lastMouseY = cy;
      return;
    }
    const rawDx = cx - lastMouseX;
    const rawDy = cy - lastMouseY;
    lastMouseX = cx;
    lastMouseY = cy;
    pendingMouseDx += rawDx;
    pendingMouseDy += rawDy;
    const stepX = Math.trunc(pendingMouseDx);
    const stepY = Math.trunc(pendingMouseDy);
    pendingMouseDx -= stepX;
    pendingMouseDy -= stepY;
    if (stepX || stepY) {
      panBy(stepX, stepY);
    }
  });

  const endMouseDrag = () => {
    if (!mouseDown) return;
    if (mouseHasDragged) {
      ctrl.suppressClickUntil = Date.now() + 260;
    }
    mouseDown = false;
    mouseHasDragged = false;
    wrapEl.classList.remove('is-panning');
  };
  window.addEventListener('mouseup', endMouseDrag);
  window.addEventListener('blur', endMouseDrag);

  wrapEl.addEventListener('selectstart', (e) => {
    if (mouseDown && mouseHasDragged) {
      e.preventDefault();
    }
  });

  // Touchscreen finger gestures (1-finger drag pan + 2-finger pinch zoom & midpoint pan)
  let touchMode = 'none';
  let touchStartX = 0;
  let touchStartY = 0;
  let lastTouchX = 0;
  let lastTouchY = 0;
  let pendingTouchDx = 0;
  let pendingTouchDy = 0;
  let touchHasPanned = false;
  let lastPinchDist = 0;
  let lastPinchMidX = 0;
  let lastPinchMidY = 0;
  let velX = 0;
  let velY = 0;
  let lastMoveTime = 0;

  function initPinchFromTouches(touches) {
    const t0 = touches[0];
    const t1 = touches[1];
    touchMode = 'pinch';
    touchHasPanned = true;
    ctrl.suppressClickUntil = Date.now() + 360;
    lastPinchDist = Math.max(10, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY));
    lastPinchMidX = (t0.clientX + t1.clientX) / 2;
    lastPinchMidY = (t0.clientY + t1.clientY) / 2;
  }

  wrapEl.addEventListener(
    'touchstart',
    (e) => {
      ctrl.lastTouchTime = Date.now();
      if (ctrl.momentumRaf) {
        cancelAnimationFrame(ctrl.momentumRaf);
        ctrl.momentumRaf = 0;
      }
      endMouseDrag();

      if (e.touches.length === 1) {
        ctrl.suppressClickUntil = 0;
        touchMode = 'one';
        touchStartX = lastTouchX = e.touches[0].clientX;
        touchStartY = lastTouchY = e.touches[0].clientY;
        pendingTouchDx = 0;
        pendingTouchDy = 0;
        touchHasPanned = false;
        velX = 0;
        velY = 0;
        lastMoveTime = performance.now();
      } else if (e.touches.length >= 2) {
        initPinchFromTouches(e.touches);
        e.preventDefault();
      }
    },
    { passive: false }
  );

  wrapEl.addEventListener(
    'touchmove',
    (e) => {
      ctrl.lastTouchTime = Date.now();
      if (e.touches.length >= 2) {
        if (touchMode !== 'pinch') {
          initPinchFromTouches(e.touches);
        }
        e.preventDefault();
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const curDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        const curMidX = (t0.clientX + t1.clientX) / 2;
        const curMidY = (t0.clientY + t1.clientY) / 2;
        panBy(curMidX - lastPinchMidX, curMidY - lastPinchMidY);
        if (lastPinchDist > 8 && curDist > 8) {
          setZoomAt(ctrl.scale * (curDist / lastPinchDist), curMidX, curMidY);
        }
        lastPinchDist = curDist;
        lastPinchMidX = curMidX;
        lastPinchMidY = curMidY;
        return;
      }

      if (e.touches.length === 1 && touchMode === 'one') {
        const cx = e.touches[0].clientX;
        const cy = e.touches[0].clientY;
        if (!touchHasPanned) {
          if (Math.hypot(cx - touchStartX, cy - touchStartY) < 6) return;
          touchHasPanned = true;
          ctrl.suppressClickUntil = Date.now() + 360;
          lastTouchX = cx;
          lastTouchY = cy;
          lastMoveTime = performance.now();
          e.preventDefault();
          return;
        }
        e.preventDefault();
        const now = performance.now();
        const dt = Math.max(8, now - lastMoveTime);
        const rawDx = cx - lastTouchX;
        const rawDy = cy - lastTouchY;
        lastTouchX = cx;
        lastTouchY = cy;
        lastMoveTime = now;

        const instVx = (rawDx / dt) * 16;
        const instVy = (rawDy / dt) * 16;
        velX = velX * 0.45 + instVx * 0.55;
        velY = velY * 0.45 + instVy * 0.55;

        pendingTouchDx += rawDx;
        pendingTouchDy += rawDy;
        const stepX = Math.trunc(pendingTouchDx);
        const stepY = Math.trunc(pendingTouchDy);
        pendingTouchDx -= stepX;
        pendingTouchDy -= stepY;
        if (stepX || stepY) {
          panBy(stepX, stepY);
        }
      }
    },
    { passive: false }
  );

  const handleTouchEnd = (e) => {
    ctrl.lastTouchTime = Date.now();
    if (e.touches.length >= 2) {
      initPinchFromTouches(e.touches);
      return;
    }
    if (e.touches.length === 1) {
      touchMode = 'one';
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
      touchHasPanned = true;
      velX = 0;
      velY = 0;
      return;
    }

    if (touchMode === 'one' && touchHasPanned) {
      ctrl.suppressClickUntil = Date.now() + 340;
      if (performance.now() - lastMoveTime < 95 && Math.hypot(velX, velY) > 1.2) {
        let vx = Math.max(-36, Math.min(36, velX));
        let vy = Math.max(-36, Math.min(36, velY));
        let accX = 0;
        let accY = 0;
        const stepMomentum = () => {
          vx *= 0.92;
          vy *= 0.92;
          if (Math.hypot(vx, vy) < 0.35) {
            ctrl.momentumRaf = 0;
            return;
          }
          accX += vx;
          accY += vy;
          const sx = Math.trunc(accX);
          const sy = Math.trunc(accY);
          accX -= sx;
          accY -= sy;
          if (sx || sy) panBy(sx, sy);
          ctrl.momentumRaf = requestAnimationFrame(stepMomentum);
        };
        ctrl.momentumRaf = requestAnimationFrame(stepMomentum);
      }
    }
    touchMode = 'none';
    touchHasPanned = false;
  };

  wrapEl.addEventListener('touchend', handleTouchEnd, { passive: true });
  wrapEl.addEventListener('touchcancel', handleTouchEnd, { passive: true });

  // Prevent iOS Safari native page pinch inside the data table area
  wrapEl.addEventListener(
    'gesturestart',
    (e) => {
      e.preventDefault();
    },
    { passive: false }
  );
  wrapEl.addEventListener(
    'gesturechange',
    (e) => {
      e.preventDefault();
    },
    { passive: false }
  );

  let lastObservedW = wrapEl.clientWidth;
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => {
      const cw = wrapEl.clientWidth;
      if (cw > 0 && cw !== lastObservedW) {
        lastObservedW = cw;
        syncLayout(ctrl.scale === 1);
      } else if (cw === 0) {
        lastObservedW = 0;
      }
    });
    ro.observe(wrapEl);
  }
  window.addEventListener('resize', () => {
    const cw = wrapEl.clientWidth;
    if (cw > 0 && cw !== lastObservedW) {
      lastObservedW = cw;
      syncLayout(ctrl.scale === 1);
    }
  });

  const apiObj = {
    syncLayout,
    setZoomAt,
    reset,
    getScale: () => ctrl.scale,
  };
  tablePanZoomRegistry.set(wrapEl, apiObj);
  syncLayout(true);
  return apiObj;
}

function renderTable() {
  if (state.activeMenu === 'stiker_material') {
    els.dataTableHead.innerHTML = '';
    els.dataTableBody.innerHTML = '';
    if (els.katalogApsHeader) els.katalogApsHeader.classList.add('hidden');
    if (els.katalogRekananSection) els.katalogRekananSection.classList.add('hidden');
    return;
  }
  const dataMod = getActiveDataModule();
  const cfg = MODULE_CONFIGS[dataMod];
  const rows = getFilteredRecords();
  const isStock = STOCK_MODULES.includes(dataMod);
  const isKatalog = dataMod === 'e_katalog';
  const hasInlineActions = cfg.columns.some((c) => c.isActions);
  const freezeMode =
    isStock || dataMod === 'content_promosi' || dataMod === 'rencana_pameran'
      ? 'freeze-two'
      : isKatalog
      ? 'freeze-one'
      : '';

  if (els.katalogApsHeader) els.katalogApsHeader.classList.toggle('hidden', !isKatalog);
  if (els.katalogRekananSection) els.katalogRekananSection.classList.toggle('hidden', !isKatalog);

  const dataTableEl = els.tableWrapper?.querySelector('table.data-table');
  if (dataTableEl) {
    dataTableEl.classList.toggle('has-freeze-two', freezeMode === 'freeze-two');
    dataTableEl.classList.toggle('has-freeze-one', freezeMode === 'freeze-one');
    dataTableEl.classList.toggle('is-e-katalog-table', isKatalog);
    if (freezeMode !== 'freeze-two') {
      dataTableEl.style.removeProperty('--freeze-col1-w');
    }
  }
  const rekananTableEl = els.tableWrapperRekanan?.querySelector('table.data-table');
  if (rekananTableEl) {
    rekananTableEl.classList.toggle('is-e-katalog-table', isKatalog);
  }

  els.tableSectionTitle.textContent = state.activeMenu === 'stok_promosi' ? 'Data Stok Promosi Terkini' : cfg.tableTitle;
  els.tableCountBadge.textContent = `${rows.length} Data`;

  const mutasiTh = isStock ? '<th>MUTASI STOK</th>' : '';
  const lihatTh = isStock ? '<th>LIHAT DATA STOK</th>' : '';
  const theadHtml = `
    <tr>
      ${cfg.columns.map((c) => `<th>${esc(c.header)}</th>`).join('')}
      ${lihatTh}
      ${mutasiTh}
      ${hasInlineActions ? '' : '<th>AKSI</th>'}
    </tr>
  `;
  els.dataTableHead.innerHTML = theadHtml;

  const renderActionsCell = (r) => `
    <div class="row-actions">
      <button class="btn-row" data-action="edit" data-id="${esc(r.id)}" type="button">Edit</button>
      <button class="btn-row btn-row-trash" data-action="delete" data-id="${esc(r.id)}" type="button" title="Hapus" aria-label="Hapus">${ICONS.trash}</button>
    </div>
  `;

  const buildRowsHtml = (targetRows, emptyMsg) => {
    if (targetRows.length === 0) {
      const colSpan = cfg.columns.length + (isStock ? 2 : 0) + (hasInlineActions ? 0 : 1);
      return `
        <tr>
          <td colspan="${colSpan}" class="empty-state">
            ${esc(emptyMsg)}
          </td>
        </tr>
      `;
    }
    return targetRows
      .map((r) => {
        const mutasiTd = isStock
          ? `<td>
              <div class="mutasi-col-actions">
                <button class="btn-input-mutasi" data-action="input-mutasi" data-id="${esc(r.id)}" type="button">INPUT MUTASI STOK</button>
              </div>
            </td>`
          : '';

        const lihatTd = isStock
          ? `<td>
              <div class="lihat-stok-actions">
                <button class="btn-lihat-data" data-action="lihat-data" data-id="${esc(r.id)}" type="button">LIHAT DATA</button>
              </div>
            </td>`
          : '';

        return `
          <tr>
            ${cfg.columns.map((c) => `<td>${c.isActions ? renderActionsCell(r) : c.render(r)}</td>`).join('')}
            ${lihatTd}
            ${mutasiTd}
            ${hasInlineActions ? '' : `<td>${renderActionsCell(r)}</td>`}
          </tr>
        `;
      })
      .join('');
  };

  if (isKatalog) {
    const apsRows = rows.filter((r) => (r.jenisKatalog || 'Brosur/katalog APS Dan AKN') !== 'Brosur/Katalog Rekanan');
    const rekananRows = rows.filter((r) => r.jenisKatalog === 'Brosur/Katalog Rekanan');

    els.dataTableBody.innerHTML = buildRowsHtml(apsRows, 'Belum ada data Brosur/Katalog APS Dan AKN.');
    bindRowActionButtons(els.dataTableBody);
    bindMutasiDocPreviewButtons(els.dataTableBody);
    updateFrozenTableOffsets(els.tableWrapper);
    const pzAps = attachTablePanZoom(els.tableWrapper);
    if (pzAps) requestAnimationFrame(() => pzAps.syncLayout());

    if (els.dataTableHeadRekanan && els.dataTableBodyRekanan) {
      els.dataTableHeadRekanan.innerHTML = theadHtml;
      els.dataTableBodyRekanan.innerHTML = buildRowsHtml(rekananRows, 'Belum ada data Brosur/E-Katalog Rekanan.');
      bindRowActionButtons(els.dataTableBodyRekanan);
      bindMutasiDocPreviewButtons(els.dataTableBodyRekanan);
      if (els.tableWrapperRekanan) {
        updateFrozenTableOffsets(els.tableWrapperRekanan);
        const pzRek = attachTablePanZoom(els.tableWrapperRekanan);
        if (pzRek) requestAnimationFrame(() => pzRek.syncLayout());
      }
    }
    return;
  }

  els.dataTableBody.innerHTML = buildRowsHtml(rows, 'Belum ada data untuk filter ini. Silakan tambah data baru atau klik "Reset Filter".');
  bindRowActionButtons(els.dataTableBody);
  bindMutasiDocPreviewButtons(els.dataTableBody);
  updateFrozenTableOffsets(els.tableWrapper);
  const pz = attachTablePanZoom(els.tableWrapper);
  if (pz) requestAnimationFrame(() => pz.syncLayout());
}

// =========================================================
// MODAL: LIHAT DATA STOK (DATA STOK MASUK & DATA STOK KELUAR)
// =========================================================
function openLihatDataStokModal(moduleName, id, tabType = 'masuk') {
  const item = (state.db?.records?.[moduleName] || []).find((r) => r.id === id);
  if (!item) return;
  state.lihatModule = moduleName;
  state.lihatItemId = id;
  state.lihatTabType = tabType;
  els.lihatDataStokTitle.textContent = `Lihat Data Stok — ${item.namaItem}`;
  els.lihatDataStokSubtitle.textContent = `Total Masuk: ${Number(item.stokMasuk || 0).toLocaleString('id-ID')} ${item.satuan || 'Pcs'} | Total Keluar: ${Number(item.stokKeluar || 0).toLocaleString('id-ID')} ${item.satuan || 'Pcs'} | Sisa: ${Number(item.sisaStok || 0).toLocaleString('id-ID')} ${item.satuan || 'Pcs'}`;
  renderLihatDataStokModalBody();
  els.lihatDataStokModal.classList.remove('hidden');
  els.lihatDataStokBody.querySelectorAll('.table-scroll-wrap').forEach((wrap) => {
    const pz = attachTablePanZoom(wrap);
    if (pz) {
      pz.syncLayout(true);
      requestAnimationFrame(() => pz.syncLayout(true));
    }
  });
}

function renderLihatDataStokModalBody() {
  const item = (state.db?.records?.[state.lihatModule] || []).find((r) => r.id === state.lihatItemId);
  if (!item) return;
  const tab = state.lihatTabType || 'masuk';
  els.lihatTabMasuk.classList.toggle('active', tab === 'masuk');
  els.lihatTabKeluar.classList.toggle('active', tab === 'keluar');

  const logs = Array.isArray(item.mutasiLog) ? item.mutasiLog : [];
  let masukRows = [];
  let keluarRows = [];

  if (tab === 'masuk') {
    masukRows = logs.filter((l) => l.tipe === 'masuk');
    if (masukRows.length === 0 && (item.stokMasuk || 0) > 0) {
      masukRows = [
        {
          id: 'initial',
          tanggal: item.tanggal,
          namaPenerima: item.namaPenerima || '-',
          vendorMasuk: item.vendorMasuk || '-',
          nomorWhatsappVendor: item.nomorWhatsappVendor || '-',
          kebutuhan: item.kebutuhan || '-',
          invoiceMasuk: item.invoiceMasuk || '',
          jumlah: item.stokMasuk,
          hargaMasuk: item.hargaMasuk || 0,
          hargaSatuan: item.hargaSatuan || 0,
        },
      ];
    }
    const totalUnitMasuk = masukRows.reduce((a, r) => a + (Number(r.jumlah) || 0), 0);
    const totalNilaiMasuk = masukRows.reduce((a, r) => a + (Number(r.hargaMasuk) || (Number(r.jumlah) || 0) * (Number(r.hargaSatuan) || 0)), 0);

    els.lihatDataStokBody.innerHTML = `
      <div class="lihat-summary-grid">
        <div class="lihat-summary-box"><small>Total Frekuensi Masuk</small><strong>${masukRows.length} Transaksi</strong></div>
        <div class="lihat-summary-box"><small>Total Jumlah Stok Masuk</small><strong>+${totalUnitMasuk.toLocaleString('id-ID')} ${esc(item.satuan || 'Pcs')}</strong></div>
        <div class="lihat-summary-box"><small>Total Nilai Pembelian</small><strong>${esc(formatRupiah(totalNilaiMasuk))}</strong></div>
      </div>
      <div class="table-scroll-wrap">
        <table class="data-table" style="min-width:860px;">
          <thead>
            <tr>
              <th>TANGGAL MASUK</th>
              <th>NAMA PENERIMA</th>
              <th>DARI VENDOR / PERCETAKAN</th>
              <th>NOMOR WHATSAPP</th>
              <th>UNTUK KEBUTUHAN</th>
              <th>JUMLAH MASUK</th>
              <th>TOTAL HARGA MASUK</th>
              <th>BUKTI FOTO INVOICE</th>
              <th>HAPUS DATA MASUK</th>
            </tr>
          </thead>
          <tbody>
            ${
              masukRows.length === 0
                ? '<tr><td colspan="9" class="empty-state">Belum ada riwayat Data Stok Masuk untuk item ini.</td></tr>'
                : masukRows
                    .map(
                      (m, idx) => `
                  <tr>
                    <td>${esc(formatDateID(m.tanggal))}</td>
                    <td><strong>${esc(m.namaPenerima || item.namaPenerima || '-')}</strong></td>
                    <td>${esc(m.vendorMasuk || item.vendorMasuk || '-')}</td>
                    <td>${esc(m.nomorWhatsappVendor || item.nomorWhatsappVendor || '-')}</td>
                    <td>${esc(m.kebutuhan || item.kebutuhan || '-')}</td>
                    <td><span class="num-cell num-in">+${Number(m.jumlah || 0).toLocaleString('id-ID')} ${esc(item.satuan || 'Pcs')}</span></td>
                    <td>${esc(formatRupiah(m.hargaMasuk || (Number(m.jumlah || 0) * Number(m.hargaSatuan || 0))))}</td>
                    <td>${m.invoiceMasuk ? renderDocPreviewButton(m.invoiceMasuk, 'Lihat Invoice', `Invoice Stok Masuk — ${item.namaItem || ''}`) : '<span style="color:#94a3b8;">Tidak ada</span>'}</td>
                    <td>
                      <button
                        type="button"
                        class="btn-row btn-row-danger btn-hapus-mutasi"
                        data-action="delete-mutasi"
                        data-mutasi-type="masuk"
                        data-mutasi-id="${esc(m.id || '')}"
                        data-mutasi-index="${idx}"
                      >Hapus Data Masuk</button>
                    </td>
                  </tr>
                `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    `;
  } else {
    keluarRows = logs.filter((l) => l.tipe === 'keluar');
    if (keluarRows.length === 0 && (item.stokKeluar || 0) > 0) {
      const unitP = Number(item.hargaSatuanKeluar || 0) || Number(item.hargaSatuan || 0) || (item.stokMasuk > 0 && item.hargaMasuk > 0 ? Math.round(item.hargaMasuk / item.stokMasuk) : 0);
      const totalP = item.hargaKeluar !== undefined && item.hargaKeluar !== null && item.hargaKeluar !== ''
        ? Number(item.hargaKeluar || 0)
        : Number(item.stokKeluar || 0) * unitP;
      keluarRows = [
        {
          id: 'initial-out',
          tanggal: item.tanggal,
          namaPenerima: item.namaPenerimaKeluar || '-',
          vendorPenerima: '-',
          kebutuhan: '-',
          buktiKeluar: item.buktiKeluar || '',
          jumlah: Number(item.stokKeluar || 0),
          hargaSatuan: unitP,
          hargaTotalKeluar: totalP,
        },
      ];
    }
    const totalUnitKeluar = keluarRows.reduce((a, r) => a + (Number(r.jumlah) || 0), 0);
    const hasExplicitKeluar = item.hargaKeluar !== undefined && item.hargaKeluar !== null && item.hargaKeluar !== '';
    const totalNilaiKeluar = Number(item.stokKeluar || 0) <= 0
      ? 0
      : hasExplicitKeluar
        ? Number(item.hargaKeluar || 0)
        : keluarRows.reduce((a, r) => a + (Number(r.hargaTotalKeluar) || (Number(r.jumlah) || 0) * (Number(r.hargaSatuan) || 0)), 0);

    els.lihatDataStokBody.innerHTML = `
      <div class="lihat-summary-grid">
        <div class="lihat-summary-box"><small>Total Frekuensi Keluar</small><strong>${keluarRows.length} Transaksi</strong></div>
        <div class="lihat-summary-box"><small>Total Jumlah Stok Keluar</small><strong>-${(keluarRows.length ? totalUnitKeluar : Number(item.stokKeluar || 0)).toLocaleString('id-ID')} ${esc(item.satuan || 'Pcs')}</strong></div>
        <div class="lihat-summary-box"><small>Total Nilai Stok Keluar</small><strong>${esc(formatRupiah(totalNilaiKeluar))}</strong></div>
      </div>
      <div class="table-scroll-wrap">
        <table class="data-table" style="min-width:780px;">
          <thead>
            <tr>
              <th>TANGGAL KELUAR</th>
              <th>NAMA PENERIMA</th>
              <th>Untuk Vendor / Kontraktor</th>
              <th>UNTUK KEBUTUHAN</th>
              <th>JUMLAH KELUAR</th>
              <th>TOTAL HARGA</th>
              <th>BUKTI</th>
              <th>HAPUS DATA KELUAR</th>
            </tr>
          </thead>
          <tbody>
            ${
              keluarRows.length === 0
                ? '<tr><td colspan="8" class="empty-state">Belum ada riwayat Data Stok Keluar untuk item ini.</td></tr>'
                : keluarRows
                    .map(
                      (k, idx) => `
                  <tr>
                    <td>${esc(formatDateID(k.tanggal))}</td>
                    <td><strong>${esc(k.namaPenerima || '-')}</strong></td>
                    <td>${esc(k.vendorPenerima || '-')}</td>
                    <td>${esc(k.kebutuhan || '-')}</td>
                    <td><span class="num-cell num-out">-${Number(k.jumlah || 0).toLocaleString('id-ID')} ${esc(item.satuan || 'Pcs')}</span></td>
                    <td><strong>${esc(formatRupiah(k.hargaTotalKeluar || (Number(k.jumlah) || 0) * (Number(k.hargaSatuan) || 0)))}</strong></td>
                    <td>${k.buktiKeluar ? renderDocPreviewButton(k.buktiKeluar, 'Lihat Bukti', `Bukti Stok Keluar — ${item.namaItem || ''}`) : '<span style="color:#94a3b8;">Tidak ada</span>'}</td>
                    <td>
                      <button
                        type="button"
                        class="btn-row btn-row-danger btn-hapus-mutasi"
                        data-action="delete-mutasi"
                        data-mutasi-type="keluar"
                        data-mutasi-id="${esc(k.id || '')}"
                        data-mutasi-index="${idx}"
                      >Hapus Data Keluar</button>
                    </td>
                  </tr>
                `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    `;
  }

  bindMutasiDocPreviewButtons(els.lihatDataStokBody);
  els.lihatDataStokBody.querySelectorAll('[data-action="delete-mutasi"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!requireFullAuthPopup()) return;
      const tipe = btn.dataset.mutasiType === 'keluar' ? 'keluar' : 'masuk';
      const mutasiId = btn.dataset.mutasiId || '';
      const mutasiIndex = Number.parseInt(btn.dataset.mutasiIndex || '-1', 10);
      const sourceRows = tipe === 'masuk' ? masukRows : keluarRows;
      const entry = sourceRows[mutasiIndex] || sourceRows.find((r) => String(r.id || '') === mutasiId) || null;
      openDeleteMutasiConfirmModal({
        moduleName: state.lihatModule,
        id: item.id,
        item,
        tipe,
        mutasiId,
        mutasiIndex,
        qty: entry ? entry.jumlah : 0,
        tanggal: entry ? entry.tanggal : item.tanggal,
      });
    });
  });
  els.lihatDataStokBody.querySelectorAll('.table-scroll-wrap').forEach((wrap) => {
    const pz = attachTablePanZoom(wrap);
    if (pz) {
      pz.syncLayout(true);
      requestAnimationFrame(() => pz.syncLayout(true));
    }
  });
}

let activeViewerObjectUrls = [];

function closeMediaViewerModal() {
  els.katalogViewerModal.querySelectorAll('video').forEach((v) => {
    try {
      v.pause();
    } catch {}
  });
  els.katalogViewerBody.innerHTML = '';
  while (activeViewerObjectUrls.length > 0) {
    const objUrl = activeViewerObjectUrls.pop();
    try {
      URL.revokeObjectURL(objUrl);
    } catch {}
  }
  els.katalogViewerModal.classList.remove('is-katalog-portrait');
  els.katalogViewerModal.classList.add('hidden');
}

function isPdfAsset(url = '', mimeType = '', fileName = '') {
  const u = String(url || '').trim();
  const m = String(mimeType || '').toLowerCase();
  const f = String(fileName || '').toLowerCase();
  if (!u) return false;
  return (
    u.toLowerCase().startsWith('data:application/pdf') ||
    /\.pdf(\?|$|#)/i.test(u) ||
    /[?&]name=[^&#]+\.pdf(&|$|#)/i.test(u) ||
    m.includes('application/pdf') ||
    f.endsWith('.pdf')
  );
}

let pdfJsLoadPromise = null;
function ensurePdfJsLoaded() {
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    return Promise.resolve(window.pdfjsLib);
  }
  if (pdfJsLoadPromise) return pdfJsLoadPromise;
  pdfJsLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    s.async = true;
    s.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        resolve(window.pdfjsLib);
      } else {
        reject(new Error('PDF.js gagal dimuat'));
      }
    };
    s.onerror = () => reject(new Error('Gagal memuat library PDF.js'));
    document.head.appendChild(s);
  });
  return pdfJsLoadPromise;
}

async function renderPdfInlineIntoContainer(containerEl, rawUrl, fallbackUrl = '', title = 'Dokumen PDF') {
  if (!containerEl) return;
  const u = String(rawUrl || '').trim();
  if (!u) return;

  const renderNonce = `${Date.now()}_${Math.random()}`;
  containerEl.dataset.pdfRenderNonce = renderNonce;
  containerEl.innerHTML = '<div class="pdf-inline-loading">Memuat dokumen PDF...</div>';

  try {
    const pdfjsLib = await ensurePdfJsLoaded();
    if (containerEl.dataset.pdfRenderNonce !== renderNonce) return;

    let pdfBytes;
    if (u.toLowerCase().startsWith('data:application/pdf') && u.includes(',')) {
      const b64 = u.split(',')[1] || '';
      const binStr = atob(b64);
      const arr = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i += 1) {
        arr[i] = binStr.charCodeAt(i);
      }
      pdfBytes = arr;
    } else {
      const res = await fetch(u, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      pdfBytes = new Uint8Array(await res.arrayBuffer());
    }

    if (containerEl.dataset.pdfRenderNonce !== renderNonce) return;

    const pdfDoc = await pdfjsLib.getDocument({ data: pdfBytes }).promise;
    if (containerEl.dataset.pdfRenderNonce !== renderNonce) return;

    containerEl.innerHTML = '';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetCssWidth = Math.max((containerEl.clientWidth || 340) - 22, 260);

    for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
      if (containerEl.dataset.pdfRenderNonce !== renderNonce) return;
      const page = await pdfDoc.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = (targetCssWidth / baseViewport.width) * dpr;
      const viewport = page.getViewport({ scale });

      const wrap = document.createElement('div');
      wrap.className = 'pdf-inline-page-wrap';

      const canvas = document.createElement('canvas');
      canvas.className = 'pdf-inline-canvas';
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);

      const ctx = canvas.getContext('2d');
      await page.render({ canvasContext: ctx, viewport }).promise;

      wrap.appendChild(canvas);
      if (pdfDoc.numPages > 1) {
        const lbl = document.createElement('div');
        lbl.className = 'pdf-inline-page-label';
        lbl.textContent = `Halaman ${pageNum} / ${pdfDoc.numPages}`;
        wrap.appendChild(lbl);
      }
      containerEl.appendChild(wrap);
    }
  } catch (err) {
    if (containerEl.dataset.pdfRenderNonce !== renderNonce) return;
    const fb = fallbackUrl || u;
    containerEl.innerHTML = `<iframe src="${esc(fb)}" class="katalog-viewer-frame" title="${esc(title)}"></iframe>`;
  }
}

function openMutasiDocViewer(rawUrl, title = 'Pratinjau Dokumen', subtitle = 'Lampiran Transaksi Stok') {
  const url = String(rawUrl || '').trim();
  if (!url) return;

  closeMediaViewerModal();

  els.katalogViewerTitle.textContent = title;
  els.katalogViewerSubtitle.textContent = subtitle;

  const isImage =
    /\.(png|jpe?g|gif|webp|svg|bmp)(\?|$|#)/i.test(url) ||
    /[?&]name=[^&#]+\.(png|jpe?g|gif|webp|svg|bmp)(&|$|#)/i.test(url) ||
    url.startsWith('data:image/');
  const isVideo =
    /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|$|#)/i.test(url) ||
    /[?&]name=[^&#]+\.(mp4|webm|mov|m4v|ogv|ogg)(&|$|#)/i.test(url) ||
    url.startsWith('data:video/');
  const driveIdMatch =
    url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i) ||
    url.match(/drive\.google\.com\/(?:open|uc)\?[^#]*\bid=([a-zA-Z0-9_-]+)/i);
  const driveFileId = driveIdMatch ? driveIdMatch[1] : '';
  const isPdf = isPdfAsset(url);

  let embedSrc = url;
  if (url.toLowerCase().startsWith('data:application/pdf') && url.includes(',')) {
    try {
      const b64 = url.split(',')[1] || '';
      const binStr = atob(b64);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i += 1) {
        bytes[i] = binStr.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: 'application/pdf' });
      embedSrc = URL.createObjectURL(blob);
      activeViewerObjectUrls.push(embedSrc);
    } catch {
      embedSrc = url;
    }
  } else if (driveFileId) {
    embedSrc = `https://drive.google.com/file/d/${driveFileId}/preview`;
  }

  let previewHtml = '';
  if (isImage) {
    previewHtml = `<img src="${esc(url)}" alt="${esc(title)}" class="katalog-viewer-img" />`;
  } else if (isVideo) {
    previewHtml = `<video src="${esc(url)}" controls playsinline class="content-viewer-video"></video>`;
  } else if (isPdf && !driveFileId) {
    previewHtml = `<div id="pdfInlineViewerBox" class="pdf-inline-viewer"></div>`;
  } else if (isPdf || driveFileId || url.startsWith('http') || url.startsWith('/') || url.startsWith('./')) {
    previewHtml = `<iframe src="${esc(embedSrc)}" class="katalog-viewer-frame" title="${esc(title)}"></iframe>`;
  } else {
    previewHtml = `
      <div class="content-empty-preview">
        <strong style="display:block;color:#1e3a8a;margin-bottom:6px;">Pratinjau Dokumen</strong>
        <span>Dokumen tersedia dan dapat diunduh melalui tombol Download di bawah.</span>
      </div>
    `;
  }

  els.katalogViewerBody.innerHTML = `
    ${previewHtml}
    <div class="katalog-spec-sheet">
      <div><strong>Judul Dokumen:</strong> ${esc(title)}</div>
      <div><strong>Keterangan:</strong> ${esc(subtitle || 'Lampiran dokumen transaksi stok')}</div>
    </div>
  `;

  els.katalogViewerDownloadBtn.textContent = 'Download Dokumen';
  els.katalogViewerDownloadBtn.onclick = () => {
    const safeBase = title.replace(/[^a-zA-Z0-9._-]/g, '_') || 'Dokumen_Stok';
    const a = document.createElement('a');
    if (url.includes('/uploads/') || url.includes('action=file')) {
      a.href = `${url}${url.includes('?') ? '&' : '?'}download=1`;
    } else if (driveFileId) {
      a.href = `https://drive.google.com/uc?export=download&id=${driveFileId}`;
    } else {
      a.href = url;
    }
    const ext = isPdf
      ? '.pdf'
      : url.startsWith('data:image/png')
        ? '.png'
        : url.startsWith('data:image/svg')
          ? '.svg'
          : isImage
            ? '.jpg'
            : '';
    a.download = safeBase + (ext && !safeBase.toLowerCase().endsWith(ext) ? ext : '');
    a.click();
    showToast(`Mengunduh "${title}"...`, 'info');
  };

  els.katalogViewerModal.classList.remove('hidden');
  if (isPdf && !driveFileId) {
    renderPdfInlineIntoContainer(document.getElementById('pdfInlineViewerBox'), url, embedSrc, title);
  }
}

function getYoutubeEmbedUrl(rawUrl) {
  const m = String(rawUrl || '').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : '';
}

function openStockItemPhotoViewer(item) {
  const dataMod = getActiveDataModule();
  const isApd = dataMod === 'stok_bahan_aps_tukang';
  const title = item.namaItem || (isApd ? 'Foto Item APD Tukang' : 'Foto Item Promosi');
  els.katalogViewerTitle.textContent = title;
  els.katalogViewerSubtitle.textContent = `Kode: ${item.kode || '-'} • Tgl Update: ${formatDateID(item.tanggal)} • Sisa: ${Number(item.sisaStok || 0).toLocaleString('id-ID')} ${item.satuan || 'Pcs'}`;

  const url = item.fotoItem || '';
  const folderUrl = item.driveFolderUrl || MENU_DRIVE_LINKS[dataMod] || '';
  let previewHtml = '';
  if (url) {
    previewHtml = `<img src="${esc(url)}" alt="${esc(title)}" class="katalog-viewer-img" />`;
  } else {
    previewHtml = `
      <div class="content-empty-preview">
        <strong style="display:block;color:#1e3a8a;margin-bottom:6px;">Belum ada foto item yang diunggah</strong>
        <span>Klik tombol <strong>Edit</strong> pada baris item ini untuk mengunggah foto item melalui kolom <strong>${isApd ? 'Upload Foto Item APD Tukang' : 'Upload Foto Item Promosi'}</strong>.</span>
      </div>
    `;
  }

  els.katalogViewerBody.innerHTML = `
    ${previewHtml}
    <div class="katalog-spec-sheet">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <strong style="font-size:15.5px;color:#1e3a8a;">${esc(title)}</strong>
        <span class="badge ${BADGE_CLASS_MAP[item.statusStok] || 'badge-slate'}">${esc(item.statusStok || '-')}</span>
      </div>
      <div><strong>Vendor / Percetakan:</strong> ${esc(item.vendorMasuk || '-')}</div>
      <div><strong>Stok Masuk / Keluar / Sisa:</strong> +${Number(item.stokMasuk || 0).toLocaleString('id-ID')} / -${Number(item.stokKeluar || 0).toLocaleString('id-ID')} / <strong>${Number(item.sisaStok || 0).toLocaleString('id-ID')} ${esc(item.satuan || 'Pcs')}</strong></div>
      <div><strong>Harga Satuan:</strong> ${esc(formatRupiah(item.hargaSatuan || 0))}</div>
      ${folderUrl ? `<div><strong>Folder Google Drive Item:</strong> <a href="${esc(folderUrl)}" target="_blank" rel="noopener noreferrer" class="link-chip">Buka Folder Drive ↗</a></div>` : ''}
    </div>
  `;

  els.katalogViewerDownloadBtn.textContent = url ? 'Download Foto' : 'Tutup';
  els.katalogViewerDownloadBtn.onclick = () => {
    if (!url) {
      closeMediaViewerModal();
      return;
    }
    const safeBase = title.replace(/[^a-zA-Z0-9._-]/g, '_');
    const a = document.createElement('a');
    a.href = url.includes('/uploads/') || url.includes('action=file') ? `${url}${url.includes('?') ? '&' : '?'}download=1` : url;
    a.download = url.startsWith('data:image/svg') ? `${safeBase}.svg` : `${safeBase}.jpg`;
    a.click();
    showToast(`Mengunduh foto "${title}"...`, 'info');
  };
  els.katalogViewerModal.classList.remove('hidden');
}

function openKatalogViewer(item) {
  els.katalogViewerModal.classList.add('is-katalog-portrait');
  els.katalogViewerTitle.textContent = item.namaProduk || 'Preview E-Katalog';
  els.katalogViewerSubtitle.textContent = `Tanggal Update: ${formatDateID(item.tanggal)} • ${item.kategori || 'Katalog Material'}`;

  const url = item.linkFile || '';
  const driveLink = item.driveUrl || (url.startsWith('http') ? url : '');
  const folderUrl = item.driveFolderUrl || MENU_DRIVE_LINKS.e_katalog || '';
  const isImage =
    /\.(png|jpe?g|gif|webp|svg|bmp)(\?|$|#)/i.test(url) ||
    /[?&]name=[^&#]+\.(png|jpe?g|gif|webp|svg|bmp)(&|$|#)/i.test(url) ||
    url.startsWith('data:image/');
  const isPdf = isPdfAsset(url, item.mimeType, item.fileName);
  const driveIdMatch =
    url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i) ||
    url.match(/drive\.google\.com\/(?:open|uc)\?[^#]*\bid=([a-zA-Z0-9_-]+)/i);
  const driveFileId = driveIdMatch ? driveIdMatch[1] : '';
  const frameUrl = driveFileId
    ? `https://drive.google.com/file/d/${driveFileId}/preview`
    : isPdf && !url.startsWith('data:') && !url.includes('#')
      ? `${url}#view=Fit`
      : url;

  let previewHtml = '';
  if (isImage) {
    previewHtml = `<img src="${esc(url)}" alt="${esc(item.namaProduk)}" class="katalog-viewer-img" />`;
  } else if (isPdf && !driveFileId) {
    previewHtml = `<div id="pdfInlineViewerBox" class="pdf-inline-viewer"></div>`;
  } else if (isPdf || driveFileId || (url.startsWith('http') && !url.includes('drive.google.com/drive/folders'))) {
    previewHtml = `<iframe src="${esc(frameUrl)}" class="katalog-viewer-frame" title="Preview Katalog"></iframe>`;
  }

  els.katalogViewerBody.innerHTML = `
    ${previewHtml}
    <div class="katalog-spec-sheet">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <strong style="font-size:16px;color:#1e3a8a;">${esc(item.namaProduk)}</strong>
        ${item.jenisKatalog ? `<span class="badge badge-blue">${esc(item.jenisKatalog)}</span>` : ''}
      </div>
      <div><strong>Kategori:</strong> ${esc(item.kategori || '-')}</div>
      ${item.catatan ? `<div><strong>Catatan:</strong> ${esc(item.catatan)}</div>` : ''}
      ${driveLink ? `<div><strong>Link Eksternal / Google Drive:</strong> <a href="${esc(driveLink)}" target="_blank" rel="noopener noreferrer" class="link-chip">Buka di Tab Baru ↗</a></div>` : ''}
      ${folderUrl ? `<div><strong>Folder Google Drive Item:</strong> <a href="${esc(folderUrl)}" target="_blank" rel="noopener noreferrer" class="link-chip">Buka Folder Drive ↗</a></div>` : ''}
    </div>
  `;

  els.katalogViewerDownloadBtn.textContent = 'Download Katalog';
  els.katalogViewerDownloadBtn.onclick = () => downloadKatalogItem(item);
  els.katalogViewerModal.classList.remove('hidden');
  if (isPdf && !driveFileId) {
    renderPdfInlineIntoContainer(document.getElementById('pdfInlineViewerBox'), url, frameUrl, item.namaProduk || 'Preview Katalog');
  }
}

function downloadKatalogItem(item) {
  const url = item.linkFile || '';
  const safeBase = (item.namaProduk || 'Katalog').replace(/[^a-zA-Z0-9._-]/g, '_');
  if (url.startsWith('data:')) {
    const ext = url.startsWith('data:image/svg')
      ? '.svg'
      : url.startsWith('data:image/png')
        ? '.png'
        : url.startsWith('data:image/')
          ? '.jpg'
          : url.startsWith('data:application/pdf')
            ? '.pdf'
            : '';
    const a = document.createElement('a');
    a.href = url;
    a.download = item.fileName || `${safeBase}${ext}`;
    a.click();
    showToast(`Mengunduh E-Katalog "${item.namaProduk}"...`, 'info');
    return;
  }
  const isBackend = typeof api.isBackend === 'function' ? api.isBackend() : window.location.protocol.startsWith('http');
  if (isBackend) {
    const a = document.createElement('a');
    a.href = typeof api.getKatalogDownloadUrl === 'function'
      ? api.getKatalogDownloadUrl(item.id)
      : `/api/ekatalog/${encodeURIComponent(item.id)}/download`;
    a.download = item.fileName || `${item.kode || 'Katalog'}.html`;
    a.click();
    showToast(`Mengunduh E-Katalog "${item.namaProduk}"...`, 'info');
    return;
  }
  const htmlDoc = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>${esc(item.namaProduk)}</title></head><body style="font-family:sans-serif;padding:30px;"><h1>${esc(item.namaProduk)}</h1><p>Tanggal Update: ${esc(item.tanggal)}</p><p><strong>Kategori:</strong> ${esc(item.kategori || '-')}</p><p><strong>Spesifikasi:</strong> ${esc(item.spesifikasi || '-')}</p><p><strong>Harga:</strong> ${esc(item.harga || '-')}</p></body></html>`;
  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${safeBase}.html`;
  a.click();
  showToast(`Mengunduh E-Katalog "${item.namaProduk}"...`, 'info');
}

function openContentViewer(item) {
  const title = item.namaContent || item.judul || 'Preview Content Promosi';
  els.katalogViewerTitle.textContent = title;
  els.katalogViewerSubtitle.textContent = `${item.sosialMedia || item.platform || '-'} • Target Posting: ${formatDateID(item.tglTargetPosting || item.tanggal)}`;

  const url = item.linkAsset || '';
  const mime = String(item.mimeType || '').toLowerCase();
  const driveLink = item.driveUrl || (url.startsWith('http') ? url : '');
  const folderUrl = item.driveFolderUrl || MENU_DRIVE_LINKS.content_promosi || '';
  const isVideo = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|$)/i.test(url) || url.startsWith('data:video/') || mime.startsWith('video/');
  const isImage = /\.(png|jpe?g|gif|webp|svg|bmp)(\?|$)/i.test(url) || url.startsWith('data:image/') || mime.startsWith('image/');
  const ytEmbed = !isVideo && !isImage ? getYoutubeEmbedUrl(url) : '';

  let previewHtml = '';
  if (isVideo) {
    previewHtml = `<video src="${esc(url)}" controls playsinline class="content-viewer-video"></video>`;
  } else if (isImage) {
    previewHtml = `<img src="${esc(url)}" alt="${esc(title)}" class="katalog-viewer-img" />`;
  } else if (ytEmbed) {
    previewHtml = `<iframe src="${esc(ytEmbed)}" class="katalog-viewer-frame" title="Preview Video Content" allowfullscreen></iframe>`;
  } else if (url && url.startsWith('http') && !url.includes('drive.google.com/drive/folders')) {
    previewHtml = `<iframe src="${esc(url)}" class="katalog-viewer-frame" title="Preview Content"></iframe>`;
  } else {
    previewHtml = `
      <div class="content-empty-preview">
        <strong style="display:block;color:#1e3a8a;margin-bottom:6px;">Belum ada file video / gambar yang diunggah</strong>
        <span>Klik tombol <strong>Edit</strong> pada baris data ini untuk mengunggah file video atau gambar content.</span>
      </div>
    `;
  }

  const sosmedLink = normalizeSosmedUrl(item.linkSosmed);
  els.katalogViewerBody.innerHTML = `
    ${previewHtml}
    <div class="katalog-spec-sheet">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <strong style="font-size:15px;color:#1e3a8a;">${esc(title)}</strong>
        <span class="badge ${BADGE_CLASS_MAP[item.statusContent || item.status] || 'badge-slate'}">${esc(item.statusContent || item.status || 'Belum Edit')}</span>
      </div>
      <div><strong>Nama Proyek:</strong> ${esc(item.namaProyek || '-')}</div>
      <div><strong>Kegiatan Lainnya:</strong> ${esc(item.kegiatanLainnya || '-')}</div>
      <div><strong>Sosial Media:</strong> ${esc(item.sosialMedia || item.platform || '-')} • <strong>Tgl Posting:</strong> ${esc(formatDateID(item.tglTargetPosting || item.tanggal))}</div>
      ${sosmedLink ? `<div><strong>Link Sosial Media:</strong> <a href="${esc(sosmedLink)}" target="_blank" rel="noopener noreferrer" class="link-chip">Buka Postingan ${esc(item.sosialMedia || 'Sosial Media')} ↗</a></div>` : ''}
      ${driveLink ? `<div><strong>Link Eksternal / Google Drive:</strong> <a href="${esc(driveLink)}" target="_blank" rel="noopener noreferrer" class="link-chip">Buka di Tab Baru ↗</a></div>` : ''}
      ${folderUrl ? `<div><strong>Folder Google Drive Item:</strong> <a href="${esc(folderUrl)}" target="_blank" rel="noopener noreferrer" class="link-chip">Buka Folder Drive ↗</a></div>` : ''}
    </div>
  `;

  els.katalogViewerDownloadBtn.textContent = 'Download';
  els.katalogViewerDownloadBtn.onclick = () => downloadContentItem(item);
  els.katalogViewerModal.classList.remove('hidden');
}

function downloadContentItem(item) {
  const url = item.linkAsset || '';
  const title = item.namaContent || item.judul || 'Content_Promosi';
  const safeBase = title.replace(/[^a-zA-Z0-9._-]/g, '_');

  if (url.startsWith('data:')) {
    const ext = url.startsWith('data:video/webm')
      ? '.webm'
      : url.startsWith('data:video/')
        ? '.mp4'
        : url.startsWith('data:image/svg')
          ? '.svg'
          : url.startsWith('data:image/png')
            ? '.png'
            : url.startsWith('data:image/')
              ? '.jpg'
              : '';
    const a = document.createElement('a');
    a.href = url;
    a.download = item.fileName || `${safeBase}${ext}`;
    a.click();
    showToast(`Mengunduh content "${title}"...`, 'info');
    return;
  }

  const isBackend = typeof api.isBackend === 'function' ? api.isBackend() : window.location.protocol.startsWith('http');
  if (isBackend) {
    const a = document.createElement('a');
    a.href = typeof api.getContentDownloadUrl === 'function'
      ? api.getContentDownloadUrl(item.id)
      : `/api/content/${encodeURIComponent(item.id)}/download`;
    a.download = item.fileName || `${safeBase}.html`;
    a.click();
    showToast(`Mengunduh content "${title}"...`, 'info');
    return;
  }

  const htmlDoc = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>${esc(title)}</title></head><body style="font-family:sans-serif;padding:30px;"><h1>${esc(title)}</h1><p>Tanggal Update: ${esc(item.tanggal || '-')}</p><p><strong>Tgl Target Posting:</strong> ${esc(item.tglTargetPosting || '-')}</p><p><strong>Kegiatan Lainnya:</strong> ${esc(item.kegiatanLainnya || '-')}</p><p><strong>Nama Proyek:</strong> ${esc(item.namaProyek || '-')}</p><p><strong>Sosial Media:</strong> ${esc(item.sosialMedia || '-')}</p><p><strong>Status Content:</strong> ${esc(item.statusContent || '-')}</p></body></html>`;
  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${safeBase}.html`;
  a.click();
  showToast(`Mengunduh content "${title}"...`, 'info');
}

function bindRowActionButtons(container) {
  container.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      const dataMod = getActiveDataModule();
      const records = state.db?.records?.[dataMod] || [];
      const targetItem = records.find((r) => r.id === id);

      if (action === 'edit') {
        if (!requireFullAuthPopup()) return;
        if (dataMod === 'id_tukang' && targetItem) {
          state.idTukangDraft = {
            editingId: targetItem.id,
            kode: targetItem.kode || '',
            namaProyek: targetItem.namaProyek || '',
            supervisor: targetItem.supervisor || '',
            driveFolderId: targetItem.driveFolderId || '',
            driveFolderUrl: targetItem.driveFolderUrl || '',
            slots: normalizeClientIdSlots(targetItem.slots),
          };
          renderIdTukangStudio();
          renderDriveStatus();
          els.idTukangSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        state.editingId = id;
        openRecordFormModal();
      } else if (action === 'delete') {
        if (!requireFullAuthPopup()) return;
        openDeleteConfirmModal(dataMod, id, targetItem);
      } else if (action === 'view-item-photo' && targetItem) {
        openStockItemPhotoViewer(targetItem);
      } else if (action === 'view-id-tukang' && targetItem) {
        openIdTukangViewerModal(targetItem);
      } else if (action === 'print-id-tukang' && targetItem) {
        triggerPrintIdTukang(targetItem);
      } else if (action === 'input-mutasi' || action === 'mutasi-masuk') {
        if (!requireFullAuthPopup()) return;
        openMutasiModal(dataMod, id, 'masuk');
      } else if (action === 'mutasi-keluar') {
        if (!requireFullAuthPopup()) return;
        openMutasiModal(dataMod, id, 'keluar');
      } else if (action === 'lihat-data' || action === 'lihat-masuk') {
        openLihatDataStokModal(dataMod, id, 'masuk');
      } else if (action === 'lihat-keluar') {
        openLihatDataStokModal(dataMod, id, 'keluar');
      } else if (action === 'view-katalog' && targetItem) {
        openKatalogViewer(targetItem);
      } else if (action === 'dl-katalog' && targetItem) {
        downloadKatalogItem(targetItem);
      } else if (action === 'view-content' && targetItem) {
        openContentViewer(targetItem);
      } else if (action === 'open-sosmed' && targetItem) {
        const href = normalizeSosmedUrl(targetItem.linkSosmed);
        if (!href) {
          btn.blur?.();
          showToast('Link Sosial Media belum diisi. Klik Edit untuk menambahkan link.', 'info');
          if (state.accessMode === 'full') {
            state.editingId = id;
            openRecordFormModal();
          }
        }
      }
    });
  });
}

function renderStokPromosiBrandBar() {
  if (!els.stokPromosiBrandBar) return;
  const isStokPromosi = state.activeMenu === 'stok_promosi';
  els.stokPromosiBrandBar.classList.toggle('hidden', !isStokPromosi);
  if (!isStokPromosi) return;

  const activeBrand = getActiveDataModule();
  els.stokPromosiBrandBar.querySelectorAll('.stok-brand-btn').forEach((btn) => {
    const isActive = btn.dataset.stokBrand === activeBrand;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
}

function renderHeaderForMenu() {
  const dataMod = getActiveDataModule();
  const cfg = MODULE_CONFIGS[dataMod];
  els.pageTitle.textContent = cfg.title;
  if (els.pageSubtitle) {
    els.pageSubtitle.textContent = cfg.subtitle || '';
    els.pageSubtitle.classList.toggle('hidden', !cfg.subtitle);
  }
  els.primaryCtaText.textContent = cfg.ctaLabel;
  if (els.primaryCtaBtn) {
    els.primaryCtaBtn.classList.toggle(
      'hidden',
      state.activeMenu === 'id_tukang' || state.activeMenu === 'stiker_material' || state.accessMode === 'id_tukang_only'
    );
  }
  if (els.idTukangBackLoginBtn) {
    els.idTukangBackLoginBtn.classList.toggle('hidden', state.accessMode !== 'id_tukang_only');
  }
}

function renderAll() {
  const isIdOnly = state.accessMode === 'id_tukang_only';
  if (isIdOnly) {
    state.activeMenu = 'id_tukang';
  }
  els.appShell?.classList.toggle('id-tukang-only-mode', isIdOnly);

  const isKatalog = state.activeMenu === 'e_katalog';
  const isSticker = state.activeMenu === 'stiker_material';
  const isIdTukang = state.activeMenu === 'id_tukang';
  els.dateBanner.classList.toggle('hidden', isKatalog || isIdTukang || isSticker);
  els.kpiGrid.classList.toggle('hidden', isKatalog || isIdTukang || isSticker);
  els.tableCardHeader.classList.toggle('hidden', isKatalog || isSticker);
  if (els.dataTableCard) {
    els.dataTableCard.classList.toggle('hidden', isSticker);
  }

  renderHeaderForMenu();
  renderSidebarNav();
  renderProfile();
  renderDriveStatus();
  renderStokPromosiBrandBar();
  renderFilterOptions();
  renderKPIs();
  renderStickerStudio();
  renderIdTukangStudio();
  renderTable();
  syncDateFilterPlaceholders();
}

function switchMenu(menuKey) {
  if (state.accessMode === 'id_tukang_only') {
    menuKey = 'id_tukang';
  }
  state.activeMenu = menuKey;
  if (state.accessMode !== 'id_tukang_only') {
    localStorage.setItem('opr_active_menu', menuKey);
  }
  state.editingId = null;
  state.selectedItemNames = [];
  state.selectedProjectNames = [];
  state.categoryFilter = '';
  state.statusFilter = '';
  state.searchQuery = '';
  els.tableSearchInput.value = '';
  els.itemMultiSelectMenu.classList.add('hidden');
  if (els.projectMultiSelectMenu) els.projectMultiSelectMenu.classList.add('hidden');
  els.recordFormModal.classList.add('hidden');
  tablePanZoomRegistry.get(els.tableWrapper)?.reset();
  renderAll();
}

// =========================================================
// MUTASI STOK MODAL (STOK MASUK & STOK KELUAR WITH LOCKED INFO)
// =========================================================
function openMutasiModal(moduleName, id, defaultType = 'masuk') {
  if (!requireFullAuthPopup()) return;
  const item = (state.db?.records?.[moduleName] || []).find((r) => r.id === id);
  if (!item) return;
  state.mutasiModule = moduleName;
  els.mutasiRecordId.value = item.id;
  els.mutasiItemSubtitle.textContent = `${item.namaItem} • Sisa Stok: ${item.sisaStok} ${item.satuan || 'Pcs'}`;
  setMutasiType(defaultType);
  els.mutasiModal.classList.remove('hidden');
}

function setMutasiType(type) {
  state.mutasiType = type;
  els.mutasiTabMasuk.classList.toggle('active', type === 'masuk');
  els.mutasiTabKeluar.classList.toggle('active', type === 'keluar');
  renderMutasiModalFields();
}

function renderMutasiModalFields() {
  const id = els.mutasiRecordId.value;
  const item = (state.db?.records?.[state.mutasiModule] || []).find((r) => r.id === id);
  if (!item) return;

  const makeMutasiUploadHtml = (fieldName, btnText) => `
    <div class="upload-btn-group">
      <input type="hidden" name="${esc(fieldName)}" value="" />
      <input type="hidden" name="${esc(fieldName)}FileName" value="" />
      <label class="btn-outline-sm upload-label">
        ${esc(btnText)}
        <input type="file" class="field-upload-input" data-target-field="${esc(fieldName)}" hidden />
      </label>
      <span class="upload-file-status" data-upload-status="${esc(fieldName)}"></span>
    </div>
  `;

  if (state.mutasiType === 'masuk') {
    els.mutasiDynamicBody.innerHTML = `
      <div class="form-grid two-col">
        <label class="field-group">
          <span>Tanggal Stok Masuk *</span>
          <input type="date" name="tanggal" value="${todayISO()}" required />
        </label>
        <label class="field-group">
          <span>Nama Penerima</span>
          <input type="text" name="namaPenerima" value="${esc(item.namaPenerima || '')}" placeholder="Nama penerima stok masuk" />
        </label>
        <label class="field-group">
          <span>Dari Vendor / Percetakan *</span>
          <input type="text" name="vendorMasuk" value="${esc(item.vendorMasuk || '')}" placeholder="Nama vendor / percetakan" required />
        </label>
        <label class="field-group">
          <span>Nomor Whatsapp Vendor</span>
          <input type="text" name="nomorWhatsappVendor" value="${esc(item.nomorWhatsappVendor || '')}" placeholder="Contoh: 0812-3456-7890" />
        </label>
        <label class="field-group span-2">
          <span>Untuk Kebutuhan</span>
          <input type="text" name="kebutuhan" value="${esc(item.kebutuhan || '')}" placeholder="Kebutuhan pengadaan / promosi" />
        </label>
        <div class="field-group span-2">
          <span>Invoice Pembelian (Upload Dokumen)</span>
          ${makeMutasiUploadHtml('invoiceMasuk', 'Upload Dokumen')}
        </div>
        <label class="field-group">
          <span>Jumlah Stok Masuk *</span>
          <input type="number" name="jumlah" min="1" value="10" required />
        </label>
        <label class="field-group">
          <span>Harga Stok Masuk (Rp)</span>
          <input type="number" name="hargaMasuk" min="0" value="0" />
        </label>
        <label class="field-group span-2">
          <span>Harga Satuan Stok Masuk (Rp)</span>
          <input type="number" name="hargaSatuan" min="0" value="${Number(item.hargaSatuan || 0)}" />
        </label>
      </div>
    `;
    bindUploadInputs(els.mutasiDynamicBody);

    const qtyEl = els.mutasiDynamicBody.querySelector('[name="jumlah"]');
    const totEl = els.mutasiDynamicBody.querySelector('[name="hargaMasuk"]');
    const unitEl = els.mutasiDynamicBody.querySelector('[name="hargaSatuan"]');
    const syncM = (src) => {
      const q = Math.max(0, Number.parseInt(qtyEl.value || '0', 10) || 0);
      if (src === 'tot' || src === 'qty') {
        const t = Math.max(0, Number.parseInt(totEl.value || '0', 10) || 0);
        if (q > 0 && t > 0) unitEl.value = String(Math.round(t / q));
      } else if (src === 'unit') {
        const u = Math.max(0, Number.parseInt(unitEl.value || '0', 10) || 0);
        if (q > 0 && u > 0) totEl.value = String(u * q);
      }
    };
    qtyEl.addEventListener('input', () => syncM('qty'));
    totEl.addEventListener('input', () => syncM('tot'));
    unitEl.addEventListener('input', () => syncM('unit'));
  } else {
    els.mutasiDynamicBody.innerHTML = `
      ${renderLockedStockInBox(item)}
      <div class="form-grid two-col">
        <label class="field-group">
          <span>Nama Penerima *</span>
          <input type="text" name="namaPenerima" placeholder="Nama penerima barang" required />
        </label>
        <label class="field-group">
          <span>Untuk Vendor / Kontraktor</span>
          <input type="text" name="vendorPenerima" placeholder="Nama vendor / kontraktor penerima" />
        </label>
        <div class="field-group span-2">
          <span>Upload Bukti Stok Keluar</span>
          ${makeMutasiUploadHtml('buktiKeluar', 'Upload Bukti Keluar')}
        </div>
        <label class="field-group">
          <span>Untuk Kebutuhan *</span>
          <input type="text" name="kebutuhan" placeholder="Contoh: Event pameran / proyek" required />
        </label>
        <label class="field-group">
          <span>Jumlah Stok Keluar *</span>
          <input type="number" name="jumlah" min="1" max="${Math.max(1, item.sisaStok)}" value="1" required />
        </label>
      </div>
      <div class="total-keluar-banner" style="margin-top:10px;">
        <span>Harga Total dari Stok Keluar (<span id="mutasiOutFormula">1 × ${esc(formatRupiah(item.hargaSatuan || 0))}</span>):</span>
        <strong id="mutasiOutTotal">${esc(formatRupiah(item.hargaSatuan || 0))}</strong>
      </div>
    `;
    bindUploadInputs(els.mutasiDynamicBody);
    bindMutasiDocPreviewButtons(els.mutasiDynamicBody);

    const qtyOutEl = els.mutasiDynamicBody.querySelector('[name="jumlah"]');
    const fEl = document.getElementById('mutasiOutFormula');
    const tEl = document.getElementById('mutasiOutTotal');
    const unitPrice = item.hargaSatuan || 0;
    qtyOutEl.addEventListener('input', () => {
      const q = Math.max(0, Number.parseInt(qtyOutEl.value || '0', 10) || 0);
      fEl.textContent = `${q} × ${formatRupiah(unitPrice)}`;
      tEl.textContent = formatRupiah(q * unitPrice);
    });
  }
}

// =========================================================
// PROFILE MODAL & EVENTS
// =========================================================
function openProfileModal() {
  if (state.accessMode === 'id_tukang_only') return;
  if (!requireFullAuthPopup()) return;
  const p = state.db?.profile;
  if (!p) return;
  els.profNama.value = p.nama || '';
  els.profJabatan.value = p.jabatan || '';
  els.profDivisi.value = p.divisi || '';
  els.profEmail.value = p.email || '';
  els.profTelepon.value = p.telepon || '';
  els.profLokasi.value = p.lokasi || '';
  els.modalAvatarPreview.dataset.avatarUrl = '';
  els.modalAvatarPreview.dataset.driveUrl = '';
  if (els.profileAvatarFileInput) els.profileAvatarFileInput.value = '';
  setAvatarImgSrc(els.modalAvatarPreview, resolveAvatarSrc(p.avatarUrl, p.avatarDriveUrl));
  els.profileModal.classList.remove('hidden');
}

function closeProfileModal() {
  els.profileModal.classList.add('hidden');
}

function getSaveSuccessMessage(menuKey, wasEditing) {
  if (STOK_PROMOSI_SUB_MODULES.includes(menuKey)) {
    return wasEditing ? 'Stok Promosi Berhasil diupdate' : 'Mutasi Stok Berhasil di Kirim';
  }
  if (menuKey === 'stok_bahan_aps_tukang') {
    return wasEditing ? 'Stok APD Berhasil di Edit' : 'Stok APD Berhasil di Simpan';
  }
  if (menuKey === 'stok_pentaris_promosi') {
    return wasEditing ? 'Stok Pentaris Promosi Berhasil di Edit' : 'Stok Pentaris Promosi Berhasil di Simpan';
  }
  if (menuKey === 'content_promosi') {
    return wasEditing ? 'Content Promosi Berhasil diupdate' : 'Content Promosi Berhasil Terkirim';
  }
  if (menuKey === 'e_katalog') {
    return wasEditing ? 'E-KATALOG Berhasil di Edit' : 'E-KATALOG Berhasil di Simpan';
  }
  if (menuKey === 'rencana_pameran') {
    return wasEditing ? 'Rencana Pameran Berhasil diupdate' : 'Rencana Pameran Berhasil Disimpan';
  }
  if (menuKey === 'sample_proyek') {
    return 'Selamat Data Anda Sudah Tersimpan';
  }
  if (menuKey === 'id_tukang') {
    return wasEditing ? 'Data ID Tukang Berhasil Diperbarui & Ditampilkan!' : 'Data ID Tukang Berhasil Disimpan ke Gambar & Drive!';
  }
  return '';
}

function updateGasModalBanner() {
  if (!els.gasStatusBanner || !els.gasStatusText) return;
  const ds = state.driveStatus || {};
  const gasUrl = String(ds.gasWebAppUrl || (els.gasWebAppUrlInput?.value || '')).trim();
  const isConnected = Boolean(ds.gasConnected && gasUrl);
  els.gasStatusBanner.classList.toggle('connected', isConnected);
  els.gasStatusText.textContent = isConnected
    ? 'Google Apps Script Aktif • Auto-Sync 7 Folder Drive (Auto Subfolder Item) & 7 Tab Google Sheets'
    : 'Google Apps Script belum dihubungkan — pasang Code.gs & tempel Web App URL di bawah.';
}

function closeGasConfigModal() {
  if (els.gasConfigModal) {
    els.gasConfigModal.classList.add('hidden');
  }
}

async function openGasConfigModal() {
  if (!els.gasConfigModal) return;
  els.gasConfigModal.classList.remove('hidden');
  updateGasModalBanner();

  try {
    if (typeof api.getGasConfig === 'function') {
      const cfg = await api.getGasConfig();
      if (cfg?.gasWebAppUrl !== undefined && els.gasWebAppUrlInput) {
        els.gasWebAppUrlInput.value = cfg.gasWebAppUrl || '';
      }
      if (cfg?.driveStatus) {
        state.driveStatus = cfg.driveStatus;
      }
      updateGasModalBanner();
    }
  } catch {}

  if (els.gasCodePreview && !els.gasCodePreview.dataset.loaded) {
    els.gasCodePreview.textContent = 'Memuat Code.gs...';
    try {
      if (typeof api.getGasScript === 'function') {
        const code = await api.getGasScript();
        els.gasCodePreview.textContent = code || '';
        els.gasCodePreview.dataset.loaded = '1';
      }
    } catch (err) {
      els.gasCodePreview.textContent = '// Gagal memuat Code.gs: ' + (err.message || err);
    }
  }
}

function bindEvents() {
  const openNewPopup = () => {
    if (!requireFullAuthPopup()) return;
    if (state.activeMenu === 'id_tukang') {
      state.idTukangDraft = createEmptyIdTukangDraft();
      renderIdTukangStudio();
      renderDriveStatus();
      els.idTukangSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    state.editingId = null;
    state.stockFormMode = 'masuk';
    openRecordFormModal();
  };

  els.primaryCtaBtn.addEventListener('click', openNewPopup);
  els.closeRecordFormModalBtn.addEventListener('click', closeRecordFormModal);
  els.cancelRecordFormBtn.addEventListener('click', closeRecordFormModal);

  els.resetInlineFormBtn.addEventListener('click', () => {
    state.editingId = null;
    state.stockFormMode = 'masuk';
    renderInlineForm();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeRecordFormModal();
      closeProfileModal();
      closeDeleteConfirmModal();
      closeSuccessPopup();
      closeAuthRequiredModal();
      closeGasConfigModal();
      closeIdPhotoAdjustModal();
      closeCameraCaptureModal();
      els.mutasiModal.classList.add('hidden');
      els.lihatDataStokModal.classList.add('hidden');
      closeMediaViewerModal();
      els.itemMultiSelectMenu.classList.add('hidden');
    }
  });

  // Delete Confirmation Modal Events (Password Hapus)
  if (els.closeDeleteModalBtn) {
    els.closeDeleteModalBtn.addEventListener('click', closeDeleteConfirmModal);
  }
  if (els.cancelDeleteBtn) {
    els.cancelDeleteBtn.addEventListener('click', closeDeleteConfirmModal);
  }
  if (els.toggleDeletePasswordBtn) {
    els.toggleDeletePasswordBtn.addEventListener('click', () => {
      const isHidden = els.deletePasswordInput.type === 'password';
      els.deletePasswordInput.type = isHidden ? 'text' : 'password';
      els.toggleDeletePasswordBtn.innerHTML = isHidden ? ICONS.eyeOff : ICONS.eye;
      els.toggleDeletePasswordBtn.setAttribute('aria-label', isHidden ? 'Sembunyikan Password' : 'Tampilkan Password');
    });
  }
  if (els.deletePasswordInput) {
    els.deletePasswordInput.addEventListener('input', () => {
      els.deleteErrorBox.classList.add('hidden');
      els.deleteErrorBox.textContent = '';
    });
  }
  if (els.deleteConfirmForm) {
    els.deleteConfirmForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!requireFullAuthPopup()) return;
      if (!pendingDeleteTarget) return;
      const pwd = els.deletePasswordInput.value;
      if (pwd !== DELETE_PASSWORD) {
        els.deleteErrorBox.textContent = 'Password Hapus salah!';
        els.deleteErrorBox.classList.remove('hidden');
        els.deletePasswordInput.focus();
        els.deletePasswordInput.select();
        return;
      }

      const target = pendingDeleteTarget;
      const { moduleName, id } = target;
      els.confirmDeleteBtn.disabled = true;
      try {
        renderDriveStatus('syncing');
        if (target.kind === 'mutasi') {
          const res = await api.deleteStockMutation(moduleName, id, {
            tipe: target.tipe,
            mutasiId: target.mutasiId,
            mutasiIndex: target.mutasiIndex,
          });
          state.db = res.db;
          state.driveStatus = res.driveStatus;
          closeDeleteConfirmModal();
          renderAll();
          handleAfterFastSaveResponse(res);
          if (!els.lihatDataStokModal.classList.contains('hidden') && state.lihatItemId === id) {
            const refreshedItem = (state.db?.records?.[state.lihatModule] || []).find((r) => r.id === id);
            if (refreshedItem) {
              els.lihatDataStokSubtitle.textContent = `Total Masuk: ${Number(refreshedItem.stokMasuk || 0).toLocaleString('id-ID')} ${refreshedItem.satuan || 'Pcs'} | Total Keluar: ${Number(refreshedItem.stokKeluar || 0).toLocaleString('id-ID')} ${refreshedItem.satuan || 'Pcs'} | Sisa: ${Number(refreshedItem.sisaStok || 0).toLocaleString('id-ID')} ${refreshedItem.satuan || 'Pcs'}`;
            }
            renderLihatDataStokModalBody();
          }
          showSuccessPopup(target.tipe === 'masuk' ? 'Data Stok Masuk Berhasil Dihapus' : 'Data Stok Keluar Berhasil Dihapus');
        } else {
          const res = await api.deleteRecord(moduleName, id);
          state.db = res.db;
          state.driveStatus = res.driveStatus;
          if (state.editingId === id) state.editingId = null;
          if (moduleName === 'id_tukang' && state.idTukangDraft?.editingId === id) {
            state.idTukangDraft = createEmptyIdTukangDraft();
          }
          closeDeleteConfirmModal();
          renderAll();
          handleAfterFastSaveResponse(res);
          if (moduleName === 'sample_proyek') {
            showSuccessPopup('Data Sample Proyek Berhasil Dihapus', 2800, { blueTheme: true });
          } else {
            showToast('Data dihapus & Google Drive diperbarui.', 'success');
          }
        }
      } catch (err) {
        renderDriveStatus('error');
        els.deleteErrorBox.textContent = err.message || 'Gagal menghapus data.';
        els.deleteErrorBox.classList.remove('hidden');
      } finally {
        els.confirmDeleteBtn.disabled = false;
      }
    });
  }

  // Edit Password Confirmation Modal Events (Putih & Biru, Password: 909090)
  if (els.closeEditPasswordModalBtn) {
    els.closeEditPasswordModalBtn.addEventListener('click', closeEditPasswordModal);
  }
  if (els.cancelEditPasswordBtn) {
    els.cancelEditPasswordBtn.addEventListener('click', closeEditPasswordModal);
  }
  if (els.editPasswordModal) {
    els.editPasswordModal.addEventListener('click', (e) => {
      if (e.target === els.editPasswordModal) {
        closeEditPasswordModal();
      }
    });
  }
  if (els.toggleEditPasswordBtn && els.editPasswordInput) {
    els.toggleEditPasswordBtn.addEventListener('click', () => {
      const isHidden = els.editPasswordInput.type === 'password';
      els.editPasswordInput.type = isHidden ? 'text' : 'password';
      els.toggleEditPasswordBtn.innerHTML = isHidden ? ICONS.eyeOff : ICONS.eye;
      els.toggleEditPasswordBtn.setAttribute('aria-label', isHidden ? 'Sembunyikan Password' : 'Tampilkan Password');
    });
  }
  if (els.editPasswordInput && els.editPasswordErrorBox) {
    els.editPasswordInput.addEventListener('input', () => {
      els.editPasswordErrorBox.classList.add('hidden');
      els.editPasswordErrorBox.textContent = '';
    });
  }

  // Success Checkmark Modal Close Events
  if (els.closeSuccessPopupBtn) {
    els.closeSuccessPopupBtn.addEventListener('click', closeSuccessPopup);
  }
  if (els.successPopupModal) {
    els.successPopupModal.addEventListener('click', (e) => {
      if (e.target === els.successPopupModal) {
        closeSuccessPopup();
      }
    });
  }

  // Multi-select item dropdown events
  els.itemMultiSelectBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (els.projectMultiSelectMenu) els.projectMultiSelectMenu.classList.add('hidden');
    els.itemMultiSelectMenu.classList.toggle('hidden');
  });
  els.itemMultiClearBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    state.selectedItemNames = [];
    renderFilterOptions();
    renderTable();
  });
  if (els.projectMultiSelectBtn && els.projectMultiSelectMenu) {
    els.projectMultiSelectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      els.itemMultiSelectMenu.classList.add('hidden');
      els.projectMultiSelectMenu.classList.toggle('hidden');
    });
  }
  if (els.projectMultiClearBtn) {
    els.projectMultiClearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.selectedProjectNames = [];
      renderFilterOptions();
      renderTable();
    });
  }
  document.addEventListener('click', (e) => {
    if (!els.itemMultiSelectWrap.contains(e.target)) {
      els.itemMultiSelectMenu.classList.add('hidden');
    }
    if (els.projectMultiSelectWrap && els.projectMultiSelectMenu && !els.projectMultiSelectWrap.contains(e.target)) {
      els.projectMultiSelectMenu.classList.add('hidden');
    }
  });

  // Brand Sub-Menu Buttons inside Stok Promosi (Agra / Wavin / Conwood)
  if (els.stokPromosiBrandBar) {
    els.stokPromosiBrandBar.querySelectorAll('.stok-brand-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.stokBrand;
        if (!STOK_PROMOSI_SUB_MODULES.includes(sub) || state.stokPromosiSubModule === sub) return;
        state.stokPromosiSubModule = sub;
        localStorage.setItem('opr_stok_sub_module', sub);
        state.editingId = null;
        state.selectedItemNames = [];
        state.selectedOutItemId = '';
        state.statusFilter = '';
        state.searchQuery = '';
        if (els.tableStatusFilter) els.tableStatusFilter.value = '';
        if (els.tableSearchInput) els.tableSearchInput.value = '';
        els.itemMultiSelectMenu.classList.add('hidden');
        els.recordFormModal.classList.add('hidden');
        tablePanZoomRegistry.get(els.tableWrapper)?.reset();
        renderAll();
      });
    });
  }

  const commitRecordFormSave = async ({ currentMenu, wasEditing, editId, payload, triggerBtn }) => {
    const activeBtn = triggerBtn || els.submitInlineFormBtn;
    if (activeBtn) activeBtn.disabled = true;
    try {
      renderDriveStatus('syncing');
      let res;
      if (STOCK_MODULES.includes(currentMenu) && !wasEditing && state.stockFormMode === 'keluar') {
        const targetId = payload.selectedOutItemId || state.selectedOutItemId;
        if (!targetId) throw new Error('Pilih item stok masuk terlebih dahulu.');
        res = await api.adjustStock(currentMenu, targetId, {
          tipe: 'keluar',
          tanggal: payload.tanggal,
          namaPenerima: payload.namaPenerima,
          vendorPenerima: payload.vendorPenerima,
          buktiKeluar: payload.buktiKeluar,
          buktiKeluarFileName: payload.buktiKeluarFileName || '',
          kebutuhan: payload.kebutuhan,
          jumlah: payload.jumlahKeluar,
        });
      } else {
        res = wasEditing
          ? await api.updateRecord(currentMenu, editId, payload)
          : await api.createRecord(currentMenu, payload);
      }

      state.db = res.db;
      state.driveStatus = res.driveStatus;
      closeRecordFormModal();
      renderAll();
      handleAfterFastSaveResponse(res);

      const popupMsg = getSaveSuccessMessage(currentMenu, wasEditing);
      if (popupMsg) {
        showSuccessPopup(popupMsg, 2800, { blueTheme: currentMenu === 'sample_proyek' });
      } else {
        showToast(
          wasEditing
            ? 'Perubahan berhasil disimpan & disinkronkan ke Google Drive!'
            : 'Data berhasil disimpan & disinkronkan ke Google Drive!',
          'success'
        );
      }
      return true;
    } catch (err) {
      renderDriveStatus('error');
      showToast(err.message, 'error');
      if (wasEditing && els.editPasswordErrorBox) {
        els.editPasswordErrorBox.textContent = err.message || 'Gagal menyimpan perubahan data.';
        els.editPasswordErrorBox.classList.remove('hidden');
      }
      return false;
    } finally {
      if (activeBtn) activeBtn.disabled = false;
    }
  };

  if (els.editPasswordForm) {
    els.editPasswordForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!requireFullAuthPopup()) return;
      if (!pendingEditTarget) return;
      const pwd = els.editPasswordInput?.value || '';
      if (pwd !== EDIT_PASSWORD) {
        if (els.editPasswordErrorBox) {
          els.editPasswordErrorBox.textContent = 'Password Edit Data salah!';
          els.editPasswordErrorBox.classList.remove('hidden');
        }
        if (els.editPasswordInput) {
          els.editPasswordInput.focus();
          els.editPasswordInput.select();
        }
        return;
      }
      const target = { ...pendingEditTarget };
      await commitRecordFormSave({
        currentMenu: target.moduleName,
        wasEditing: true,
        editId: target.id,
        payload: target.payload,
        triggerBtn: els.confirmEditPasswordBtn,
      });
    });
  }

  // Popup Form Submit
  els.inlineModuleForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requireFullAuthPopup()) return;
    const formData = new FormData(els.inlineModuleForm);
    const payload = Object.fromEntries(formData.entries());

    const currentMenu = getActiveDataModule();
    const wasEditing = Boolean(state.editingId);

    const fileInputEl = els.inlineFormFields.querySelector('input[name="linkFile"], input[name="linkAsset"]');
    if (fileInputEl?.dataset?.driveUrl) {
      payload.driveUrl = fileInputEl.dataset.driveUrl;
    }
    if (fileInputEl?.dataset?.fileName) {
      payload.fileName = fileInputEl.dataset.fileName;
    } else if (payload.linkFileFileName || payload.linkAssetFileName) {
      payload.fileName = payload.linkFileFileName || payload.linkAssetFileName;
    }
    if (fileInputEl?.dataset?.mimeType) {
      payload.mimeType = fileInputEl.dataset.mimeType;
    }
    const fotoInputEl = els.inlineFormFields.querySelector('input[name="fotoItem"]');
    if (fotoInputEl?.dataset?.driveUrl) {
      payload.fotoDriveUrl = fotoInputEl.dataset.driveUrl;
    }
    if (currentMenu === 'content_promosi' && 'linkSosmed' in payload) {
      payload.linkSosmed = normalizeSosmedUrl(payload.linkSosmed);
    }
    if (currentMenu === 'sample_proyek') {
      const selExp = String(payload.expedisiSelect || '').trim();
      const customExp = String(payload.expedisiCustom || '').trim();
      payload.expedisi = selExp === '__custom__' ? customExp : selExp;
      delete payload.expedisiSelect;
      delete payload.expedisiCustom;
    }

    if (wasEditing) {
      const existingItem = (state.db?.records?.[currentMenu] || []).find((r) => r.id === state.editingId) || null;
      openEditPasswordModal({
        moduleName: currentMenu,
        id: state.editingId,
        item: existingItem,
        payload,
      });
      return;
    }

    await commitRecordFormSave({
      currentMenu,
      wasEditing: false,
      editId: null,
      payload,
      triggerBtn: els.submitInlineFormBtn,
    });
  });

  const onDateFromUpdate = (e) => {
    state.dateFrom = e.target.value;
    syncDateFilterPlaceholders();
    renderTable();
  };
  const onDateToUpdate = (e) => {
    state.dateTo = e.target.value;
    syncDateFilterPlaceholders();
    renderTable();
  };
  els.filterDateFrom.addEventListener('change', onDateFromUpdate);
  els.filterDateFrom.addEventListener('input', onDateFromUpdate);
  els.filterDateTo.addEventListener('change', onDateToUpdate);
  els.filterDateTo.addEventListener('input', onDateToUpdate);

  els.tableSearchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderTable();
  });
  els.tableCategoryFilter.addEventListener('change', (e) => {
    state.categoryFilter = e.target.value;
    renderTable();
  });
  els.tableStatusFilter.addEventListener('change', (e) => {
    state.statusFilter = e.target.value;
    renderKPIs();
    renderTable();
  });
  els.resetTableFilterBtn.addEventListener('click', () => {
    state.dateFrom = '';
    state.dateTo = '';
    state.selectedItemNames = [];
    state.selectedProjectNames = [];
    state.searchQuery = '';
    state.categoryFilter = '';
    state.statusFilter = '';
    els.filterDateFrom.value = '';
    els.filterDateTo.value = '';
    syncDateFilterPlaceholders();
    els.tableSearchInput.value = '';
    els.tableCategoryFilter.value = '';
    els.tableStatusFilter.value = '';
    renderFilterOptions();
    renderKPIs();
    renderTable();
  });

  const triggerSync = async () => {
    try {
      renderDriveStatus('syncing');
      showToast('Menyinkronkan data dengan Google Drive & Sheets...', 'info');
      const res = await api.syncDrive('push');
      state.db = res.db;
      state.driveStatus = res.driveStatus;
      renderAll();
      showToast('Semua data tersinkron ke Google Drive & Google Sheets!', 'success');
    } catch (err) {
      renderDriveStatus('error');
      showToast(err.message, 'error');
    }
  };
  els.headerSyncBtn.addEventListener('click', triggerSync);
  if (els.sidebarSyncBtn) {
    els.sidebarSyncBtn.addEventListener('click', () => {
      els.sidebar?.classList.remove('mobile-open');
      els.mobileBackdrop?.classList.remove('open');
      triggerSync();
    });
  }

  if (els.headerGasBtn) {
    els.headerGasBtn.addEventListener('click', openGasConfigModal);
  }
  if (els.sidebarGasBtn) {
    els.sidebarGasBtn.addEventListener('click', () => {
      els.sidebar?.classList.remove('mobile-open');
      els.mobileBackdrop?.classList.remove('open');
      openGasConfigModal();
    });
  }
  if (els.closeGasModalBtn) {
    els.closeGasModalBtn.addEventListener('click', closeGasConfigModal);
  }
  if (els.cancelGasModalBtn) {
    els.cancelGasModalBtn.addEventListener('click', closeGasConfigModal);
  }
  if (els.copyGasCodeBtn) {
    els.copyGasCodeBtn.addEventListener('click', async () => {
      try {
        const text = els.gasCodePreview?.textContent || '';
        if (!text) return;
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        showToast('Kode Google Script (Code.gs) disalin ke clipboard!', 'success');
      } catch (err) {
        showToast('Gagal menyalin otomatis. Silakan salin manual dari kotak kode.', 'error');
      }
    });
  }
  if (els.downloadGasCodeBtn) {
    els.downloadGasCodeBtn.addEventListener('click', () => {
      const text = els.gasCodePreview?.textContent || '';
      if (!text) return;
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'Code.gs';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      showToast('Mengunduh file Code.gs...', 'success');
    });
  }
  if (els.gasConfigForm) {
    els.gasConfigForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const urlVal = (els.gasWebAppUrlInput?.value || '').trim();
      const btn = els.saveGasConfigBtn;
      if (btn) btn.disabled = true;
      try {
        renderDriveStatus('syncing');
        showToast(urlVal ? 'Menguji & menyinkronkan ke Google Drive & Sheets...' : 'Menyimpan konfigurasi...', 'info');
        const res = await api.saveGasConfig(urlVal, Boolean(urlVal));
        if (res.db) state.db = res.db;
        if (res.driveStatus) state.driveStatus = res.driveStatus;
        renderAll();
        updateGasModalBanner();
        showSuccessPopup(urlVal ? 'Google Script Tersinkron ke Drive & Sheet!' : 'Koneksi Google Script Diputuskan');
      } catch (err) {
        renderDriveStatus('error');
        showToast(err.message || 'Gagal menghubungkan Google Script Web App.', 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  // Profile Modal
  els.openProfileModalBtn.addEventListener('click', openProfileModal);
  els.profileAvatarTrigger.addEventListener('click', openProfileModal);
  els.closeProfileModalBtn.addEventListener('click', closeProfileModal);
  els.cancelProfileModalBtn.addEventListener('click', closeProfileModal);
  bindAvatarFallback(els.sidebarAvatarImg);
  bindAvatarFallback(els.modalAvatarPreview);

  // Mode akses cepat (E-KATALOG, STOK APD & PROMOSI): data profil karyawan tidak bisa dilihat,
  // klik di area profil mana pun memunculkan popup login yang sama dengan Edit / Input Form.
  const sidebarProfileEl = document.getElementById('sidebarProfile');
  if (sidebarProfileEl) {
    sidebarProfileEl.addEventListener('click', (e) => {
      if (state.accessMode !== 'readonly_stok') return;
      e.preventDefault();
      e.stopPropagation();
      openAuthRequiredModal();
    }, true);
  }

  els.profileAvatarFileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    let prepared = null;
    try {
      els.profileUploadHint.textContent = 'Memproses foto profil...';
      prepared = await prepareAvatarImageFile(file);
      // Preview langsung tampil rapi (crop tengah 1:1)
      setAvatarImgSrc(els.modalAvatarPreview, prepared.dataUrl);
      els.modalAvatarPreview.dataset.avatarUrl = prepared.dataUrl;
      els.modalAvatarPreview.dataset.driveUrl = '';
    } catch (err) {
      els.profileUploadHint.textContent = err.message;
      showToast(err.message, 'error');
      e.target.value = '';
      return;
    }
    try {
      els.profileUploadHint.textContent = 'Mengunggah foto ke Google Drive...';
      renderDriveStatus('syncing');
      const res = await api.uploadFile(prepared.file);
      const driveUrl = res.driveUrl && !String(res.driveUrl).startsWith('data:') ? res.driveUrl : '';
      els.modalAvatarPreview.dataset.driveUrl = driveUrl;
      if (res.driveStatus) state.driveStatus = res.driveStatus;
      renderDriveStatus();
      els.profileUploadHint.textContent = 'Foto berhasil diunggah! Klik Simpan Profil.';
      showToast('Foto profil berhasil diunggah ke Drive!', 'success');
    } catch (err) {
      renderDriveStatus();
      els.profileUploadHint.textContent = 'Foto siap disimpan (upload Drive tertunda). Klik Simpan Profil.';
      showToast(`Upload Drive tertunda: ${err.message}`, 'error');
    } finally {
      e.target.value = '';
    }
  });

  els.profileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requireFullAuthPopup()) return;
    els.saveProfileBtn.disabled = true;
    try {
      renderDriveStatus('syncing');
      const currentProfile = state.db?.profile || {};
      const newAvatar = els.modalAvatarPreview.dataset.avatarUrl || '';
      const payload = {
        nama: els.profNama.value.trim(),
        jabatan: els.profJabatan.value.trim(),
        divisi: els.profDivisi.value.trim(),
        email: els.profEmail.value.trim(),
        telepon: els.profTelepon.value.trim(),
        lokasi: els.profLokasi.value.trim(),
        avatarUrl: newAvatar || (isBrokenAvatarUrl(currentProfile.avatarUrl) ? '' : (currentProfile.avatarUrl || '')),
        avatarDriveUrl: newAvatar
          ? (els.modalAvatarPreview.dataset.driveUrl || '')
          : (currentProfile.avatarDriveUrl || ''),
      };
      const res = await api.updateProfile(payload);
      state.db = res.db;
      state.driveStatus = res.driveStatus;
      closeProfileModal();
      renderAll();
      handleAfterFastSaveResponse(res);
      showToast('Profil karyawan disimpan & disinkronkan ke Google Drive!', 'success');
    } catch (err) {
      renderDriveStatus('error');
      showToast(err.message, 'error');
    } finally {
      els.saveProfileBtn.disabled = false;
    }
  });

  // Mutasi Stok Modal
  els.closeMutasiModalBtn.addEventListener('click', () => els.mutasiModal.classList.add('hidden'));
  els.cancelMutasiBtn.addEventListener('click', () => els.mutasiModal.classList.add('hidden'));
  els.mutasiTabMasuk.addEventListener('click', () => setMutasiType('masuk'));
  els.mutasiTabKeluar.addEventListener('click', () => setMutasiType('keluar'));

  els.mutasiForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requireFullAuthPopup()) return;
    const id = els.mutasiRecordId.value;
    const fd = new FormData(els.mutasiForm);
    const payload = { ...Object.fromEntries(fd.entries()), tipe: state.mutasiType };
    const submitMutasiBtn = els.mutasiForm.querySelector('button[type="submit"]');
    if (submitMutasiBtn) submitMutasiBtn.disabled = true;
    try {
      renderDriveStatus('syncing');
      const res = await api.adjustStock(state.mutasiModule, id, payload);
      state.db = res.db;
      state.driveStatus = res.driveStatus;
      els.mutasiModal.classList.add('hidden');
      renderAll();
      handleAfterFastSaveResponse(res);
      showSuccessPopup('Mutasi Stok Berhasil di Kirim');
    } catch (err) {
      renderDriveStatus('error');
      showToast(err.message, 'error');
    } finally {
      if (submitMutasiBtn) submitMutasiBtn.disabled = false;
    }
  });

  // Lihat Data Stok Modal
  els.closeLihatDataStokBtn.addEventListener('click', () => els.lihatDataStokModal.classList.add('hidden'));
  els.lihatTabMasuk.addEventListener('click', () => {
    state.lihatTabType = 'masuk';
    renderLihatDataStokModalBody();
  });
  els.lihatTabKeluar.addEventListener('click', () => {
    state.lihatTabType = 'keluar';
    renderLihatDataStokModalBody();
  });

  // E-Katalog / Content Viewer Modal
  els.closeKatalogViewerBtn.addEventListener('click', closeMediaViewerModal);
  els.katalogViewerModal.addEventListener('click', (e) => {
    if (e.target === els.katalogViewerModal) {
      closeMediaViewerModal();
    }
  });

  window.addEventListener('opr-drive-sync-update', (ev) => {
    const detail = ev?.detail || {};
    if (detail.db) mergeBackgroundFolderMetadata(detail.db);
    if (detail.driveStatus) {
      state.driveStatus = detail.driveStatus;
      renderDriveStatus();
    }
  });
}

let nodeBgPollTimer = null;

function mergeBackgroundFolderMetadata(freshDb) {
  if (!freshDb?.records || !state.db?.records) return;
  for (const mod of Object.keys(freshDb.records)) {
    const curArr = state.db.records[mod];
    const freshArr = freshDb.records[mod];
    if (!Array.isArray(curArr) || !Array.isArray(freshArr)) continue;
    const byId = new Map(freshArr.map((r) => [r?.id, r]));
    for (let i = 0; i < curArr.length; i++) {
      const fr = byId.get(curArr[i]?.id);
      if (!fr) continue;
      if (fr.driveFolderId) curArr[i].driveFolderId = fr.driveFolderId;
      if (fr.driveFolderUrl) curArr[i].driveFolderUrl = fr.driveFolderUrl;
      if (fr._syncedAttachments) curArr[i]._syncedAttachments = fr._syncedAttachments;
    }
  }
  if (freshDb.lastDriveSync) state.db.lastDriveSync = freshDb.lastDriveSync;
}

function scheduleNodeBgDrivePoll() {
  if (nodeBgPollTimer) return;
  let attempts = 0;
  const poll = async () => {
    attempts += 1;
    try {
      const h = typeof api.getDriveStatus === 'function' ? await api.getDriveStatus() : await api.bootstrap();
      if (h?.driveStatus) {
        state.driveStatus = h.driveStatus;
        renderDriveStatus();
        if (h.driveStatus.state !== 'syncing' || attempts >= 90) {
          nodeBgPollTimer = null;
          try {
            const boot = await api.bootstrap();
            if (boot?.db) mergeBackgroundFolderMetadata(boot.db);
            if (boot?.driveStatus) {
              state.driveStatus = boot.driveStatus;
              renderDriveStatus();
            }
          } catch {}
          return;
        }
      }
    } catch {
      if (attempts >= 15) {
        nodeBgPollTimer = null;
        return;
      }
    }
    nodeBgPollTimer = setTimeout(poll, 800);
  };
  nodeBgPollTimer = setTimeout(poll, 800);
}

function handleAfterFastSaveResponse(res) {
  if (res?.driveStatus) {
    state.driveStatus = res.driveStatus;
    renderDriveStatus();
  }
  if (res?.bgSyncTask && typeof api.triggerPhpBackgroundSync === 'function') {
    api
      .triggerPhpBackgroundSync(res.bgSyncTask)
      .then((bgRes) => {
        if (bgRes?.db) mergeBackgroundFolderMetadata(bgRes.db);
        if (bgRes?.driveStatus) {
          const remainingPhp = Number(api._phpBgPending || 0);
          state.driveStatus = remainingPhp > 0
            ? { ...bgRes.driveStatus, state: 'syncing' }
            : bgRes.driveStatus;
          renderDriveStatus();
        }
      })
      .catch(() => {});
  } else if (
    typeof api.isBackend === 'function' &&
    api.isBackend() &&
    !(typeof api.isPhpMode === 'function' && api.isPhpMode()) &&
    res?.driveStatus?.state === 'syncing'
  ) {
    scheduleNodeBgDrivePoll();
  }
}

// =========================================================
// LOGIN GATE & BOOTSTRAP
// =========================================================
const AUTH_SESSION_KEY = 'opr_marketing_auth_v1';
const ACCESS_MODE_SESSION_KEY = 'opr_marketing_access_mode_v1';
let dashboardBound = false;

function openAuthRequiredModal() {
  if (!els.authRequiredModal) {
    showToast('Silahkan Lakukan Login Username dan Pasword Terlebih Dahulu', 'error');
    return;
  }
  els.authRequiredModal.classList.remove('hidden');
}

function closeAuthRequiredModal() {
  if (els.authRequiredModal) {
    els.authRequiredModal.classList.add('hidden');
  }
}

function requireFullAuthPopup() {
  if (state.accessMode !== 'readonly_stok') return true;
  openAuthRequiredModal();
  return false;
}

function performLogoutToLogin() {
  closeAuthRequiredModal();
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  sessionStorage.removeItem(ACCESS_MODE_SESSION_KEY);
  state.accessMode = 'full';
  els.appShell?.classList.remove('id-tukang-only-mode');
  if (els.loginForm) els.loginForm.reset();
  showLoginScreen();
}

function bindQuickButtonTouchHighlight(btn) {
  if (!btn) return;
  btn.addEventListener(
    'touchstart',
    () => {
      btn.classList.add('is-touched');
    },
    { passive: true }
  );
  const clearTouch = () => {
    setTimeout(() => btn.classList.remove('is-touched'), 220);
  };
  btn.addEventListener('touchend', clearTouch, { passive: true });
  btn.addEventListener('touchcancel', clearTouch, { passive: true });
  btn.addEventListener('blur', () => btn.classList.remove('is-touched'));
}

function showLoginScreen() {
  els.appShell.classList.add('hidden');
  els.loginScreen.classList.remove('hidden');
  els.loginPasswordInput.type = 'password';
  els.togglePasswordBtn.innerHTML = ICONS.eye;
  els.togglePasswordBtn.setAttribute('aria-label', 'Tampilkan Password');
  els.loginErrorBox.classList.add('hidden');
  els.loginErrorBox.textContent = '';
}

async function enterDashboard(initialMenu = null, accessModeOverride = null) {
  if (accessModeOverride) {
    state.accessMode = accessModeOverride;
    sessionStorage.setItem(ACCESS_MODE_SESSION_KEY, accessModeOverride);
  }
  if (state.accessMode === 'id_tukang_only') {
    state.activeMenu = 'id_tukang';
  } else if (initialMenu) {
    state.activeMenu = initialMenu;
    localStorage.setItem('opr_active_menu', initialMenu);
  }
  els.loginScreen.classList.add('hidden');
  els.appShell.classList.remove('hidden');

  if (!dashboardBound) {
    renderStaticIcons();
    initSidebarControls();
    bindEvents();
    dashboardBound = true;
  }

  try {
    const data = await api.bootstrap();
    state.db = data.db;
    state.driveStatus = data.driveStatus;
    renderAll();

    if (state.driveStatus?.state === 'syncing') {
      scheduleNodeBgDrivePoll();
    } else if (state.driveStatus?.state === 'idle') {
      setTimeout(async () => {
        try {
          const fresh = await api.bootstrap();
          if (fresh?.db) mergeBackgroundFolderMetadata(fresh.db);
          state.driveStatus = fresh.driveStatus;
          renderDriveStatus();
        } catch {}
      }, 3000);
    }
  } catch (err) {
    showToast(`Gagal memuat data awal: ${err.message}`, 'error');
  }
}

function init() {
  els.togglePasswordBtn.innerHTML = ICONS.eye;
  els.togglePasswordBtn.addEventListener('click', () => {
    const isHidden = els.loginPasswordInput.type === 'password';
    els.loginPasswordInput.type = isHidden ? 'text' : 'password';
    els.togglePasswordBtn.innerHTML = isHidden ? ICONS.eyeOff : ICONS.eye;
    els.togglePasswordBtn.setAttribute('aria-label', isHidden ? 'Sembunyikan Password' : 'Tampilkan Password');
  });

  els.loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    els.loginErrorBox.classList.add('hidden');
    els.loginErrorBox.textContent = '';
    els.loginSubmitBtn.disabled = true;

    try {
      const username = els.loginUsernameInput.value.trim();
      const password = els.loginPasswordInput.value;
      await api.login(username, password);
      sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      els.loginPasswordInput.value = '';
      await enterDashboard(null, 'full');
    } catch (err) {
      els.loginErrorBox.textContent = err.message || 'Username atau Password salah.';
      els.loginErrorBox.classList.remove('hidden');
    } finally {
      els.loginSubmitBtn.disabled = false;
    }
  });

  bindQuickButtonTouchHighlight(els.quickStokBtn);
  bindQuickButtonTouchHighlight(els.quickIdTukangBtn);

  if (els.quickStokBtn) {
    els.quickStokBtn.addEventListener('click', async () => {
      els.loginErrorBox.classList.add('hidden');
      els.loginErrorBox.textContent = '';
      els.quickStokBtn.disabled = true;
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, '1');
        state.editingId = null;
        state.selectedItemNames = [];
        state.categoryFilter = '';
        state.statusFilter = '';
        state.searchQuery = '';
        await enterDashboard('stok_promosi', 'readonly_stok');
      } finally {
        els.quickStokBtn.disabled = false;
      }
    });
  }

  if (els.quickIdTukangBtn) {
    els.quickIdTukangBtn.addEventListener('click', async () => {
      els.loginErrorBox.classList.add('hidden');
      els.loginErrorBox.textContent = '';
      els.quickIdTukangBtn.disabled = true;
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, '1');
        state.editingId = null;
        state.selectedItemNames = [];
        state.categoryFilter = '';
        state.statusFilter = '';
        state.searchQuery = '';
        await enterDashboard('id_tukang', 'id_tukang_only');
      } finally {
        els.quickIdTukangBtn.disabled = false;
      }
    });
  }

  if (els.idTukangBackLoginBtn) {
    els.idTukangBackLoginBtn.addEventListener('click', performLogoutToLogin);
  }
  if (els.logoutBtn) {
    els.logoutBtn.addEventListener('click', performLogoutToLogin);
  }
  if (els.authRequiredCloseBtn) {
    els.authRequiredCloseBtn.addEventListener('click', closeAuthRequiredModal);
  }
  if (els.authRequiredLoginBtn) {
    els.authRequiredLoginBtn.addEventListener('click', performLogoutToLogin);
  }
  if (els.authRequiredModal) {
    els.authRequiredModal.addEventListener('click', (e) => {
      if (e.target === els.authRequiredModal) closeAuthRequiredModal();
    });
  }

  if (sessionStorage.getItem(AUTH_SESSION_KEY) === '1') {
    const savedMode = sessionStorage.getItem(ACCESS_MODE_SESSION_KEY) || 'full';
    state.accessMode = savedMode;
    enterDashboard(savedMode === 'id_tukang_only' ? 'id_tukang' : null, savedMode);
  } else {
    showLoginScreen();
  }
}

init();
