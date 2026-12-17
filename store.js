import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const DRIVE_FOLDER_ID = '1cMvAKbo0Eir9w5fYIdbasdEUvDfCxuKU';
export const DRIVE_FOLDER_URL = `https://drive.google.com/drive/folders/${DRIVE_FOLDER_ID}`;
export const GSHEETS_SPREADSHEET_ID = '13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM';
export const GSHEETS_SPREADSHEET_URL = `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit`;
export const DEFAULT_GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbznPifAUWhyuztNPjBJg77-Nb84B4U53I7qucx20N8ghAbbf3WqG2hVmC22n0ebLoyjJg/exec';

export const MODULES = [
  'stok_promosi',
  'stok_promosi_wavin',
  'stok_promosi_conwood',
  'content_promosi',
  'e_katalog',
  'stok_bahan_aps_tukang',
  'stok_pentaris_promosi',
  'stiker_material',
  'rencana_pameran',
  'sample_proyek',
  'id_tukang',
];

export const ID_TUKANG_SUPERVISORS = {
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

export const STOCK_MODULES = ['stok_promosi', 'stok_promosi_wavin', 'stok_promosi_conwood', 'stok_bahan_aps_tukang', 'stok_pentaris_promosi'];

export const CONTENT_SOSMED_OPTIONS = [
  'Reels Instagram',
  'Feeds Instagram',
  'Reels Facebook',
  'Feeds Facebook',
  'Reels Tiktok',
  'Reels Youtube',
  'Youtube',
];

export const CONTENT_STATUS_OPTIONS = [
  'Belum Edit',
  'Sedang Edit',
  'Revisi Content',
  'Content Selesai Terposting',
];

export const MODULE_META = {
  stok_promosi: {
    label: 'Stok Promosi Agra',
    prefix: 'STK',
    driveCsvName: 'Data_Stok_Promosi.csv',
    driveFolderId: '1ZOJQic_4ipO8E8RtFTop_fbJn4thGRqQ',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1ZOJQic_4ipO8E8RtFTop_fbJn4thGRqQ',
    subfolderField: 'namaItem',
    sheetName: 'Stok Promosi',
    sheetGid: '0',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=0#gid=0`,
  },
  stok_promosi_wavin: {
    label: 'Stok Promosi Wavin',
    prefix: 'WVN',
    driveCsvName: 'Data_Stok_Promosi_Wavin.csv',
    driveFolderId: '1ICkfNS3X7eOup9WY2pGoF1hl8pFWj-z-',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1ICkfNS3X7eOup9WY2pGoF1hl8pFWj-z-',
    subfolderField: 'namaItem',
    sheetName: 'Stok Promosi Wavin',
    sheetGid: '813175984',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=813175984#gid=813175984`,
  },
  stok_promosi_conwood: {
    label: 'Stok Promosi Conwood',
    prefix: 'CNW',
    driveCsvName: 'Data_Stok_Promosi_Conwood.csv',
    driveFolderId: '1pacUpYUFVmrc3rB-lnjR_0nnWNy1pO45',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1pacUpYUFVmrc3rB-lnjR_0nnWNy1pO45',
    subfolderField: 'namaItem',
    sheetName: 'Stok Promosi Conwood',
    sheetGid: '1430505794',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=1430505794#gid=1430505794`,
  },
  content_promosi: {
    label: 'Content Promosi',
    prefix: 'CNT',
    driveCsvName: 'Data_Content_Promosi.csv',
    driveFolderId: '14DpWnTTTnlTe0bWAHOYzRvqf8qARWE48',
    driveFolderUrl: 'https://drive.google.com/drive/folders/14DpWnTTTnlTe0bWAHOYzRvqf8qARWE48',
    subfolderField: 'namaContent',
    sheetName: 'Content Promosi',
    sheetGid: '1150498880',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=1150498880#gid=1150498880`,
  },
  e_katalog: {
    label: 'E-Katalog',
    prefix: 'KAT',
    driveCsvName: 'Data_E_Katalog.csv',
    driveFolderId: '1AnFxtSCokHFWR7pQpStIeu7G94MevdbT',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1AnFxtSCokHFWR7pQpStIeu7G94MevdbT',
    subfolderField: 'namaProduk',
    sheetName: 'E-Katalog',
    sheetGid: '1664971073',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=1664971073#gid=1664971073`,
  },
  stok_bahan_aps_tukang: {
    label: 'Stok APD Tukang',
    prefix: 'APS',
    driveCsvName: 'Data_Stok_Bahan_APS_Tukang.csv',
    driveFolderId: '1xz3qJBjkJz-gxyFsMvf7AIVCspsviKLS',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1xz3qJBjkJz-gxyFsMvf7AIVCspsviKLS',
    subfolderField: 'namaItem',
    sheetName: 'Stok APD Tukang',
    sheetGid: '512330756',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=512330756#gid=512330756`,
  },
  stok_pentaris_promosi: {
    label: 'Stok Pentaris Promosi',
    prefix: 'PNT',
    driveCsvName: 'Data_Stok_Pentaris_Promosi.csv',
    driveFolderId: '',
    driveFolderUrl: DRIVE_FOLDER_URL,
    subfolderField: 'namaItem',
    sheetName: 'Stok Pentaris Promosi',
    sheetGid: '902737220',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=902737220#gid=902737220`,
  },
  stiker_material: {
    label: 'Edit Stiker Material',
    prefix: 'STR',
    driveCsvName: 'Data_Edit_Stiker_Material.csv',
  },
  rencana_pameran: {
    label: 'Rencana Pameran',
    prefix: 'PMR',
    driveCsvName: 'Data_Rencana_Pameran.csv',
  },
  sample_proyek: {
    label: 'Sample Proyek',
    prefix: 'SMP',
    driveCsvName: 'Data_Sample_Proyek.csv',
    driveFolderId: '1THMxbC8HP1FL5JxtD_0IjtyIhfTigFpc',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1THMxbC8HP1FL5JxtD_0IjtyIhfTigFpc',
    subfolderField: 'untukProyek',
    sheetName: 'Data Sample',
    sheetGid: '1766903304',
    sheetUrl: `https://docs.google.com/spreadsheets/d/${GSHEETS_SPREADSHEET_ID}/edit?gid=1766903304#gid=1766903304`,
  },
  id_tukang: {
    label: 'ID/Kartu Nama Tukang',
    prefix: 'IDT',
    driveCsvName: 'Data_ID_Kartu_Nama_Tukang.csv',
    driveFolderId: '1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
    subfolderField: 'namaProyek',
    supervisorFolders: ID_TUKANG_SUPERVISORS,
    sheetName: '',
  },
};

export function makeSampleImageUri(badge, title, subtitle, bg1 = '#1e3a8a', bg2 = '#2563eb') {
  const escXml = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${escXml(bg1)}"/><stop offset="100%" stop-color="${escXml(bg2)}"/></linearGradient></defs><rect width="640" height="400" rx="22" fill="url(#g)"/><circle cx="560" cy="60" r="85" fill="rgba(255,255,255,0.09)"/><rect x="38" y="40" width="210" height="32" rx="16" fill="rgba(255,255,255,0.2)"/><text x="143" y="61" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">${escXml(badge)}</text><text x="38" y="210" font-family="Arial,sans-serif" font-size="27" font-weight="bold" fill="#ffffff">${escXml(title)}</text><text x="38" y="248" font-family="Arial,sans-serif" font-size="16" fill="rgba(255,255,255,0.9)">${escXml(subtitle)}</text><rect x="38" y="325" width="245" height="32" rx="8" fill="rgba(15,23,42,0.34)"/><text x="160" y="346" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#e2e8f0" text-anchor="middle">AGRATRUSS OPR MARKETING</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function nowISO() {
  return new Date().toISOString();
}

export function normalizeSosmedUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^(javascript|data|vbscript):/i.test(s)) return '';
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(s)) return `https://${s}`;
  return '';
}

export function computeStockStatus(sisaStok) {
  if (sisaStok <= 0) return 'Stok Habis';
  if (sisaStok <= 30) return 'Stok Menipis'; // Termasuk 20-30 pcs dan di bawah 20 pcs
  return 'Stok Aman'; // Di atas 30 pcs
}

// Status stok bisa di-override manual (menu Stok Promosi): 'Tanpa Keterangan' => '' (tampil "-")
export function resolveStockStatus(sisaStok, manual) {
  const m = String(manual || '').trim();
  if (m === 'Tanpa Keterangan') return '';
  if (m === 'Stok Menipis' || m === 'Stok Aman' || m === 'Stok Habis') return m;
  return computeStockStatus(sisaStok);
}

export function createInitialDb() {
  const now = nowISO();
  return {
    version: 2,
    driveFolderId: DRIVE_FOLDER_ID,
    gasWebAppUrl: String(process.env.APPS_SCRIPT_URL || DEFAULT_GAS_WEB_APP_URL).trim(),
    lastUpdated: now,
    lastDriveSync: null,
    driveFiles: {},
    profile: {
      nama: 'Ismail',
      jabatan: 'Marketing Promosi',
      divisi: 'Divisi Operasional Marketing',
      email: 'ismail@oprmarketing.id',
      telepon: '0812-8890-4521',
      lokasi: 'Kantor Pusat - Jakarta',
      avatarUrl: '/assets/avatar-default.jpg',
      avatarDriveUrl: '',
      statusOnline: true,
      updatedAt: now,
    },
    records: {
      stok_promosi: [
        {
          id: crypto.randomUUID(),
          kode: 'STK-2026-001',
          tanggal: '2026-11-29',
          namaItem: 'Brosur Lipat 3 Katalog Produk 2026',
          fotoItem: makeSampleImageUri('STOK PROMOSI', 'Brosur Lipat 3 Katalog 2026', 'Art Paper 150gsm • Cetak Full Color', '#1e3a8a', '#2563eb'),
          satuan: 'Pcs',
          stokMasuk: 250,
          stokKeluar: 150,
          sisaStok: 100,
          statusStok: 'Stok Aman',
          vendorMasuk: 'PT Warna Grafika Utama',
          invoiceMasuk: '',
          hargaMasuk: 1250000,
          hargaSatuan: 5000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-25',
              vendorMasuk: 'PT Warna Grafika Utama',
              invoiceMasuk: '',
              jumlah: 250,
              hargaMasuk: 1250000,
              hargaSatuan: 5000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-29',
              namaPenerima: 'Andi Wijaya',
              vendorPenerima: 'Kontraktor Mitra Bekasi',
              buktiKeluar: '',
              kebutuhan: 'Distribusi tim sales wilayah Bekasi',
              jumlah: 150,
              hargaSatuan: 5000,
              hargaTotalKeluar: 750000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STK-2026-002',
          tanggal: '2026-11-28',
          namaItem: 'Roll Up Banner Portable 85x200 cm',
          fotoItem: makeSampleImageUri('STOK PROMOSI', 'Roll Up Banner 85x200 cm', 'Stand Aluminium + Bahan Albatros', '#0f766e', '#14b8a6'),
          satuan: 'Pcs',
          stokMasuk: 45,
          stokKeluar: 20,
          sisaStok: 25,
          statusStok: 'Stok Menipis',
          vendorMasuk: 'Kreasi Outdoor Print',
          invoiceMasuk: '',
          hargaMasuk: 6750000,
          hargaSatuan: 150000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-20',
              vendorMasuk: 'Kreasi Outdoor Print',
              invoiceMasuk: '',
              jumlah: 45,
              hargaMasuk: 6750000,
              hargaSatuan: 150000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-28',
              namaPenerima: 'Ismail',
              vendorPenerima: 'Event Pameran Tangerang',
              buktiKeluar: '',
              kebutuhan: 'Booth pameran & dealer cabang',
              jumlah: 20,
              hargaSatuan: 150000,
              hargaTotalKeluar: 3000000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STK-2026-003',
          tanggal: '2026-11-26',
          namaItem: 'Kaos Polo Event Logo Perusahaan',
          fotoItem: makeSampleImageUri('STOK PROMOSI', 'Kaos Polo Event Logo', 'Cotton Lacoste + Bordir Resmi', '#9a3412', '#ea580c'),
          satuan: 'Pcs',
          stokMasuk: 60,
          stokKeluar: 60,
          sisaStok: 0,
          statusStok: 'Stok Habis',
          vendorMasuk: 'Konveksi Nusantara',
          invoiceMasuk: '',
          hargaMasuk: 5400000,
          hargaSatuan: 90000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-10',
              vendorMasuk: 'Konveksi Nusantara',
              invoiceMasuk: '',
              jumlah: 60,
              hargaMasuk: 5400000,
              hargaSatuan: 90000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-26',
              namaPenerima: 'Rina Kusuma',
              vendorPenerima: 'Distributor Jawa Barat',
              buktiKeluar: '',
              kebutuhan: 'Roadshow Distributor Jawa Barat',
              jumlah: 60,
              hargaSatuan: 90000,
              hargaTotalKeluar: 5400000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STK-2026-004',
          tanggal: '2026-11-24',
          namaItem: 'Spanduk Banner Agen Resmi Agratruss 3x1m',
          fotoItem: makeSampleImageUri('STOK PROMOSI', 'Spanduk Agen Agratruss 3x1m', 'Flexi Outdoor 340gsm • Mata Ayam 4 Sisi', '#1e3a8a', '#3b82f6'),
          satuan: 'Pcs',
          stokMasuk: 50,
          stokKeluar: 15,
          sisaStok: 35,
          statusStok: 'Stok Aman',
          namaPenerima: 'Andi Wijaya',
          vendorMasuk: 'PT Kreasi Digital Print',
          nomorWhatsappVendor: '0812-7740-8812',
          kebutuhan: 'Branding spanduk toko distributor resmi Agratruss',
          invoiceMasuk: '',
          hargaMasuk: 4750000,
          hargaSatuan: 95000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-18',
              namaPenerima: 'Andi Wijaya',
              vendorMasuk: 'PT Kreasi Digital Print',
              nomorWhatsappVendor: '0812-7740-8812',
              kebutuhan: 'Branding spanduk toko distributor resmi Agratruss',
              invoiceMasuk: '',
              jumlah: 50,
              hargaMasuk: 4750000,
              hargaSatuan: 95000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-24',
              namaPenerima: 'Budi Santoso',
              vendorPenerima: 'TB Mitra Bangunan Serpong',
              buktiKeluar: '',
              kebutuhan: 'Pemasangan spanduk toko agen wilayah Tangerang',
              jumlah: 15,
              hargaSatuan: 95000,
              hargaTotalKeluar: 1425000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STK-2026-005',
          tanggal: '2026-11-22',
          namaItem: 'Merchandise Mug & Payung Lipat Logo Agra',
          fotoItem: makeSampleImageUri('STOK PROMOSI', 'Mug & Payung Lipat Agra', 'Souvenir Gathering & Mitra Proyek', '#0f766e', '#0ea5e9'),
          satuan: 'Pcs',
          stokMasuk: 80,
          stokKeluar: 62,
          sisaStok: 18,
          statusStok: 'Stok Menipis',
          namaPenerima: 'Ismail',
          vendorMasuk: 'CV Souvenir Mandiri',
          nomorWhatsappVendor: '0813-9021-3344',
          kebutuhan: 'Merchandise gathering kontraktor & kunjungan toko',
          invoiceMasuk: '',
          hargaMasuk: 3600000,
          hargaSatuan: 45000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-12',
              namaPenerima: 'Ismail',
              vendorMasuk: 'CV Souvenir Mandiri',
              nomorWhatsappVendor: '0813-9021-3344',
              kebutuhan: 'Merchandise gathering kontraktor & kunjungan toko',
              invoiceMasuk: '',
              jumlah: 80,
              hargaMasuk: 3600000,
              hargaSatuan: 45000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-22',
              namaPenerima: 'Rina Kusuma',
              vendorPenerima: 'Gathering Kontraktor Depok',
              buktiKeluar: '',
              kebutuhan: 'Pembagian souvenir acara temu kontraktor',
              jumlah: 62,
              hargaSatuan: 45000,
              hargaTotalKeluar: 2790000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
      ],
      stok_promosi_wavin: [
        {
          id: crypto.randomUUID(),
          kode: 'WVN-2026-001',
          tanggal: '2026-11-29',
          namaItem: 'Display Stand Pipa Wavin Standard & AW',
          fotoItem: makeSampleImageUri('STOK PROMOSI WAVIN', 'Display Stand Pipa Wavin', 'Rak Display Pipa PVC Standard & AW', '#0369a1', '#0ea5e9'),
          satuan: 'Pcs',
          stokMasuk: 100,
          stokKeluar: 30,
          sisaStok: 70,
          statusStok: 'Stok Aman',
          namaPenerima: 'Andi Wijaya',
          vendorMasuk: 'PT Grafika Display Wavin',
          kebutuhan: 'Display rak toko material partner Wavin',
          invoiceMasuk: '',
          hargaMasuk: 7500000,
          hargaSatuan: 75000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-22',
              namaPenerima: 'Andi Wijaya',
              vendorMasuk: 'PT Grafika Display Wavin',
              kebutuhan: 'Display rak toko material partner Wavin',
              invoiceMasuk: '',
              jumlah: 100,
              hargaMasuk: 7500000,
              hargaSatuan: 75000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-29',
              namaPenerima: 'Tim Sales Wavin Area Barat',
              vendorPenerima: 'TB Sinar Makmur Serpong',
              buktiKeluar: '',
              kebutuhan: 'Pemasangan display pipa Wavin di toko mitra',
              jumlah: 30,
              hargaSatuan: 75000,
              hargaTotalKeluar: 2250000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'WVN-2026-002',
          tanggal: '2026-11-28',
          namaItem: 'Brosur & Katalog Teknis Pipa Wavin PPR & PVC',
          fotoItem: makeSampleImageUri('STOK PROMOSI WAVIN', 'Brosur Pipa Wavin PPR & PVC', 'Art Paper 150gsm • Panduan Teknis', '#1e40af', '#3b82f6'),
          satuan: 'Pcs',
          stokMasuk: 120,
          stokKeluar: 95,
          sisaStok: 25,
          statusStok: 'Stok Menipis',
          namaPenerima: 'Ismail',
          vendorMasuk: 'PT Warna Grafika Utama',
          kebutuhan: 'Promosi distributor & kontraktor Wavin',
          invoiceMasuk: '',
          hargaMasuk: 1440000,
          hargaSatuan: 12000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-18',
              namaPenerima: 'Ismail',
              vendorMasuk: 'PT Warna Grafika Utama',
              kebutuhan: 'Promosi distributor & kontraktor Wavin',
              invoiceMasuk: '',
              jumlah: 120,
              hargaMasuk: 1440000,
              hargaSatuan: 12000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-28',
              namaPenerima: 'Rina Kusuma',
              vendorPenerima: 'Kontraktor MEP Nusantara',
              buktiKeluar: '',
              kebutuhan: 'Presentasi proyek pipa air bersih Wavin PPR',
              jumlah: 95,
              hargaSatuan: 12000,
              hargaTotalKeluar: 1140000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'WVN-2026-003',
          tanggal: '2026-11-26',
          namaItem: 'Spanduk Banner Agen Resmi Pipa Wavin 3x1m',
          fotoItem: makeSampleImageUri('STOK PROMOSI WAVIN', 'Spanduk Agen Resmi Wavin', 'Flexi 340gsm • Ukuran 3x1 Meter', '#0f766e', '#14b8a6'),
          satuan: 'Pcs',
          stokMasuk: 40,
          stokKeluar: 40,
          sisaStok: 0,
          statusStok: 'Stok Habis',
          namaPenerima: 'Budi Santoso',
          vendorMasuk: 'Kreasi Outdoor Print',
          kebutuhan: 'Branding spanduk toko bangunan resmi Wavin',
          invoiceMasuk: '',
          hargaMasuk: 3800000,
          hargaSatuan: 95000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-12',
              namaPenerima: 'Budi Santoso',
              vendorMasuk: 'Kreasi Outdoor Print',
              kebutuhan: 'Branding spanduk toko bangunan resmi Wavin',
              invoiceMasuk: '',
              jumlah: 40,
              hargaMasuk: 3800000,
              hargaSatuan: 95000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-26',
              namaPenerima: 'Tim Branding Jabodetabek',
              vendorPenerima: 'Jaringan Toko Mitra Wavin',
              buktiKeluar: '',
              kebutuhan: 'Pemasangan spanduk toko distributor Q4',
              jumlah: 40,
              hargaSatuan: 95000,
              hargaTotalKeluar: 3800000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'WVN-2026-004',
          tanggal: '2026-11-24',
          namaItem: 'Papan Nama Toko Bahan Bangunan Wavin 120x60cm',
          fotoItem: makeSampleImageUri('STOK PROMOSI WAVIN', 'Papan Nama Toko Wavin', 'Plat Galvanis + Cutting Sticker', '#1d4ed8', '#38bdf8'),
          satuan: 'Pcs',
          stokMasuk: 45,
          stokKeluar: 10,
          sisaStok: 35,
          statusStok: 'Stok Aman',
          namaPenerima: 'Andi Wijaya',
          vendorMasuk: 'PT Sinar Reklame Jakarta',
          nomorWhatsappVendor: '0812-6655-4410',
          kebutuhan: 'Branding papan nama toko distributor pipa Wavin',
          invoiceMasuk: '',
          hargaMasuk: 6750000,
          hargaSatuan: 150000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-16',
              namaPenerima: 'Andi Wijaya',
              vendorMasuk: 'PT Sinar Reklame Jakarta',
              nomorWhatsappVendor: '0812-6655-4410',
              kebutuhan: 'Branding papan nama toko distributor pipa Wavin',
              invoiceMasuk: '',
              jumlah: 45,
              hargaMasuk: 6750000,
              hargaSatuan: 150000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-24',
              namaPenerima: 'Budi Santoso',
              vendorPenerima: 'TB Sumber Rejeki Bekasi',
              buktiKeluar: '',
              kebutuhan: 'Pemasangan papan nama agen resmi Wavin',
              jumlah: 10,
              hargaSatuan: 150000,
              hargaTotalKeluar: 1500000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'WVN-2026-005',
          tanggal: '2026-11-22',
          namaItem: 'Kaos Teknisi & Tukang Pipa Wavin Official',
          fotoItem: makeSampleImageUri('STOK PROMOSI WAVIN', 'Kaos Teknisi Pipa Wavin', 'Cotton Combed 24s • Sablon Plastisol', '#0369a1', '#0284c7'),
          satuan: 'Pcs',
          stokMasuk: 100,
          stokKeluar: 80,
          sisaStok: 20,
          statusStok: 'Stok Menipis',
          namaPenerima: 'Ismail',
          vendorMasuk: 'Konveksi Karya Mandiri',
          nomorWhatsappVendor: '0815-8820-9911',
          kebutuhan: 'Seragam pelatihan aplikator & plumbing Wavin',
          invoiceMasuk: '',
          hargaMasuk: 5500000,
          hargaSatuan: 55000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-10',
              namaPenerima: 'Ismail',
              vendorMasuk: 'Konveksi Karya Mandiri',
              nomorWhatsappVendor: '0815-8820-9911',
              kebutuhan: 'Seragam pelatihan aplikator & plumbing Wavin',
              invoiceMasuk: '',
              jumlah: 100,
              hargaMasuk: 5500000,
              hargaSatuan: 55000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-22',
              namaPenerima: 'Rina Kusuma',
              vendorPenerima: 'Komunitas Plumbing Tangerang',
              buktiKeluar: '',
              kebutuhan: 'Pelatihan instalasi pipa PPR Wavin',
              jumlah: 80,
              hargaSatuan: 55000,
              hargaTotalKeluar: 4400000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
      ],
      stok_promosi_conwood: [
        {
          id: crypto.randomUUID(),
          kode: 'CNW-2026-001',
          tanggal: '2026-11-29',
          namaItem: 'Sample Board Panel Dinding Conwood Decorative',
          fotoItem: makeSampleImageUri('STOK PROMOSI CONWOOD', 'Sample Board Conwood Panel', 'Display Box Woodgrain & Decorative', '#78350f', '#d97706'),
          satuan: 'Pcs',
          stokMasuk: 90,
          stokKeluar: 35,
          sisaStok: 55,
          statusStok: 'Stok Aman',
          namaPenerima: 'Andi Wijaya',
          vendorMasuk: 'CV Kreasi Display Interior',
          kebutuhan: 'Sample display arsitek & kontraktor Conwood',
          invoiceMasuk: '',
          hargaMasuk: 7650000,
          hargaSatuan: 85000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-21',
              namaPenerima: 'Andi Wijaya',
              vendorMasuk: 'CV Kreasi Display Interior',
              kebutuhan: 'Sample display arsitek & kontraktor Conwood',
              invoiceMasuk: '',
              jumlah: 90,
              hargaMasuk: 7650000,
              hargaSatuan: 85000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-29',
              namaPenerima: 'Arif Rahman',
              vendorPenerima: 'Studio Arsitektur Urban BSD',
              buktiKeluar: '',
              kebutuhan: 'Sample material fasad & plafon proyek perumahan',
              jumlah: 35,
              hargaSatuan: 85000,
              hargaTotalKeluar: 2975000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNW-2026-002',
          tanggal: '2026-11-28',
          namaItem: 'Brosur Inspirasi Fasad & Deck Conwood 2026',
          fotoItem: makeSampleImageUri('STOK PROMOSI CONWOOD', 'Brosur Fasad & Deck Conwood', 'Art Carton 210gsm • Full Color', '#9a3412', '#ea580c'),
          satuan: 'Pcs',
          stokMasuk: 80,
          stokKeluar: 55,
          sisaStok: 25,
          statusStok: 'Stok Menipis',
          namaPenerima: 'Ismail',
          vendorMasuk: 'PT Warna Grafika Utama',
          kebutuhan: 'Pameran properti & katalog showroom Conwood',
          invoiceMasuk: '',
          hargaMasuk: 1200000,
          hargaSatuan: 15000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-19',
              namaPenerima: 'Ismail',
              vendorMasuk: 'PT Warna Grafika Utama',
              kebutuhan: 'Pameran properti & katalog showroom Conwood',
              invoiceMasuk: '',
              jumlah: 80,
              hargaMasuk: 1200000,
              hargaSatuan: 15000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-28',
              namaPenerima: 'Ismail',
              vendorPenerima: 'Event Pameran Tangerang',
              buktiKeluar: '',
              kebutuhan: 'Pembagian brosur booth pameran properti',
              jumlah: 55,
              hargaSatuan: 15000,
              hargaTotalKeluar: 825000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNW-2026-003',
          tanggal: '2026-11-26',
          namaItem: 'X-Banner Promosi Plafon & Lisplank Conwood',
          fotoItem: makeSampleImageUri('STOK PROMOSI CONWOOD', 'X-Banner Conwood 60x160', 'Rangka Aluminium + Albatros Matte', '#15803d', '#22c55e'),
          satuan: 'Pcs',
          stokMasuk: 30,
          stokKeluar: 30,
          sisaStok: 0,
          statusStok: 'Stok Habis',
          namaPenerima: 'Rina Kusuma',
          vendorMasuk: 'Kreasi Outdoor Print',
          kebutuhan: 'Display stand event roadshow Conwood',
          invoiceMasuk: '',
          hargaMasuk: 3300000,
          hargaSatuan: 110000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-11',
              namaPenerima: 'Rina Kusuma',
              vendorMasuk: 'Kreasi Outdoor Print',
              kebutuhan: 'Display stand event roadshow Conwood',
              invoiceMasuk: '',
              jumlah: 30,
              hargaMasuk: 3300000,
              hargaSatuan: 110000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-26',
              namaPenerima: 'Tim Sales Conwood',
              vendorPenerima: 'Dealer Bahan Bangunan Bekasi',
              buktiKeluar: '',
              kebutuhan: 'Open booth & display produk Conwood dealer',
              jumlah: 30,
              hargaSatuan: 110000,
              hargaTotalKeluar: 3300000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNW-2026-004',
          tanggal: '2026-11-24',
          namaItem: 'Box Sample Kit Conwood Deck & Siding Arsitek',
          fotoItem: makeSampleImageUri('STOK PROMOSI CONWOOD', 'Box Sample Kit Conwood', 'Hardcase Eksklusif + 8 Potongan Profil', '#78350f', '#b45309'),
          satuan: 'Pcs',
          stokMasuk: 60,
          stokKeluar: 20,
          sisaStok: 40,
          statusStok: 'Stok Aman',
          namaPenerima: 'Andi Wijaya',
          vendorMasuk: 'CV Display Karya Nusantara',
          nomorWhatsappVendor: '0811-2345-6780',
          kebutuhan: 'Presentasi konsultan arsitek & developer perumahan',
          invoiceMasuk: '',
          hargaMasuk: 5700000,
          hargaSatuan: 95000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-15',
              namaPenerima: 'Andi Wijaya',
              vendorMasuk: 'CV Display Karya Nusantara',
              nomorWhatsappVendor: '0811-2345-6780',
              kebutuhan: 'Presentasi konsultan arsitek & developer perumahan',
              invoiceMasuk: '',
              jumlah: 60,
              hargaMasuk: 5700000,
              hargaSatuan: 95000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-24',
              namaPenerima: 'Arif Rahman',
              vendorPenerima: 'Developer Summarecon Serpong',
              buktiKeluar: '',
              kebutuhan: 'Sample approval material fasad proyek cluster baru',
              jumlah: 20,
              hargaSatuan: 95000,
              hargaTotalKeluar: 1900000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNW-2026-005',
          tanggal: '2026-11-22',
          namaItem: 'Kartu Warna & Finishing Cat Conwood Palette',
          fotoItem: makeSampleImageUri('STOK PROMOSI CONWOOD', 'Color Palette Conwood', 'Katalog Finishing Serat Kayu Natural', '#9a3412', '#f97316'),
          satuan: 'Pcs',
          stokMasuk: 75,
          stokKeluar: 55,
          sisaStok: 20,
          statusStok: 'Stok Menipis',
          namaPenerima: 'Ismail',
          vendorMasuk: 'PT Warna Grafika Utama',
          nomorWhatsappVendor: '0812-3409-5521',
          kebutuhan: 'Panduan pilihan warna finishing tukang & arsitek',
          invoiceMasuk: '',
          hargaMasuk: 1875000,
          hargaSatuan: 25000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-09',
              namaPenerima: 'Ismail',
              vendorMasuk: 'PT Warna Grafika Utama',
              nomorWhatsappVendor: '0812-3409-5521',
              kebutuhan: 'Panduan pilihan warna finishing tukang & arsitek',
              invoiceMasuk: '',
              jumlah: 75,
              hargaMasuk: 1875000,
              hargaSatuan: 25000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-22',
              namaPenerima: 'Rina Kusuma',
              vendorPenerima: 'Showroom Material Jakarta Selatan',
              buktiKeluar: '',
              kebutuhan: 'Distribusi panduan warna cat & coating Conwood',
              jumlah: 55,
              hargaSatuan: 25000,
              hargaTotalKeluar: 1375000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
      ],
      stok_bahan_aps_tukang: [
        {
          id: crypto.randomUUID(),
          kode: 'APS-2026-001',
          tanggal: '2026-11-29',
          namaItem: 'Rompi Safety & Kaos APD Tukang',
          fotoItem: makeSampleImageUri('STOK APD TUKANG', 'Rompi Safety & Kaos APD', 'High-Visibility Reflektor Lapangan', '#b45309', '#f59e0b'),
          satuan: 'Pcs',
          stokMasuk: 120,
          stokKeluar: 40,
          sisaStok: 80,
          statusStok: 'Stok Aman',
          vendorMasuk: 'CV Mitra Apparel',
          invoiceMasuk: '',
          hargaMasuk: 7200000,
          hargaSatuan: 60000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-18',
              vendorMasuk: 'CV Mitra Apparel',
              invoiceMasuk: '',
              jumlah: 120,
              hargaMasuk: 7200000,
              hargaSatuan: 60000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-29',
              namaPenerima: 'Pak Hendra (Mandor)',
              vendorPenerima: 'Tim Aplikator APD BSD',
              buktiKeluar: '',
              kebutuhan: 'Perlengkapan tukang proyek perumahan BSD',
              jumlah: 40,
              hargaSatuan: 60000,
              hargaTotalKeluar: 2400000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'APS-2026-002',
          tanggal: '2026-11-28',
          namaItem: 'Meteran & Topi Lapangan APD Tukang',
          fotoItem: makeSampleImageUri('STOK APD TUKANG', 'Meteran & Topi Lapangan', 'Meteran Baja 5m + Topi Proyek', '#1d4ed8', '#38bdf8'),
          satuan: 'Pcs',
          stokMasuk: 50,
          stokKeluar: 25,
          sisaStok: 25,
          statusStok: 'Stok Menipis',
          vendorMasuk: 'Percetakan & Souvenir Jaya',
          invoiceMasuk: '',
          hargaMasuk: 1750000,
          hargaSatuan: 35000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-20',
              vendorMasuk: 'Percetakan & Souvenir Jaya',
              invoiceMasuk: '',
              jumlah: 50,
              hargaMasuk: 1750000,
              hargaSatuan: 35000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-28',
              namaPenerima: 'Tim Aplikator Depok',
              vendorPenerima: 'Mandor Agus',
              buktiKeluar: '',
              kebutuhan: 'Pembagian topi & meteran proyek Depok',
              jumlah: 25,
              hargaSatuan: 35000,
              hargaTotalKeluar: 875000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'APS-2026-003',
          tanggal: '2026-11-27',
          namaItem: 'Helm Proyek SNI & Sarung Tangan APD Tukang',
          fotoItem: makeSampleImageUri('STOK APD TUKANG', 'Helm SNI & Sarung Tangan', 'Helm Safety SNI + Sarung Tangan Karet', '#15803d', '#22c55e'),
          satuan: 'Pcs',
          stokMasuk: 80,
          stokKeluar: 30,
          sisaStok: 50,
          statusStok: 'Stok Aman',
          vendorMasuk: 'CV Safetyindo Utama',
          invoiceMasuk: '',
          hargaMasuk: 6000000,
          hargaSatuan: 75000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-15',
              vendorMasuk: 'CV Safetyindo Utama',
              invoiceMasuk: '',
              jumlah: 80,
              hargaMasuk: 6000000,
              hargaSatuan: 75000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-27',
              namaPenerima: 'Mandor Supriyadi',
              vendorPenerima: 'Kontraktor Bangun Jaya',
              buktiKeluar: '',
              kebutuhan: 'APD tukang pemasangan rangka proyek Cikarang',
              jumlah: 30,
              hargaSatuan: 75000,
              hargaTotalKeluar: 2250000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'APS-2026-004',
          tanggal: '2026-11-25',
          namaItem: 'Sepatu Boot Safety Proyek PVC Anti Slip',
          fotoItem: makeSampleImageUri('STOK APD TUKANG', 'Sepatu Boot Safety Proyek', 'PVC Anti Slip + Pelindung Ujung Kaki', '#9a3412', '#ea580c'),
          satuan: 'Pcs',
          stokMasuk: 40,
          stokKeluar: 15,
          sisaStok: 25,
          statusStok: 'Stok Menipis',
          namaPenerima: 'Andi Wijaya',
          vendorMasuk: 'PT Safety Prima Mandiri',
          nomorWhatsappVendor: '0813-4567-8912',
          kebutuhan: 'Perlindungan kaki tim lapangan area basah & proyek',
          invoiceMasuk: '',
          hargaMasuk: 4800000,
          hargaSatuan: 120000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-16',
              namaPenerima: 'Andi Wijaya',
              vendorMasuk: 'PT Safety Prima Mandiri',
              nomorWhatsappVendor: '0813-4567-8912',
              kebutuhan: 'Perlindungan kaki tim lapangan area basah & proyek',
              invoiceMasuk: '',
              jumlah: 40,
              hargaMasuk: 4800000,
              hargaSatuan: 120000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-25',
              namaPenerima: 'Pak Joko (Mandor)',
              vendorPenerima: 'Kontraktor Karya Mandiri',
              buktiKeluar: '',
              kebutuhan: 'Pembagian sepatu boot tukang proyek Sentul',
              jumlah: 15,
              hargaSatuan: 120000,
              hargaTotalKeluar: 1800000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'APS-2026-005',
          tanggal: '2026-11-23',
          namaItem: 'Kacamata Safety Proyek & Sabuk Kerja Tukang',
          fotoItem: makeSampleImageUri('STOK APD TUKANG', 'Kacamata & Sabuk Safety', 'Polycarbonate Anti Gores + Tool Belt', '#0f766e', '#14b8a6'),
          satuan: 'Pcs',
          stokMasuk: 90,
          stokKeluar: 30,
          sisaStok: 60,
          statusStok: 'Stok Aman',
          namaPenerima: 'Ismail',
          vendorMasuk: 'CV Alat Proyek Sentosa',
          nomorWhatsappVendor: '0812-9988-7766',
          kebutuhan: 'APD pemotongan baja ringan & pemasangan atap',
          invoiceMasuk: '',
          hargaMasuk: 3600000,
          hargaSatuan: 40000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-14',
              namaPenerima: 'Ismail',
              vendorMasuk: 'CV Alat Proyek Sentosa',
              nomorWhatsappVendor: '0812-9988-7766',
              kebutuhan: 'APD pemotongan baja ringan & pemasangan atap',
              invoiceMasuk: '',
              jumlah: 90,
              hargaMasuk: 3600000,
              hargaSatuan: 40000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-23',
              namaPenerima: 'Pak Eko (Supervisor)',
              vendorPenerima: 'Tim Aplikator Agratruss Bekasi',
              buktiKeluar: '',
              kebutuhan: 'APD harian tim pemasangan rangka cluster',
              jumlah: 30,
              hargaSatuan: 40000,
              hargaTotalKeluar: 1200000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
      ],
      stok_pentaris_promosi: [
        {
          id: crypto.randomUUID(),
          kode: 'PNT-2026-001',
          tanggal: '2026-12-01',
          namaItem: 'Booth Portable Event Promosi Lipat',
          fotoItem: makeSampleImageUri('PENTARIS PROMOSI', 'Booth Portable Lipat', 'Rangka Aluminium + Meja Display', '#1e3a8a', '#2563eb'),
          satuan: 'Unit',
          stokMasuk: 12,
          stokKeluar: 4,
          sisaStok: 8,
          statusStok: 'Stok Aman',
          vendorMasuk: 'CV Booth Display Nusantara',
          invoiceMasuk: '',
          hargaMasuk: 14400000,
          hargaSatuan: 1200000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-20',
              vendorMasuk: 'CV Booth Display Nusantara',
              invoiceMasuk: '',
              jumlah: 12,
              hargaMasuk: 14400000,
              hargaSatuan: 1200000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-12-01',
              namaPenerima: 'Rizky Pratama',
              vendorPenerima: 'Tim Event Roadshow BSD',
              buktiKeluar: '',
              kebutuhan: 'Open booth pameran perumahan BSD',
              jumlah: 4,
              hargaSatuan: 1200000,
              hargaTotalKeluar: 4800000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PNT-2026-002',
          tanggal: '2026-11-30',
          namaItem: 'Tenda Sarnafil Promosi 3x3 Meter',
          fotoItem: makeSampleImageUri('PENTARIS PROMOSI', 'Tenda Sarnafil 3x3m', 'Atap Tarpaulin + Branding Logo', '#0369a1', '#0ea5e9'),
          satuan: 'Unit',
          stokMasuk: 6,
          stokKeluar: 4,
          sisaStok: 2,
          statusStok: 'Stok Menipis',
          vendorMasuk: 'PT Tenda Expo Indonesia',
          invoiceMasuk: '',
          hargaMasuk: 21000000,
          hargaSatuan: 3500000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-18',
              vendorMasuk: 'PT Tenda Expo Indonesia',
              invoiceMasuk: '',
              jumlah: 6,
              hargaMasuk: 21000000,
              hargaSatuan: 3500000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-30',
              namaPenerima: 'Siti Nurhaliza',
              vendorPenerima: 'Cabang Bekasi & Tangerang',
              buktiKeluar: '',
              kebutuhan: 'Open table gathering kontraktor area Jabodetabek',
              jumlah: 4,
              hargaSatuan: 3500000,
              hargaTotalKeluar: 14000000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PNT-2026-003',
          tanggal: '2026-11-28',
          namaItem: 'Standing Tripod Banner & Tiang Bendera',
          fotoItem: makeSampleImageUri('PENTARIS PROMOSI', 'Tripod Banner Promosi', 'Besi Hollow Hitam Double Sided', '#0f766e', '#14b8a6'),
          satuan: 'Set',
          stokMasuk: 30,
          stokKeluar: 10,
          sisaStok: 20,
          statusStok: 'Stok Aman',
          vendorMasuk: 'UD Display Stand Mandiri',
          invoiceMasuk: '',
          hargaMasuk: 6000000,
          hargaSatuan: 200000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-15',
              vendorMasuk: 'UD Display Stand Mandiri',
              invoiceMasuk: '',
              jumlah: 30,
              hargaMasuk: 6000000,
              hargaSatuan: 200000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-28',
              namaPenerima: 'Budi Santoso',
              vendorPenerima: 'Toko Bangunan Mitra Bogor',
              buktiKeluar: '',
              kebutuhan: 'Display promo depan toko mitra Bogor',
              jumlah: 10,
              hargaSatuan: 200000,
              hargaTotalKeluar: 2000000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PNT-2026-004',
          tanggal: '2026-11-26',
          namaItem: 'Kotak Display Sample Material Akrilik',
          fotoItem: makeSampleImageUri('PENTARIS PROMOSI', 'Kotak Display Akrilik', 'Rak Sampel Profil + Handle Carry', '#4c1d95', '#8b5cf6'),
          satuan: 'Unit',
          stokMasuk: 25,
          stokKeluar: 5,
          sisaStok: 20,
          statusStok: 'Stok Aman',
          vendorMasuk: 'CV Akrilik Kreasi Mandiri',
          invoiceMasuk: '',
          hargaMasuk: 8750000,
          hargaSatuan: 350000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-14',
              vendorMasuk: 'CV Akrilik Kreasi Mandiri',
              invoiceMasuk: '',
              jumlah: 25,
              hargaMasuk: 8750000,
              hargaSatuan: 350000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-26',
              namaPenerima: 'Tim Sales Project',
              vendorPenerima: 'Kantor Marketing Pusat',
              buktiKeluar: '',
              kebutuhan: 'Presentasi produk ke developer & arsitek',
              jumlah: 5,
              hargaSatuan: 350000,
              hargaTotalKeluar: 1750000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PNT-2026-005',
          tanggal: '2026-11-24',
          namaItem: 'Portable Sound System & Mic Wireless Promosi',
          fotoItem: makeSampleImageUri('PENTARIS PROMOSI', 'Sound System Portable', 'Speaker 12 Inch + 2 Mic Wireless', '#1d4ed8', '#38bdf8'),
          satuan: 'Unit',
          stokMasuk: 8,
          stokKeluar: 2,
          sisaStok: 6,
          statusStok: 'Stok Aman',
          vendorMasuk: 'Toko Audio Pro Glodok',
          invoiceMasuk: '',
          hargaMasuk: 12000000,
          hargaSatuan: 1500000,
          driveFolderId: '',
          driveFolderUrl: '',
          mutasiLog: [
            {
              id: crypto.randomUUID(),
              tipe: 'masuk',
              tanggal: '2026-11-12',
              vendorMasuk: 'Toko Audio Pro Glodok',
              invoiceMasuk: '',
              jumlah: 8,
              hargaMasuk: 12000000,
              hargaSatuan: 1500000,
              createdAt: now,
            },
            {
              id: crypto.randomUUID(),
              tipe: 'keluar',
              tanggal: '2026-11-24',
              namaPenerima: 'Andi Wijaya',
              vendorPenerima: 'Event Pameran Material Expo',
              buktiKeluar: '',
              kebutuhan: 'Peralatan MC & demo produk di area pameran',
              jumlah: 2,
              hargaSatuan: 1500000,
              hargaTotalKeluar: 3000000,
              createdAt: now,
            },
          ],
          updatedAt: now,
        },
      ],
      content_promosi: [
        {
          id: crypto.randomUUID(),
          kode: 'CNT-2026-001',
          tanggal: '2026-11-29',
          tglTargetPosting: '2026-12-03',
          kegiatanLainnya: 'Kampanye Promo Akhir Tahun',
          namaContent: 'Video Edukasi Keunggulan Baja Ringan C75.70',
          namaProyek: 'Proyek Perumahan Agratruss BSD',
          sosialMedia: 'Reels Instagram',
          linkSosmed: 'https://www.instagram.com/reels/agratruss-c7570-bsd/',
          statusContent: 'Sedang Edit',
          linkAsset: makeSampleImageUri('REELS INSTAGRAM', 'Video Edukasi Baja Ringan', 'Keunggulan GA C75.70 SNI • Proyek BSD', '#4c1d95', '#8b5cf6'),
          mimeType: 'image/svg+xml',
          fileName: 'Preview_Video_Edukasi_C75_70.svg',
          driveUrl: '',
          driveFolderId: '',
          driveFolderUrl: '',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNT-2026-002',
          tanggal: '2026-11-28',
          tglTargetPosting: '2026-12-05',
          kegiatanLainnya: 'Roadshow Distributor Jabodetabek',
          namaContent: 'Carousel Promo Paket Proyek Akhir Tahun',
          namaProyek: 'Paket Bundling Material 2026',
          sosialMedia: 'Feeds Instagram',
          linkSosmed: 'https://www.instagram.com/p/agratruss-promo-2026/',
          statusContent: 'Belum Edit',
          linkAsset: makeSampleImageUri('FEEDS INSTAGRAM', 'Carousel Promo Akhir Tahun', 'Paket Bundling Material Proyek 2026', '#be185d', '#ec4899'),
          mimeType: 'image/svg+xml',
          fileName: 'Preview_Carousel_Promo_2026.svg',
          driveUrl: '',
          driveFolderId: '',
          driveFolderUrl: '',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNT-2026-003',
          tanggal: '2026-11-25',
          tglTargetPosting: '2026-11-27',
          kegiatanLainnya: 'Testimoni Mitra Lapangan',
          namaContent: 'Testimoni Kontraktor Mitra Proyek BSD',
          namaProyek: 'Proyek Cluster Emerald BSD',
          sosialMedia: 'Youtube',
          linkSosmed: 'https://www.youtube.com/@agratrussofficial',
          statusContent: 'Content Selesai Terposting',
          linkAsset: makeSampleImageUri('YOUTUBE VIDEO', 'Testimoni Kontraktor BSD', 'Proyek Cluster Emerald • Terposting', '#991b1b', '#ef4444'),
          mimeType: 'image/svg+xml',
          fileName: 'Preview_Testimoni_Cluster_BSD.svg',
          driveUrl: '',
          driveFolderId: '',
          driveFolderUrl: '',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNT-2026-004',
          tanggal: '2026-11-23',
          tglTargetPosting: '2026-12-08',
          kegiatanLainnya: 'Kunjungan Toko Mitra Tangerang',
          namaContent: 'Tips Memilih Ketebalan Rangka Baja Ringan SNI',
          namaProyek: 'Cluster Green Lake Tangerang',
          sosialMedia: 'Reels Tiktok',
          linkSosmed: 'https://www.tiktok.com/@agratrussofficial/video/7440123456789012345',
          statusContent: 'Revisi Content',
          linkAsset: makeSampleImageUri('REELS TIKTOK', 'Tips Memilih Baja Ringan SNI', 'Edukasi Ketebalan BMT & AZ100 • Tangerang', '#0f172a', '#334155'),
          mimeType: 'image/svg+xml',
          fileName: 'Preview_Tips_Baja_Ringan_Tiktok.svg',
          driveUrl: '',
          driveFolderId: '',
          driveFolderUrl: '',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'CNT-2026-005',
          tanggal: '2026-11-21',
          tglTargetPosting: '2026-12-10',
          kegiatanLainnya: 'Dokumentasi Pemasangan Proyek',
          namaContent: 'Highlight Instalasi Pipa Wavin & Atap Proyek Cibubur',
          namaProyek: 'Perumahan Citra Indah Cibubur',
          sosialMedia: 'Reels Facebook',
          linkSosmed: 'https://www.facebook.com/reel/1029384756102938',
          statusContent: 'Content Selesai Terposting',
          linkAsset: makeSampleImageUri('REELS FACEBOOK', 'Instalasi Pipa Wavin & Atap', 'Proyek Perumahan Citra Indah Cibubur', '#1d4ed8', '#3b82f6'),
          mimeType: 'image/svg+xml',
          fileName: 'Preview_Instalasi_Cibubur_FB.svg',
          driveUrl: '',
          driveFolderId: '',
          driveFolderUrl: '',
          updatedAt: now,
        },
      ],
      e_katalog: [
        {
          id: crypto.randomUUID(),
          kode: 'KAT-2026-001',
          tanggal: '2026-11-29',
          namaProduk: 'E-Katalog Baja Ringan Agratruss GA C75.70 & Reng R30.45',
          kategori: 'Material Konstruksi',
          spesifikasi: 'Tebal 0.70mm TCT, Panjang 6m, Lapisan Galvalum AZ100 SNI',
          harga: 'Rp 118.000 / batang',
          status: 'Unggulan',
          linkFile: makeSampleImageUri('E-KATALOG 2026', 'Baja Ringan GA C75.70', 'Tebal 0.70mm TCT • AZ100 SNI • Panjang 6m', '#172d6e', '#1d4ed8'),
          fileName: 'Katalog_Agratruss_C75_2026.svg',
          driveFolderId: '',
          driveFolderUrl: '',
          pic: 'Ismail',
          catatan: 'E-Katalog edisi Q4 2026 siap dibagikan tim sales ke dealer & kontraktor.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'KAT-2026-002',
          tanggal: '2026-11-27',
          namaProduk: 'E-Katalog Paket Bundling Atap & Rangka Proyek 2027',
          kategori: 'Paket Promo',
          spesifikasi: 'Paket lengkap 12 varian profil + aksesoris baut & bracket',
          harga: 'Mulai Rp 145.000 / m²',
          status: 'Aktif',
          linkFile: makeSampleImageUri('E-KATALOG 2027', 'Paket Bundling Atap', '12 Varian Profil + Aksesoris Lengkap', '#0369a1', '#0ea5e9'),
          fileName: 'Katalog_Bundling_Atap_2027.svg',
          driveFolderId: '',
          driveFolderUrl: '',
          pic: 'Ismail',
          catatan: 'Tersedia rincian spesifikasi teknis untuk presentasi developer.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'KAT-2026-003',
          tanggal: '2026-11-25',
          namaProduk: 'E-Katalog Pricelist Baut Roofing, Kanal C & Hollow Plafon',
          kategori: 'Pricelist',
          spesifikasi: 'Daftar harga grosir & retail komponen rangka atap + aksesoris SNI',
          harga: 'Mulai Rp 32.000 / box',
          status: 'Aktif',
          linkFile: makeSampleImageUri('PRICELIST 2026', 'Baut Roofing & Kanal C', 'Daftar Harga Grosir Aksesoris Rangka SNI', '#334155', '#64748b'),
          fileName: 'Katalog_Pricelist_Aksesoris_2026.svg',
          driveFolderId: '',
          driveFolderUrl: '',
          pic: 'Ismail',
          catatan: 'Referensi cepat tim marketing & dealer wilayah Jabodetabek.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'KAT-2026-004',
          tanggal: '2026-11-23',
          namaProduk: 'E-Katalog Pipa Wavin Standard, AW, D & PPR Sistem Air',
          kategori: 'Material Konstruksi',
          spesifikasi: 'Pipa & Fitting lengkap ukuran 1/2" hingga 8" tahan tekanan tinggi',
          harga: 'Mulai Rp 48.000 / batang',
          status: 'Unggulan',
          linkFile: makeSampleImageUri('E-KATALOG WAVIN', 'Pipa Wavin AW, D & PPR', 'Panduan Ukuran & Tekanan Sistem Plumbing', '#0369a1', '#0284c7'),
          fileName: 'Katalog_Pipa_Wavin_2026.svg',
          driveFolderId: '',
          driveFolderUrl: '',
          pic: 'Ismail',
          catatan: 'Panduan spesifikasi pipa Wavin untuk proyek residensial dan komersial.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'KAT-2026-005',
          tanggal: '2026-11-20',
          namaProduk: 'E-Katalog Panel Dinding, Plafon & Lisplank Conwood Decorative',
          kategori: 'Brosur Produk',
          spesifikasi: 'Material semen fiber motif kayu alami anti rayap & tahan cuaca',
          harga: 'Mulai Rp 92.000 / lembar',
          status: 'Aktif',
          linkFile: makeSampleImageUri('E-KATALOG CONWOOD', 'Panel Dinding & Lisplank', 'Semen Fiber Motif Kayu Anti Rayap & Cuaca', '#78350f', '#d97706'),
          fileName: 'Katalog_Panel_Conwood_2026.svg',
          driveFolderId: '',
          driveFolderUrl: '',
          pic: 'Ismail',
          catatan: 'Brosur lengkap dimensi dan inspirasi aplikasi fasad Conwood.',
          updatedAt: now,
        },
      ],
      stiker_material: [
        {
          id: crypto.randomUUID(),
          kode: 'STR-2026-001',
          tanggal: '2026-11-29',
          namaMaterial: 'Stiker Truss GA PPTX (GA. C75.70 / C75.60 / RENG 31.40)',
          jenisStiker: 'Label Produk',
          ukuran: '5.7 x 2.3 cm',
          bahan: 'Vinyl Glossy',
          jumlahCetak: 300,
          vendor: 'PT Warna Grafika Utama',
          status: 'Siap Cetak',
          fileDesain: '',
          pic: 'Ismail',
          catatan: 'AGR TRUSS — GA. C75.70 BMT / GA. C75.60 BMT / GA. RENG 31.40 BMT (Slide 1 PPTX)',
          designConfig: {
            templateMode: 'pptx_slide1',
            textLeft: 'AGR',
            textRight: 'TRUSS',
            specText: 'GA. C75.70 BMT',
            judulStiker: 'AGR TRUSS',
            subjudulStiker: 'GA. C75.70 BMT',
            bgColor: '#f8f6f4',
            textColor: '#20409a',
            accentColor: '#20409a',
            widthCm: 5.7,
            heightCm: 2.3,
            fontSize: 22,
            specFontSize: 13,
            showLogo: true,
            printCopies: 30,
          },
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STR-2026-002',
          tanggal: '2026-11-27',
          namaMaterial: 'Stiker Aksesoris PPTX (Screw / Dynabolt / L Bracket)',
          jenisStiker: 'Label Produk',
          ukuran: '5.7 x 2.3 cm',
          bahan: 'Vinyl Matte',
          jumlahCetak: 300,
          vendor: 'Percetakan Prima',
          status: 'Siap Cetak',
          fileDesain: '',
          pic: 'Ismail',
          catatan: 'SCREW 12 - 14 X 20 / SCREW 10 - 16 X 16 / DYNABOLT / L BRACKET (Slide 2 PPTX)',
          designConfig: {
            templateMode: 'pptx_slide2',
            textLeft: 'SCREW',
            textRight: '',
            specText: '12 - 14 X 20',
            judulStiker: 'SCREW',
            subjudulStiker: '12 - 14 X 20',
            bgColor: '#f8f6f4',
            textColor: '#20409a',
            accentColor: '#20409a',
            widthCm: 5.7,
            heightCm: 2.3,
            fontSize: 22,
            specFontSize: 13,
            showLogo: false,
            printCopies: 30,
          },
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STR-2026-003',
          tanggal: '2026-11-25',
          namaMaterial: 'Stiker Semua Produk PPTX (ZA + GA + Aksesoris)',
          jenisStiker: 'Label Produk',
          ukuran: '5.7 x 2.3 cm',
          bahan: 'Vinyl Glossy',
          jumlahCetak: 300,
          vendor: 'Kreasi Outdoor Print',
          status: 'Siap Cetak',
          fileDesain: '',
          pic: 'Ismail',
          catatan: 'ZA & GA (C75.70 / C75.60 / RENG 31.40) + SCREW + DYNABOLT + L BRACKET (Slide 3 PPTX)',
          designConfig: {
            templateMode: 'pptx_slide3',
            textLeft: 'AGR',
            textRight: 'TRUSS',
            specText: 'ZA. C75.70 BMT',
            judulStiker: 'AGR TRUSS',
            subjudulStiker: 'ZA. C75.70 BMT',
            bgColor: '#f8f6f4',
            textColor: '#20409a',
            accentColor: '#20409a',
            widthCm: 5.7,
            heightCm: 2.3,
            fontSize: 22,
            specFontSize: 13,
            showLogo: true,
            printCopies: 30,
          },
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STR-2026-004',
          tanggal: '2026-11-23',
          namaMaterial: 'Stiker Reng 31.40 & Kanal C75.75 Proyek SnI',
          jenisStiker: 'Label Produk',
          ukuran: '5.7 x 2.3 cm',
          bahan: 'Vinyl Glossy',
          jumlahCetak: 250,
          vendor: 'PT Warna Grafika Utama',
          status: 'Siap Cetak',
          fileDesain: '',
          pic: 'Ismail',
          catatan: 'AGR RENG 31.40 BMT — Label barcode pengiriman pabrik.',
          designConfig: {
            templateMode: 'pptx_slide1',
            textLeft: 'AGR',
            textRight: 'RENG',
            specText: 'GA. RENG 31.40 BMT',
            judulStiker: 'AGR RENG',
            subjudulStiker: 'GA. RENG 31.40 BMT',
            bgColor: '#f8f6f4',
            textColor: '#20409a',
            accentColor: '#20409a',
            widthCm: 5.7,
            heightCm: 2.3,
            fontSize: 22,
            specFontSize: 13,
            showLogo: true,
            printCopies: 30,
          },
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'STR-2026-005',
          tanggal: '2026-11-21',
          namaMaterial: 'Stiker Paket Aksesoris Dynabolt & L-Bracket Q4',
          jenisStiker: 'Kemasan Dus',
          ukuran: '5.7 x 2.3 cm',
          bahan: 'Vinyl Matte',
          jumlahCetak: 200,
          vendor: 'Percetakan Prima',
          status: 'Sudah Terkirim',
          fileDesain: '',
          pic: 'Ismail',
          catatan: 'DYNABOLT & L-BRACKET — Label box gudang utama.',
          designConfig: {
            templateMode: 'pptx_slide2',
            textLeft: 'DYNABOLT',
            textRight: '',
            specText: 'M10 x 65 MM',
            judulStiker: 'DYNABOLT',
            subjudulStiker: 'M10 x 65 MM',
            bgColor: '#f8f6f4',
            textColor: '#20409a',
            accentColor: '#20409a',
            widthCm: 5.7,
            heightCm: 2.3,
            fontSize: 22,
            specFontSize: 13,
            showLogo: false,
            printCopies: 30,
          },
          updatedAt: now,
        },
      ],
      rencana_pameran: [
        {
          id: crypto.randomUUID(),
          kode: 'PMR-2026-001',
          tanggal: '2026-12-10',
          tanggalSelesai: '2026-12-13',
          namaPameran: 'IndoBuildTech Expo Year-End 2026',
          lokasi: 'ICE BSD City Hall 6, Tangerang',
          tipeBooth: '6x3m Corner',
          estimasiAnggaran: 45000000,
          kebutuhanMaterial: '2 Roll Up Banner, 500 Brosur, 2 Sample Kit Rangka, TV LED 55"',
          targetLeads: '350 Prospek Kontraktor & Developer',
          status: 'Persiapan Booth',
          pic: 'Ismail',
          catatan: 'Loading barang dijadwalkan H-1 pukul 14:00 WIB.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PMR-2026-002',
          tanggal: '2027-01-18',
          tanggalSelesai: '2027-01-20',
          namaPameran: 'Gathering Mitra & Expo Material Bandung',
          lokasi: 'Sudirman Grand Ballroom, Bandung',
          tipeBooth: '3x3m Standard',
          estimasiAnggaran: 22500000,
          kebutuhanMaterial: 'Backdrop 3x2.5m, 300 Brosur, 100 Merchandise Tumbler',
          targetLeads: '180 Pemilik Toko Bangunan',
          status: 'Perencanaan',
          pic: 'Ismail',
          catatan: 'Konfirmasi daftar undangan VIP dengan area manager Jawa Barat.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PMR-2026-003',
          tanggal: '2027-02-12',
          tanggalSelesai: '2027-02-15',
          namaPameran: 'Pameran Konstruksi & Properti Surabaya 2027',
          lokasi: 'Grand City Convex, Surabaya',
          tipeBooth: 'Island Booth',
          estimasiAnggaran: 65000000,
          kebutuhanMaterial: 'Booth Island 6x6m, Mockup Rangka Atap, 1000 Brosur, 200 Rompi APD',
          targetLeads: '420 Kontraktor & Developer Jawa Timur',
          status: 'Perencanaan',
          pic: 'Ismail',
          catatan: 'Koordinasi desain booth 3D dan pengiriman unit display awal Februari.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PMR-2026-004',
          tanggal: '2027-03-08',
          tanggalSelesai: '2027-03-10',
          namaPameran: 'Expo Properti & Bahan Bangunan Semarang 2027',
          lokasi: 'Marina Convention Center, Semarang',
          tipeBooth: '6x3m Corner',
          estimasiAnggaran: 38000000,
          kebutuhanMaterial: '3 Roll Up Banner, 600 Brosur, 2 Display Rack Wavin & Conwood',
          targetLeads: '240 Kontraktor & Agen Jawa Tengah',
          status: 'Perencanaan',
          pic: 'Ismail',
          catatan: 'Jadwal pemasangan display area Jateng dikonfirmasi 1 minggu sebelum acara.',
          updatedAt: now,
        },
        {
          id: crypto.randomUUID(),
          kode: 'PMR-2026-005',
          tanggal: '2027-04-04',
          tanggalSelesai: '2027-04-06',
          namaPameran: 'Agratruss Contractor Day & Demo Rangka Medan',
          lokasi: 'Santika Premiere Dyandra, Medan',
          tipeBooth: 'Pop-Up Booth',
          estimasiAnggaran: 27500000,
          kebutuhanMaterial: 'Pop-Up Wall 3x2m, Demo Kit Pemasangan Baja Ringan, 150 Kaos APD',
          targetLeads: '200 Aplikator & Toko Material Sumatera Utara',
          status: 'Persiapan Booth',
          pic: 'Ismail',
          catatan: 'Pengiriman sample kit melalui ekspedisi kargo udara akhir Maret.',
          updatedAt: now,
        },
      ],
      sample_proyek: [],
      id_tukang: [],
    },
    history: [
      {
        id: crypto.randomUUID(),
        timestamp: now,
        actor: 'Ismail',
        action: 'Inisialisasi Sistem',
        module: 'Sistem',
        recordKode: 'INIT-001',
        summary: 'Workspace Website Operasional Marketing disiapkan & terhubung ke Google Drive.',
        driveSynced: false,
        driveFileUrl: DRIVE_FOLDER_URL,
      },
    ],
  };
}

export class LocalStore {
  constructor(dataDir) {
    this.dataDir = dataDir;
    this.dbPath = path.join(dataDir, 'db.json');
    this.uploadsDir = path.join(dataDir, 'uploads');
    fs.mkdirSync(this.dataDir, { recursive: true });
    fs.mkdirSync(this.uploadsDir, { recursive: true });
    this.db = this._loadOrCreate();
  }

  _loadOrCreate() {
    if (fs.existsSync(this.dbPath)) {
      try {
        const raw = fs.readFileSync(this.dbPath, 'utf8');
        const parsed = JSON.parse(raw);
        return this._normalizeDb(parsed);
      } catch (err) {
        console.error('Failed to parse local db.json, recreating:', err.message);
      }
    }
    const fresh = createInitialDb();
    this._saveSync(fresh);
    return fresh;
  }

  _normalizeStockRecord(r) {
    const oldAwal = Math.max(0, Number.parseInt(r?.stokAwal ?? 0, 10) || 0);
    const rawMasuk = Math.max(0, Number.parseInt(r?.stokMasuk ?? 0, 10) || 0);
    // Absorb legacy stokAwal once if migrating from v1 schema
    const stokMasuk = oldAwal > 0 && r?._v2Migrated !== true ? oldAwal + rawMasuk : rawMasuk;
    const stokKeluar = Math.max(0, Number.parseInt(r?.stokKeluar ?? 0, 10) || 0);
    const sisaStok = Math.max(0, stokMasuk - stokKeluar);
    const hargaMasuk = Math.max(0, Number.parseInt(String(r?.hargaMasuk ?? 0).replace(/[^\d]/g, ''), 10) || 0);
    let hargaSatuan = Math.max(0, Number.parseInt(String(r?.hargaSatuan ?? 0).replace(/[^\d]/g, ''), 10) || 0);
    if (!hargaSatuan && hargaMasuk > 0 && stokMasuk > 0) {
      hargaSatuan = Math.round(hargaMasuk / stokMasuk);
    }
    const rawManual = String(r?.statusStokManual || '').trim();
    const statusStokManual = ['Stok Menipis', 'Stok Aman', 'Stok Habis', 'Tanpa Keterangan'].includes(rawManual) && rawManual !== computeStockStatus(sisaStok) ? rawManual : '';
    const statusStok = resolveStockStatus(sisaStok, statusStokManual);
    const hasHargaKeluar = r?.hargaKeluar !== undefined && r?.hargaKeluar !== null && r?.hargaKeluar !== '';
    const hargaKeluar = hasHargaKeluar ? (stokKeluar <= 0 ? 0 : Math.max(0, Number.parseInt(String(r.hargaKeluar).replace(/[^\d]/g, ''), 10) || 0)) : undefined;
    const hargaSatuanKeluar = Math.max(0, Number.parseInt(String(r?.hargaSatuanKeluar ?? 0).replace(/[^\d]/g, ''), 10) || 0);
    const clean = {
      id: r?.id || crypto.randomUUID(),
      kode: String(r?.kode || '').trim(),
      tanggal: String(r?.tanggal || todayISO()).trim(),
      namaItem: String(r?.namaItem || '').trim(),
      fotoItem: String(r?.fotoItem || '').trim(),
      fotoItemFileName: String(r?.fotoItemFileName || r?.fotoFileName || '').trim(),
      satuan: String(r?.satuan || 'Pcs').trim(),
      stokMasuk,
      stokKeluar,
      sisaStok,
      statusStok,
      statusStokManual,
      namaPenerima: String(r?.namaPenerima || '').trim(),
      vendorMasuk: String(r?.vendorMasuk || '').trim(),
      nomorWhatsappVendor: String(r?.nomorWhatsappVendor || '').trim(),
      kebutuhan: String(r?.kebutuhan || '').trim(),
      invoiceMasuk: String(r?.invoiceMasuk || '').trim(),
      invoiceMasukFileName: String(r?.invoiceMasukFileName || r?.invoiceFileName || '').trim(),
      buktiKeluarFileName: String(r?.buktiKeluarFileName || r?.buktiFileName || '').trim(),
      hargaMasuk,
      hargaSatuan,
      ...(hargaKeluar !== undefined ? { hargaKeluar } : {}),
      ...(hargaSatuanKeluar > 0 ? { hargaSatuanKeluar } : {}),
      driveFolderId: String(r?.driveFolderId || '').trim(),
      driveFolderUrl: String(r?.driveFolderUrl || '').trim(),
      mutasiLog: Array.isArray(r?.mutasiLog) ? r.mutasiLog : [],
      ...(r?._syncedAttachments && typeof r._syncedAttachments === 'object' ? { _syncedAttachments: r._syncedAttachments } : {}),
      ...(Array.isArray(r?._trashedDriveFileIds) && r._trashedDriveFileIds.length > 0 ? { _trashedDriveFileIds: r._trashedDriveFileIds } : {}),
      updatedAt: r?.updatedAt || nowISO(),
      _v2Migrated: true,
    };
    return clean;
  }

  _normalizeContentRecord(r) {
    const legacyPlatformMap = {
      'Instagram Reels': 'Reels Instagram',
      'Instagram Feed': 'Feeds Instagram',
      Facebook: 'Reels Facebook',
      TikTok: 'Reels Tiktok',
      YouTube: 'Youtube',
    };
    const legacyStatusMap = {
      'Ide / Brief': 'Belum Edit',
      'Sedang Produksi': 'Sedang Edit',
      'Siap Tayang': 'Sedang Edit',
      Review: 'Revisi Content',
      'Sudah Publish': 'Content Selesai Terposting',
    };
    const rawSosmed = String(r?.sosialMedia || r?.platform || '').trim();
    const mappedSosmed = legacyPlatformMap[rawSosmed] || rawSosmed;
    const sosialMedia = CONTENT_SOSMED_OPTIONS.includes(mappedSosmed) ? mappedSosmed : 'Reels Instagram';

    const rawStatus = String(r?.statusContent || r?.status || '').trim();
    const mappedStatus = legacyStatusMap[rawStatus] || rawStatus;
    const statusContent = CONTENT_STATUS_OPTIONS.includes(mappedStatus) ? mappedStatus : 'Belum Edit';

    return {
      id: r?.id || crypto.randomUUID(),
      kode: String(r?.kode || '').trim(),
      tanggal: String(r?.tanggal || todayISO()).trim(),
      tglTargetPosting: String(r?.tglTargetPosting || r?.tanggal || todayISO()).trim(),
      kegiatanLainnya: String(r?.kegiatanLainnya || r?.catatan || '').trim(),
      namaContent: String(r?.namaContent || r?.judul || '').trim(),
      namaProyek: String(r?.namaProyek || '').trim(),
      sosialMedia,
      linkSosmed: normalizeSosmedUrl(r?.linkSosmed ?? r?.sosmedLink ?? ''),
      statusContent,
      linkAsset: String(r?.linkAsset || '').trim(),
      mimeType: String(r?.mimeType || '').trim(),
      fileName: String(r?.fileName || r?.linkAssetFileName || '').trim(),
      driveUrl: String(r?.driveUrl || '').trim(),
      driveFolderId: String(r?.driveFolderId || '').trim(),
      driveFolderUrl: String(r?.driveFolderUrl || '').trim(),
      ...(r?._syncedAttachments && typeof r._syncedAttachments === 'object' ? { _syncedAttachments: r._syncedAttachments } : {}),
      ...(Array.isArray(r?._trashedDriveFileIds) && r._trashedDriveFileIds.length > 0 ? { _trashedDriveFileIds: r._trashedDriveFileIds } : {}),
      updatedAt: r?.updatedAt || nowISO(),
    };
  }

  _normalizeIdTukangSlot(rawSlot, idx) {
    const rawCrop = rawSlot?.crop && typeof rawSlot.crop === 'object' ? rawSlot.crop : {};
    const scaleNum = Number(rawCrop.scale);
    const oxNum = Number(rawCrop.offsetX);
    const oyNum = Number(rawCrop.offsetY);
    return {
      slot: idx + 1,
      nama: String(rawSlot?.nama ?? '').trim(),
      foto: String(rawSlot?.foto ?? '').trim(),
      fotoFileName: String(rawSlot?.fotoFileName ?? '').trim(),
      crop: {
        scale: Number.isFinite(scaleNum) ? Math.max(1, Math.min(4, scaleNum)) : 1,
        offsetX: Number.isFinite(oxNum) ? Math.max(-1, Math.min(1, oxNum)) : 0,
        offsetY: Number.isFinite(oyNum) ? Math.max(-1, Math.min(1, oyNum)) : 0,
      },
    };
  }

  _normalizeIdTukangRecord(r) {
    const supName = String(r?.supervisor || '').trim();
    const supMeta = ID_TUKANG_SUPERVISORS[supName] || Object.values(ID_TUKANG_SUPERVISORS)[0];
    const rawSlots = Array.isArray(r?.slots) ? r.slots : [];
    const slots = [];
    for (let i = 0; i < 16; i += 1) {
      slots.push(this._normalizeIdTukangSlot(rawSlots[i], i));
    }
    const clean = {
      id: r?.id || crypto.randomUUID(),
      kode: String(r?.kode || '').trim(),
      tanggal: String(r?.tanggal || todayISO()).trim(),
      namaProyek: String(r?.namaProyek || '').trim(),
      supervisor: supMeta.name,
      supervisorFolderId: supMeta.folderId,
      supervisorFolderUrl: supMeta.folderUrl,
      slots,
      pic: String(r?.pic || 'Ismail').trim(),
      catatan: String(r?.catatan || '').trim(),
      driveFolderId: String(r?.driveFolderId || '').trim(),
      driveFolderUrl: String(r?.driveFolderUrl || '').trim(),
      updatedAt: r?.updatedAt || nowISO(),
    };
    if (r?._syncedAttachments && typeof r._syncedAttachments === 'object') {
      clean._syncedAttachments = r._syncedAttachments;
    }
    if (Array.isArray(r?._trashedDriveFileIds) && r._trashedDriveFileIds.length > 0) {
      clean._trashedDriveFileIds = r._trashedDriveFileIds;
    }
    return clean;
  }

  _normalizeDb(candidate) {
    const base = createInitialDb();
    const normalized = {
      ...base,
      ...candidate,
      version: 2,
      profile: {
        ...base.profile,
        ...(candidate?.profile || {}),
      },
      records: {
        stok_promosi: Array.isArray(candidate?.records?.stok_promosi)
          ? candidate.records.stok_promosi.map((r) => this._normalizeStockRecord(r))
          : base.records.stok_promosi,
        stok_promosi_wavin: Array.isArray(candidate?.records?.stok_promosi_wavin)
          ? candidate.records.stok_promosi_wavin.map((r) => this._normalizeStockRecord(r))
          : base.records.stok_promosi_wavin,
        stok_promosi_conwood: Array.isArray(candidate?.records?.stok_promosi_conwood)
          ? candidate.records.stok_promosi_conwood.map((r) => this._normalizeStockRecord(r))
          : base.records.stok_promosi_conwood,
        stok_bahan_aps_tukang: Array.isArray(candidate?.records?.stok_bahan_aps_tukang)
          ? candidate.records.stok_bahan_aps_tukang.map((r) => this._normalizeStockRecord(r))
          : base.records.stok_bahan_aps_tukang,
        stok_pentaris_promosi: Array.isArray(candidate?.records?.stok_pentaris_promosi)
          ? candidate.records.stok_pentaris_promosi.map((r) => this._normalizeStockRecord(r))
          : base.records.stok_pentaris_promosi,
        content_promosi: Array.isArray(candidate?.records?.content_promosi)
          ? candidate.records.content_promosi.map((r) => this._normalizeContentRecord(r))
          : base.records.content_promosi,
        e_katalog: Array.isArray(candidate?.records?.e_katalog)
          ? candidate.records.e_katalog
          : base.records.e_katalog,
        stiker_material: Array.isArray(candidate?.records?.stiker_material)
          ? candidate.records.stiker_material
          : base.records.stiker_material,
        rencana_pameran: Array.isArray(candidate?.records?.rencana_pameran)
          ? candidate.records.rencana_pameran
          : base.records.rencana_pameran,
        sample_proyek: Array.isArray(candidate?.records?.sample_proyek)
          ? candidate.records.sample_proyek
          : base.records.sample_proyek,
        id_tukang: Array.isArray(candidate?.records?.id_tukang)
          ? candidate.records.id_tukang.map((r) => this._normalizeIdTukangRecord(r))
          : base.records.id_tukang,
      },
      driveFiles: candidate?.driveFiles || {},
      gasWebAppUrl: candidate && candidate.gasWebAppUrl !== undefined
        ? String(candidate.gasWebAppUrl).trim()
        : String(process.env.APPS_SCRIPT_URL || DEFAULT_GAS_WEB_APP_URL).trim(),
      history: Array.isArray(candidate?.history) ? candidate.history : base.history,
    };
    if (normalized.profile.nama === 'Samuel' && normalized.profile.jabatan === 'Marketing Operational') {
      normalized.profile.nama = 'Ismail';
      normalized.profile.jabatan = 'Marketing Promosi';
      if (normalized.profile.email === 'samuel@oprmarketing.id') {
        normalized.profile.email = 'ismail@oprmarketing.id';
      }
    }
    return normalized;
  }

  _saveSync(dbObj = this.db) {
    const tmpPath = `${this.dbPath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(dbObj, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.dbPath);
  }

  replaceFromRemote(remoteDb) {
    this.db = this._normalizeDb(remoteDb);
    this._saveSync(this.db);
    return this.db;
  }

  getDb() {
    return this.db;
  }

  nextKode(moduleName) {
    const prefix = MODULE_META[moduleName]?.prefix || 'OPR';
    const year = new Date().getFullYear();
    const list = this.db.records[moduleName] || [];
    let maxNum = list.length;
    const regex = new RegExp(`^${prefix}-${year}-(\\d+)$`);
    for (const item of list) {
      const m = String(item.kode || '').match(regex);
      if (m) {
        const n = parseInt(m[1], 10);
        if (n > maxNum) maxNum = n;
      }
    }
    return `${prefix}-${year}-${String(maxNum + 1).padStart(3, '0')}`;
  }

  sanitizeRecord(moduleName, payload, existing = null) {
    const now = nowISO();
    const base = {
      id: existing?.id || crypto.randomUUID(),
      kode: String(payload.kode || existing?.kode || this.nextKode(moduleName)).trim(),
      tanggal: String(payload.tanggal || existing?.tanggal || todayISO()).trim(),
      pic: String(payload.pic || existing?.pic || this.db.profile.nama || 'Ismail').trim(),
      catatan: String(payload.catatan ?? existing?.catatan ?? '').trim(),
      updatedAt: now,
    };

    if (STOCK_MODULES.includes(moduleName)) {
      const namaItem = String(payload.namaItem ?? existing?.namaItem ?? '').trim();
      if (!namaItem) {
        throw new Error(moduleName === 'stok_bahan_aps_tukang' ? 'Nama Item APD Tukang wajib diisi.' : 'Nama Item Bahan Promosi wajib diisi.');
      }

      const stokMasuk = Math.max(0, Number.parseInt(payload.stokMasuk ?? existing?.stokMasuk ?? 0, 10) || 0);
      const stokKeluar = Math.max(0, Number.parseInt(payload.stokKeluar ?? existing?.stokKeluar ?? 0, 10) || 0);
      if (stokKeluar > stokMasuk) {
        throw new Error(`Stok keluar (${stokKeluar}) tidak boleh melebihi total stok masuk (${stokMasuk}).`);
      }
      const sisaStok = stokMasuk - stokKeluar;
      const hargaMasuk = Math.max(
        0,
        Number.parseInt(String(payload.hargaMasuk ?? existing?.hargaMasuk ?? 0).replace(/[^\d]/g, ''), 10) || 0
      );
      let hargaSatuan = Math.max(
        0,
        Number.parseInt(String(payload.hargaSatuan ?? existing?.hargaSatuan ?? 0).replace(/[^\d]/g, ''), 10) || 0
      );
      if (!hargaSatuan && hargaMasuk > 0 && stokMasuk > 0) {
        hargaSatuan = Math.round(hargaMasuk / stokMasuk);
      }
      const hasHargaKeluarPayload = Object.prototype.hasOwnProperty.call(payload, 'hargaKeluar') && payload.hargaKeluar !== '' && payload.hargaKeluar !== null && payload.hargaKeluar !== undefined;
      const hasHargaSatuanKeluarPayload = Object.prototype.hasOwnProperty.call(payload, 'hargaSatuanKeluar') && payload.hargaSatuanKeluar !== '' && payload.hargaSatuanKeluar !== null && payload.hargaSatuanKeluar !== undefined;
      let hargaSatuanKeluar = hasHargaSatuanKeluarPayload
        ? Math.max(0, Number.parseInt(String(payload.hargaSatuanKeluar).replace(/[^\d]/g, ''), 10) || 0)
        : Number(existing?.hargaSatuanKeluar || 0);
      let hargaKeluar = hasHargaKeluarPayload
        ? Math.max(0, Number.parseInt(String(payload.hargaKeluar).replace(/[^\d]/g, ''), 10) || 0)
        : (existing?.hargaKeluar !== undefined && existing?.hargaKeluar !== null && existing?.hargaKeluar !== '' ? Number(existing.hargaKeluar) || 0 : undefined);
      if (stokKeluar <= 0) {
        hargaKeluar = 0;
      } else {
        if (!hargaSatuanKeluar && hargaKeluar > 0) {
          hargaSatuanKeluar = Math.round(hargaKeluar / stokKeluar);
        }
        if (hargaKeluar === undefined && hargaSatuanKeluar > 0) {
          hargaKeluar = stokKeluar * hargaSatuanKeluar;
        }
      }

      const collectReplacedTrashedIds = (oldRec, nextRec, mutasiUpdatedIds = []) => {
        if (!oldRec) return { nextSynced: undefined, trashedIds: [] };
        const oldSynced = oldRec._syncedAttachments && typeof oldRec._syncedAttachments === 'object' ? oldRec._syncedAttachments : {};
        const nextTrashed = Array.isArray(oldRec._trashedDriveFileIds) ? [...oldRec._trashedDriveFileIds] : [];
        const nextSynced = { ...oldSynced, mutasi: { ...(oldSynced.mutasi || {}) } };
        const stillUsedValues = new Set(
          [
            nextRec.fotoItem,
            nextRec.invoiceMasuk,
            nextRec.buktiKeluar,
            nextRec.linkAsset,
            nextRec.linkFile,
            ...(Array.isArray(nextRec.mutasiLog) ? nextRec.mutasiLog.flatMap((m) => [m?.invoiceMasuk, m?.buktiKeluar]) : []),
          ]
            .map((v) => String(v || '').trim())
            .filter(Boolean)
        );
        const maybeTrashField = (slotKey, oldVal, newVal) => {
          const prevMeta = oldSynced[slotKey];
          if (String(oldVal || '').trim() !== String(newVal || '').trim()) {
            delete nextSynced[slotKey];
            if (prevMeta?.fileId && !stillUsedValues.has(String(oldVal || '').trim())) {
              nextTrashed.push(prevMeta.fileId);
            }
          }
        };
        for (const f of ['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile']) {
          maybeTrashField(f, oldRec[f], nextRec[f]);
        }
        for (const mSlot of mutasiUpdatedIds) {
          const prevM = nextSynced.mutasi?.[mSlot.key];
          if (String(mSlot.oldVal || '').trim() !== String(mSlot.newVal || '').trim()) {
            delete nextSynced.mutasi[mSlot.key];
            if (prevM?.fileId && !stillUsedValues.has(String(mSlot.oldVal || '').trim())) {
              nextTrashed.push(prevM.fileId);
            }
          }
        }
        const uniqueTrashed = [...new Set(nextTrashed.filter(Boolean))];
        return {
          nextSynced: Object.keys(nextSynced).length > 1 || Object.keys(nextSynced.mutasi || {}).length > 0 ? nextSynced : undefined,
          trashedIds: uniqueTrashed,
        };
      };

      const namaPenerima = String(payload.namaPenerima ?? existing?.namaPenerima ?? '').trim();
      const vendorMasuk = String(payload.vendorMasuk ?? existing?.vendorMasuk ?? '').trim();
      const nomorWhatsappVendor = String(payload.nomorWhatsappVendor ?? existing?.nomorWhatsappVendor ?? '').trim();
      const nextManualStatus = (() => {
        const raw = 'statusStokManual' in payload ? String(payload.statusStokManual || '').trim() : String(existing?.statusStokManual || '').trim();
        if (!['Stok Menipis', 'Stok Aman', 'Stok Habis', 'Tanpa Keterangan'].includes(raw)) return '';
        return raw === computeStockStatus(sisaStok) ? '' : raw;
      })();
      const kebutuhan = String(payload.kebutuhan ?? existing?.kebutuhan ?? '').trim();
      const invoiceMasuk = String(payload.invoiceMasuk ?? existing?.invoiceMasuk ?? '').trim();
      const fotoItem = String(payload.fotoItem ?? existing?.fotoItem ?? '').trim();
      const fotoItemFileName = String(payload.fotoItemFileName ?? payload.fotoFileName ?? (fotoItem === existing?.fotoItem ? existing?.fotoItemFileName : '') ?? '').trim();
      const invoiceMasukFileName = String(payload.invoiceMasukFileName ?? payload.invoiceFileName ?? (invoiceMasuk === existing?.invoiceMasuk ? existing?.invoiceMasukFileName : '') ?? '').trim();
      const buktiKeluarFileName = String(payload.buktiKeluarFileName ?? existing?.buktiKeluarFileName ?? '').trim();

      let mutasiLog = Array.isArray(existing?.mutasiLog) ? [...existing.mutasiLog] : [];
      const mutasiChanges = [];
      if (!existing && stokMasuk > 0) {
        mutasiLog.unshift({
          id: crypto.randomUUID(),
          tipe: 'masuk',
          tanggal: base.tanggal,
          namaPenerima,
          vendorMasuk,
          nomorWhatsappVendor,
          kebutuhan,
          invoiceMasuk,
          invoiceMasukFileName,
          jumlah: stokMasuk,
          hargaMasuk,
          hargaSatuan,
          createdAt: now,
        });
      } else if (existing) {
        const masukIndices = [];
        mutasiLog.forEach((m, idx) => {
          if (m && m.tipe === 'masuk') masukIndices.push(idx);
        });
        if (stokMasuk === 0 && masukIndices.length === 1 && mutasiLog.length === 1) {
          mutasiChanges.push({ key: `in_${mutasiLog[0].id || 0}`, oldVal: mutasiLog[0].invoiceMasuk, newVal: '' });
          mutasiLog = [];
        } else if (masukIndices.length === 1) {
          const mIdx = masukIndices[0];
          const oldEntry = mutasiLog[mIdx];
          mutasiChanges.push({ key: `in_${oldEntry.id || mIdx}`, oldVal: oldEntry.invoiceMasuk, newVal: invoiceMasuk });
          mutasiLog[mIdx] = {
            ...oldEntry,
            tanggal: base.tanggal,
            namaPenerima,
            vendorMasuk,
            nomorWhatsappVendor,
            kebutuhan,
            invoiceMasuk,
            invoiceMasukFileName: invoiceMasukFileName || oldEntry.invoiceMasukFileName || '',
            jumlah: stokMasuk,
            hargaMasuk,
            hargaSatuan,
          };
        }
        const keluarIndices = [];
        mutasiLog.forEach((m, mi) => {
          if (m && m.tipe === 'keluar') keluarIndices.push(mi);
        });
        if (stokKeluar === 0 && keluarIndices.length > 0) {
          mutasiLog = mutasiLog.filter((m) => !m || m.tipe !== 'keluar');
        } else if (keluarIndices.length === 1 && stokKeluar > 0) {
          const kIdx = keluarIndices[0];
          const oldK = mutasiLog[kIdx];
          const unitK = hargaSatuanKeluar || hargaSatuan || Number(oldK.hargaSatuan || 0);
          const totK = hargaKeluar !== undefined ? hargaKeluar : stokKeluar * unitK;
          mutasiLog[kIdx] = {
            ...oldK,
            jumlah: stokKeluar,
            hargaSatuan: unitK,
            hargaTotalKeluar: totK,
          };
        }
      }

      const nextStockObj = {
        id: base.id,
        kode: base.kode,
        tanggal: base.tanggal,
        namaItem,
        fotoItem,
        fotoItemFileName,
        satuan: String(payload.satuan || existing?.satuan || 'Pcs').trim(),
        stokMasuk,
        stokKeluar,
        sisaStok,
        statusStok: resolveStockStatus(sisaStok, nextManualStatus),
        statusStokManual: nextManualStatus,
        namaPenerima,
        vendorMasuk,
        nomorWhatsappVendor,
        kebutuhan,
        invoiceMasuk,
        invoiceMasukFileName,
        buktiKeluarFileName,
        hargaMasuk,
        hargaSatuan,
        ...(hargaKeluar !== undefined ? { hargaKeluar } : {}),
        ...(hargaSatuanKeluar > 0 ? { hargaSatuanKeluar } : {}),
        driveFolderId: String(payload.driveFolderId ?? existing?.driveFolderId ?? '').trim(),
        driveFolderUrl: String(payload.driveFolderUrl ?? existing?.driveFolderUrl ?? '').trim(),
        mutasiLog,
        updatedAt: now,
        _v2Migrated: true,
      };
      const syncMeta = collectReplacedTrashedIds(existing, nextStockObj, mutasiChanges);
      if (syncMeta.nextSynced) nextStockObj._syncedAttachments = syncMeta.nextSynced;
      if (syncMeta.trashedIds.length > 0) nextStockObj._trashedDriveFileIds = syncMeta.trashedIds;
      return nextStockObj;
    }

    if (moduleName === 'content_promosi') {
      const namaContent = String(payload.namaContent ?? payload.judul ?? existing?.namaContent ?? existing?.judul ?? '').trim();
      if (!namaContent) throw new Error('Nama Content Promosi wajib diisi.');
      const sosialMediaRaw = String(payload.sosialMedia ?? payload.platform ?? existing?.sosialMedia ?? 'Reels Instagram').trim();
      const sosialMedia = CONTENT_SOSMED_OPTIONS.includes(sosialMediaRaw) ? sosialMediaRaw : 'Reels Instagram';
      const statusRaw = String(payload.statusContent ?? payload.status ?? existing?.statusContent ?? 'Belum Edit').trim();
      const statusContent = CONTENT_STATUS_OPTIONS.includes(statusRaw) ? statusRaw : 'Belum Edit';
      const linkAsset = String(payload.linkAsset ?? existing?.linkAsset ?? '').trim();
      const nextContent = {
        id: base.id,
        kode: base.kode,
        tanggal: base.tanggal,
        tglTargetPosting: String(payload.tglTargetPosting || existing?.tglTargetPosting || base.tanggal).trim(),
        kegiatanLainnya: String(payload.kegiatanLainnya ?? existing?.kegiatanLainnya ?? '').trim(),
        namaContent,
        namaProyek: String(payload.namaProyek ?? existing?.namaProyek ?? '').trim(),
        sosialMedia,
        linkSosmed: normalizeSosmedUrl(payload.linkSosmed ?? existing?.linkSosmed ?? ''),
        statusContent,
        linkAsset,
        mimeType: String(payload.mimeType ?? existing?.mimeType ?? '').trim(),
        fileName: String(payload.fileName ?? payload.linkAssetFileName ?? existing?.fileName ?? '').trim(),
        driveUrl: String(payload.driveUrl ?? existing?.driveUrl ?? '').trim(),
        driveFolderId: String(payload.driveFolderId ?? existing?.driveFolderId ?? '').trim(),
        driveFolderUrl: String(payload.driveFolderUrl ?? existing?.driveFolderUrl ?? '').trim(),
        updatedAt: now,
      };
      if (existing?._syncedAttachments?.linkAsset) {
        if (String(existing.linkAsset || '').trim() !== linkAsset) {
          nextContent._trashedDriveFileIds = [...new Set([...(existing._trashedDriveFileIds || []), existing._syncedAttachments.linkAsset.fileId].filter(Boolean))];
        } else {
          nextContent._syncedAttachments = existing._syncedAttachments;
          if (existing._trashedDriveFileIds?.length) nextContent._trashedDriveFileIds = existing._trashedDriveFileIds;
        }
      }
      return nextContent;
    }

    if (moduleName === 'e_katalog') {
      const namaProduk = String(payload.namaProduk ?? existing?.namaProduk ?? '').trim();
      if (!namaProduk) throw new Error('Nama E-Katalog & Material wajib diisi.');
      const linkFile = String(payload.linkFile ?? existing?.linkFile ?? '').trim();
      const nextKat = {
        ...base,
        namaProduk,
        jenisKatalog: String(payload.jenisKatalog || existing?.jenisKatalog || 'Brosur/katalog APS Dan AKN').trim(),
        kategori: String(payload.kategori || existing?.kategori || 'Material Konstruksi').trim(),
        spesifikasi: String(payload.spesifikasi ?? existing?.spesifikasi ?? '').trim(),
        harga: String(payload.harga ?? existing?.harga ?? '').trim(),
        status: String(payload.status || existing?.status || 'Aktif').trim(),
        linkFile,
        driveUrl: String(payload.driveUrl ?? existing?.driveUrl ?? '').trim(),
        fileName: String(payload.fileName ?? payload.linkFileFileName ?? existing?.fileName ?? '').trim(),
        mimeType: String(payload.mimeType ?? existing?.mimeType ?? '').trim(),
        driveFolderId: String(payload.driveFolderId ?? existing?.driveFolderId ?? '').trim(),
        driveFolderUrl: String(payload.driveFolderUrl ?? existing?.driveFolderUrl ?? '').trim(),
      };
      if (existing?._syncedAttachments?.linkFile) {
        if (String(existing.linkFile || '').trim() !== linkFile) {
          nextKat._trashedDriveFileIds = [...new Set([...(existing._trashedDriveFileIds || []), existing._syncedAttachments.linkFile.fileId].filter(Boolean))];
        } else {
          nextKat._syncedAttachments = existing._syncedAttachments;
          if (existing._trashedDriveFileIds?.length) nextKat._trashedDriveFileIds = existing._trashedDriveFileIds;
        }
      }
      return nextKat;
    }

    if (moduleName === 'stiker_material') {
      const namaMaterial = String(payload.namaMaterial ?? existing?.namaMaterial ?? '').trim();
      if (!namaMaterial) throw new Error('Nama Material Stiker wajib diisi.');
      const jumlahCetak = Math.max(0, Number.parseInt(payload.jumlahCetak ?? existing?.jumlahCetak ?? 0, 10) || 0);
      return {
        ...base,
        namaMaterial,
        jenisStiker: String(payload.jenisStiker || existing?.jenisStiker || 'Label Produk').trim(),
        ukuran: String(payload.ukuran ?? existing?.ukuran ?? '').trim(),
        bahan: String(payload.bahan || existing?.bahan || 'Vinyl Glossy').trim(),
        jumlahCetak,
        vendor: String(payload.vendor ?? existing?.vendor ?? '').trim(),
        status: String(payload.status || existing?.status || 'Siap Cetak').trim(),
        fileDesain: String(payload.fileDesain ?? existing?.fileDesain ?? '').trim(),
        designConfig: payload.designConfig || existing?.designConfig || null,
      };
    }

    if (moduleName === 'rencana_pameran') {
      const namaPameran = String(payload.namaPameran ?? existing?.namaPameran ?? '').trim();
      if (!namaPameran) throw new Error('Nama Pameran / Event wajib diisi.');
      const estimasiAnggaran = Math.max(
        0,
        Number.parseInt(String(payload.estimasiAnggaran ?? existing?.estimasiAnggaran ?? 0).replace(/[^\d]/g, ''), 10) || 0
      );
      return {
        ...base,
        tanggalSelesai: String(payload.tanggalSelesai || existing?.tanggalSelesai || base.tanggal).trim(),
        namaPameran,
        lokasi: String(payload.lokasi ?? existing?.lokasi ?? '').trim(),
        tipeBooth: String(payload.tipeBooth || existing?.tipeBooth || '3x3m Standard').trim(),
        estimasiAnggaran,
        kebutuhanMaterial: String(payload.kebutuhanMaterial ?? existing?.kebutuhanMaterial ?? '').trim(),
        targetLeads: String(payload.targetLeads ?? existing?.targetLeads ?? '').trim(),
        status: String(payload.status || existing?.status || 'Perencanaan').trim(),
      };
    }

    if (moduleName === 'sample_proyek') {
      const namaMaterial = String(payload.namaMaterial ?? existing?.namaMaterial ?? '').trim();
      if (!namaMaterial) throw new Error('Nama Material Sample wajib diisi.');
      const untukProyek = String(payload.untukProyek ?? existing?.untukProyek ?? '').trim();
      if (!untukProyek) throw new Error('Untuk Proyek wajib diisi.');
      const tglKirim = String(payload.tglKirim ?? existing?.tglKirim ?? '').trim();
      const tglSampai = String(payload.tglSampai ?? existing?.tglSampai ?? '').trim();
      const fotoSample = String(payload.fotoSample ?? existing?.fotoSample ?? '').trim();
      const buktiPenerima = String(payload.buktiPenerima ?? existing?.buktiPenerima ?? '').trim();
      return {
        ...base,
        tanggal: tglKirim || tglSampai || base.tanggal,
        namaMaterial,
        fotoSample,
        fotoSampleFileName: String(payload.fotoSampleFileName ?? existing?.fotoSampleFileName ?? '').trim(),
        untukProyek,
        namaPenerima: String(payload.namaPenerima ?? existing?.namaPenerima ?? '').trim(),
        waPenerima: String(payload.waPenerima ?? existing?.waPenerima ?? '').trim(),
        buktiPenerima,
        buktiPenerimaFileName: String(payload.buktiPenerimaFileName ?? existing?.buktiPenerimaFileName ?? '').trim(),
        tglSampai,
        tglKirim,
        namaPengirim: String(payload.namaPengirim ?? existing?.namaPengirim ?? '').trim(),
        namaDistributor: String(payload.namaDistributor ?? existing?.namaDistributor ?? '').trim(),
        expedisi: String(payload.expedisi ?? existing?.expedisi ?? '').trim(),
        statusSample: String(payload.statusSample ?? existing?.statusSample ?? 'Masih di siapkan').trim(),
        driveFolderId: String(payload.driveFolderId ?? existing?.driveFolderId ?? '').trim(),
        driveFolderUrl: String(payload.driveFolderUrl ?? existing?.driveFolderUrl ?? '').trim(),
      };
    }

    if (moduleName === 'id_tukang') {
      const namaProyek = String(payload.namaProyek ?? existing?.namaProyek ?? '').trim();
      if (!namaProyek) throw new Error('Nama Proyek wajib diisi.');
      const supervisor = String(payload.supervisor ?? existing?.supervisor ?? '').trim();
      const supMeta = ID_TUKANG_SUPERVISORS[supervisor];
      if (!supMeta) throw new Error('Supervisor Proyek wajib dipilih.');

      const hasSlotsPayload = Array.isArray(payload.slots);
      const oldSlots = Array.isArray(existing?.slots) ? existing.slots : [];
      const slots = [];
      for (let i = 0; i < 16; i += 1) {
        const src = hasSlotsPayload ? (payload.slots[i] || {}) : (oldSlots[i] || {});
        slots.push(this._normalizeIdTukangSlot(src, i));
      }

      const nextRec = {
        ...base,
        namaProyek,
        supervisor: supMeta.name,
        supervisorFolderId: supMeta.folderId,
        supervisorFolderUrl: supMeta.folderUrl,
        slots,
        driveFolderId: String(payload.driveFolderId ?? existing?.driveFolderId ?? '').trim(),
        driveFolderUrl: String(payload.driveFolderUrl ?? existing?.driveFolderUrl ?? '').trim(),
      };

      const oldSynced = existing?._syncedAttachments && typeof existing._syncedAttachments === 'object'
        ? existing._syncedAttachments
        : null;
      const trashedIds = Array.isArray(existing?._trashedDriveFileIds)
        ? [...existing._trashedDriveFileIds]
        : [];
      if (oldSynced?.slots && typeof oldSynced.slots === 'object') {
        const nextSyncedSlots = {};
        for (let i = 0; i < 16; i += 1) {
          const slotKey = `slot_${i + 1}`;
          const prevMeta = oldSynced.slots[slotKey];
          const prevFoto = String(oldSlots[i]?.foto || '').trim();
          const curFoto = String(slots[i]?.foto || '').trim();
          if (prevMeta?.fileId) {
            if (curFoto && curFoto === prevFoto) {
              nextSyncedSlots[slotKey] = prevMeta;
            } else {
              trashedIds.push(prevMeta.fileId);
            }
          }
        }
        if (Object.keys(nextSyncedSlots).length > 0) {
          nextRec._syncedAttachments = { ...(oldSynced || {}), slots: nextSyncedSlots };
        }
      }
      if (trashedIds.length > 0) {
        nextRec._trashedDriveFileIds = [...new Set(trashedIds.filter(Boolean))];
      }
      return nextRec;
    }

    throw new Error(`Module tidak dikenal: ${moduleName}`);
  }

  addRecord(moduleName, payload) {
    if (!MODULES.includes(moduleName)) throw new Error(`Module invalid: ${moduleName}`);
    const item = this.sanitizeRecord(moduleName, payload);
    this.db.records[moduleName].unshift(item);
    this.db.lastUpdated = nowISO();
    this._saveSync();
    return item;
  }

  updateRecord(moduleName, id, payload) {
    if (!MODULES.includes(moduleName)) throw new Error(`Module invalid: ${moduleName}`);
    const list = this.db.records[moduleName];
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error('Data tidak ditemukan.');
    const updated = this.sanitizeRecord(moduleName, payload, list[idx]);
    list[idx] = updated;
    this.db.lastUpdated = nowISO();
    this._saveSync();
    return updated;
  }

  adjustStock(moduleName, id, payload) {
    if (!STOCK_MODULES.includes(moduleName)) throw new Error('Menu stok tidak valid.');
    const list = this.db.records[moduleName];
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error('Item stok tidak ditemukan.');

    const current = list[idx];
    const tipe = payload.tipe;
    const qty = Number.parseInt(payload.jumlah, 10);
    if (!qty || qty <= 0) throw new Error('Jumlah mutasi stok harus lebih dari 0.');
    const now = nowISO();
    const tanggal = String(payload.tanggal || todayISO()).trim();

    let updated;
    if (tipe === 'masuk') {
      const hargaMasukBaru = Math.max(0, Number.parseInt(String(payload.hargaMasuk ?? 0).replace(/[^\d]/g, ''), 10) || 0);
      let hargaSatuanBaru = Math.max(0, Number.parseInt(String(payload.hargaSatuan ?? 0).replace(/[^\d]/g, ''), 10) || 0);
      if (!hargaSatuanBaru && hargaMasukBaru > 0) {
        hargaSatuanBaru = Math.round(hargaMasukBaru / qty);
      }
      const nextStokMasuk = current.stokMasuk + qty;
      const nextSisa = nextStokMasuk - current.stokKeluar;
      const namaPenerimaBaru = String(payload.namaPenerima || '').trim();
      const vendorBaru = String(payload.vendorMasuk || current.vendorMasuk || '').trim();
      const waBaru = String(payload.nomorWhatsappVendor ?? current.nomorWhatsappVendor ?? '').trim();
      const kebutuhanBaru = String(payload.kebutuhan || '').trim();
      const invFileNameBaru = String(payload.invoiceMasukFileName || payload.invoiceFileName || '').trim();
      const logEntry = {
        id: crypto.randomUUID(),
        tipe: 'masuk',
        tanggal,
        namaPenerima: namaPenerimaBaru,
        vendorMasuk: vendorBaru,
        nomorWhatsappVendor: waBaru,
        kebutuhan: kebutuhanBaru,
        invoiceMasuk: String(payload.invoiceMasuk || '').trim(),
        invoiceMasukFileName: invFileNameBaru,
        jumlah: qty,
        hargaMasuk: hargaMasukBaru,
        hargaSatuan: hargaSatuanBaru || current.hargaSatuan || 0,
        createdAt: now,
      };
      updated = {
        ...current,
        tanggal,
        stokMasuk: nextStokMasuk,
        sisaStok: nextSisa,
        statusStok: resolveStockStatus(nextSisa, current.statusStokManual),
        namaPenerima: namaPenerimaBaru || current.namaPenerima || '',
        vendorMasuk: vendorBaru || current.vendorMasuk,
        nomorWhatsappVendor: waBaru || current.nomorWhatsappVendor || '',
        kebutuhan: kebutuhanBaru || current.kebutuhan || '',
        invoiceMasuk: logEntry.invoiceMasuk || current.invoiceMasuk,
        invoiceMasukFileName: invFileNameBaru || current.invoiceMasukFileName || '',
        hargaMasuk: (current.hargaMasuk || 0) + hargaMasukBaru,
        hargaSatuan: hargaSatuanBaru || current.hargaSatuan || 0,
        mutasiLog: [logEntry, ...(current.mutasiLog || [])],
        updatedAt: now,
      };
    } else if (tipe === 'keluar') {
      if (qty > current.sisaStok) {
        throw new Error(`Jumlah stok keluar (${qty}) melebihi sisa stok tersedia (${current.sisaStok} ${current.satuan}).`);
      }
      const namaPenerima = String(payload.namaPenerima || '').trim();
      if (!namaPenerima) {
        throw new Error('Nama Penerima wajib diisi untuk Stok Keluar.');
      }
      const nextStokKeluar = current.stokKeluar + qty;
      const nextSisa = current.stokMasuk - nextStokKeluar;
      const hargaSatuan = current.hargaSatuan || 0;
      const hargaTotalKeluar = qty * hargaSatuan;
      const bkFileNameBaru = String(payload.buktiKeluarFileName || payload.buktiFileName || '').trim();
      const logEntry = {
        id: crypto.randomUUID(),
        tipe: 'keluar',
        tanggal,
        namaPenerima,
        vendorPenerima: String(payload.vendorPenerima || '').trim(),
        buktiKeluar: String(payload.buktiKeluar || '').trim(),
        buktiKeluarFileName: bkFileNameBaru,
        kebutuhan: String(payload.kebutuhan || '').trim(),
        jumlah: qty,
        hargaSatuan,
        hargaTotalKeluar,
        createdAt: now,
      };
      updated = {
        ...current,
        tanggal,
        stokKeluar: nextStokKeluar,
        sisaStok: nextSisa,
        ...(current.hargaKeluar !== undefined && current.hargaKeluar !== null && current.hargaKeluar !== ''
          ? { hargaKeluar: (Number(current.hargaKeluar) || 0) + hargaTotalKeluar }
          : {}),
        statusStok: resolveStockStatus(nextSisa, current.statusStokManual),
        ...(logEntry.buktiKeluar ? { buktiKeluar: logEntry.buktiKeluar } : {}),
        ...(bkFileNameBaru ? { buktiKeluarFileName: bkFileNameBaru } : {}),
        mutasiLog: [logEntry, ...(current.mutasiLog || [])],
        updatedAt: now,
      };
    } else {
      throw new Error('Tipe mutasi harus "masuk" atau "keluar".');
    }

    list[idx] = updated;
    this.db.lastUpdated = now;
    this._saveSync();
    return updated;
  }

  deleteStockMutation(moduleName, id, payload = {}) {
    if (!STOCK_MODULES.includes(moduleName)) throw new Error('Menu stok tidak valid.');
    const list = this.db.records[moduleName];
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error('Item stok tidak ditemukan.');

    const current = list[idx];
    const tipe = String(payload.tipe || '').trim();
    if (tipe !== 'masuk' && tipe !== 'keluar') {
      throw new Error('Tipe data mutasi harus "masuk" atau "keluar".');
    }

    const mutasiId = String(payload.mutasiId || '').trim();
    const mutasiIndex = Number.isInteger(Number(payload.mutasiIndex)) ? Number(payload.mutasiIndex) : -1;
    const logs = Array.isArray(current.mutasiLog) ? [...current.mutasiLog] : [];
    const matchingIndexes = [];
    logs.forEach((m, i) => {
      if (m && m.tipe === tipe) matchingIndexes.push(i);
    });

    let targetLogIndex = -1;
    if (mutasiId && mutasiId !== 'initial' && mutasiId !== 'initial-out') {
      targetLogIndex = logs.findIndex((m) => m && m.tipe === tipe && String(m.id || '') === mutasiId);
    }
    if (targetLogIndex === -1 && mutasiIndex >= 0 && mutasiIndex < matchingIndexes.length) {
      targetLogIndex = matchingIndexes[mutasiIndex];
    }

    const now = nowISO();
    const targetEntry = targetLogIndex !== -1 ? logs[targetLogIndex] : null;
    if (!targetEntry && ((tipe === 'masuk' && !(current.stokMasuk > 0)) || (tipe === 'keluar' && !(current.stokKeluar > 0)))) {
      throw new Error(`Data Stok ${tipe === 'masuk' ? 'Masuk' : 'Keluar'} tidak ditemukan.`);
    }

    const nextMutasiLog = targetLogIndex !== -1 ? logs.filter((_, i) => i !== targetLogIndex) : logs;
    let updated;

    if (tipe === 'masuk') {
      const removedQty = targetEntry ? Math.max(0, Number(targetEntry.jumlah || 0)) : Number(current.stokMasuk || 0);
      const removedHarga = targetEntry
        ? Math.max(0, Number(targetEntry.hargaMasuk || (removedQty * Number(targetEntry.hargaSatuan || current.hargaSatuan || 0))))
        : Math.max(0, Number(current.hargaMasuk || 0));

      const nextStokMasuk = targetEntry ? Math.max(0, Number(current.stokMasuk || 0) - removedQty) : 0;
      const curKeluar = Math.max(0, Number(current.stokKeluar || 0));
      if (nextStokMasuk < curKeluar) {
        throw new Error(
          `Tidak dapat menghapus Data Stok Masuk ini karena jumlah Stok Keluar tercatat (${curKeluar} ${current.satuan || 'Pcs'}) melebihi sisa Stok Masuk (${nextStokMasuk} ${current.satuan || 'Pcs'}). Hapus Data Stok Keluar terlebih dahulu.`
        );
      }

      const nextSisa = Math.max(0, nextStokMasuk - curKeluar);
      const remainingMasuk = nextMutasiLog.filter((m) => m && m.tipe === 'masuk');
      const nextHargaMasuk = nextStokMasuk === 0
        ? 0
        : Math.max(0, Number(current.hargaMasuk || 0) - removedHarga);
      let nextHargaSatuan = Number(current.hargaSatuan || 0);
      if (nextStokMasuk === 0) {
        nextHargaSatuan = 0;
      } else if (remainingMasuk.length > 0) {
        nextHargaSatuan = Number(remainingMasuk[0].hargaSatuan || 0) || Math.round(nextHargaMasuk / nextStokMasuk);
      } else if (nextHargaMasuk > 0) {
        nextHargaSatuan = Math.round(nextHargaMasuk / nextStokMasuk);
      }

      const latestMasuk = remainingMasuk[0] || null;
      updated = {
        ...current,
        tanggal: (nextMutasiLog[0] && nextMutasiLog[0].tanggal) || current.tanggal,
        stokMasuk: nextStokMasuk,
        sisaStok: nextSisa,
        statusStok: resolveStockStatus(nextSisa, current.statusStokManual),
        hargaMasuk: nextHargaMasuk,
        hargaSatuan: nextHargaSatuan,
        namaPenerima: latestMasuk ? (latestMasuk.namaPenerima || '') : (nextStokMasuk === 0 ? '' : current.namaPenerima || ''),
        vendorMasuk: latestMasuk ? (latestMasuk.vendorMasuk || '') : (nextStokMasuk === 0 ? '' : current.vendorMasuk || ''),
        nomorWhatsappVendor: latestMasuk ? (latestMasuk.nomorWhatsappVendor || '') : (nextStokMasuk === 0 ? '' : current.nomorWhatsappVendor || ''),
        kebutuhan: latestMasuk ? (latestMasuk.kebutuhan || '') : (nextStokMasuk === 0 ? '' : current.kebutuhan || ''),
        invoiceMasuk: latestMasuk ? (latestMasuk.invoiceMasuk || '') : (nextStokMasuk === 0 ? '' : current.invoiceMasuk || ''),
        invoiceMasukFileName: latestMasuk ? (latestMasuk.invoiceMasukFileName || '') : (nextStokMasuk === 0 ? '' : current.invoiceMasukFileName || ''),
        mutasiLog: nextMutasiLog,
        updatedAt: now,
      };
    } else {
      const removedQty = targetEntry ? Math.max(0, Number(targetEntry.jumlah || 0)) : Number(current.stokKeluar || 0);
      const nextStokKeluar = targetEntry ? Math.max(0, Number(current.stokKeluar || 0) - removedQty) : 0;
      const nextSisa = Math.max(0, Number(current.stokMasuk || 0) - nextStokKeluar);
      const remainingKeluar = nextMutasiLog.filter((m) => m && m.tipe === 'keluar');
      const latestKeluar = remainingKeluar[0] || null;

      updated = {
        ...current,
        tanggal: (nextMutasiLog[0] && nextMutasiLog[0].tanggal) || current.tanggal,
        stokKeluar: nextStokKeluar,
        sisaStok: nextSisa,
        statusStok: resolveStockStatus(nextSisa, current.statusStokManual),
        buktiKeluar: latestKeluar ? (latestKeluar.buktiKeluar || '') : (nextStokKeluar === 0 ? '' : current.buktiKeluar || ''),
        buktiKeluarFileName: latestKeluar ? (latestKeluar.buktiKeluarFileName || '') : (nextStokKeluar === 0 ? '' : current.buktiKeluarFileName || ''),
        mutasiLog: nextMutasiLog,
        updatedAt: now,
      };
    }

    // Track obsolete Drive file IDs from the removed mutasi entry
    if (current._syncedAttachments && typeof current._syncedAttachments === 'object') {
      const curSynced = current._syncedAttachments;
      const nextSynced = { ...curSynced, mutasi: { ...(curSynced.mutasi || {}) } };
      const trashed = Array.isArray(current._trashedDriveFileIds) ? [...current._trashedDriveFileIds] : [];
      const slotKey = targetEntry ? `${tipe === 'masuk' ? 'in' : 'out'}_${targetEntry.id}` : '';
      const candidateMeta = slotKey ? nextSynced.mutasi[slotKey] : null;
      if (slotKey) delete nextSynced.mutasi[slotKey];
      const stillUsedVals = new Set(
        [
          updated.fotoItem,
          updated.invoiceMasuk,
          updated.buktiKeluar,
          ...(updated.mutasiLog || []).flatMap((m) => [m?.invoiceMasuk, m?.buktiKeluar]),
        ]
          .map((v) => String(v || '').trim())
          .filter(Boolean)
      );
      const removedFileVal = targetEntry
        ? (tipe === 'masuk' ? targetEntry.invoiceMasuk : targetEntry.buktiKeluar)
        : (tipe === 'masuk' ? current.invoiceMasuk : current.buktiKeluar);
      if (candidateMeta?.fileId && removedFileVal && !stillUsedVals.has(String(removedFileVal).trim())) {
        trashed.push(candidateMeta.fileId);
      } else if (!targetEntry && removedFileVal && !stillUsedVals.has(String(removedFileVal).trim())) {
        const topKey = tipe === 'masuk' ? 'invoiceMasuk' : 'buktiKeluar';
        if (nextSynced[topKey]?.fileId) trashed.push(nextSynced[topKey].fileId);
        delete nextSynced[topKey];
      }
      if (tipe === 'masuk' && nextSynced.invoiceMasuk && updated.invoiceMasuk !== current.invoiceMasuk) {
        if (!updated.invoiceMasuk) delete nextSynced.invoiceMasuk;
      }
      if (tipe === 'keluar' && nextSynced.buktiKeluar && updated.buktiKeluar !== current.buktiKeluar) {
        if (!updated.buktiKeluar) delete nextSynced.buktiKeluar;
      }
      updated._syncedAttachments = nextSynced;
      if (trashed.length > 0) updated._trashedDriveFileIds = [...new Set(trashed.filter(Boolean))];
    }

    list[idx] = updated;
    this.db.lastUpdated = now;
    this._saveSync();
    return { item: updated, removed: targetEntry || { tipe, jumlah: tipe === 'masuk' ? current.stokMasuk : current.stokKeluar } };
  }

  deleteRecord(moduleName, id) {
    if (!MODULES.includes(moduleName)) throw new Error(`Module invalid: ${moduleName}`);
    const list = this.db.records[moduleName];
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error('Data tidak ditemukan.');
    const [removed] = list.splice(idx, 1);
    this.db.lastUpdated = nowISO();
    this._saveSync();
    return removed;
  }

  updateProfile(payload) {
    const nama = String(payload.nama ?? this.db.profile.nama ?? '').trim();
    if (!nama) throw new Error('Nama Karyawan tidak boleh kosong.');
    this.db.profile = {
      ...this.db.profile,
      nama,
      jabatan: String(payload.jabatan ?? this.db.profile.jabatan ?? '').trim() || 'Marketing Promosi',
      divisi: String(payload.divisi ?? this.db.profile.divisi ?? '').trim() || 'Operasional Marketing',
      email: String(payload.email ?? this.db.profile.email ?? '').trim(),
      telepon: String(payload.telepon ?? this.db.profile.telepon ?? '').trim(),
      lokasi: String(payload.lokasi ?? this.db.profile.lokasi ?? '').trim(),
      avatarUrl: String(payload.avatarUrl ?? this.db.profile.avatarUrl ?? '/assets/avatar-default.jpg').trim(),
      avatarDriveUrl: String(payload.avatarDriveUrl ?? this.db.profile.avatarDriveUrl ?? '').trim(),
      statusOnline: payload.statusOnline !== undefined ? Boolean(payload.statusOnline) : true,
      updatedAt: nowISO(),
    };
    this.db.lastUpdated = nowISO();
    this._saveSync();
    return this.db.profile;
  }

  addHistory({ actor, action, module, recordKode, summary, driveSynced = false, driveFileUrl = DRIVE_FOLDER_URL }) {
    const entry = {
      id: crypto.randomUUID(),
      timestamp: nowISO(),
      actor: actor || this.db.profile.nama || 'Karyawan',
      action,
      module,
      recordKode: recordKode || '-',
      summary,
      driveSynced,
      driveFileUrl,
    };
    this.db.history.unshift(entry);
    if (this.db.history.length > 120) {
      this.db.history = this.db.history.slice(0, 120);
    }
    this._saveSync();
    return entry;
  }

  getGasWebAppUrl() {
    if (process.env.APPS_SCRIPT_URL) return String(process.env.APPS_SCRIPT_URL).trim();
    if (this.db && this.db.gasWebAppUrl !== undefined) {
      return String(this.db.gasWebAppUrl || '').trim();
    }
    return DEFAULT_GAS_WEB_APP_URL;
  }

  setGasWebAppUrl(url) {
    this.db.gasWebAppUrl = String(url || '').trim();
    this.db.lastUpdated = nowISO();
    this._saveSync();
    return this.db.gasWebAppUrl;
  }

  setRecordDriveFolder(moduleName, id, { driveFolderId, driveFolderUrl }) {
    const list = this.db.records[moduleName];
    if (!Array.isArray(list)) return null;
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    list[idx] = {
      ...list[idx],
      driveFolderId: driveFolderId || list[idx].driveFolderId || '',
      driveFolderUrl: driveFolderUrl || list[idx].driveFolderUrl || '',
    };
    this._saveSync();
    return list[idx];
  }

  applyDriveFolderMap(folderMap) {
    if (!folderMap || typeof folderMap !== 'object') return false;
    let changed = false;
    for (const mod of MODULES) {
      const list = this.db.records[mod];
      if (!Array.isArray(list)) continue;
      for (let i = 0; i < list.length; i++) {
        const rec = list[i];
        const hit = folderMap[rec.id] || folderMap[rec.kode];
        if (!hit) continue;
        if (hit.moduleName && hit.moduleName !== mod) continue;
        const nextId = hit.driveFolderId || rec.driveFolderId || '';
        const nextUrl = hit.driveFolderUrl || rec.driveFolderUrl || '';
        const patch = {};
        if (nextId !== (rec.driveFolderId || '')) patch.driveFolderId = nextId;
        if (nextUrl !== (rec.driveFolderUrl || '')) patch.driveFolderUrl = nextUrl;
        if (hit.attachmentsSaved && typeof hit.attachmentsSaved === 'object') {
          patch._syncedAttachments = this._mergeSyncedAttachments(rec, hit.attachmentsSaved);
          changed = true;
        }
        if (Object.keys(patch).length > 0) {
          list[i] = { ...rec, ...patch };
          changed = true;
        }
      }
    }
    if (changed) {
      this._saveSync();
    }
    return changed;
  }

  _mergeSyncedAttachments(rec, attachmentsSaved, syncedSnapshot = null) {
    if (!attachmentsSaved || typeof attachmentsSaved !== 'object') return rec._syncedAttachments;
    const prev = rec._syncedAttachments && typeof rec._syncedAttachments === 'object' ? rec._syncedAttachments : {};
    const snap = syncedSnapshot || rec;
    const next = { ...prev, mutasi: { ...(prev.mutasi || {}) }, slots: { ...(prev.slots || {}) } };
    const topFields = ['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile'];
    for (const f of topFields) {
      if (attachmentsSaved[f] && attachmentsSaved[f].fileId) {
        const curVal = String(rec[f] || '').trim();
        const snapVal = String(snap[f] || '').trim();
        // Only apply synced meta if record field didn't change to something else while background sync ran
        if (curVal === snapVal) {
          next[f] = {
            ...attachmentsSaved[f],
            localUrl: curVal.startsWith('/uploads/') ? curVal : (attachmentsSaved[f].localUrl || ''),
          };
        }
      }
    }
    if (attachmentsSaved.slots && typeof attachmentsSaved.slots === 'object') {
      const curSlots = Array.isArray(rec.slots) ? rec.slots : [];
      const snapSlots = Array.isArray(snap.slots) ? snap.slots : [];
      for (const [k, meta] of Object.entries(attachmentsSaved.slots)) {
        if (!meta || !meta.fileId) continue;
        const mIdx = Number.parseInt(String(k).replace(/^slot_/, ''), 10) - 1;
        if (Number.isInteger(mIdx) && mIdx >= 0 && mIdx < 16) {
          const curVal = String(curSlots[mIdx]?.foto || '').trim();
          const snapVal = String(snapSlots[mIdx]?.foto || '').trim();
          if (curVal && curVal === snapVal) {
            next.slots[k] = {
              ...meta,
              localUrl: curVal.startsWith('/uploads/') ? curVal : (meta.localUrl || ''),
            };
          }
        }
      }
    }
    if (attachmentsSaved.mutasi && typeof attachmentsSaved.mutasi === 'object') {
      const curMutasiMap = new Map((rec.mutasiLog || []).map((m) => [String(m?.id || ''), m]));
      const snapMutasiMap = new Map((snap.mutasiLog || []).map((m) => [String(m?.id || ''), m]));
      for (const [k, meta] of Object.entries(attachmentsSaved.mutasi)) {
        if (!meta || !meta.fileId) continue;
        const mId = k.replace(/^(in_|out_)/, '');
        const isIn = k.startsWith('in_');
        const fieldName = isIn ? 'invoiceMasuk' : 'buktiKeluar';
        const curEntry = curMutasiMap.get(mId);
        const snapEntry = snapMutasiMap.get(mId);
        if (curEntry && snapEntry && String(curEntry[fieldName] || '').trim() === String(snapEntry[fieldName] || '').trim()) {
          const curVal = String(curEntry[fieldName] || '').trim();
          next.mutasi[k] = {
            ...meta,
            localUrl: curVal.startsWith('/uploads/') ? curVal : (meta.localUrl || ''),
          };
        }
      }
    }
    return next;
  }

  applyRecordSyncResult(moduleName, id, { driveFolderId, driveFolderUrl, attachmentsSaved, syncedRecordSnapshot } = {}) {
    const list = this.db.records[moduleName];
    if (!Array.isArray(list)) return null;
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    const rec = list[idx];
    const processedTrash = new Set(Array.isArray(syncedRecordSnapshot?._trashedDriveFileIds) ? syncedRecordSnapshot._trashedDriveFileIds : []);
    const remainingTrash = Array.isArray(rec._trashedDriveFileIds)
      ? rec._trashedDriveFileIds.filter((tid) => !processedTrash.has(tid))
      : [];
    const mergedSynced = attachmentsSaved
      ? this._mergeSyncedAttachments(rec, attachmentsSaved, syncedRecordSnapshot)
      : rec._syncedAttachments;
    const updated = {
      ...rec,
      driveFolderId: driveFolderId || rec.driveFolderId || '',
      driveFolderUrl: driveFolderUrl || rec.driveFolderUrl || '',
      ...(mergedSynced ? { _syncedAttachments: mergedSynced } : {}),
    };
    if (remainingTrash.length > 0) {
      updated._trashedDriveFileIds = remainingTrash;
    } else {
      delete updated._trashedDriveFileIds;
    }
    list[idx] = updated;
    this._saveSync();
    return list[idx];
  }

  markDriveSynced(driveFilesMap) {
    const now = nowISO();
    this.db.lastDriveSync = now;
    if (driveFilesMap) {
      this.db.driveFiles = { ...this.db.driveFiles, ...driveFilesMap };
    }
    if (this.db.history.length > 0) {
      this.db.history[0].driveSynced = true;
    }
    this._saveSync();
  }

  toTableData(moduleName) {
    const safeLink = (val) => {
      const s = String(val ?? '').trim();
      if (!s) return '-';
      if (s.startsWith('data:')) return 'Media Tersimpan (Aplikasi)';
      return s;
    };
    const toDirectDownloadUrl = (val) => {
      const s = safeLink(val);
      const m = s.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (m && m[1]) return `https://drive.google.com/uc?export=download&id=${m[1]}`;
      return s;
    };
    const computeStockRupiah = (r) => {
      const hs = Number(r.hargaSatuan || 0);
      const hmRaw = Number(r.hargaMasuk || 0);
      const sm = Number(r.stokMasuk || 0);
      const unitPrice = hs > 0 ? hs : (sm > 0 && hmRaw > 0 ? Math.round(hmRaw / sm) : 0);
      const rpMasuk = hmRaw > 0 ? hmRaw : sm * unitPrice;
      const logsOut = Array.isArray(r.mutasiLog) ? r.mutasiLog.filter((l) => l && l.tipe === 'keluar') : [];
      let loggedOutQty = 0;
      let loggedOutRp = 0;
      for (const l of logsOut) {
        const q = Number(l.jumlah || 0);
        loggedOutQty += q;
        loggedOutRp += Number(l.hargaTotalKeluar || (q * Number(l.hargaSatuan || unitPrice)));
      }
      const totalOutQty = Number(r.stokKeluar || 0);
      const hasExplicitHargaKeluar = r.hargaKeluar !== undefined && r.hargaKeluar !== null && r.hargaKeluar !== '';
      const explicitHargaKeluar = hasExplicitHargaKeluar ? Number(r.hargaKeluar || 0) : 0;
      const explicitUnitKeluar = Number(r.hargaSatuanKeluar || 0);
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
      const rpSisa = Number(r.sisaStok || 0) * unitPrice;
      return { unitPrice, rpMasuk, rpKeluar, rpSisa };
    };
    const getChronologicalMutasiParts = (r) => {
      const raw = Array.isArray(r.mutasiLog) ? r.mutasiLog.slice().reverse() : [];
      const masukLogs = raw.filter((m) => m && m.tipe === 'masuk');
      const keluarLogs = raw.filter((m) => m && m.tipe === 'keluar');
      if (masukLogs.length === 0 && Number(r.stokMasuk || 0) > 0) {
        masukLogs.push({
          id: 'initial',
          tipe: 'masuk',
          tanggal: r.tanggal || '',
          namaPenerima: r.namaPenerima || '',
          vendorMasuk: r.vendorMasuk || '',
          nomorWhatsappVendor: r.nomorWhatsappVendor || '',
          kebutuhan: r.kebutuhan || '',
          invoiceMasuk: r.invoiceMasuk || '',
          jumlah: Number(r.stokMasuk || 0),
          hargaMasuk: Number(r.hargaMasuk || 0),
          hargaSatuan: Number(r.hargaSatuan || 0),
        });
      }
      if (keluarLogs.length === 0 && Number(r.stokKeluar || 0) > 0) {
        const rpStats = computeStockRupiah(r);
        keluarLogs.push({
          id: 'initial-out',
          tipe: 'keluar',
          tanggal: r.tanggal || '',
          namaPenerima: r.namaPenerimaKeluar || '-',
          vendorPenerima: '-',
          kebutuhan: '-',
          buktiKeluar: r.buktiKeluar || '',
          jumlah: Number(r.stokKeluar || 0),
          hargaSatuan: rpStats.unitPrice,
          hargaTotalKeluar: rpStats.rpKeluar,
        });
      }
      return { masukLogs, keluarLogs };
    };

    const records = this.db.records[moduleName] || [];
    if (STOCK_MODULES.includes(moduleName)) {
      const isApd = moduleName === 'stok_bahan_aps_tukang';
      let maxIn = 0;
      let maxOut = 0;
      for (const r of records) {
        const p = getChronologicalMutasiParts(r);
        maxIn = Math.max(maxIn, p.masukLogs.length);
        maxOut = Math.max(maxOut, p.keluarLogs.length);
      }
      const headers = [
        'TGL UPDATE STOK',
        isApd ? 'NAMA ITEM APD TUKANG' : 'NAMA ITEM BAHAN PROMOSI',
        'STOK MASUK',
        'RUPIAH MASUK',
        'STOK KELUAR',
        'RUPIAH KELUAR',
        'SISA STOK',
        'RUPIAH SISA STOK',
        'STATUS STOK',
      ];
      for (let p = 0; p < maxIn; p++) {
        const tag = p === 0 ? '' : ` #${p + 1}`;
        headers.push(
          `STOK MASUK${tag} - TANGGAL MASUK`,
          'NAMA PENERIMA',
          'DARI VENDOR / PERCETAKAN',
          'NOMOR WHATSAPP',
          'UNTUK KEBUTUHAN',
          'JUMLAH MASUK',
          'TOTAL HARGA MASUK',
          'BUKTI FOTO INVOICE'
        );
      }
      for (let q = 0; q < maxOut; q++) {
        const tag = q === 0 ? '' : ` #${q + 1}`;
        headers.push(
          `STOK KELUAR${tag} - TANGGAL KELUAR`,
          'NAMA PENERIMA',
          'UNTUK VENDOR / KONTRAKTOR',
          'UNTUK KEBUTUHAN',
          'JUMLAH KELUAR',
          'TOTAL HARGA KELUAR',
          'BUKTI FOTO KELUAR'
        );
      }
      return {
        headers,
        rows: records.map((r) => {
          const rpStats = computeStockRupiah(r);
          const row = [
            r.tanggal || '',
            r.namaItem || '',
            Number(r.stokMasuk || 0),
            Number(rpStats.rpMasuk || 0),
            Number(r.stokKeluar || 0),
            Number(rpStats.rpKeluar || 0),
            Number(r.sisaStok || 0),
            Number(rpStats.rpSisa || 0),
            r.statusStok || (r.statusStokManual === 'Tanpa Keterangan' ? '-' : ''),
          ];
          const parts = getChronologicalMutasiParts(r);
          const mutasiSynced = r._syncedAttachments?.mutasi || {};
          for (let p = 0; p < maxIn; p++) {
            const mIn = p < parts.masukLogs.length ? parts.masukLogs[p] : null;
            if (mIn) {
              const totalMasukRp = Number(
                mIn.hargaMasuk || (Number(mIn.jumlah || 0) * Number(mIn.hargaSatuan || rpStats.unitPrice || 0))
              );
              const syncedInv = mutasiSynced[`in_${mIn.id || p}`] || (parts.masukLogs.length === 1 ? r._syncedAttachments?.invoiceMasuk : null);
              row.push(
                mIn.tanggal || '',
                mIn.namaPenerima || r.namaPenerima || '-',
                mIn.vendorMasuk || r.vendorMasuk || '-',
                mIn.nomorWhatsappVendor || r.nomorWhatsappVendor || '-',
                mIn.kebutuhan || r.kebutuhan || '-',
                Number(mIn.jumlah || 0),
                totalMasukRp,
                safeLink(syncedInv?.fileUrl || mIn.invoiceMasuk)
              );
            } else {
              row.push('', '', '', '', '', '', '', '');
            }
          }
          for (let q = 0; q < maxOut; q++) {
            const mOut = q < parts.keluarLogs.length ? parts.keluarLogs[q] : null;
            if (mOut) {
              const totalKeluarRp = Number(
                mOut.hargaTotalKeluar || (Number(mOut.jumlah || 0) * Number(mOut.hargaSatuan || rpStats.unitPrice || 0))
              );
              const syncedBk = mutasiSynced[`out_${mOut.id || q}`] || (parts.keluarLogs.length === 1 ? r._syncedAttachments?.buktiKeluar : null);
              row.push(
                mOut.tanggal || '',
                mOut.namaPenerima || '-',
                mOut.vendorPenerima || '-',
                mOut.kebutuhan || '-',
                Number(mOut.jumlah || 0),
                totalKeluarRp,
                safeLink(syncedBk?.fileUrl || mOut.buktiKeluar)
              );
            } else {
              row.push('', '', '', '', '', '', '');
            }
          }
          return row;
        }),
      };
    }
    if (moduleName === 'content_promosi') {
      return {
        headers: [
          'TANGGAL UPDATE',
          'NAMA CONTENT',
          'KEGIATAN LAINNYA',
          'NAMA PROYEK',
          'LIHAT CONTENT',
          'STATUS CONTENT',
          'TGL POSTING',
          'SOSIAL MEDIA',
          'AKSI',
        ],
        rows: records.map((r) => {
          const sosmedName = r.sosialMedia || r.platform || '';
          const sosmedUrl = normalizeSosmedUrl(r.linkSosmed);
          return [
            r.tanggal || '',
            r.namaContent || r.judul || '',
            r.kegiatanLainnya || '-',
            r.namaProyek || '-',
            safeLink(r.driveUrl || r.linkAsset),
            r.statusContent || r.status || '',
            r.tglTargetPosting || r.tanggal || '',
            sosmedUrl ? `${sosmedName} - ${sosmedUrl}` : sosmedName,
            r.driveFolderUrl || MODULE_META.content_promosi.driveFolderUrl || '-',
          ];
        }),
      };
    }
    if (moduleName === 'e_katalog') {
      return {
        headers: [
          'NAMA E-KATALOG & MATERIAL',
          'LIHAT KATALOG',
          'DOWNLOAD KATALOG',
          'AKSI',
          'TANGGAL UPDATE',
        ],
        rows: records.map((r) => [
          r.namaProduk || '',
          safeLink(r.driveUrl || r.linkFile),
          toDirectDownloadUrl(r.driveUrl || r.linkFile),
          r.driveFolderUrl || MODULE_META.e_katalog.driveFolderUrl || '-',
          r.tanggal || '',
        ]),
      };
    }
    if (moduleName === 'stiker_material') {
      return {
        headers: ['Kode Stiker', 'Tanggal Request', 'Nama Material', 'Jenis Stiker', 'Ukuran', 'Bahan', 'Jumlah Cetak', 'Vendor', 'Status', 'File Desain', 'PIC', 'Catatan'],
        rows: records.map((r) => [r.kode, r.tanggal, r.namaMaterial, r.jenisStiker, r.ukuran, r.bahan, r.jumlahCetak, r.vendor, r.status, safeLink(r.fileDesain), r.pic, r.catatan]),
      };
    }
    if (moduleName === 'rencana_pameran') {
      return {
        headers: ['Tanggal Mulai', 'Tanggal Selesai', 'Nama Pameran / Event', 'Lokasi', 'Tipe Booth', 'Estimasi Anggaran', 'Kebutuhan Material', 'Target Leads', 'Status', 'PIC', 'Catatan'],
        rows: records.map((r) => [r.tanggal, r.tanggalSelesai, r.namaPameran, r.lokasi, r.tipeBooth, r.estimasiAnggaran, r.kebutuhanMaterial, r.targetLeads, r.status, r.pic, r.catatan]),
      };
    }
    if (moduleName === 'sample_proyek') {
      return {
        headers: ['Kode', 'Nama Material', 'Untuk Proyek', 'Nama Penerima', 'Nomor WA Penerima', 'Tgl Sample Sampai', 'Tgl Kirim Sample', 'Nama Pengirim', 'Nama Distributor/Pabrik', 'Expedisi Pengiriman', 'Status Sample', 'Folder Drive'],
        rows: records.map((r) => [
          r.kode || '',
          r.namaMaterial || '',
          r.untukProyek || '',
          r.namaPenerima || '',
          r.waPenerima || '',
          r.tglSampai || '',
          r.tglKirim || '',
          r.namaPengirim || '',
          r.namaDistributor || '',
          r.expedisi || '',
          r.statusSample || '',
          r.driveFolderUrl || '',
        ]),
      };
    }
    if (moduleName === 'id_tukang') {
      return {
        headers: ['Tanggal Update', 'Nama Proyek', 'Supervisor Proyek', 'Jumlah ID Terisi', 'Folder Drive'],
        rows: records.map((r) => {
          const filledCount = Array.isArray(r.slots)
            ? r.slots.filter((s) => String(s?.nama || '').trim() || String(s?.foto || '').trim()).length
            : 0;
          return [
            r.tanggal || '',
            r.namaProyek || '',
            r.supervisor || '',
            `${filledCount} / 8 ID`,
            r.driveFolderUrl || r.supervisorFolderUrl || '-',
          ];
        }),
      };
    }
    if (moduleName === 'profil_riwayat') {
      return {
        headers: ['Waktu', 'Karyawan', 'Aksi', 'Menu', 'Kode Data', 'Ringkasan', 'Status Drive'],
        rows: this.db.history.map((h) => [h.timestamp, h.actor, h.action, h.module, h.recordKode, h.summary, h.driveSynced ? 'Tersinkron' : 'Lokal']),
      };
    }
    return { headers: [], rows: [] };
  }

  toCsv(moduleName) {
    const esc = (val) => {
      const s = String(val ?? '');
      if (s.includes('"') || s.includes(',') || s.includes('\n') || s.includes('\r')) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    };
    const { headers, rows } = this.toTableData(moduleName);
    if (!headers.length) return '';
    const lines = [headers.map(esc).join(',')];
    for (const row of rows) {
      lines.push(row.map(esc).join(','));
    }
    return '\uFEFF' + lines.join('\r\n');
  }
}
