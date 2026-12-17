<?php
/**
 * api.php — Backend Online Multi-Perangkat Website Operasional Marketing
 * Kompatibel dengan PHP 7.4+ / 8.x pada cPanel, Hostinger, Rumahweb, Niagahoster, Apache, Nginx, atau PHP built-in server.
 * Penyimpanan terpusat di folder ./data/ (db.json, uploads/, drive-staging/) dengan flock() file locking.
 */

declare(strict_types=1);

@ini_set('display_errors', '0');
error_reporting(E_ALL);

const LOGIN_USERNAME = 'Ismail';
const LOGIN_PASSWORD = 'Agra123';
const DRIVE_FOLDER_ID = '1cMvAKbo0Eir9w5fYIdbasdEUvDfCxuKU';
const DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1cMvAKbo0Eir9w5fYIdbasdEUvDfCxuKU';
const GSHEETS_SPREADSHEET_ID = '13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM';
const GSHEETS_SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM/edit';

// URL Google Apps Script Web App terhubung langsung ke 6 Folder Drive & 6 Tab Google Sheets
const DRIVE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbznPifAUWhyuztNPjBJg77-Nb84B4U53I7qucx20N8ghAbbf3WqG2hVmC22n0ebLoyjJg/exec';

const DATA_DIR = __DIR__ . '/data';
const DB_PATH = DATA_DIR . '/db.json';
const LOCK_PATH = DATA_DIR . '/db.lock';
const UPLOADS_DIR = DATA_DIR . '/uploads';
const STAGING_DIR = DATA_DIR . '/drive-staging';

const MODULES = [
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

const ID_TUKANG_SUPERVISORS = [
    'Pak Joko' => [
        'name' => 'Pak Joko',
        'folderId' => '1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
        'folderUrl' => 'https://drive.google.com/drive/folders/1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
    ],
    'Pak Mahir' => [
        'name' => 'Pak Mahir',
        'folderId' => '1Qa12zay553Z9RODvXau1q9kvGboDEDVx',
        'folderUrl' => 'https://drive.google.com/drive/folders/1Qa12zay553Z9RODvXau1q9kvGboDEDVx',
    ],
    'Pak Andi' => [
        'name' => 'Pak Andi',
        'folderId' => '1AsUDV4sozaiLrcifz29qMlbmxMmjCqJ3',
        'folderUrl' => 'https://drive.google.com/drive/folders/1AsUDV4sozaiLrcifz29qMlbmxMmjCqJ3',
    ],
    'Pak Eko' => [
        'name' => 'Pak Eko',
        'folderId' => '1Ap4r0mlfnGvsBhmgCMcqB-goIQR6mBoJ',
        'folderUrl' => 'https://drive.google.com/drive/folders/1Ap4r0mlfnGvsBhmgCMcqB-goIQR6mBoJ',
    ],
    'Pak Kohar' => [
        'name' => 'Pak Kohar',
        'folderId' => '16_s-dsvwYRu1XBTa9Iig4x-q4G-0yv_A',
        'folderUrl' => 'https://drive.google.com/drive/folders/16_s-dsvwYRu1XBTa9Iig4x-q4G-0yv_A',
    ],
    'Koh Andre' => [
        'name' => 'Koh Andre',
        'folderId' => '1kHO0D9mMU0AlTS8UuGH6HjQSZcUygap2',
        'folderUrl' => 'https://drive.google.com/drive/folders/1kHO0D9mMU0AlTS8UuGH6HjQSZcUygap2',
    ],
];

const STOCK_MODULES = ['stok_promosi', 'stok_promosi_wavin', 'stok_promosi_conwood', 'stok_bahan_aps_tukang', 'stok_pentaris_promosi'];

const CONTENT_SOSMED_OPTIONS = [
    'Reels Instagram',
    'Feeds Instagram',
    'Reels Facebook',
    'Feeds Facebook',
    'Reels Tiktok',
    'Reels Youtube',
    'Youtube',
];

const CONTENT_STATUS_OPTIONS = [
    'Belum Edit',
    'Sedang Edit',
    'Revisi Content',
    'Content Selesai Terposting',
];

const MODULE_META = [
    'stok_promosi' => [
        'label' => 'Stok Promosi Agra',
        'prefix' => 'STK',
        'csv' => 'Data_Stok_Promosi.csv',
        'driveFolderId' => '1ZOJQic_4ipO8E8RtFTop_fbJn4thGRqQ',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1ZOJQic_4ipO8E8RtFTop_fbJn4thGRqQ',
        'subfolderField' => 'namaItem',
        'sheetName' => 'Stok Promosi',
        'sheetGid' => '0',
    ],
    'stok_promosi_wavin' => [
        'label' => 'Stok Promosi Wavin',
        'prefix' => 'WVN',
        'csv' => 'Data_Stok_Promosi_Wavin.csv',
        'driveFolderId' => '1ICkfNS3X7eOup9WY2pGoF1hl8pFWj-z-',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1ICkfNS3X7eOup9WY2pGoF1hl8pFWj-z-',
        'subfolderField' => 'namaItem',
        'sheetName' => 'Stok Promosi Wavin',
        'sheetGid' => '813175984',
    ],
    'stok_promosi_conwood' => [
        'label' => 'Stok Promosi Conwood',
        'prefix' => 'CNW',
        'csv' => 'Data_Stok_Promosi_Conwood.csv',
        'driveFolderId' => '1pacUpYUFVmrc3rB-lnjR_0nnWNy1pO45',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1pacUpYUFVmrc3rB-lnjR_0nnWNy1pO45',
        'subfolderField' => 'namaItem',
        'sheetName' => 'Stok Promosi Conwood',
        'sheetGid' => '1430505794',
    ],
    'content_promosi' => [
        'label' => 'Content Promosi',
        'prefix' => 'CNT',
        'csv' => 'Data_Content_Promosi.csv',
        'driveFolderId' => '14DpWnTTTnlTe0bWAHOYzRvqf8qARWE48',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/14DpWnTTTnlTe0bWAHOYzRvqf8qARWE48',
        'subfolderField' => 'namaContent',
        'sheetName' => 'Content Promosi',
        'sheetGid' => '1150498880',
    ],
    'e_katalog' => [
        'label' => 'E-Katalog',
        'prefix' => 'KAT',
        'csv' => 'Data_E_Katalog.csv',
        'driveFolderId' => '1AnFxtSCokHFWR7pQpStIeu7G94MevdbT',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1AnFxtSCokHFWR7pQpStIeu7G94MevdbT',
        'subfolderField' => 'namaProduk',
        'sheetName' => 'E-Katalog',
        'sheetGid' => '1664971073',
    ],
    'stok_bahan_aps_tukang' => [
        'label' => 'Stok APD Tukang',
        'prefix' => 'APS',
        'csv' => 'Data_Stok_Bahan_APS_Tukang.csv',
        'driveFolderId' => '1xz3qJBjkJz-gxyFsMvf7AIVCspsviKLS',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1xz3qJBjkJz-gxyFsMvf7AIVCspsviKLS',
        'subfolderField' => 'namaItem',
        'sheetName' => 'Stok APD Tukang',
        'sheetGid' => '512330756',
    ],
    'stok_pentaris_promosi' => [
        'label' => 'Stok Pentaris Promosi',
        'prefix' => 'PNT',
        'csv' => 'Data_Stok_Pentaris_Promosi.csv',
        'driveFolderId' => '1W-qNDQZJjLabo9Uymr7muxSmQCpeVec7',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1W-qNDQZJjLabo9Uymr7muxSmQCpeVec7',
        'subfolderField' => 'namaItem',
        'sheetName' => 'Stok Pentaris Promosi',
        'sheetGid' => '902737220',
    ],
    'stiker_material' => ['label' => 'Edit Stiker Material', 'prefix' => 'STR', 'csv' => 'Data_Edit_Stiker_Material.csv'],
    'rencana_pameran' => ['label' => 'Rencana Pameran', 'prefix' => 'PMR', 'csv' => 'Data_Rencana_Pameran.csv'],
    'sample_proyek' => [
        'label' => 'Sample Proyek',
        'prefix' => 'SMP',
        'csv' => 'Data_Sample_Proyek.csv',
        'driveFolderId' => '1THMxbC8HP1FL5JxtD_0IjtyIhfTigFpc',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1THMxbC8HP1FL5JxtD_0IjtyIhfTigFpc',
        'subfolderField' => 'untukProyek',
        'sheetName' => 'Data Sample',
        'sheetGid' => '1766903304',
    ],
    'id_tukang' => [
        'label' => 'ID/Kartu Nama Tukang',
        'prefix' => 'IDT',
        'csv' => 'Data_ID_Kartu_Nama_Tukang.csv',
        'driveFolderId' => '1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
        'driveFolderUrl' => 'https://drive.google.com/drive/folders/1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
        'subfolderField' => 'namaProyek',
        'supervisorFolders' => ID_TUKANG_SUPERVISORS,
        'sheetName' => '',
    ],
];

const MIME_MAP = [
    'html' => 'text/html; charset=utf-8',
    'htm'  => 'text/html; charset=utf-8',
    'css'  => 'text/css; charset=utf-8',
    'js'   => 'application/javascript; charset=utf-8',
    'json' => 'application/json; charset=utf-8',
    'jpg'  => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'png'  => 'image/png',
    'gif'  => 'image/gif',
    'webp' => 'image/webp',
    'svg'  => 'image/svg+xml',
    'bmp'  => 'image/bmp',
    'mp4'  => 'video/mp4',
    'webm' => 'video/webm',
    'mov'  => 'video/quicktime',
    'm4v'  => 'video/mp4',
    'ogv'  => 'video/ogg',
    'ogg'  => 'video/ogg',
    'pdf'  => 'application/pdf',
    'csv'  => 'text/csv; charset=utf-8',
    'txt'  => 'text/plain; charset=utf-8',
];

function setCorsHeaders(): void {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
}

setCorsHeaders();
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function ensureDirectories(): void {
    foreach ([DATA_DIR, UPLOADS_DIR, STAGING_DIR] as $dir) {
        if (!is_dir($dir)) {
            @mkdir($dir, 0755, true);
        }
    }
    // Block directory listing and script execution inside data/ across Apache/Nginx/LiteSpeed
    $guardPhp = DATA_DIR . '/index.php';
    if (!file_exists($guardPhp)) {
        @file_put_contents($guardPhp, "<?php http_response_code(403); exit;\n");
    }
    $uploadsGuard = UPLOADS_DIR . '/index.php';
    if (!file_exists($uploadsGuard)) {
        @file_put_contents($uploadsGuard, "<?php http_response_code(403); exit;\n");
    }
    $htaccess = DATA_DIR . '/.htaccess';
    if (!file_exists($htaccess)) {
        @file_put_contents($htaccess, "Options -Indexes\n<FilesMatch \"\\.(json|lock|csv|php)$\">\n  Order Allow,Deny\n  Deny from all\n</FilesMatch>\n");
    }
}

function sendJson(int $status, array $payload): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate');
    if (PHP_SAPI === 'cli-server') {
        header('Connection: close');
    }
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function readJsonInput(): array {
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return $_POST ?: [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : ($_POST ?: []);
}

function uuidV4(): string {
    $data = random_bytes(16);
    $data[6] = chr((ord($data[6]) & 0x0f) | 0x40);
    $data[8] = chr((ord($data[8]) & 0x3f) | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}

function nowIso(): string {
    return gmdate('Y-m-d\TH:i:s.000\Z');
}

function todayIso(): string {
    return date('Y-m-d');
}

function normalizeSosmedUrl(?string $rawUrl): string {
    $s = trim((string)($rawUrl ?? ''));
    if ($s === '') return '';
    if (preg_match('/^https?:\/\//i', $s)) return $s;
    if (preg_match('/^(javascript|data|vbscript):/i', $s)) return '';
    if (preg_match('/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i', $s)) return 'https://' . $s;
    return '';
}

function computeStockStatus(int $sisaStok): string {
    if ($sisaStok <= 0) return 'Stok Habis';
    if ($sisaStok <= 30) return 'Stok Menipis';
    return 'Stok Aman';
}

function resolveStockStatus(int $sisaStok, $manual = ''): string {
    $m = trim((string)$manual);
    if ($m === 'Tanpa Keterangan') return '';
    if (in_array($m, ['Stok Menipis', 'Stok Aman', 'Stok Habis'], true)) return $m;
    return computeStockStatus($sisaStok);
}

function normalizeStatusManual(int $sisaStok, $raw): string {
    $m = trim((string)$raw);
    if (!in_array($m, ['Stok Menipis', 'Stok Aman', 'Stok Habis', 'Tanpa Keterangan'], true)) return '';
    return $m === computeStockStatus($sisaStok) ? '' : $m;
}

function makeSampleImageUri(string $badge, string $title, string $subtitle, string $bg1 = '#1e3a8a', string $bg2 = '#2563eb'): string {
    $e = static fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_XML1, 'UTF-8');
    $svg = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' . $e($bg1) . '"/><stop offset="100%" stop-color="' . $e($bg2) . '"/></linearGradient></defs><rect width="640" height="400" rx="22" fill="url(#g)"/><circle cx="560" cy="60" r="85" fill="rgba(255,255,255,0.09)"/><rect x="38" y="40" width="210" height="32" rx="16" fill="rgba(255,255,255,0.2)"/><text x="143" y="61" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">' . $e($badge) . '</text><text x="38" y="210" font-family="Arial,sans-serif" font-size="27" font-weight="bold" fill="#ffffff">' . $e($title) . '</text><text x="38" y="248" font-family="Arial,sans-serif" font-size="16" fill="rgba(255,255,255,0.9)">' . $e($subtitle) . '</text><rect x="38" y="325" width="245" height="32" rx="8" fill="rgba(15,23,42,0.34)"/><text x="160" y="346" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#e2e8f0" text-anchor="middle">AGRATRUSS OPR MARKETING</text></svg>';
    return 'data:image/svg+xml;base64,' . base64_encode($svg);
}

function createInitialDb(): array {
    $now = nowIso();
    return [
        'version' => 2,
        'driveFolderId' => DRIVE_FOLDER_ID,
        'gasWebAppUrl' => DRIVE_WEBHOOK_URL,
        'lastUpdated' => $now,
        'lastDriveSync' => $now,
        'driveFiles' => [],
        'profile' => [
            'nama' => 'Ismail',
            'jabatan' => 'Marketing Promosi',
            'divisi' => 'Divisi Operasional Marketing',
            'email' => 'ismail@oprmarketing.id',
            'telepon' => '0812-8890-4521',
            'lokasi' => 'Kantor Pusat - Jakarta',
            'avatarUrl' => '',
            'avatarDriveUrl' => '',
            'statusOnline' => true,
            'updatedAt' => $now,
        ],
        'records' => [
            'stok_promosi' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'STK-2026-001',
                    'tanggal' => '2026-11-29',
                    'namaItem' => 'Brosur Lipat 3 Katalog Produk 2026',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI', 'Brosur Lipat 3 Katalog 2026', 'Art Paper 150gsm • Cetak Full Color', '#1e3a8a', '#2563eb'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 250,
                    'stokKeluar' => 150,
                    'sisaStok' => 100,
                    'statusStok' => 'Stok Aman',
                    'vendorMasuk' => 'PT Warna Grafika Utama',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 1250000,
                    'hargaSatuan' => 5000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-25',
                            'vendorMasuk' => 'PT Warna Grafika Utama',
                            'invoiceMasuk' => '',
                            'jumlah' => 250,
                            'hargaMasuk' => 1250000,
                            'hargaSatuan' => 5000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-29',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorPenerima' => 'Kontraktor Mitra Bekasi',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Distribusi tim sales wilayah Bekasi',
                            'jumlah' => 150,
                            'hargaSatuan' => 5000,
                            'hargaTotalKeluar' => 750000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STK-2026-002',
                    'tanggal' => '2026-11-28',
                    'namaItem' => 'Roll Up Banner Portable 85x200 cm',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI', 'Roll Up Banner 85x200 cm', 'Stand Aluminium + Bahan Albatros', '#0f766e', '#14b8a6'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 45,
                    'stokKeluar' => 20,
                    'sisaStok' => 25,
                    'statusStok' => 'Stok Menipis',
                    'vendorMasuk' => 'Kreasi Outdoor Print',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 6750000,
                    'hargaSatuan' => 150000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-20',
                            'vendorMasuk' => 'Kreasi Outdoor Print',
                            'invoiceMasuk' => '',
                            'jumlah' => 45,
                            'hargaMasuk' => 6750000,
                            'hargaSatuan' => 150000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-28',
                            'namaPenerima' => 'Ismail',
                            'vendorPenerima' => 'Event Pameran Tangerang',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Booth pameran & dealer cabang',
                            'jumlah' => 20,
                            'hargaSatuan' => 150000,
                            'hargaTotalKeluar' => 3000000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STK-2026-003',
                    'tanggal' => '2026-11-26',
                    'namaItem' => 'Kaos Polo Event Logo Perusahaan',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI', 'Kaos Polo Event Logo', 'Cotton Lacoste + Bordir Resmi', '#9a3412', '#ea580c'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 60,
                    'stokKeluar' => 60,
                    'sisaStok' => 0,
                    'statusStok' => 'Stok Habis',
                    'vendorMasuk' => 'Konveksi Nusantara',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 5400000,
                    'hargaSatuan' => 90000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-10',
                            'vendorMasuk' => 'Konveksi Nusantara',
                            'invoiceMasuk' => '',
                            'jumlah' => 60,
                            'hargaMasuk' => 5400000,
                            'hargaSatuan' => 90000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-26',
                            'namaPenerima' => 'Rina Kusuma',
                            'vendorPenerima' => 'Distributor Jawa Barat',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Roadshow Distributor Jawa Barat',
                            'jumlah' => 60,
                            'hargaSatuan' => 90000,
                            'hargaTotalKeluar' => 5400000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STK-2026-004',
                    'tanggal' => '2026-11-24',
                    'namaItem' => 'Spanduk Banner Agen Resmi Agratruss 3x1m',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI', 'Spanduk Agen Agratruss 3x1m', 'Flexi Outdoor 340gsm • Mata Ayam 4 Sisi', '#1e3a8a', '#3b82f6'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 50,
                    'stokKeluar' => 15,
                    'sisaStok' => 35,
                    'statusStok' => 'Stok Aman',
                    'namaPenerima' => 'Andi Wijaya',
                    'vendorMasuk' => 'PT Kreasi Digital Print',
                    'nomorWhatsappVendor' => '0812-7740-8812',
                    'kebutuhan' => 'Branding spanduk toko distributor resmi Agratruss',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 4750000,
                    'hargaSatuan' => 95000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-18',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorMasuk' => 'PT Kreasi Digital Print',
                            'nomorWhatsappVendor' => '0812-7740-8812',
                            'kebutuhan' => 'Branding spanduk toko distributor resmi Agratruss',
                            'invoiceMasuk' => '',
                            'jumlah' => 50,
                            'hargaMasuk' => 4750000,
                            'hargaSatuan' => 95000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-24',
                            'namaPenerima' => 'Budi Santoso',
                            'vendorPenerima' => 'TB Mitra Bangunan Serpong',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pemasangan spanduk toko agen wilayah Tangerang',
                            'jumlah' => 15,
                            'hargaSatuan' => 95000,
                            'hargaTotalKeluar' => 1425000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STK-2026-005',
                    'tanggal' => '2026-11-22',
                    'namaItem' => 'Merchandise Mug & Payung Lipat Logo Agra',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI', 'Mug & Payung Lipat Agra', 'Souvenir Gathering & Mitra Proyek', '#0f766e', '#0ea5e9'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 80,
                    'stokKeluar' => 62,
                    'sisaStok' => 18,
                    'statusStok' => 'Stok Menipis',
                    'namaPenerima' => 'Ismail',
                    'vendorMasuk' => 'CV Souvenir Mandiri',
                    'nomorWhatsappVendor' => '0813-9021-3344',
                    'kebutuhan' => 'Merchandise gathering kontraktor & kunjungan toko',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 3600000,
                    'hargaSatuan' => 45000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-12',
                            'namaPenerima' => 'Ismail',
                            'vendorMasuk' => 'CV Souvenir Mandiri',
                            'nomorWhatsappVendor' => '0813-9021-3344',
                            'kebutuhan' => 'Merchandise gathering kontraktor & kunjungan toko',
                            'invoiceMasuk' => '',
                            'jumlah' => 80,
                            'hargaMasuk' => 3600000,
                            'hargaSatuan' => 45000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-22',
                            'namaPenerima' => 'Rina Kusuma',
                            'vendorPenerima' => 'Gathering Kontraktor Depok',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pembagian souvenir acara temu kontraktor',
                            'jumlah' => 62,
                            'hargaSatuan' => 45000,
                            'hargaTotalKeluar' => 2790000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
            ],
            'stok_promosi_wavin' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'WVN-2026-001',
                    'tanggal' => '2026-11-29',
                    'namaItem' => 'Display Stand Pipa Wavin Standard & AW',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI WAVIN', 'Display Stand Pipa Wavin', 'Rak Display Pipa PVC Standard & AW', '#0369a1', '#0ea5e9'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 100,
                    'stokKeluar' => 30,
                    'sisaStok' => 70,
                    'statusStok' => 'Stok Aman',
                    'namaPenerima' => 'Andi Wijaya',
                    'vendorMasuk' => 'PT Grafika Display Wavin',
                    'kebutuhan' => 'Display rak toko material partner Wavin',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 7500000,
                    'hargaSatuan' => 75000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-22',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorMasuk' => 'PT Grafika Display Wavin',
                            'kebutuhan' => 'Display rak toko material partner Wavin',
                            'invoiceMasuk' => '',
                            'jumlah' => 100,
                            'hargaMasuk' => 7500000,
                            'hargaSatuan' => 75000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-29',
                            'namaPenerima' => 'Tim Sales Wavin Area Barat',
                            'vendorPenerima' => 'TB Sinar Makmur Serpong',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pemasangan display pipa Wavin di toko mitra',
                            'jumlah' => 30,
                            'hargaSatuan' => 75000,
                            'hargaTotalKeluar' => 2250000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'WVN-2026-002',
                    'tanggal' => '2026-11-28',
                    'namaItem' => 'Brosur & Katalog Teknis Pipa Wavin PPR & PVC',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI WAVIN', 'Brosur Pipa Wavin PPR & PVC', 'Art Paper 150gsm • Panduan Teknis', '#1e40af', '#3b82f6'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 120,
                    'stokKeluar' => 95,
                    'sisaStok' => 25,
                    'statusStok' => 'Stok Menipis',
                    'namaPenerima' => 'Ismail',
                    'vendorMasuk' => 'PT Warna Grafika Utama',
                    'kebutuhan' => 'Promosi distributor & kontraktor Wavin',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 1440000,
                    'hargaSatuan' => 12000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-18',
                            'namaPenerima' => 'Ismail',
                            'vendorMasuk' => 'PT Warna Grafika Utama',
                            'kebutuhan' => 'Promosi distributor & kontraktor Wavin',
                            'invoiceMasuk' => '',
                            'jumlah' => 120,
                            'hargaMasuk' => 1440000,
                            'hargaSatuan' => 12000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-28',
                            'namaPenerima' => 'Rina Kusuma',
                            'vendorPenerima' => 'Kontraktor MEP Nusantara',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Presentasi proyek pipa air bersih Wavin PPR',
                            'jumlah' => 95,
                            'hargaSatuan' => 12000,
                            'hargaTotalKeluar' => 1140000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'WVN-2026-003',
                    'tanggal' => '2026-11-26',
                    'namaItem' => 'Spanduk Banner Agen Resmi Pipa Wavin 3x1m',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI WAVIN', 'Spanduk Agen Resmi Wavin', 'Flexi 340gsm • Ukuran 3x1 Meter', '#0f766e', '#14b8a6'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 40,
                    'stokKeluar' => 40,
                    'sisaStok' => 0,
                    'statusStok' => 'Stok Habis',
                    'namaPenerima' => 'Budi Santoso',
                    'vendorMasuk' => 'Kreasi Outdoor Print',
                    'kebutuhan' => 'Branding spanduk toko bangunan resmi Wavin',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 3800000,
                    'hargaSatuan' => 95000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-12',
                            'namaPenerima' => 'Budi Santoso',
                            'vendorMasuk' => 'Kreasi Outdoor Print',
                            'kebutuhan' => 'Branding spanduk toko bangunan resmi Wavin',
                            'invoiceMasuk' => '',
                            'jumlah' => 40,
                            'hargaMasuk' => 3800000,
                            'hargaSatuan' => 95000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-26',
                            'namaPenerima' => 'Tim Branding Jabodetabek',
                            'vendorPenerima' => 'Jaringan Toko Mitra Wavin',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pemasangan spanduk toko distributor Q4',
                            'jumlah' => 40,
                            'hargaSatuan' => 95000,
                            'hargaTotalKeluar' => 3800000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'WVN-2026-004',
                    'tanggal' => '2026-11-24',
                    'namaItem' => 'Papan Nama Toko Bahan Bangunan Wavin 120x60cm',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI WAVIN', 'Papan Nama Toko Wavin', 'Plat Galvanis + Cutting Sticker', '#1d4ed8', '#38bdf8'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 45,
                    'stokKeluar' => 10,
                    'sisaStok' => 35,
                    'statusStok' => 'Stok Aman',
                    'namaPenerima' => 'Andi Wijaya',
                    'vendorMasuk' => 'PT Sinar Reklame Jakarta',
                    'nomorWhatsappVendor' => '0812-6655-4410',
                    'kebutuhan' => 'Branding papan nama toko distributor pipa Wavin',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 6750000,
                    'hargaSatuan' => 150000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-16',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorMasuk' => 'PT Sinar Reklame Jakarta',
                            'nomorWhatsappVendor' => '0812-6655-4410',
                            'kebutuhan' => 'Branding papan nama toko distributor pipa Wavin',
                            'invoiceMasuk' => '',
                            'jumlah' => 45,
                            'hargaMasuk' => 6750000,
                            'hargaSatuan' => 150000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-24',
                            'namaPenerima' => 'Budi Santoso',
                            'vendorPenerima' => 'TB Sumber Rejeki Bekasi',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pemasangan papan nama agen resmi Wavin',
                            'jumlah' => 10,
                            'hargaSatuan' => 150000,
                            'hargaTotalKeluar' => 1500000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'WVN-2026-005',
                    'tanggal' => '2026-11-22',
                    'namaItem' => 'Kaos Teknisi & Tukang Pipa Wavin Official',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI WAVIN', 'Kaos Teknisi Pipa Wavin', 'Cotton Combed 24s • Sablon Plastisol', '#0369a1', '#0284c7'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 100,
                    'stokKeluar' => 80,
                    'sisaStok' => 20,
                    'statusStok' => 'Stok Menipis',
                    'namaPenerima' => 'Ismail',
                    'vendorMasuk' => 'Konveksi Karya Mandiri',
                    'nomorWhatsappVendor' => '0815-8820-9911',
                    'kebutuhan' => 'Seragam pelatihan aplikator & plumbing Wavin',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 5500000,
                    'hargaSatuan' => 55000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-10',
                            'namaPenerima' => 'Ismail',
                            'vendorMasuk' => 'Konveksi Karya Mandiri',
                            'nomorWhatsappVendor' => '0815-8820-9911',
                            'kebutuhan' => 'Seragam pelatihan aplikator & plumbing Wavin',
                            'invoiceMasuk' => '',
                            'jumlah' => 100,
                            'hargaMasuk' => 5500000,
                            'hargaSatuan' => 55000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-22',
                            'namaPenerima' => 'Rina Kusuma',
                            'vendorPenerima' => 'Komunitas Plumbing Tangerang',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pelatihan instalasi pipa PPR Wavin',
                            'jumlah' => 80,
                            'hargaSatuan' => 55000,
                            'hargaTotalKeluar' => 4400000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
            ],
            'stok_promosi_conwood' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'CNW-2026-001',
                    'tanggal' => '2026-11-29',
                    'namaItem' => 'Sample Board Panel Dinding Conwood Decorative',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI CONWOOD', 'Sample Board Conwood Panel', 'Display Box Woodgrain & Decorative', '#78350f', '#d97706'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 90,
                    'stokKeluar' => 35,
                    'sisaStok' => 55,
                    'statusStok' => 'Stok Aman',
                    'namaPenerima' => 'Andi Wijaya',
                    'vendorMasuk' => 'CV Kreasi Display Interior',
                    'kebutuhan' => 'Sample display arsitek & kontraktor Conwood',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 7650000,
                    'hargaSatuan' => 85000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-21',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorMasuk' => 'CV Kreasi Display Interior',
                            'kebutuhan' => 'Sample display arsitek & kontraktor Conwood',
                            'invoiceMasuk' => '',
                            'jumlah' => 90,
                            'hargaMasuk' => 7650000,
                            'hargaSatuan' => 85000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-29',
                            'namaPenerima' => 'Arif Rahman',
                            'vendorPenerima' => 'Studio Arsitektur Urban BSD',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Sample material fasad & plafon proyek perumahan',
                            'jumlah' => 35,
                            'hargaSatuan' => 85000,
                            'hargaTotalKeluar' => 2975000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNW-2026-002',
                    'tanggal' => '2026-11-28',
                    'namaItem' => 'Brosur Inspirasi Fasad & Deck Conwood 2026',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI CONWOOD', 'Brosur Fasad & Deck Conwood', 'Art Carton 210gsm • Full Color', '#9a3412', '#ea580c'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 80,
                    'stokKeluar' => 55,
                    'sisaStok' => 25,
                    'statusStok' => 'Stok Menipis',
                    'namaPenerima' => 'Ismail',
                    'vendorMasuk' => 'PT Warna Grafika Utama',
                    'kebutuhan' => 'Pameran properti & katalog showroom Conwood',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 1200000,
                    'hargaSatuan' => 15000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-19',
                            'namaPenerima' => 'Ismail',
                            'vendorMasuk' => 'PT Warna Grafika Utama',
                            'kebutuhan' => 'Pameran properti & katalog showroom Conwood',
                            'invoiceMasuk' => '',
                            'jumlah' => 80,
                            'hargaMasuk' => 1200000,
                            'hargaSatuan' => 15000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-28',
                            'namaPenerima' => 'Ismail',
                            'vendorPenerima' => 'Event Pameran Tangerang',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pembagian brosur booth pameran properti',
                            'jumlah' => 55,
                            'hargaSatuan' => 15000,
                            'hargaTotalKeluar' => 825000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNW-2026-003',
                    'tanggal' => '2026-11-26',
                    'namaItem' => 'X-Banner Promosi Plafon & Lisplank Conwood',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI CONWOOD', 'X-Banner Conwood 60x160', 'Rangka Aluminium + Albatros Matte', '#15803d', '#22c55e'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 30,
                    'stokKeluar' => 30,
                    'sisaStok' => 0,
                    'statusStok' => 'Stok Habis',
                    'namaPenerima' => 'Rina Kusuma',
                    'vendorMasuk' => 'Kreasi Outdoor Print',
                    'kebutuhan' => 'Display stand event roadshow Conwood',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 3300000,
                    'hargaSatuan' => 110000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-11',
                            'namaPenerima' => 'Rina Kusuma',
                            'vendorMasuk' => 'Kreasi Outdoor Print',
                            'kebutuhan' => 'Display stand event roadshow Conwood',
                            'invoiceMasuk' => '',
                            'jumlah' => 30,
                            'hargaMasuk' => 3300000,
                            'hargaSatuan' => 110000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-26',
                            'namaPenerima' => 'Tim Sales Conwood',
                            'vendorPenerima' => 'Dealer Bahan Bangunan Bekasi',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Open booth & display produk Conwood dealer',
                            'jumlah' => 30,
                            'hargaSatuan' => 110000,
                            'hargaTotalKeluar' => 3300000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNW-2026-004',
                    'tanggal' => '2026-11-24',
                    'namaItem' => 'Box Sample Kit Conwood Deck & Siding Arsitek',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI CONWOOD', 'Box Sample Kit Conwood', 'Hardcase Eksklusif + 8 Potongan Profil', '#78350f', '#b45309'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 60,
                    'stokKeluar' => 20,
                    'sisaStok' => 40,
                    'statusStok' => 'Stok Aman',
                    'namaPenerima' => 'Andi Wijaya',
                    'vendorMasuk' => 'CV Display Karya Nusantara',
                    'nomorWhatsappVendor' => '0811-2345-6780',
                    'kebutuhan' => 'Presentasi konsultan arsitek & developer perumahan',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 5700000,
                    'hargaSatuan' => 95000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-15',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorMasuk' => 'CV Display Karya Nusantara',
                            'nomorWhatsappVendor' => '0811-2345-6780',
                            'kebutuhan' => 'Presentasi konsultan arsitek & developer perumahan',
                            'invoiceMasuk' => '',
                            'jumlah' => 60,
                            'hargaMasuk' => 5700000,
                            'hargaSatuan' => 95000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-24',
                            'namaPenerima' => 'Arif Rahman',
                            'vendorPenerima' => 'Developer Summarecon Serpong',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Sample approval material fasad proyek cluster baru',
                            'jumlah' => 20,
                            'hargaSatuan' => 95000,
                            'hargaTotalKeluar' => 1900000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNW-2026-005',
                    'tanggal' => '2026-11-22',
                    'namaItem' => 'Kartu Warna & Finishing Cat Conwood Palette',
                    'fotoItem' => makeSampleImageUri('STOK PROMOSI CONWOOD', 'Color Palette Conwood', 'Katalog Finishing Serat Kayu Natural', '#9a3412', '#f97316'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 75,
                    'stokKeluar' => 55,
                    'sisaStok' => 20,
                    'statusStok' => 'Stok Menipis',
                    'namaPenerima' => 'Ismail',
                    'vendorMasuk' => 'PT Warna Grafika Utama',
                    'nomorWhatsappVendor' => '0812-3409-5521',
                    'kebutuhan' => 'Panduan pilihan warna finishing tukang & arsitek',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 1875000,
                    'hargaSatuan' => 25000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-09',
                            'namaPenerima' => 'Ismail',
                            'vendorMasuk' => 'PT Warna Grafika Utama',
                            'nomorWhatsappVendor' => '0812-3409-5521',
                            'kebutuhan' => 'Panduan pilihan warna finishing tukang & arsitek',
                            'invoiceMasuk' => '',
                            'jumlah' => 75,
                            'hargaMasuk' => 1875000,
                            'hargaSatuan' => 25000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-22',
                            'namaPenerima' => 'Rina Kusuma',
                            'vendorPenerima' => 'Showroom Material Jakarta Selatan',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Distribusi panduan warna cat & coating Conwood',
                            'jumlah' => 55,
                            'hargaSatuan' => 25000,
                            'hargaTotalKeluar' => 1375000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
            ],
            'stok_bahan_aps_tukang' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'APS-2026-001',
                    'tanggal' => '2026-11-29',
                    'namaItem' => 'Rompi Safety & Kaos APD Tukang',
                    'fotoItem' => makeSampleImageUri('STOK APD TUKANG', 'Rompi Safety & Kaos APD', 'High-Visibility Reflektor Lapangan', '#b45309', '#f59e0b'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 120,
                    'stokKeluar' => 40,
                    'sisaStok' => 80,
                    'statusStok' => 'Stok Aman',
                    'vendorMasuk' => 'CV Mitra Apparel',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 7200000,
                    'hargaSatuan' => 60000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'APS-2026-002',
                    'tanggal' => '2026-11-28',
                    'namaItem' => 'Meteran & Topi Lapangan APD Tukang',
                    'fotoItem' => makeSampleImageUri('STOK APD TUKANG', 'Meteran & Topi Lapangan', 'Meteran Baja 5m + Topi Proyek', '#1d4ed8', '#38bdf8'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 50,
                    'stokKeluar' => 25,
                    'sisaStok' => 25,
                    'statusStok' => 'Stok Menipis',
                    'vendorMasuk' => 'Percetakan & Souvenir Jaya',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 1750000,
                    'hargaSatuan' => 35000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'APS-2026-003',
                    'tanggal' => '2026-11-27',
                    'namaItem' => 'Helm Proyek SNI & Sarung Tangan APD Tukang',
                    'fotoItem' => makeSampleImageUri('STOK APD TUKANG', 'Helm SNI & Sarung Tangan', 'Helm Safety SNI + Sarung Tangan Karet', '#15803d', '#22c55e'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 80,
                    'stokKeluar' => 30,
                    'sisaStok' => 50,
                    'statusStok' => 'Stok Aman',
                    'vendorMasuk' => 'CV Safetyindo Utama',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 6000000,
                    'hargaSatuan' => 75000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'APS-2026-004',
                    'tanggal' => '2026-11-25',
                    'namaItem' => 'Sepatu Boot Safety Proyek PVC Anti Slip',
                    'fotoItem' => makeSampleImageUri('STOK APD TUKANG', 'Sepatu Boot Safety Proyek', 'PVC Anti Slip + Pelindung Ujung Kaki', '#9a3412', '#ea580c'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 40,
                    'stokKeluar' => 15,
                    'sisaStok' => 25,
                    'statusStok' => 'Stok Menipis',
                    'namaPenerima' => 'Andi Wijaya',
                    'vendorMasuk' => 'PT Safety Prima Mandiri',
                    'nomorWhatsappVendor' => '0813-4567-8912',
                    'kebutuhan' => 'Perlindungan kaki tim lapangan area basah & proyek',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 4800000,
                    'hargaSatuan' => 120000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-16',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorMasuk' => 'PT Safety Prima Mandiri',
                            'nomorWhatsappVendor' => '0813-4567-8912',
                            'kebutuhan' => 'Perlindungan kaki tim lapangan area basah & proyek',
                            'invoiceMasuk' => '',
                            'jumlah' => 40,
                            'hargaMasuk' => 4800000,
                            'hargaSatuan' => 120000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-25',
                            'namaPenerima' => 'Pak Joko (Mandor)',
                            'vendorPenerima' => 'Kontraktor Karya Mandiri',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Pembagian sepatu boot tukang proyek Sentul',
                            'jumlah' => 15,
                            'hargaSatuan' => 120000,
                            'hargaTotalKeluar' => 1800000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'APS-2026-005',
                    'tanggal' => '2026-11-23',
                    'namaItem' => 'Kacamata Safety Proyek & Sabuk Kerja Tukang',
                    'fotoItem' => makeSampleImageUri('STOK APD TUKANG', 'Kacamata & Sabuk Safety', 'Polycarbonate Anti Gores + Tool Belt', '#0f766e', '#14b8a6'),
                    'satuan' => 'Pcs',
                    'stokMasuk' => 90,
                    'stokKeluar' => 30,
                    'sisaStok' => 60,
                    'statusStok' => 'Stok Aman',
                    'namaPenerima' => 'Ismail',
                    'vendorMasuk' => 'CV Alat Proyek Sentosa',
                    'nomorWhatsappVendor' => '0812-9988-7766',
                    'kebutuhan' => 'APD pemotongan baja ringan & pemasangan atap',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 3600000,
                    'hargaSatuan' => 40000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-14',
                            'namaPenerima' => 'Ismail',
                            'vendorMasuk' => 'CV Alat Proyek Sentosa',
                            'nomorWhatsappVendor' => '0812-9988-7766',
                            'kebutuhan' => 'APD pemotongan baja ringan & pemasangan atap',
                            'invoiceMasuk' => '',
                            'jumlah' => 90,
                            'hargaMasuk' => 3600000,
                            'hargaSatuan' => 40000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-23',
                            'namaPenerima' => 'Pak Eko (Supervisor)',
                            'vendorPenerima' => 'Tim Aplikator Agratruss Bekasi',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'APD harian tim pemasangan rangka cluster',
                            'jumlah' => 30,
                            'hargaSatuan' => 40000,
                            'hargaTotalKeluar' => 1200000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
            ],
            'stok_pentaris_promosi' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'PNT-2026-001',
                    'tanggal' => '2026-12-01',
                    'namaItem' => 'Booth Portable Event Promosi Lipat',
                    'fotoItem' => makeSampleImageUri('PENTARIS PROMOSI', 'Booth Portable Lipat', 'Rangka Aluminium + Meja Display', '#1e3a8a', '#2563eb'),
                    'satuan' => 'Unit',
                    'stokMasuk' => 12,
                    'stokKeluar' => 4,
                    'sisaStok' => 8,
                    'statusStok' => 'Stok Aman',
                    'vendorMasuk' => 'CV Booth Display Nusantara',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 14400000,
                    'hargaSatuan' => 1200000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-20',
                            'vendorMasuk' => 'CV Booth Display Nusantara',
                            'invoiceMasuk' => '',
                            'jumlah' => 12,
                            'hargaMasuk' => 14400000,
                            'hargaSatuan' => 1200000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-12-01',
                            'namaPenerima' => 'Rizky Pratama',
                            'vendorPenerima' => 'Tim Event Roadshow BSD',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Open booth pameran perumahan BSD',
                            'jumlah' => 4,
                            'hargaSatuan' => 1200000,
                            'hargaTotalKeluar' => 4800000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PNT-2026-002',
                    'tanggal' => '2026-11-30',
                    'namaItem' => 'Tenda Sarnafil Promosi 3x3 Meter',
                    'fotoItem' => makeSampleImageUri('PENTARIS PROMOSI', 'Tenda Sarnafil 3x3m', 'Atap Tarpaulin + Branding Logo', '#0369a1', '#0ea5e9'),
                    'satuan' => 'Unit',
                    'stokMasuk' => 6,
                    'stokKeluar' => 4,
                    'sisaStok' => 2,
                    'statusStok' => 'Stok Menipis',
                    'vendorMasuk' => 'PT Tenda Expo Indonesia',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 21000000,
                    'hargaSatuan' => 3500000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-18',
                            'vendorMasuk' => 'PT Tenda Expo Indonesia',
                            'invoiceMasuk' => '',
                            'jumlah' => 6,
                            'hargaMasuk' => 21000000,
                            'hargaSatuan' => 3500000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-30',
                            'namaPenerima' => 'Siti Nurhaliza',
                            'vendorPenerima' => 'Cabang Bekasi & Tangerang',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Open table gathering kontraktor area Jabodetabek',
                            'jumlah' => 4,
                            'hargaSatuan' => 3500000,
                            'hargaTotalKeluar' => 14000000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PNT-2026-003',
                    'tanggal' => '2026-11-28',
                    'namaItem' => 'Standing Tripod Banner & Tiang Bendera',
                    'fotoItem' => makeSampleImageUri('PENTARIS PROMOSI', 'Tripod Banner Promosi', 'Besi Hollow Hitam Double Sided', '#0f766e', '#14b8a6'),
                    'satuan' => 'Set',
                    'stokMasuk' => 30,
                    'stokKeluar' => 10,
                    'sisaStok' => 20,
                    'statusStok' => 'Stok Aman',
                    'vendorMasuk' => 'UD Display Stand Mandiri',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 6000000,
                    'hargaSatuan' => 200000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-15',
                            'vendorMasuk' => 'UD Display Stand Mandiri',
                            'invoiceMasuk' => '',
                            'jumlah' => 30,
                            'hargaMasuk' => 6000000,
                            'hargaSatuan' => 200000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-28',
                            'namaPenerima' => 'Budi Santoso',
                            'vendorPenerima' => 'Toko Bangunan Mitra Bogor',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Display promo depan toko mitra Bogor',
                            'jumlah' => 10,
                            'hargaSatuan' => 200000,
                            'hargaTotalKeluar' => 2000000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PNT-2026-004',
                    'tanggal' => '2026-11-26',
                    'namaItem' => 'Kotak Display Sample Material Akrilik',
                    'fotoItem' => makeSampleImageUri('PENTARIS PROMOSI', 'Kotak Display Akrilik', 'Rak Sampel Profil + Handle Carry', '#4c1d95', '#8b5cf6'),
                    'satuan' => 'Unit',
                    'stokMasuk' => 25,
                    'stokKeluar' => 5,
                    'sisaStok' => 20,
                    'statusStok' => 'Stok Aman',
                    'vendorMasuk' => 'CV Akrilik Kreasi Mandiri',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 8750000,
                    'hargaSatuan' => 350000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-14',
                            'vendorMasuk' => 'CV Akrilik Kreasi Mandiri',
                            'invoiceMasuk' => '',
                            'jumlah' => 25,
                            'hargaMasuk' => 8750000,
                            'hargaSatuan' => 350000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-26',
                            'namaPenerima' => 'Tim Sales Project',
                            'vendorPenerima' => 'Kantor Marketing Pusat',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Presentasi produk ke developer & arsitek',
                            'jumlah' => 5,
                            'hargaSatuan' => 350000,
                            'hargaTotalKeluar' => 1750000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PNT-2026-005',
                    'tanggal' => '2026-11-24',
                    'namaItem' => 'Portable Sound System & Mic Wireless Promosi',
                    'fotoItem' => makeSampleImageUri('PENTARIS PROMOSI', 'Sound System Portable', 'Speaker 12 Inch + 2 Mic Wireless', '#1d4ed8', '#38bdf8'),
                    'satuan' => 'Unit',
                    'stokMasuk' => 8,
                    'stokKeluar' => 2,
                    'sisaStok' => 6,
                    'statusStok' => 'Stok Aman',
                    'vendorMasuk' => 'Toko Audio Pro Glodok',
                    'invoiceMasuk' => '',
                    'hargaMasuk' => 12000000,
                    'hargaSatuan' => 1500000,
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'mutasiLog' => [
                        [
                            'id' => uuidV4(),
                            'tipe' => 'masuk',
                            'tanggal' => '2026-11-12',
                            'vendorMasuk' => 'Toko Audio Pro Glodok',
                            'invoiceMasuk' => '',
                            'jumlah' => 8,
                            'hargaMasuk' => 12000000,
                            'hargaSatuan' => 1500000,
                            'createdAt' => $now,
                        ],
                        [
                            'id' => uuidV4(),
                            'tipe' => 'keluar',
                            'tanggal' => '2026-11-24',
                            'namaPenerima' => 'Andi Wijaya',
                            'vendorPenerima' => 'Event Pameran Material Expo',
                            'buktiKeluar' => '',
                            'kebutuhan' => 'Peralatan MC & demo produk di area pameran',
                            'jumlah' => 2,
                            'hargaSatuan' => 1500000,
                            'hargaTotalKeluar' => 3000000,
                            'createdAt' => $now,
                        ],
                    ],
                    'updatedAt' => $now,
                    '_v2Migrated' => true,
                ],
            ],
            'content_promosi' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'CNT-2026-001',
                    'tanggal' => '2026-11-29',
                    'tglTargetPosting' => '2026-12-03',
                    'kegiatanLainnya' => 'Kampanye Promo Akhir Tahun',
                    'namaContent' => 'Video Edukasi Keunggulan Baja Ringan C75.70',
                    'namaProyek' => 'Proyek Perumahan Agratruss BSD',
                    'sosialMedia' => 'Reels Instagram',
                    'linkSosmed' => 'https://www.instagram.com/reels/agratruss-c7570-bsd/',
                    'statusContent' => 'Sedang Edit',
                    'linkAsset' => makeSampleImageUri('REELS INSTAGRAM', 'Video Edukasi Baja Ringan', 'Keunggulan GA C75.70 SNI • Proyek BSD', '#4c1d95', '#8b5cf6'),
                    'mimeType' => 'image/svg+xml',
                    'fileName' => 'Preview_Video_Edukasi_C75_70.svg',
                    'driveUrl' => '',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNT-2026-002',
                    'tanggal' => '2026-11-28',
                    'tglTargetPosting' => '2026-12-05',
                    'kegiatanLainnya' => 'Roadshow Distributor Jabodetabek',
                    'namaContent' => 'Carousel Promo Paket Proyek Akhir Tahun',
                    'namaProyek' => 'Paket Bundling Material 2026',
                    'sosialMedia' => 'Feeds Instagram',
                    'linkSosmed' => 'https://www.instagram.com/p/agratruss-promo-2026/',
                    'statusContent' => 'Belum Edit',
                    'linkAsset' => makeSampleImageUri('FEEDS INSTAGRAM', 'Carousel Promo Akhir Tahun', 'Paket Bundling Material Proyek 2026', '#be185d', '#ec4899'),
                    'mimeType' => 'image/svg+xml',
                    'fileName' => 'Preview_Carousel_Promo_2026.svg',
                    'driveUrl' => '',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNT-2026-003',
                    'tanggal' => '2026-11-25',
                    'tglTargetPosting' => '2026-11-27',
                    'kegiatanLainnya' => 'Testimoni Mitra Lapangan',
                    'namaContent' => 'Testimoni Kontraktor Mitra Proyek BSD',
                    'namaProyek' => 'Proyek Cluster Emerald BSD',
                    'sosialMedia' => 'Youtube',
                    'linkSosmed' => 'https://www.youtube.com/@agratrussofficial',
                    'statusContent' => 'Content Selesai Terposting',
                    'linkAsset' => makeSampleImageUri('YOUTUBE VIDEO', 'Testimoni Kontraktor BSD', 'Proyek Cluster Emerald • Terposting', '#991b1b', '#ef4444'),
                    'mimeType' => 'image/svg+xml',
                    'fileName' => 'Preview_Testimoni_Cluster_BSD.svg',
                    'driveUrl' => '',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNT-2026-004',
                    'tanggal' => '2026-11-23',
                    'tglTargetPosting' => '2026-12-08',
                    'kegiatanLainnya' => 'Kunjungan Toko Mitra Tangerang',
                    'namaContent' => 'Tips Memilih Ketebalan Rangka Baja Ringan SNI',
                    'namaProyek' => 'Cluster Green Lake Tangerang',
                    'sosialMedia' => 'Reels Tiktok',
                    'linkSosmed' => 'https://www.tiktok.com/@agratrussofficial/video/7440123456789012345',
                    'statusContent' => 'Revisi Content',
                    'linkAsset' => makeSampleImageUri('REELS TIKTOK', 'Tips Memilih Baja Ringan SNI', 'Edukasi Ketebalan BMT & AZ100 • Tangerang', '#0f172a', '#334155'),
                    'mimeType' => 'image/svg+xml',
                    'fileName' => 'Preview_Tips_Baja_Ringan_Tiktok.svg',
                    'driveUrl' => '',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'CNT-2026-005',
                    'tanggal' => '2026-11-21',
                    'tglTargetPosting' => '2026-12-10',
                    'kegiatanLainnya' => 'Dokumentasi Pemasangan Proyek',
                    'namaContent' => 'Highlight Instalasi Pipa Wavin & Atap Proyek Cibubur',
                    'namaProyek' => 'Perumahan Citra Indah Cibubur',
                    'sosialMedia' => 'Reels Facebook',
                    'linkSosmed' => 'https://www.facebook.com/reel/1029384756102938',
                    'statusContent' => 'Content Selesai Terposting',
                    'linkAsset' => makeSampleImageUri('REELS FACEBOOK', 'Instalasi Pipa Wavin & Atap', 'Proyek Perumahan Citra Indah Cibubur', '#1d4ed8', '#3b82f6'),
                    'mimeType' => 'image/svg+xml',
                    'fileName' => 'Preview_Instalasi_Cibubur_FB.svg',
                    'driveUrl' => '',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'updatedAt' => $now,
                ],
            ],
            'e_katalog' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'KAT-2026-001',
                    'tanggal' => '2026-11-29',
                    'namaProduk' => 'E-Katalog Baja Ringan Agratruss GA C75.70 & Reng R30.45',
                    'kategori' => 'Material Konstruksi',
                    'spesifikasi' => 'Tebal 0.70mm TCT, Panjang 6m, Lapisan Galvalum AZ100 SNI',
                    'harga' => 'Rp 118.000 / batang',
                    'status' => 'Unggulan',
                    'linkFile' => makeSampleImageUri('E-KATALOG 2026', 'Baja Ringan GA C75.70', 'Tebal 0.70mm TCT • AZ100 SNI • Panjang 6m', '#172d6e', '#1d4ed8'),
                    'fileName' => 'Katalog_Agratruss_C75_2026.svg',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'E-Katalog edisi Q4 2026 siap dibagikan tim sales.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'KAT-2026-002',
                    'tanggal' => '2026-11-27',
                    'namaProduk' => 'E-Katalog Paket Bundling Atap & Rangka Proyek 2027',
                    'kategori' => 'Paket Promo',
                    'spesifikasi' => 'Paket lengkap 12 varian profil + aksesoris baut & bracket',
                    'harga' => 'Mulai Rp 145.000 / m²',
                    'status' => 'Aktif',
                    'linkFile' => makeSampleImageUri('E-KATALOG 2027', 'Paket Bundling Atap', '12 Varian Profil + Aksesoris Lengkap', '#0369a1', '#0ea5e9'),
                    'fileName' => 'Katalog_Bundling_Atap_2027.svg',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'Tersedia rincian spesifikasi teknis untuk presentasi developer.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'KAT-2026-003',
                    'tanggal' => '2026-11-25',
                    'namaProduk' => 'E-Katalog Pricelist Baut Roofing, Kanal C & Hollow Plafon',
                    'kategori' => 'Pricelist',
                    'spesifikasi' => 'Daftar harga grosir & retail komponen rangka atap + aksesoris SNI',
                    'harga' => 'Mulai Rp 32.000 / box',
                    'status' => 'Aktif',
                    'linkFile' => makeSampleImageUri('PRICELIST 2026', 'Baut Roofing & Kanal C', 'Daftar Harga Grosir Aksesoris Rangka SNI', '#334155', '#64748b'),
                    'fileName' => 'Katalog_Pricelist_Aksesoris_2026.svg',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'Referensi cepat tim marketing & dealer wilayah Jabodetabek.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'KAT-2026-004',
                    'tanggal' => '2026-11-23',
                    'namaProduk' => 'E-Katalog Pipa Wavin Standard, AW, D & PPR Sistem Air',
                    'kategori' => 'Material Konstruksi',
                    'spesifikasi' => 'Pipa & Fitting lengkap ukuran 1/2" hingga 8" tahan tekanan tinggi',
                    'harga' => 'Mulai Rp 48.000 / batang',
                    'status' => 'Unggulan',
                    'linkFile' => makeSampleImageUri('E-KATALOG WAVIN', 'Pipa Wavin AW, D & PPR', 'Panduan Ukuran & Tekanan Sistem Plumbing', '#0369a1', '#0284c7'),
                    'fileName' => 'Katalog_Pipa_Wavin_2026.svg',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'Panduan spesifikasi pipa Wavin untuk proyek residensial dan komersial.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'KAT-2026-005',
                    'tanggal' => '2026-11-20',
                    'namaProduk' => 'E-Katalog Panel Dinding, Plafon & Lisplank Conwood Decorative',
                    'kategori' => 'Brosur Produk',
                    'spesifikasi' => 'Material semen fiber motif kayu alami anti rayap & tahan cuaca',
                    'harga' => 'Mulai Rp 92.000 / lembar',
                    'status' => 'Aktif',
                    'linkFile' => makeSampleImageUri('E-KATALOG CONWOOD', 'Panel Dinding & Lisplank', 'Semen Fiber Motif Kayu Anti Rayap & Cuaca', '#78350f', '#d97706'),
                    'fileName' => 'Katalog_Panel_Conwood_2026.svg',
                    'driveFolderId' => '',
                    'driveFolderUrl' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'Brosur lengkap dimensi dan inspirasi aplikasi fasad Conwood.',
                    'updatedAt' => $now,
                ],
            ],
            'stiker_material' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'STR-2026-001',
                    'tanggal' => '2026-11-29',
                    'namaMaterial' => 'Stiker Truss GA PPTX (GA. C75.70 / C75.60 / RENG 31.40)',
                    'jenisStiker' => 'Label Produk',
                    'ukuran' => '5.7 x 2.3 cm',
                    'bahan' => 'Vinyl Glossy',
                    'jumlahCetak' => 300,
                    'vendor' => 'PT Warna Grafika Utama',
                    'status' => 'Siap Cetak',
                    'fileDesain' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'AGR TRUSS — GA. C75.70 BMT / GA. C75.60 BMT / GA. RENG 31.40 BMT (Slide 1 PPTX)',
                    'designConfig' => [
                        'templateMode' => 'pptx_slide1',
                        'textLeft' => 'AGR',
                        'textRight' => 'TRUSS',
                        'specText' => 'GA. C75.70 BMT',
                        'judulStiker' => 'AGR TRUSS',
                        'subjudulStiker' => 'GA. C75.70 BMT',
                        'bgColor' => '#f8f6f4',
                        'textColor' => '#20409a',
                        'accentColor' => '#20409a',
                        'widthCm' => 5.7,
                        'heightCm' => 2.3,
                        'fontSize' => 22,
                        'specFontSize' => 13,
                        'showLogo' => true,
                        'printCopies' => 30,
                    ],
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STR-2026-002',
                    'tanggal' => '2026-11-27',
                    'namaMaterial' => 'Stiker Aksesoris PPTX (Screw / Dynabolt / L Bracket)',
                    'jenisStiker' => 'Label Produk',
                    'ukuran' => '5.7 x 2.3 cm',
                    'bahan' => 'Vinyl Matte',
                    'jumlahCetak' => 300,
                    'vendor' => 'Percetakan Prima',
                    'status' => 'Siap Cetak',
                    'fileDesain' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'SCREW 12 - 14 X 20 / SCREW 10 - 16 X 16 / DYNABOLT / L BRACKET (Slide 2 PPTX)',
                    'designConfig' => [
                        'templateMode' => 'pptx_slide2',
                        'textLeft' => 'SCREW',
                        'textRight' => '',
                        'specText' => '12 - 14 X 20',
                        'judulStiker' => 'SCREW',
                        'subjudulStiker' => '12 - 14 X 20',
                        'bgColor' => '#f8f6f4',
                        'textColor' => '#20409a',
                        'accentColor' => '#20409a',
                        'widthCm' => 5.7,
                        'heightCm' => 2.3,
                        'fontSize' => 22,
                        'specFontSize' => 13,
                        'showLogo' => false,
                        'printCopies' => 30,
                    ],
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STR-2026-003',
                    'tanggal' => '2026-11-25',
                    'namaMaterial' => 'Stiker Semua Produk PPTX (ZA + GA + Aksesoris)',
                    'jenisStiker' => 'Label Produk',
                    'ukuran' => '5.7 x 2.3 cm',
                    'bahan' => 'Vinyl Glossy',
                    'jumlahCetak' => 300,
                    'vendor' => 'Kreasi Outdoor Print',
                    'status' => 'Siap Cetak',
                    'fileDesain' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'ZA & GA (C75.70 / C75.60 / RENG 31.40) + SCREW + DYNABOLT + L BRACKET (Slide 3 PPTX)',
                    'designConfig' => [
                        'templateMode' => 'pptx_slide3',
                        'textLeft' => 'AGR',
                        'textRight' => 'TRUSS',
                        'specText' => 'ZA. C75.70 BMT',
                        'judulStiker' => 'AGR TRUSS',
                        'subjudulStiker' => 'ZA. C75.70 BMT',
                        'bgColor' => '#f8f6f4',
                        'textColor' => '#20409a',
                        'accentColor' => '#20409a',
                        'widthCm' => 5.7,
                        'heightCm' => 2.3,
                        'fontSize' => 22,
                        'specFontSize' => 13,
                        'showLogo' => true,
                        'printCopies' => 30,
                    ],
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STR-2026-004',
                    'tanggal' => '2026-11-23',
                    'namaMaterial' => 'Stiker Reng 31.40 & Kanal C75.75 Proyek SnI',
                    'jenisStiker' => 'Label Produk',
                    'ukuran' => '5.7 x 2.3 cm',
                    'bahan' => 'Vinyl Glossy',
                    'jumlahCetak' => 250,
                    'vendor' => 'PT Warna Grafika Utama',
                    'status' => 'Siap Cetak',
                    'fileDesain' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'AGR RENG 31.40 BMT — Label barcode pengiriman pabrik.',
                    'designConfig' => [
                        'templateMode' => 'pptx_slide1',
                        'textLeft' => 'AGR',
                        'textRight' => 'RENG',
                        'specText' => 'GA. RENG 31.40 BMT',
                        'judulStiker' => 'AGR RENG',
                        'subjudulStiker' => 'GA. RENG 31.40 BMT',
                        'bgColor' => '#f8f6f4',
                        'textColor' => '#20409a',
                        'accentColor' => '#20409a',
                        'widthCm' => 5.7,
                        'heightCm' => 2.3,
                        'fontSize' => 22,
                        'specFontSize' => 13,
                        'showLogo' => true,
                        'printCopies' => 30,
                    ],
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'STR-2026-005',
                    'tanggal' => '2026-11-21',
                    'namaMaterial' => 'Stiker Paket Aksesoris Dynabolt & L-Bracket Q4',
                    'jenisStiker' => 'Kemasan Dus',
                    'ukuran' => '5.7 x 2.3 cm',
                    'bahan' => 'Vinyl Matte',
                    'jumlahCetak' => 200,
                    'vendor' => 'Percetakan Prima',
                    'status' => 'Sudah Terkirim',
                    'fileDesain' => '',
                    'pic' => 'Ismail',
                    'catatan' => 'DYNABOLT & L-BRACKET — Label box gudang utama.',
                    'designConfig' => [
                        'templateMode' => 'pptx_slide2',
                        'textLeft' => 'DYNABOLT',
                        'textRight' => '',
                        'specText' => 'M10 x 65 MM',
                        'judulStiker' => 'DYNABOLT',
                        'subjudulStiker' => 'M10 x 65 MM',
                        'bgColor' => '#f8f6f4',
                        'textColor' => '#20409a',
                        'accentColor' => '#20409a',
                        'widthCm' => 5.7,
                        'heightCm' => 2.3,
                        'fontSize' => 22,
                        'specFontSize' => 13,
                        'showLogo' => false,
                        'printCopies' => 30,
                    ],
                    'updatedAt' => $now,
                ],
            ],
            'rencana_pameran' => [
                [
                    'id' => uuidV4(),
                    'kode' => 'PMR-2026-001',
                    'tanggal' => '2026-12-10',
                    'tanggalSelesai' => '2026-12-13',
                    'namaPameran' => 'IndoBuildTech Expo Year-End 2026',
                    'lokasi' => 'ICE BSD City Hall 6, Tangerang',
                    'tipeBooth' => '6x3m Corner',
                    'estimasiAnggaran' => 45000000,
                    'kebutuhanMaterial' => '2 Roll Up Banner, 500 Brosur, TV LED 55"',
                    'targetLeads' => '350 Prospek Kontraktor',
                    'status' => 'Persiapan Booth',
                    'pic' => 'Ismail',
                    'catatan' => 'Loading barang H-1 pukul 14:00 WIB.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PMR-2026-002',
                    'tanggal' => '2027-01-18',
                    'tanggalSelesai' => '2027-01-20',
                    'namaPameran' => 'Gathering Mitra & Expo Material Bandung',
                    'lokasi' => 'Sudirman Grand Ballroom, Bandung',
                    'tipeBooth' => '3x3m Standard',
                    'estimasiAnggaran' => 22500000,
                    'kebutuhanMaterial' => 'Backdrop 3x2.5m, 300 Brosur, 100 Merchandise Tumbler',
                    'targetLeads' => '180 Pemilik Toko Bangunan',
                    'status' => 'Perencanaan',
                    'pic' => 'Ismail',
                    'catatan' => 'Konfirmasi daftar undangan VIP dengan area manager Jawa Barat.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PMR-2026-003',
                    'tanggal' => '2027-02-12',
                    'tanggalSelesai' => '2027-02-15',
                    'namaPameran' => 'Pameran Konstruksi & Properti Surabaya 2027',
                    'lokasi' => 'Grand City Convex, Surabaya',
                    'tipeBooth' => 'Island Booth',
                    'estimasiAnggaran' => 65000000,
                    'kebutuhanMaterial' => 'Booth Island 6x6m, Mockup Rangka Atap, 1000 Brosur, 200 Rompi APD',
                    'targetLeads' => '420 Kontraktor & Developer Jawa Timur',
                    'status' => 'Perencanaan',
                    'pic' => 'Ismail',
                    'catatan' => 'Koordinasi desain booth 3D dan pengiriman unit display awal Februari.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PMR-2026-004',
                    'tanggal' => '2027-03-08',
                    'tanggalSelesai' => '2027-03-10',
                    'namaPameran' => 'Expo Properti & Bahan Bangunan Semarang 2027',
                    'lokasi' => 'Marina Convention Center, Semarang',
                    'tipeBooth' => '6x3m Corner',
                    'estimasiAnggaran' => 38000000,
                    'kebutuhanMaterial' => '3 Roll Up Banner, 600 Brosur, 2 Display Rack Wavin & Conwood',
                    'targetLeads' => '240 Kontraktor & Agen Jawa Tengah',
                    'status' => 'Perencanaan',
                    'pic' => 'Ismail',
                    'catatan' => 'Jadwal pemasangan display area Jateng dikonfirmasi 1 minggu sebelum acara.',
                    'updatedAt' => $now,
                ],
                [
                    'id' => uuidV4(),
                    'kode' => 'PMR-2026-005',
                    'tanggal' => '2027-04-04',
                    'tanggalSelesai' => '2027-04-06',
                    'namaPameran' => 'Agratruss Contractor Day & Demo Rangka Medan',
                    'lokasi' => 'Santika Premiere Dyandra, Medan',
                    'tipeBooth' => 'Pop-Up Booth',
                    'estimasiAnggaran' => 27500000,
                    'kebutuhanMaterial' => 'Pop-Up Wall 3x2m, Demo Kit Pemasangan Baja Ringan, 150 Kaos APD',
                    'targetLeads' => '200 Aplikator & Toko Material Sumatera Utara',
                    'status' => 'Persiapan Booth',
                    'pic' => 'Ismail',
                    'catatan' => 'Pengiriman sample kit melalui ekspedisi kargo udara akhir Maret.',
                    'updatedAt' => $now,
                ],
            ],
            'sample_proyek' => [],
            'id_tukang' => [],
        ],
        'history' => [
            [
                'id' => uuidV4(),
                'timestamp' => $now,
                'actor' => 'Ismail',
                'action' => 'Inisialisasi Sistem',
                'module' => 'Sistem',
                'recordKode' => 'INIT-001',
                'summary' => 'Workspace Online Operasional Marketing siap digunakan di seluruh perangkat.',
                'driveSynced' => true,
                'driveFileUrl' => DRIVE_FOLDER_URL,
            ],
        ],
    ];
}

function normalizeStockRecord(array $r): array {
    $oldAwal = max(0, (int)($r['stokAwal'] ?? 0));
    $rawMasuk = max(0, (int)($r['stokMasuk'] ?? 0));
    $stokMasuk = ($oldAwal > 0 && ($r['_v2Migrated'] ?? false) !== true) ? $oldAwal + $rawMasuk : $rawMasuk;
    $stokKeluar = max(0, (int)($r['stokKeluar'] ?? 0));
    $sisaStok = max(0, $stokMasuk - $stokKeluar);
    $hargaMasuk = max(0, (int)preg_replace('/[^\d]/', '', (string)($r['hargaMasuk'] ?? 0)));
    $hargaSatuan = max(0, (int)preg_replace('/[^\d]/', '', (string)($r['hargaSatuan'] ?? 0)));
    if (!$hargaSatuan && $hargaMasuk > 0 && $stokMasuk > 0) {
        $hargaSatuan = (int)round($hargaMasuk / $stokMasuk);
    }
    $res = [
        'id' => $r['id'] ?? uuidV4(),
        'kode' => trim((string)($r['kode'] ?? '')),
        'tanggal' => trim((string)($r['tanggal'] ?? todayIso())),
        'namaItem' => trim((string)($r['namaItem'] ?? '')),
        'fotoItem' => trim((string)($r['fotoItem'] ?? '')),
        'fotoItemFileName' => trim((string)($r['fotoItemFileName'] ?? $r['fotoFileName'] ?? '')),
        'satuan' => trim((string)($r['satuan'] ?? 'Pcs')) ?: 'Pcs',
        'stokMasuk' => $stokMasuk,
        'stokKeluar' => $stokKeluar,
        'sisaStok' => $sisaStok,
        'statusStok' => resolveStockStatus($sisaStok, normalizeStatusManual($sisaStok, $r['statusStokManual'] ?? '')),
        'statusStokManual' => normalizeStatusManual($sisaStok, $r['statusStokManual'] ?? ''),
        'namaPenerima' => trim((string)($r['namaPenerima'] ?? '')),
        'vendorMasuk' => trim((string)($r['vendorMasuk'] ?? '')),
        'nomorWhatsappVendor' => trim((string)($r['nomorWhatsappVendor'] ?? '')),
        'kebutuhan' => trim((string)($r['kebutuhan'] ?? '')),
        'invoiceMasuk' => trim((string)($r['invoiceMasuk'] ?? '')),
        'invoiceMasukFileName' => trim((string)($r['invoiceMasukFileName'] ?? $r['invoiceFileName'] ?? '')),
        'buktiKeluarFileName' => trim((string)($r['buktiKeluarFileName'] ?? $r['buktiFileName'] ?? '')),
        'hargaMasuk' => $hargaMasuk,
        'hargaSatuan' => $hargaSatuan,
        'driveFolderId' => trim((string)($r['driveFolderId'] ?? '')),
        'driveFolderUrl' => trim((string)($r['driveFolderUrl'] ?? '')),
        'mutasiLog' => is_array($r['mutasiLog'] ?? null) ? $r['mutasiLog'] : [],
        'updatedAt' => $r['updatedAt'] ?? nowIso(),
        '_v2Migrated' => true,
    ];
    if (array_key_exists('hargaKeluar', $r) && $r['hargaKeluar'] !== '' && $r['hargaKeluar'] !== null) {
        $res['hargaKeluar'] = $stokKeluar <= 0 ? 0 : max(0, (int)preg_replace('/[^\d]/', '', (string)$r['hargaKeluar']));
    }
    $hargaSatuanKeluar = max(0, (int)preg_replace('/[^\d]/', '', (string)($r['hargaSatuanKeluar'] ?? 0)));
    if ($hargaSatuanKeluar > 0) {
        $res['hargaSatuanKeluar'] = $hargaSatuanKeluar;
    }
    if (!empty($r['_syncedAttachments']) && is_array($r['_syncedAttachments'])) {
        $res['_syncedAttachments'] = $r['_syncedAttachments'];
    }
    if (!empty($r['_trashedDriveFileIds']) && is_array($r['_trashedDriveFileIds'])) {
        $res['_trashedDriveFileIds'] = $r['_trashedDriveFileIds'];
    }
    return $res;
}

function normalizeContentRecord(array $r): array {
    $legacyPlatform = [
        'Instagram Reels' => 'Reels Instagram',
        'Instagram Feed' => 'Feeds Instagram',
        'Facebook' => 'Reels Facebook',
        'TikTok' => 'Reels Tiktok',
        'YouTube' => 'Youtube',
    ];
    $legacyStatus = [
        'Ide / Brief' => 'Belum Edit',
        'Sedang Produksi' => 'Sedang Edit',
        'Siap Tayang' => 'Sedang Edit',
        'Review' => 'Revisi Content',
        'Sudah Publish' => 'Content Selesai Terposting',
    ];
    $rawSosmed = trim((string)($r['sosialMedia'] ?? $r['platform'] ?? ''));
    $mappedSosmed = $legacyPlatform[$rawSosmed] ?? $rawSosmed;
    $sosialMedia = in_array($mappedSosmed, CONTENT_SOSMED_OPTIONS, true) ? $mappedSosmed : 'Reels Instagram';

    $rawStatus = trim((string)($r['statusContent'] ?? $r['status'] ?? ''));
    $mappedStatus = $legacyStatus[$rawStatus] ?? $rawStatus;
    $statusContent = in_array($mappedStatus, CONTENT_STATUS_OPTIONS, true) ? $mappedStatus : 'Belum Edit';

    $res = [
        'id' => $r['id'] ?? uuidV4(),
        'kode' => trim((string)($r['kode'] ?? '')),
        'tanggal' => trim((string)($r['tanggal'] ?? todayIso())),
        'tglTargetPosting' => trim((string)($r['tglTargetPosting'] ?? $r['tanggal'] ?? todayIso())),
        'kegiatanLainnya' => trim((string)($r['kegiatanLainnya'] ?? $r['catatan'] ?? '')),
        'namaContent' => trim((string)($r['namaContent'] ?? $r['judul'] ?? '')),
        'namaProyek' => trim((string)($r['namaProyek'] ?? '')),
        'sosialMedia' => $sosialMedia,
        'linkSosmed' => normalizeSosmedUrl($r['linkSosmed'] ?? $r['sosmedLink'] ?? ''),
        'statusContent' => $statusContent,
        'linkAsset' => trim((string)($r['linkAsset'] ?? '')),
        'mimeType' => trim((string)($r['mimeType'] ?? '')),
        'fileName' => trim((string)($r['fileName'] ?? $r['linkAssetFileName'] ?? '')),
        'driveUrl' => trim((string)($r['driveUrl'] ?? '')),
        'driveFolderId' => trim((string)($r['driveFolderId'] ?? '')),
        'driveFolderUrl' => trim((string)($r['driveFolderUrl'] ?? '')),
        'updatedAt' => $r['updatedAt'] ?? nowIso(),
    ];
    if (!empty($r['_syncedAttachments']) && is_array($r['_syncedAttachments'])) {
        $res['_syncedAttachments'] = $r['_syncedAttachments'];
    }
    if (!empty($r['_trashedDriveFileIds']) && is_array($r['_trashedDriveFileIds'])) {
        $res['_trashedDriveFileIds'] = $r['_trashedDriveFileIds'];
    }
    return $res;
}

function normalizeIdTukangSlot($rawSlot, int $idx): array {
    $s = is_array($rawSlot) ? $rawSlot : [];
    $rawCrop = is_array($s['crop'] ?? null) ? $s['crop'] : [];
    $scale = isset($rawCrop['scale']) && is_numeric($rawCrop['scale']) ? max(1.0, min(4.0, (float)$rawCrop['scale'])) : 1.0;
    $ox = isset($rawCrop['offsetX']) && is_numeric($rawCrop['offsetX']) ? max(-1.0, min(1.0, (float)$rawCrop['offsetX'])) : 0.0;
    $oy = isset($rawCrop['offsetY']) && is_numeric($rawCrop['offsetY']) ? max(-1.0, min(1.0, (float)$rawCrop['offsetY'])) : 0.0;
    return [
        'slot' => $idx + 1,
        'nama' => trim((string)($s['nama'] ?? '')),
        'foto' => trim((string)($s['foto'] ?? '')),
        'fotoFileName' => trim((string)($s['fotoFileName'] ?? '')),
        'crop' => [
            'scale' => $scale,
            'offsetX' => $ox,
            'offsetY' => $oy,
        ],
    ];
}

function normalizeIdTukangRecord(array $r): array {
    $supName = trim((string)($r['supervisor'] ?? ''));
    $supList = ID_TUKANG_SUPERVISORS;
    $firstSup = reset($supList);
    $supMeta = $supList[$supName] ?? $firstSup;
    $rawSlots = is_array($r['slots'] ?? null) ? $r['slots'] : [];
    $slots = [];
    for ($i = 0; $i < 16; $i++) {
        $slots[] = normalizeIdTukangSlot($rawSlots[$i] ?? null, $i);
    }
    $res = [
        'id' => $r['id'] ?? uuidV4(),
        'kode' => trim((string)($r['kode'] ?? '')),
        'tanggal' => trim((string)($r['tanggal'] ?? todayIso())),
        'namaProyek' => trim((string)($r['namaProyek'] ?? '')),
        'supervisor' => $supMeta['name'],
        'supervisorFolderId' => $supMeta['folderId'],
        'supervisorFolderUrl' => $supMeta['folderUrl'],
        'slots' => $slots,
        'pic' => trim((string)($r['pic'] ?? 'Ismail')),
        'catatan' => trim((string)($r['catatan'] ?? '')),
        'driveFolderId' => trim((string)($r['driveFolderId'] ?? '')),
        'driveFolderUrl' => trim((string)($r['driveFolderUrl'] ?? '')),
        'updatedAt' => $r['updatedAt'] ?? nowIso(),
    ];
    if (!empty($r['_syncedAttachments']) && is_array($r['_syncedAttachments'])) {
        $res['_syncedAttachments'] = $r['_syncedAttachments'];
    }
    if (!empty($r['_trashedDriveFileIds']) && is_array($r['_trashedDriveFileIds'])) {
        $res['_trashedDriveFileIds'] = $r['_trashedDriveFileIds'];
    }
    return $res;
}

function normalizeDb(array $candidate): array {
    $base = createInitialDb();
    $records = [];
    $candRec = $candidate['records'] ?? [];
    $records['stok_promosi'] = isset($candRec['stok_promosi']) && is_array($candRec['stok_promosi'])
        ? array_map('normalizeStockRecord', $candRec['stok_promosi'])
        : $base['records']['stok_promosi'];
    $records['stok_promosi_wavin'] = isset($candRec['stok_promosi_wavin']) && is_array($candRec['stok_promosi_wavin'])
        ? array_map('normalizeStockRecord', $candRec['stok_promosi_wavin'])
        : $base['records']['stok_promosi_wavin'];
    $records['stok_promosi_conwood'] = isset($candRec['stok_promosi_conwood']) && is_array($candRec['stok_promosi_conwood'])
        ? array_map('normalizeStockRecord', $candRec['stok_promosi_conwood'])
        : $base['records']['stok_promosi_conwood'];
    $records['stok_bahan_aps_tukang'] = isset($candRec['stok_bahan_aps_tukang']) && is_array($candRec['stok_bahan_aps_tukang'])
        ? array_map('normalizeStockRecord', $candRec['stok_bahan_aps_tukang'])
        : $base['records']['stok_bahan_aps_tukang'];
    $records['stok_pentaris_promosi'] = isset($candRec['stok_pentaris_promosi']) && is_array($candRec['stok_pentaris_promosi'])
        ? array_map('normalizeStockRecord', $candRec['stok_pentaris_promosi'])
        : $base['records']['stok_pentaris_promosi'];
    $records['content_promosi'] = isset($candRec['content_promosi']) && is_array($candRec['content_promosi'])
        ? array_map('normalizeContentRecord', $candRec['content_promosi'])
        : $base['records']['content_promosi'];
    $records['e_katalog'] = $candRec['e_katalog'] ?? $base['records']['e_katalog'];
    $records['stiker_material'] = $candRec['stiker_material'] ?? $base['records']['stiker_material'];
    $records['rencana_pameran'] = $candRec['rencana_pameran'] ?? $base['records']['rencana_pameran'];
    $records['sample_proyek'] = isset($candRec['sample_proyek']) && is_array($candRec['sample_proyek'])
        ? $candRec['sample_proyek']
        : $base['records']['sample_proyek'];
    $records['id_tukang'] = isset($candRec['id_tukang']) && is_array($candRec['id_tukang'])
        ? array_map('normalizeIdTukangRecord', $candRec['id_tukang'])
        : $base['records']['id_tukang'];

    $profile = array_merge($base['profile'], is_array($candidate['profile'] ?? null) ? $candidate['profile'] : []);
    if (($profile['nama'] ?? '') === 'Samuel' && ($profile['jabatan'] ?? '') === 'Marketing Operational') {
        $profile['nama'] = 'Ismail';
        $profile['jabatan'] = 'Marketing Promosi';
    }

    return [
        'version' => 2,
        'driveFolderId' => $candidate['driveFolderId'] ?? DRIVE_FOLDER_ID,
        'gasWebAppUrl' => array_key_exists('gasWebAppUrl', $candidate) ? trim((string)$candidate['gasWebAppUrl']) : DRIVE_WEBHOOK_URL,
        'lastGasError' => $candidate['lastGasError'] ?? null,
        'lastUpdated' => $candidate['lastUpdated'] ?? nowIso(),
        'lastDriveSync' => $candidate['lastDriveSync'] ?? $candidate['lastUpdated'] ?? nowIso(),
        'driveFiles' => is_array($candidate['driveFiles'] ?? null) ? $candidate['driveFiles'] : [],
        'profile' => $profile,
        'records' => $records,
        'history' => is_array($candidate['history'] ?? null) ? $candidate['history'] : $base['history'],
    ];
}

function readDbUnlocked(): array {
    if (file_exists(DB_PATH)) {
        $raw = file_get_contents(DB_PATH);
        $parsed = $raw !== false ? json_decode($raw, true) : null;
        if (is_array($parsed)) {
            return normalizeDb($parsed);
        }
    }
    $fresh = createInitialDb();
    saveDbUnlocked($fresh);
    return $fresh;
}

function saveDbUnlocked(array $db): void {
    $tmp = DB_PATH . '.tmp.' . getmypid();
    file_put_contents($tmp, json_encode($db, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    rename($tmp, DB_PATH);
}

function withDbLock(callable $fn, bool $write = true) {
    ensureDirectories();
    $fp = fopen(LOCK_PATH, 'c+');
    if ($fp === false) {
        throw new RuntimeException('Gagal membuka lock penyimpanan data.');
    }
    flock($fp, $write ? LOCK_EX : LOCK_SH);
    try {
        $db = readDbUnlocked();
        $result = $fn($db);
        if ($write && is_array($result) && array_key_exists('db', $result)) {
            saveDbUnlocked($result['db']);
        }
        return $result;
    } finally {
        flock($fp, LOCK_UN);
        fclose($fp);
    }
}

function buildCsvContent(array $db, string $mod): string {
    $rows = [];
    $headers = [];
    $recs = $db['records'][$mod] ?? [];
    $safeLink = static function ($v): string {
        $s = trim((string)($v ?? ''));
        if ($s === '') return '-';
        if (str_starts_with($s, 'data:')) return 'Media Tersimpan (Aplikasi)';
        return $s;
    };

    $toDirectDownloadUrl = static function ($v) use ($safeLink): string {
        $s = $safeLink($v);
        if (preg_match('/\/d\/([a-zA-Z0-9_-]+)/', $s, $m)) {
            return 'https://drive.google.com/uc?export=download&id=' . $m[1];
        }
        return $s;
    };
    $computeStockRupiah = static function (array $r): array {
        $hs = (float)($r['hargaSatuan'] ?? 0);
        $hmRaw = (float)($r['hargaMasuk'] ?? 0);
        $sm = (float)($r['stokMasuk'] ?? 0);
        $unitPrice = $hs > 0 ? $hs : ($sm > 0 && $hmRaw > 0 ? round($hmRaw / $sm) : 0);
        $rpMasuk = $hmRaw > 0 ? $hmRaw : ($sm * $unitPrice);

        $logsOut = array_values(array_filter($r['mutasiLog'] ?? [], static fn($l) => is_array($l) && ($l['tipe'] ?? '') === 'keluar'));
        $loggedOutQty = 0.0;
        $loggedOutRp = 0.0;
        foreach ($logsOut as $l) {
            $q = (float)($l['jumlah'] ?? 0);
            $loggedOutQty += $q;
            $loggedOutRp += (float)($l['hargaTotalKeluar'] ?? ($q * (float)($l['hargaSatuan'] ?? $unitPrice)));
        }
        $totalOutQty = (float)($r['stokKeluar'] ?? 0);
        $hasExplicitHargaKeluar = array_key_exists('hargaKeluar', $r) && $r['hargaKeluar'] !== '' && $r['hargaKeluar'] !== null;
        $explicitHargaKeluar = $hasExplicitHargaKeluar ? (float)$r['hargaKeluar'] : 0.0;
        $explicitUnitKeluar = (float)($r['hargaSatuanKeluar'] ?? 0);
        if ($totalOutQty <= 0) {
            $rpKeluar = 0.0;
        } elseif ($hasExplicitHargaKeluar) {
            $rpKeluar = $explicitHargaKeluar;
        } elseif ($explicitUnitKeluar > 0) {
            $rpKeluar = $totalOutQty * $explicitUnitKeluar;
        } elseif ($loggedOutQty === $totalOutQty && $loggedOutRp > 0) {
            $rpKeluar = $loggedOutRp;
        } elseif ($loggedOutQty > 0 && $totalOutQty > $loggedOutQty) {
            $rpKeluar = $loggedOutRp + ($totalOutQty - $loggedOutQty) * $unitPrice;
        } else {
            $rpKeluar = $totalOutQty * $unitPrice;
        }
        $rpSisa = (float)($r['sisaStok'] ?? 0) * $unitPrice;
        return ['unitPrice' => $unitPrice, 'rpMasuk' => $rpMasuk, 'rpKeluar' => $rpKeluar, 'rpSisa' => $rpSisa];
    };
    $getChronologicalMutasiParts = static function (array $r) use ($computeStockRupiah): array {
        $raw = is_array($r['mutasiLog'] ?? null) ? array_reverse($r['mutasiLog']) : [];
        $masukLogs = [];
        $keluarLogs = [];
        foreach ($raw as $m) {
            if (!is_array($m)) continue;
            if (($m['tipe'] ?? '') === 'masuk') $masukLogs[] = $m;
            elseif (($m['tipe'] ?? '') === 'keluar') $keluarLogs[] = $m;
        }
        if (count($masukLogs) === 0 && (float)($r['stokMasuk'] ?? 0) > 0) {
            $masukLogs[] = [
                'id' => 'initial',
                'tipe' => 'masuk',
                'tanggal' => $r['tanggal'] ?? '',
                'namaPenerima' => $r['namaPenerima'] ?? '',
                'vendorMasuk' => $r['vendorMasuk'] ?? '',
                'nomorWhatsappVendor' => $r['nomorWhatsappVendor'] ?? '',
                'kebutuhan' => $r['kebutuhan'] ?? '',
                'invoiceMasuk' => $r['invoiceMasuk'] ?? '',
                'jumlah' => (float)($r['stokMasuk'] ?? 0),
                'hargaMasuk' => (float)($r['hargaMasuk'] ?? 0),
                'hargaSatuan' => (float)($r['hargaSatuan'] ?? 0),
            ];
        }
        if (count($keluarLogs) === 0 && (float)($r['stokKeluar'] ?? 0) > 0) {
            $rpStats = $computeStockRupiah($r);
            $keluarLogs[] = [
                'id' => 'initial-out',
                'tipe' => 'keluar',
                'tanggal' => $r['tanggal'] ?? '',
                'namaPenerima' => $r['namaPenerimaKeluar'] ?? '-',
                'vendorPenerima' => '-',
                'kebutuhan' => '-',
                'buktiKeluar' => $r['buktiKeluar'] ?? '',
                'jumlah' => (float)($r['stokKeluar'] ?? 0),
                'hargaSatuan' => $rpStats['unitPrice'],
                'hargaTotalKeluar' => $rpStats['rpKeluar'],
            ];
        }
        return ['masukLogs' => $masukLogs, 'keluarLogs' => $keluarLogs];
    };

    if (in_array($mod, STOCK_MODULES, true)) {
        $isApd = ($mod === 'stok_bahan_aps_tukang');
        $maxIn = 0;
        $maxOut = 0;
        foreach ($recs as $r) {
            $parts = $getChronologicalMutasiParts($r);
            $maxIn = max($maxIn, count($parts['masukLogs']));
            $maxOut = max($maxOut, count($parts['keluarLogs']));
        }
        $headers = [
            'TGL UPDATE STOK',
            $isApd ? 'NAMA ITEM APD TUKANG' : ($mod === 'stok_pentaris_promosi' ? 'NAMA ITEM PENTARIS PROMOSI' : 'NAMA ITEM BAHAN PROMOSI'),
            'STOK MASUK',
            'RUPIAH MASUK',
            'STOK KELUAR',
            'RUPIAH KELUAR',
            'SISA STOK',
            'RUPIAH SISA STOK',
            'STATUS STOK',
        ];
        for ($p = 0; $p < $maxIn; $p++) {
            $tag = $p === 0 ? '' : (' #' . ($p + 1));
            array_push(
                $headers,
                'STOK MASUK' . $tag . ' - TANGGAL MASUK',
                'NAMA PENERIMA',
                'DARI VENDOR / PERCETAKAN',
                'NOMOR WHATSAPP',
                'UNTUK KEBUTUHAN',
                'JUMLAH MASUK',
                'TOTAL HARGA MASUK',
                'BUKTI FOTO INVOICE'
            );
        }
        for ($q = 0; $q < $maxOut; $q++) {
            $tag = $q === 0 ? '' : (' #' . ($q + 1));
            array_push(
                $headers,
                'STOK KELUAR' . $tag . ' - TANGGAL KELUAR',
                'NAMA PENERIMA',
                'UNTUK VENDOR / KONTRAKTOR',
                'UNTUK KEBUTUHAN',
                'JUMLAH KELUAR',
                'TOTAL HARGA KELUAR',
                'BUKTI FOTO KELUAR'
            );
        }
        foreach ($recs as $r) {
            $rpStats = $computeStockRupiah($r);
            $row = [
                $r['tanggal'] ?? '',
                $r['namaItem'] ?? '',
                (float)($r['stokMasuk'] ?? 0),
                (float)($rpStats['rpMasuk'] ?? 0),
                (float)($r['stokKeluar'] ?? 0),
                (float)($rpStats['rpKeluar'] ?? 0),
                (float)($r['sisaStok'] ?? 0),
                (float)($rpStats['rpSisa'] ?? 0),
                (($r['statusStok'] ?? '') !== '' ? $r['statusStok'] : (($r['statusStokManual'] ?? '') === 'Tanpa Keterangan' ? '-' : '')),
            ];
            $parts = $getChronologicalMutasiParts($r);
            $mutasiSynced = is_array($r['_syncedAttachments']['mutasi'] ?? null) ? $r['_syncedAttachments']['mutasi'] : [];
            for ($p = 0; $p < $maxIn; $p++) {
                $mIn = $p < count($parts['masukLogs']) ? $parts['masukLogs'][$p] : null;
                if ($mIn !== null) {
                    $totalMasukRp = (float)($mIn['hargaMasuk'] ?? ((float)($mIn['jumlah'] ?? 0) * (float)($mIn['hargaSatuan'] ?? ($rpStats['unitPrice'] ?? 0))));
                    $inPenerima = ($mIn['namaPenerima'] ?? '') ?: (($r['namaPenerima'] ?? '') ?: '-');
                    $inVendor = ($mIn['vendorMasuk'] ?? '') ?: (($r['vendorMasuk'] ?? '') ?: '-');
                    $inWa = ($mIn['nomorWhatsappVendor'] ?? '') ?: (($r['nomorWhatsappVendor'] ?? '') ?: '-');
                    $inKeb = ($mIn['kebutuhan'] ?? '') ?: (($r['kebutuhan'] ?? '') ?: '-');
                    $inKey = 'in_' . ($mIn['id'] ?? $p);
                    $savedInvUrl = ($mutasiSynced[$inKey]['fileUrl'] ?? '') ?: (count($parts['masukLogs']) === 1 ? ($r['_syncedAttachments']['invoiceMasuk']['fileUrl'] ?? '') : '');
                    array_push(
                        $row,
                        $mIn['tanggal'] ?? '',
                        $inPenerima,
                        $inVendor,
                        $inWa,
                        $inKeb,
                        (float)($mIn['jumlah'] ?? 0),
                        $totalMasukRp,
                        $safeLink($savedInvUrl ?: ($mIn['invoiceMasuk'] ?? ''))
                    );
                } else {
                    array_push($row, '', '', '', '', '', '', '', '');
                }
            }
            for ($q = 0; $q < $maxOut; $q++) {
                $mOut = $q < count($parts['keluarLogs']) ? $parts['keluarLogs'][$q] : null;
                if ($mOut !== null) {
                    $totalKeluarRp = (float)($mOut['hargaTotalKeluar'] ?? ((float)($mOut['jumlah'] ?? 0) * (float)($mOut['hargaSatuan'] ?? ($rpStats['unitPrice'] ?? 0))));
                    $outKey = 'out_' . ($mOut['id'] ?? $q);
                    $savedBkUrl = ($mutasiSynced[$outKey]['fileUrl'] ?? '') ?: (count($parts['keluarLogs']) === 1 ? ($r['_syncedAttachments']['buktiKeluar']['fileUrl'] ?? '') : '');
                    array_push(
                        $row,
                        $mOut['tanggal'] ?? '',
                        ($mOut['namaPenerima'] ?? '') ?: '-',
                        ($mOut['vendorPenerima'] ?? '') ?: '-',
                        ($mOut['kebutuhan'] ?? '') ?: '-',
                        (float)($mOut['jumlah'] ?? 0),
                        $totalKeluarRp,
                        $safeLink($savedBkUrl ?: ($mOut['buktiKeluar'] ?? ''))
                    );
                } else {
                    array_push($row, '', '', '', '', '', '', '');
                }
            }
            $rows[] = $row;
        }
    } elseif ($mod === 'content_promosi') {
        $headers = ['TANGGAL UPDATE', 'NAMA CONTENT', 'KEGIATAN LAINNYA', 'NAMA PROYEK', 'LIHAT CONTENT', 'STATUS CONTENT', 'TGL POSTING', 'SOSIAL MEDIA', 'AKSI'];
        foreach ($recs as $r) {
            $link = ($r['driveUrl'] ?? '') ?: ($r['linkAsset'] ?? '');
            $folderLink = ($r['driveFolderUrl'] ?? '') ?: (MODULE_META['content_promosi']['driveFolderUrl'] ?? '-');
            $sosmedName = $r['sosialMedia'] ?? ($r['platform'] ?? '');
            $sosmedUrl = normalizeSosmedUrl($r['linkSosmed'] ?? '');
            $rows[] = [
                $r['tanggal'] ?? '',
                $r['namaContent'] ?? ($r['judul'] ?? ''),
                ($r['kegiatanLainnya'] ?? '') ?: '-',
                ($r['namaProyek'] ?? '') ?: '-',
                $safeLink($link),
                $r['statusContent'] ?? ($r['status'] ?? ''),
                $r['tglTargetPosting'] ?? ($r['tanggal'] ?? ''),
                $sosmedUrl ? ($sosmedName . ' - ' . $sosmedUrl) : $sosmedName,
                $folderLink,
            ];
        }
    } elseif ($mod === 'e_katalog') {
        $headers = ['NAMA E-KATALOG & MATERIAL', 'LIHAT KATALOG', 'DOWNLOAD KATALOG', 'AKSI', 'TANGGAL UPDATE'];
        foreach ($recs as $r) {
            $link = ($r['driveUrl'] ?? '') ?: ($r['linkFile'] ?? '');
            $folderLink = ($r['driveFolderUrl'] ?? '') ?: (MODULE_META['e_katalog']['driveFolderUrl'] ?? '-');
            $rows[] = [
                $r['namaProduk'] ?? '', $safeLink($link), $toDirectDownloadUrl($link),
                $folderLink, $r['tanggal'] ?? '',
            ];
        }
    } elseif ($mod === 'stiker_material') {
        $headers = ['Kode Stiker', 'Tanggal Request', 'Nama Material', 'Jenis Stiker', 'Ukuran', 'Bahan', 'Jumlah Cetak', 'Vendor', 'Status', 'File Desain', 'PIC', 'Catatan'];
        foreach ($recs as $r) {
            $rows[] = [
                $r['kode'] ?? '', $r['tanggal'] ?? '', $r['namaMaterial'] ?? '', $r['jenisStiker'] ?? '', $r['ukuran'] ?? '',
                $r['bahan'] ?? '', $r['jumlahCetak'] ?? 0, $r['vendor'] ?? '', $r['status'] ?? '', $safeLink($r['fileDesain'] ?? ''), $r['pic'] ?? '', $r['catatan'] ?? ''
            ];
        }
    } elseif ($mod === 'rencana_pameran') {
        $headers = ['Tanggal Mulai', 'Tanggal Selesai', 'Nama Pameran / Event', 'Lokasi', 'Tipe Booth', 'Estimasi Anggaran', 'Kebutuhan Material', 'Target Leads', 'Status', 'PIC', 'Catatan'];
        foreach ($recs as $r) {
            $rows[] = [
                $r['tanggal'] ?? '', $r['tanggalSelesai'] ?? '', $r['namaPameran'] ?? '', $r['lokasi'] ?? '',
                $r['tipeBooth'] ?? '', $r['estimasiAnggaran'] ?? 0, $r['kebutuhanMaterial'] ?? '', $r['targetLeads'] ?? '', $r['status'] ?? '', $r['pic'] ?? '', $r['catatan'] ?? ''
            ];
        }
    } elseif ($mod === 'sample_proyek') {
        $headers = ['Kode', 'Nama Material', 'Untuk Proyek', 'Nama Penerima', 'Nomor WA Penerima', 'Tgl Sample Sampai', 'Tgl Kirim Sample', 'Nama Pengirim', 'Nama Distributor/Pabrik', 'Expedisi Pengiriman', 'Status Sample', 'Folder Drive'];
        foreach ($recs as $r) {
            $rows[] = [
                $r['kode'] ?? '',
                $r['namaMaterial'] ?? '',
                $r['untukProyek'] ?? '',
                $r['namaPenerima'] ?? '',
                $r['waPenerima'] ?? '',
                $r['tglSampai'] ?? '',
                $r['tglKirim'] ?? '',
                $r['namaPengirim'] ?? '',
                $r['namaDistributor'] ?? '',
                $r['expedisi'] ?? '',
                $r['statusSample'] ?? '',
                $r['driveFolderUrl'] ?? '',
            ];
        }
    } elseif ($mod === 'id_tukang') {
        $headers = ['Tanggal Update', 'Nama Proyek', 'Supervisor Proyek', 'Jumlah ID Terisi', 'Folder Drive'];
        foreach ($recs as $r) {
            $filled = 0;
            foreach ($r['slots'] ?? [] as $s) {
                if (trim((string)($s['nama'] ?? '')) !== '' || trim((string)($s['foto'] ?? '')) !== '') {
                    $filled++;
                }
            }
            $rows[] = [
                $r['tanggal'] ?? '', $r['namaProyek'] ?? '', $r['supervisor'] ?? '',
                $filled . ' / 8 ID', ($r['driveFolderUrl'] ?? '') ?: ($r['supervisorFolderUrl'] ?? '-')
            ];
        }
    } elseif ($mod === 'profil_riwayat') {
        $headers = ['Waktu', 'Karyawan', 'Aksi', 'Menu', 'Kode Data', 'Ringkasan', 'Status Sync'];
        foreach ($db['history'] ?? [] as $h) {
            $rows[] = [
                $h['timestamp'] ?? '', $h['actor'] ?? '', $h['action'] ?? '', $h['module'] ?? '', $h['recordKode'] ?? '', $h['summary'] ?? '',
                !empty($h['driveSynced']) ? 'Tersinkron' : 'Lokal'
            ];
        }
    }

    $escapeCell = static function ($v): string {
        $s = (string)($v ?? '');
        if (strpbrk($s, "\",\n\r") !== false) {
            return '"' . str_replace('"', '""', $s) . '"';
        }
        return $s;
    };

    $lines = [implode(',', array_map($escapeCell, $headers))];
    foreach ($rows as $row) {
        $lines[] = implode(',', array_map($escapeCell, $row));
    }
    return "\xEF\xBB\xBF" . implode("\r\n", $lines);
}

function getGasWebAppUrl(array $db): string {
    if (array_key_exists('gasWebAppUrl', $db)) {
        return trim((string)$db['gasWebAppUrl']);
    }
    return trim((string)DRIVE_WEBHOOK_URL);
}

function callGasWebApp(string $gasUrl, array $payload, int $timeoutSec = 45): ?array {
    $gasUrl = trim($gasUrl);
    if ($gasUrl === '') return null;
    $jsonBody = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $rawResp = false;
    $httpCode = 0;

    if (function_exists('curl_init')) {
        $ch = curl_init($gasUrl);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS => 5,
            CURLOPT_HTTPHEADER => ['Content-Type: text/plain;charset=utf-8'],
            CURLOPT_POSTFIELDS => $jsonBody,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => $timeoutSec,
        ]);
        $rawResp = curl_exec($ch);
        $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlErr = curl_error($ch);
        curl_close($ch);
        if ($rawResp === false) {
            return ['ok' => false, 'error' => $curlErr ?: 'Gagal koneksi cURL ke Google Script.'];
        }
    } else {
        $ctx = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: text/plain;charset=utf-8\r\n",
                'content' => $jsonBody,
                'timeout' => $timeoutSec,
                'follow_location' => 1,
                'ignore_errors' => true,
            ],
        ]);
        $rawResp = @file_get_contents($gasUrl, false, $ctx);
        if ($rawResp === false) {
            return ['ok' => false, 'error' => 'Gagal koneksi HTTP ke Google Script.'];
        }
    }

    $decoded = json_decode((string)$rawResp, true);
    if (!is_array($decoded)) {
        return ['ok' => false, 'error' => 'Respons Google Script bukan JSON valid (HTTP ' . $httpCode . ').'];
    }
    return $decoded;
}

function findRecordById(array $db, string $mod, string $id): ?array {
    foreach ($db['records'][$mod] ?? [] as $r) {
        if (($r['id'] ?? '') === $id) return $r;
    }
    return null;
}

function inlineLocalFilesForGas(array $record): array {
    $synced = is_array($record['_syncedAttachments'] ?? null) ? $record['_syncedAttachments'] : [];
    $syncedMutasi = is_array($synced['mutasi'] ?? null) ? $synced['mutasi'] : [];
    $syncedSlots = is_array($synced['slots'] ?? null) ? $synced['slots'] : [];
    $localCache = [];

    $inspectLocal = static function ($rawVal) use (&$localCache): ?array {
        $val = trim((string)($rawVal ?? ''));
        if ($val === '') return null;
        $localName = resolveLocalUploadName($val);
        if ($localName === null) return null;
        $diskPath = UPLOADS_DIR . '/' . $localName;
        if (isset($localCache[$diskPath])) return $localCache[$diskPath];
        if (is_file($diskPath) && filesize($diskPath) <= 15 * 1024 * 1024) {
            $raw = @file_get_contents($diskPath);
            if ($raw !== false) {
                $ext = strtolower(pathinfo($localName, PATHINFO_EXTENSION));
                $mime = MIME_MAP[$ext] ?? 'application/octet-stream';
                $md5 = md5($raw);
                $origName = preg_replace('/^\d{10,15}_[a-f0-9]{4,12}_/i', '', $localName) ?: $localName;
                $localCache[$diskPath] = [
                    'md5' => $md5,
                    'dataUri' => 'data:' . $mime . ';base64,' . base64_encode($raw),
                    'originalName' => $origName,
                ];
                return $localCache[$diskPath];
            }
        }
        $localCache[$diskPath] = null;
        return null;
    };

    $resolveSlot = static function ($rawVal, ?array $slotMeta) use ($inspectLocal): array {
        $val = trim((string)($rawVal ?? ''));
        $info = $inspectLocal($val);
        if ($info === null) return ['value' => $val, 'inferredName' => ''];
        if (!empty($slotMeta['fileId']) && (($slotMeta['md5'] ?? '') === $info['md5'] || ($slotMeta['localUrl'] ?? '') === $val)) {
            return ['value' => $val, 'inferredName' => $info['originalName']];
        }
        return ['value' => $info['dataUri'], 'inferredName' => $info['originalName']];
    };

    $copy = $record;
    $fieldPairs = [
        ['fotoItem', 'fotoItemFileName'],
        ['invoiceMasuk', 'invoiceMasukFileName'],
        ['buktiKeluar', 'buktiKeluarFileName'],
        ['linkAsset', 'fileName'],
        ['linkFile', 'fileName'],
        ['fotoSample', 'fotoSampleFileName'],
        ['buktiPenerima', 'buktiPenerimaFileName'],
    ];
    foreach ($fieldPairs as [$f, $nameKey]) {
        $prevMeta = is_array($synced[$f] ?? null) ? $synced[$f] : null;
        $r = $resolveSlot($copy[$f] ?? '', $prevMeta);
        $copy[$f] = $r['value'];
        if (empty($copy[$nameKey]) && $r['inferredName'] !== '') {
            $copy[$nameKey] = $r['inferredName'];
        }
    }
    if (!empty($copy['slots']) && is_array($copy['slots'])) {
        foreach ($copy['slots'] as $idx => $s) {
            if (!is_array($s) || empty($s['foto'])) continue;
            $slotNum = (int)($s['slot'] ?? ($idx + 1));
            $slotKey = 'slot_' . $slotNum;
            $prevS = is_array($syncedSlots[$slotKey] ?? null) ? $syncedSlots[$slotKey] : null;
            $rFoto = $resolveSlot($s['foto'], $prevS);
            $copy['slots'][$idx]['foto'] = $rFoto['value'];
            if (empty($copy['slots'][$idx]['fotoFileName']) && $rFoto['inferredName'] !== '') {
                $copy['slots'][$idx]['fotoFileName'] = $rFoto['inferredName'];
            }
        }
    }
    if (!empty($copy['mutasiLog']) && is_array($copy['mutasiLog'])) {
        foreach ($copy['mutasiLog'] as $idx => $m) {
            if (!is_array($m)) continue;
            if (!empty($m['invoiceMasuk'])) {
                $slotKey = 'in_' . ($m['id'] ?? $idx);
                $prevM = is_array($syncedMutasi[$slotKey] ?? null) ? $syncedMutasi[$slotKey] : (is_array($synced['invoiceMasuk'] ?? null) ? $synced['invoiceMasuk'] : null);
                $rIn = $resolveSlot($m['invoiceMasuk'], $prevM);
                $copy['mutasiLog'][$idx]['invoiceMasuk'] = $rIn['value'];
                if (empty($copy['mutasiLog'][$idx]['invoiceMasukFileName']) && $rIn['inferredName'] !== '') {
                    $copy['mutasiLog'][$idx]['invoiceMasukFileName'] = $rIn['inferredName'];
                }
            }
            if (!empty($m['buktiKeluar'])) {
                $slotKey = 'out_' . ($m['id'] ?? $idx);
                $prevM = is_array($syncedMutasi[$slotKey] ?? null) ? $syncedMutasi[$slotKey] : (is_array($synced['buktiKeluar'] ?? null) ? $synced['buktiKeluar'] : null);
                $rOut = $resolveSlot($m['buktiKeluar'], $prevM);
                $copy['mutasiLog'][$idx]['buktiKeluar'] = $rOut['value'];
                if (empty($copy['mutasiLog'][$idx]['buktiKeluarFileName']) && $rOut['inferredName'] !== '') {
                    $copy['mutasiLog'][$idx]['buktiKeluarFileName'] = $rOut['inferredName'];
                }
            }
        }
    }
    return $copy;
}

function mergeSyncedAttachmentsPhp(array $rec, array $attachmentsSaved, ?array $snapshot = null): array {
    $prev = is_array($rec['_syncedAttachments'] ?? null) ? $rec['_syncedAttachments'] : [];
    $snap = $snapshot ?? $rec;
    $next = $prev;
    $next['mutasi'] = is_array($prev['mutasi'] ?? null) ? $prev['mutasi'] : [];
    $next['slots'] = is_array($prev['slots'] ?? null) ? $prev['slots'] : [];
    foreach (['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile', 'fotoSample', 'buktiPenerima'] as $f) {
        if (!empty($attachmentsSaved[$f]['fileId']) && is_array($attachmentsSaved[$f])) {
            $curVal = trim((string)($rec[$f] ?? ''));
            $snapVal = trim((string)($snap[$f] ?? ''));
            if ($curVal === $snapVal) {
                $meta = $attachmentsSaved[$f];
                if ($curVal !== '' && (strpos($curVal, '/uploads/') === 0 || strpos($curVal, 'action=file') !== false)) {
                    $meta['localUrl'] = $curVal;
                }
                $next[$f] = $meta;
            }
        }
    }
    if (!empty($attachmentsSaved['slots']) && is_array($attachmentsSaved['slots'])) {
        $curSlots = is_array($rec['slots'] ?? null) ? $rec['slots'] : [];
        $snapSlots = is_array($snap['slots'] ?? null) ? $snap['slots'] : [];
        foreach ($attachmentsSaved['slots'] as $k => $meta) {
            if (!is_array($meta) || empty($meta['fileId'])) continue;
            $idx = (int)str_replace('slot_', '', (string)$k) - 1;
            if ($idx >= 0 && $idx < 16) {
                $curVal = trim((string)($curSlots[$idx]['foto'] ?? ''));
                $snapVal = trim((string)($snapSlots[$idx]['foto'] ?? ''));
                if ($curVal !== '' && $curVal === $snapVal) {
                    if (strpos($curVal, '/uploads/') === 0 || strpos($curVal, 'action=file') !== false) {
                        $meta['localUrl'] = $curVal;
                    }
                    $next['slots'][$k] = $meta;
                }
            }
        }
    }
    if (!empty($attachmentsSaved['mutasi']) && is_array($attachmentsSaved['mutasi'])) {
        $curM = [];
        foreach ($rec['mutasiLog'] ?? [] as $m) {
            if (is_array($m) && !empty($m['id'])) $curM[(string)$m['id']] = $m;
        }
        $snapM = [];
        foreach ($snap['mutasiLog'] ?? [] as $m) {
            if (is_array($m) && !empty($m['id'])) $snapM[(string)$m['id']] = $m;
        }
        foreach ($attachmentsSaved['mutasi'] as $k => $meta) {
            if (!is_array($meta) || empty($meta['fileId'])) continue;
            $mId = preg_replace('/^(in_|out_)/', '', (string)$k);
            $field = strpos((string)$k, 'in_') === 0 ? 'invoiceMasuk' : 'buktiKeluar';
            if (isset($curM[$mId], $snapM[$mId]) && trim((string)($curM[$mId][$field] ?? '')) === trim((string)($snapM[$mId][$field] ?? ''))) {
                $curVal = trim((string)($curM[$mId][$field] ?? ''));
                if ($curVal !== '' && (strpos($curVal, '/uploads/') === 0 || strpos($curVal, 'action=file') !== false)) {
                    $meta['localUrl'] = $curVal;
                }
                $next['mutasi'][$k] = $meta;
            }
        }
    }
    return $next;
}

function persistGasFolderUpdate(string $mod, string $id, string $folderId, string $folderUrl, ?string $gasErr = null, ?array $attachmentsSaved = null, ?array $snapshot = null): array {
    $res = withDbLock(static function (array $db) use ($mod, $id, $folderId, $folderUrl, $gasErr, $attachmentsSaved, $snapshot): array {
        if ($mod !== '' && $id !== '') {
            foreach ($db['records'][$mod] ?? [] as $i => $rec) {
                if (($rec['id'] ?? '') === $id) {
                    if ($folderId !== '') $db['records'][$mod][$i]['driveFolderId'] = $folderId;
                    if ($folderUrl !== '') $db['records'][$mod][$i]['driveFolderUrl'] = $folderUrl;
                    if (is_array($attachmentsSaved)) {
                        $db['records'][$mod][$i]['_syncedAttachments'] = mergeSyncedAttachmentsPhp($rec, $attachmentsSaved, $snapshot);
                    }
                    $processedTrash = array_flip(is_array($snapshot['_trashedDriveFileIds'] ?? null) ? $snapshot['_trashedDriveFileIds'] : []);
                    if (!empty($rec['_trashedDriveFileIds']) && is_array($rec['_trashedDriveFileIds'])) {
                        $remTrash = array_values(array_filter($rec['_trashedDriveFileIds'], static fn ($tid) => !isset($processedTrash[$tid])));
                        if (count($remTrash) > 0) {
                            $db['records'][$mod][$i]['_trashedDriveFileIds'] = $remTrash;
                        } else {
                            unset($db['records'][$mod][$i]['_trashedDriveFileIds']);
                        }
                    }
                    break;
                }
            }
        }
        $db['lastGasError'] = $gasErr;
        if ($gasErr === null) {
            $db['lastDriveSync'] = nowIso();
        }
        return ['db' => $db];
    });
    return $res['db'];
}

function syncRecordWithGasIfConfigured(array $db, string $mod, array $record): array {
    $gasUrl = getGasWebAppUrl($db);
    if ($gasUrl === '') return $db;
    $gasRes = callGasWebApp($gasUrl, [
        'action' => 'sync_record',
        'moduleName' => $mod,
        'record' => inlineLocalFilesForGas($record),
        'allRecords' => $db['records'][$mod] ?? [],
        'db' => $db,
    ]);
    if (!empty($gasRes['ok'])) {
        $fInfo = $gasRes['folderInfo'] ?? [];
        return persistGasFolderUpdate(
            $mod,
            (string)($record['id'] ?? ''),
            (string)($fInfo['folderId'] ?? ''),
            (string)($fInfo['folderUrl'] ?? ''),
            null,
            is_array($fInfo['attachmentsSaved'] ?? null) ? $fInfo['attachmentsSaved'] : null,
            $record
        );
    }
    return persistGasFolderUpdate('', '', '', '', (string)($gasRes['error'] ?? 'Gagal sync Google Script.'));
}

function deleteRecordWithGasIfConfigured(array $db, string $mod, array $removed): array {
    $gasUrl = getGasWebAppUrl($db);
    if ($gasUrl === '') return $db;
    $gasRes = callGasWebApp($gasUrl, [
        'action' => 'delete_record',
        'moduleName' => $mod,
        'removed' => $removed,
        'remainingRecords' => $db['records'][$mod] ?? [],
        'db' => $db,
    ]);
    $err = !empty($gasRes['ok']) ? null : (string)($gasRes['error'] ?? 'Gagal hapus data di Google Script.');
    return persistGasFolderUpdate('', '', '', '', $err);
}

function syncAllWithGasIfConfigured(array $db): array {
    $gasUrl = getGasWebAppUrl($db);
    if ($gasUrl === '') return $db;
    $sheetMods = [];
    foreach (MODULES as $m) {
        if (!empty(MODULE_META[$m]['sheetName']) || (!empty(MODULE_META[$m]['driveFolderId']) && !empty($db['records'][$m]))) {
            $sheetMods[] = $m;
        }
    }
    $combinedMap = [];
    $total = count($sheetMods);
    foreach ($sheetMods as $idx => $mod) {
        $isLast = ($idx === $total - 1);
        $clonedList = array_map('inlineLocalFilesForGas', $db['records'][$mod] ?? []);
        $payloadDb = $isLast ? array_merge($db, ['records' => array_merge($db['records'] ?? [], [$mod => $clonedList])]) : ['records' => [$mod => $clonedList]];
        $gasRes = callGasWebApp($gasUrl, [
            'action' => 'sync_all',
            'modules' => [$mod],
            'db' => $payloadDb,
        ], 90);
        if (empty($gasRes['ok'])) {
            return persistGasFolderUpdate('', '', '', '', (string)($gasRes['error'] ?? "Gagal sync menu $mod ke Google Script."));
        }
        if (is_array($gasRes['folderMap'] ?? null)) {
            foreach ($gasRes['folderMap'] as $k => $v) {
                $combinedMap[$k] = $v;
            }
        }
    }
    $res = withDbLock(static function (array $curDb) use ($combinedMap): array {
        foreach (MODULES as $m) {
            foreach ($curDb['records'][$m] ?? [] as $i => $rec) {
                $keyId = $rec['id'] ?? '';
                $keyKode = $rec['kode'] ?? '';
                $hit = $combinedMap[$keyId] ?? ($combinedMap[$keyKode] ?? null);
                if (is_array($hit) && (empty($hit['moduleName']) || $hit['moduleName'] === $m)) {
                    $curDb['records'][$m][$i]['driveFolderId'] = (string)($hit['driveFolderId'] ?? ($rec['driveFolderId'] ?? ''));
                    $curDb['records'][$m][$i]['driveFolderUrl'] = (string)($hit['driveFolderUrl'] ?? ($rec['driveFolderUrl'] ?? ''));
                    if (is_array($hit['attachmentsSaved'] ?? null)) {
                        $curDb['records'][$m][$i]['_syncedAttachments'] = mergeSyncedAttachmentsPhp($rec, $hit['attachmentsSaved']);
                    }
                    unset($curDb['records'][$m][$i]['_trashedDriveFileIds']);
                }
            }
        }
        $curDb['lastGasError'] = null;
        $curDb['lastDriveSync'] = nowIso();
        return ['db' => $curDb];
    });
    return $res['db'];
}

function uploadFileToGasIfConfigured(array $db, string $localPath, string $fileName, string $mimeType, string $moduleName = '', string $itemName = ''): ?array {
    $gasUrl = getGasWebAppUrl($db);
    if ($gasUrl === '' || !is_file($localPath)) return null;
    $raw = @file_get_contents($localPath);
    if ($raw === false) return null;
    return callGasWebApp($gasUrl, [
        'action' => 'upload_file',
        'moduleName' => $moduleName,
        'itemName' => $itemName,
        'fileName' => $fileName,
        'mimeType' => $mimeType,
        'dataBase64' => 'data:' . $mimeType . ';base64,' . base64_encode($raw),
    ]);
}

function writeStagingSnapshots(array $db, array $modules): void {
    foreach ($modules as $mod) {
        $filename = $mod === 'profil_riwayat' ? 'Profil_dan_Riwayat.csv' : (MODULE_META[$mod]['csv'] ?? '');
        if ($filename !== '') {
            @file_put_contents(STAGING_DIR . '/' . $filename, buildCsvContent($db, $mod));
        }
    }
}

function buildDriveStatus(array $db, string $overrideState = 'synced'): array {
    $gasUrl = getGasWebAppUrl($db);
    return [
        'connected' => true,
        'onlineMode' => true,
        'serverMode' => 'php',
        'state' => $overrideState,
        'folderId' => DRIVE_FOLDER_ID,
        'folderUrl' => DRIVE_FOLDER_URL,
        'spreadsheetId' => GSHEETS_SPREADSHEET_ID,
        'spreadsheetUrl' => GSHEETS_SPREADSHEET_URL,
        'gasConnected' => $gasUrl !== '',
        'gsheetsConnected' => $gasUrl !== '',
        'gasWebAppUrl' => $gasUrl,
        'lastGasError' => $db['lastGasError'] ?? null,
        'lastSync' => $db['lastDriveSync'] ?? $db['lastUpdated'] ?? nowIso(),
        'lastError' => $db['lastGasError'] ?? null,
        'files' => $db['driveFiles'] ?? [],
    ];
}

function nextKode(array $db, string $mod): string {
    $prefix = MODULE_META[$mod]['prefix'] ?? 'OPR';
    $year = date('Y');
    $list = $db['records'][$mod] ?? [];
    $maxNum = count($list);
    foreach ($list as $item) {
        if (preg_match('/^' . preg_quote($prefix, '/') . '-' . $year . '-(\d+)$/', (string)($item['kode'] ?? ''), $m)) {
            $n = (int)$m[1];
            if ($n > $maxNum) $maxNum = $n;
        }
    }
    return $prefix . '-' . $year . '-' . str_pad((string)($maxNum + 1), 3, '0', STR_PAD_LEFT);
}

function sanitizeRecord(array $db, string $mod, array $payload, ?array $existing = null): array {
    $now = nowIso();
    $id = $existing['id'] ?? uuidV4();
    $kode = trim((string)($payload['kode'] ?? $existing['kode'] ?? nextKode($db, $mod)));
    $tanggal = trim((string)($payload['tanggal'] ?? $existing['tanggal'] ?? todayIso()));
    $pic = trim((string)($payload['pic'] ?? $existing['pic'] ?? $db['profile']['nama'] ?? 'Ismail'));
    $catatan = trim((string)($payload['catatan'] ?? $existing['catatan'] ?? ''));

    if (in_array($mod, STOCK_MODULES, true)) {
        $namaItem = trim((string)($payload['namaItem'] ?? $existing['namaItem'] ?? ''));
        if ($namaItem === '') {
            throw new InvalidArgumentException($mod === 'stok_bahan_aps_tukang' ? 'Nama Item APD Tukang wajib diisi.' : ($mod === 'stok_pentaris_promosi' ? 'Nama Item Pentaris Promosi wajib diisi.' : 'Nama Item Bahan Promosi wajib diisi.'));
        }
        $stokMasuk = max(0, (int)($payload['stokMasuk'] ?? $existing['stokMasuk'] ?? 0));
        $stokKeluar = max(0, (int)($payload['stokKeluar'] ?? $existing['stokKeluar'] ?? 0));
        if ($stokKeluar > $stokMasuk) {
            throw new InvalidArgumentException("Stok keluar ($stokKeluar) tidak boleh melebihi total stok masuk ($stokMasuk).");
        }
        $sisaStok = $stokMasuk - $stokKeluar;
        $nextManualStatus = normalizeStatusManual(
            (int)$sisaStok,
            array_key_exists('statusStokManual', $payload) ? ($payload['statusStokManual'] ?? '') : ($existing['statusStokManual'] ?? '')
        );
        $hargaMasuk = max(0, (int)preg_replace('/[^\d]/', '', (string)($payload['hargaMasuk'] ?? $existing['hargaMasuk'] ?? 0)));
        $hargaSatuan = max(0, (int)preg_replace('/[^\d]/', '', (string)($payload['hargaSatuan'] ?? $existing['hargaSatuan'] ?? 0)));
        if (!$hargaSatuan && $hargaMasuk > 0 && $stokMasuk > 0) {
            $hargaSatuan = (int)round($hargaMasuk / $stokMasuk);
        }
        $hasHargaKeluarPayload = array_key_exists('hargaKeluar', $payload) && $payload['hargaKeluar'] !== '' && $payload['hargaKeluar'] !== null;
        $hasHargaSatuanKeluarPayload = array_key_exists('hargaSatuanKeluar', $payload) && $payload['hargaSatuanKeluar'] !== '' && $payload['hargaSatuanKeluar'] !== null;
        $hargaSatuanKeluar = $hasHargaSatuanKeluarPayload
            ? max(0, (int)preg_replace('/[^\d]/', '', (string)$payload['hargaSatuanKeluar']))
            : (int)($existing['hargaSatuanKeluar'] ?? 0);
        $hargaKeluar = $hasHargaKeluarPayload
            ? max(0, (int)preg_replace('/[^\d]/', '', (string)$payload['hargaKeluar']))
            : (isset($existing['hargaKeluar']) && $existing['hargaKeluar'] !== '' ? (int)$existing['hargaKeluar'] : null);
        if ($stokKeluar <= 0) {
            $hargaKeluar = 0;
        } else {
            if (!$hargaSatuanKeluar && $hargaKeluar !== null && $hargaKeluar > 0) {
                $hargaSatuanKeluar = (int)round($hargaKeluar / $stokKeluar);
            }
            if ($hargaKeluar === null && $hargaSatuanKeluar > 0) {
                $hargaKeluar = $stokKeluar * $hargaSatuanKeluar;
            }
        }
        $collectReplacedTrash = static function (?array $oldRec, array $nextRec, array $mutasiChanges = []): array {
            if ($oldRec === null) return ['nextSynced' => null, 'trashedIds' => []];
            $oldSynced = is_array($oldRec['_syncedAttachments'] ?? null) ? $oldRec['_syncedAttachments'] : [];
            $nextTrashed = is_array($oldRec['_trashedDriveFileIds'] ?? null) ? $oldRec['_trashedDriveFileIds'] : [];
            $nextSynced = $oldSynced;
            $nextSynced['mutasi'] = is_array($oldSynced['mutasi'] ?? null) ? $oldSynced['mutasi'] : [];
            $vals = [];
            foreach (['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile'] as $vf) {
                $v = trim((string)($nextRec[$vf] ?? ''));
                if ($v !== '') $vals[$v] = true;
            }
            foreach ($nextRec['mutasiLog'] ?? [] as $m) {
                if (!is_array($m)) continue;
                foreach (['invoiceMasuk', 'buktiKeluar'] as $mf) {
                    $v = trim((string)($m[$mf] ?? ''));
                    if ($v !== '') $vals[$v] = true;
                }
            }
            foreach (['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile'] as $sf) {
                $oldVal = trim((string)($oldRec[$sf] ?? ''));
                $newVal = trim((string)($nextRec[$sf] ?? ''));
                if ($oldVal !== $newVal) {
                    $prevMeta = $oldSynced[$sf] ?? null;
                    unset($nextSynced[$sf]);
                    if (is_array($prevMeta) && !empty($prevMeta['fileId']) && !isset($vals[$oldVal])) {
                        $nextTrashed[] = (string)$prevMeta['fileId'];
                    }
                }
            }
            foreach ($mutasiChanges as $mc) {
                $k = $mc['key'];
                $oldVal = trim((string)($mc['oldVal'] ?? ''));
                $newVal = trim((string)($mc['newVal'] ?? ''));
                if ($oldVal !== $newVal) {
                    $prevM = $nextSynced['mutasi'][$k] ?? null;
                    unset($nextSynced['mutasi'][$k]);
                    if (is_array($prevM) && !empty($prevM['fileId']) && !isset($vals[$oldVal])) {
                        $nextTrashed[] = (string)$prevM['fileId'];
                    }
                }
            }
            $uniqueTrash = array_values(array_unique(array_filter($nextTrashed)));
            $hasSynced = count($nextSynced) > 1 || count($nextSynced['mutasi']) > 0;
            return ['nextSynced' => $hasSynced ? $nextSynced : null, 'trashedIds' => $uniqueTrash];
        };

        $namaPenerima = trim((string)($payload['namaPenerima'] ?? $existing['namaPenerima'] ?? ''));
        $vendorMasuk = trim((string)($payload['vendorMasuk'] ?? $existing['vendorMasuk'] ?? ''));
        $nomorWhatsappVendor = trim((string)($payload['nomorWhatsappVendor'] ?? $existing['nomorWhatsappVendor'] ?? ''));
        $kebutuhan = trim((string)($payload['kebutuhan'] ?? $existing['kebutuhan'] ?? ''));
        $invoiceMasuk = trim((string)($payload['invoiceMasuk'] ?? $existing['invoiceMasuk'] ?? ''));
        $fotoItem = trim((string)($payload['fotoItem'] ?? $existing['fotoItem'] ?? ''));
        $fotoItemFileName = trim((string)($payload['fotoItemFileName'] ?? $payload['fotoFileName'] ?? ($fotoItem === ($existing['fotoItem'] ?? '') ? ($existing['fotoItemFileName'] ?? '') : '')));
        $invoiceMasukFileName = trim((string)($payload['invoiceMasukFileName'] ?? $payload['invoiceFileName'] ?? ($invoiceMasuk === ($existing['invoiceMasuk'] ?? '') ? ($existing['invoiceMasukFileName'] ?? '') : '')));
        $buktiKeluarFileName = trim((string)($payload['buktiKeluarFileName'] ?? ($existing['buktiKeluarFileName'] ?? '')));

        $mutasiLog = is_array($existing['mutasiLog'] ?? null) ? $existing['mutasiLog'] : [];
        $mutasiChanges = [];
        if ($existing === null && $stokMasuk > 0) {
            array_unshift($mutasiLog, [
                'id' => uuidV4(),
                'tipe' => 'masuk',
                'tanggal' => $tanggal,
                'namaPenerima' => $namaPenerima,
                'vendorMasuk' => $vendorMasuk,
                'nomorWhatsappVendor' => $nomorWhatsappVendor,
                'kebutuhan' => $kebutuhan,
                'invoiceMasuk' => $invoiceMasuk,
                'invoiceMasukFileName' => $invoiceMasukFileName,
                'jumlah' => $stokMasuk,
                'hargaMasuk' => $hargaMasuk,
                'hargaSatuan' => $hargaSatuan,
                'createdAt' => $now,
            ]);
        } elseif ($existing !== null) {
            $masukIndices = [];
            foreach ($mutasiLog as $mi => $m) {
                if (is_array($m) && ($m['tipe'] ?? '') === 'masuk') {
                    $masukIndices[] = $mi;
                }
            }
            if ($stokMasuk === 0 && count($masukIndices) === 1 && count($mutasiLog) === 1) {
                $mutasiChanges[] = ['key' => 'in_' . ($mutasiLog[0]['id'] ?? 0), 'oldVal' => $mutasiLog[0]['invoiceMasuk'] ?? '', 'newVal' => ''];
                $mutasiLog = [];
            } elseif (count($masukIndices) === 1) {
                $mIdx = $masukIndices[0];
                $oldE = $mutasiLog[$mIdx];
                $mutasiChanges[] = ['key' => 'in_' . ($oldE['id'] ?? $mIdx), 'oldVal' => $oldE['invoiceMasuk'] ?? '', 'newVal' => $invoiceMasuk];
                $mutasiLog[$mIdx] = array_merge($oldE, [
                    'tanggal' => $tanggal,
                    'namaPenerima' => $namaPenerima,
                    'vendorMasuk' => $vendorMasuk,
                    'nomorWhatsappVendor' => $nomorWhatsappVendor,
                    'kebutuhan' => $kebutuhan,
                    'invoiceMasuk' => $invoiceMasuk,
                    'invoiceMasukFileName' => $invoiceMasukFileName ?: ($oldE['invoiceMasukFileName'] ?? ''),
                    'jumlah' => $stokMasuk,
                    'hargaMasuk' => $hargaMasuk,
                    'hargaSatuan' => $hargaSatuan,
                ]);
            }
            $keluarIndices = [];
            foreach ($mutasiLog as $mi => $m) {
                if (is_array($m) && ($m['tipe'] ?? '') === 'keluar') {
                    $keluarIndices[] = $mi;
                }
            }
            if ($stokKeluar === 0 && count($keluarIndices) > 0) {
                $mutasiLog = array_values(array_filter($mutasiLog, static fn ($m) => !is_array($m) || ($m['tipe'] ?? '') !== 'keluar'));
            } elseif (count($keluarIndices) === 1 && $stokKeluar > 0) {
                $kIdx = $keluarIndices[0];
                $oldK = $mutasiLog[$kIdx];
                $unitK = $hargaSatuanKeluar > 0 ? $hargaSatuanKeluar : ($hargaSatuan > 0 ? $hargaSatuan : (int)($oldK['hargaSatuan'] ?? 0));
                $totK = $hargaKeluar !== null ? $hargaKeluar : ($stokKeluar * $unitK);
                $mutasiLog[$kIdx] = array_merge($oldK, [
                    'jumlah' => $stokKeluar,
                    'hargaSatuan' => $unitK,
                    'hargaTotalKeluar' => $totK,
                ]);
            }
        }
        $nextStock = [
            'id' => $id,
            'kode' => $kode,
            'tanggal' => $tanggal,
            'namaItem' => $namaItem,
            'fotoItem' => $fotoItem,
            'fotoItemFileName' => $fotoItemFileName,
            'satuan' => trim((string)($payload['satuan'] ?? $existing['satuan'] ?? 'Pcs')) ?: 'Pcs',
            'stokMasuk' => $stokMasuk,
            'stokKeluar' => $stokKeluar,
            'sisaStok' => $sisaStok,
            'statusStok' => resolveStockStatus($sisaStok, $nextManualStatus),
            'statusStokManual' => $nextManualStatus,
            'namaPenerima' => $namaPenerima,
            'vendorMasuk' => $vendorMasuk,
            'nomorWhatsappVendor' => $nomorWhatsappVendor,
            'kebutuhan' => $kebutuhan,
            'invoiceMasuk' => $invoiceMasuk,
            'invoiceMasukFileName' => $invoiceMasukFileName,
            'buktiKeluarFileName' => $buktiKeluarFileName,
            'hargaMasuk' => $hargaMasuk,
            'hargaSatuan' => $hargaSatuan,
            'driveFolderId' => trim((string)($payload['driveFolderId'] ?? $existing['driveFolderId'] ?? '')),
            'driveFolderUrl' => trim((string)($payload['driveFolderUrl'] ?? $existing['driveFolderUrl'] ?? '')),
            'mutasiLog' => $mutasiLog,
            'updatedAt' => $now,
            '_v2Migrated' => true,
        ];
        if ($hargaKeluar !== null) $nextStock['hargaKeluar'] = $hargaKeluar;
        if ($hargaSatuanKeluar > 0) $nextStock['hargaSatuanKeluar'] = $hargaSatuanKeluar;
        $syncMeta = $collectReplacedTrash($existing, $nextStock, $mutasiChanges);
        if ($syncMeta['nextSynced'] !== null) $nextStock['_syncedAttachments'] = $syncMeta['nextSynced'];
        if (!empty($syncMeta['trashedIds'])) $nextStock['_trashedDriveFileIds'] = $syncMeta['trashedIds'];
        return $nextStock;
    }

    if ($mod === 'content_promosi') {
        $namaContent = trim((string)($payload['namaContent'] ?? $payload['judul'] ?? $existing['namaContent'] ?? $existing['judul'] ?? ''));
        if ($namaContent === '') {
            throw new InvalidArgumentException('Nama Content Promosi wajib diisi.');
        }
        $sosmedRaw = trim((string)($payload['sosialMedia'] ?? $payload['platform'] ?? $existing['sosialMedia'] ?? 'Reels Instagram'));
        $sosialMedia = in_array($sosmedRaw, CONTENT_SOSMED_OPTIONS, true) ? $sosmedRaw : 'Reels Instagram';
        $statusRaw = trim((string)($payload['statusContent'] ?? $payload['status'] ?? $existing['statusContent'] ?? 'Belum Edit'));
        $statusContent = in_array($statusRaw, CONTENT_STATUS_OPTIONS, true) ? $statusRaw : 'Belum Edit';
        $linkAsset = trim((string)($payload['linkAsset'] ?? $existing['linkAsset'] ?? ''));

        $nextContent = [
            'id' => $id,
            'kode' => $kode,
            'tanggal' => $tanggal,
            'tglTargetPosting' => trim((string)($payload['tglTargetPosting'] ?? $existing['tglTargetPosting'] ?? $tanggal)),
            'kegiatanLainnya' => trim((string)($payload['kegiatanLainnya'] ?? $existing['kegiatanLainnya'] ?? '')),
            'namaContent' => $namaContent,
            'namaProyek' => trim((string)($payload['namaProyek'] ?? $existing['namaProyek'] ?? '')),
            'sosialMedia' => $sosialMedia,
            'linkSosmed' => normalizeSosmedUrl($payload['linkSosmed'] ?? $existing['linkSosmed'] ?? ''),
            'statusContent' => $statusContent,
            'linkAsset' => $linkAsset,
            'mimeType' => trim((string)($payload['mimeType'] ?? $existing['mimeType'] ?? '')),
            'fileName' => trim((string)($payload['fileName'] ?? $payload['linkAssetFileName'] ?? $existing['fileName'] ?? '')),
            'driveUrl' => trim((string)($payload['driveUrl'] ?? $existing['driveUrl'] ?? '')),
            'driveFolderId' => trim((string)($payload['driveFolderId'] ?? $existing['driveFolderId'] ?? '')),
            'driveFolderUrl' => trim((string)($payload['driveFolderUrl'] ?? $existing['driveFolderUrl'] ?? '')),
            'updatedAt' => $now,
        ];
        if (!empty($existing['_syncedAttachments']['linkAsset']['fileId'])) {
            if (trim((string)($existing['linkAsset'] ?? '')) !== $linkAsset) {
                $nextContent['_trashedDriveFileIds'] = array_values(array_unique(array_filter(array_merge(
                    $existing['_trashedDriveFileIds'] ?? [],
                    [$existing['_syncedAttachments']['linkAsset']['fileId']]
                ))));
            } else {
                $nextContent['_syncedAttachments'] = $existing['_syncedAttachments'];
                if (!empty($existing['_trashedDriveFileIds'])) $nextContent['_trashedDriveFileIds'] = $existing['_trashedDriveFileIds'];
            }
        }
        return $nextContent;
    }

    if ($mod === 'e_katalog') {
        $namaProduk = trim((string)($payload['namaProduk'] ?? $existing['namaProduk'] ?? ''));
        if ($namaProduk === '') {
            throw new InvalidArgumentException('Nama E-Katalog & Material wajib diisi.');
        }
        $linkFile = trim((string)($payload['linkFile'] ?? $existing['linkFile'] ?? ''));
        $nextKat = [
            'id' => $id,
            'kode' => $kode,
            'tanggal' => $tanggal,
            'pic' => $pic,
            'catatan' => $catatan,
            'namaProduk' => $namaProduk,
            'jenisKatalog' => trim((string)($payload['jenisKatalog'] ?? $existing['jenisKatalog'] ?? 'Brosur/katalog APS Dan AKN')) ?: 'Brosur/katalog APS Dan AKN',
            'kategori' => trim((string)($payload['kategori'] ?? $existing['kategori'] ?? 'Material Konstruksi')),
            'spesifikasi' => trim((string)($payload['spesifikasi'] ?? $existing['spesifikasi'] ?? '')),
            'harga' => trim((string)($payload['harga'] ?? $existing['harga'] ?? '')),
            'status' => trim((string)($payload['status'] ?? $existing['status'] ?? 'Aktif')),
            'linkFile' => $linkFile,
            'driveUrl' => trim((string)($payload['driveUrl'] ?? $existing['driveUrl'] ?? '')),
            'fileName' => trim((string)($payload['fileName'] ?? $payload['linkFileFileName'] ?? $existing['fileName'] ?? '')),
            'mimeType' => trim((string)($payload['mimeType'] ?? $existing['mimeType'] ?? '')),
            'driveFolderId' => trim((string)($payload['driveFolderId'] ?? $existing['driveFolderId'] ?? '')),
            'driveFolderUrl' => trim((string)($payload['driveFolderUrl'] ?? $existing['driveFolderUrl'] ?? '')),
            'updatedAt' => $now,
        ];
        if (!empty($existing['_syncedAttachments']['linkFile']['fileId'])) {
            if (trim((string)($existing['linkFile'] ?? '')) !== $linkFile) {
                $nextKat['_trashedDriveFileIds'] = array_values(array_unique(array_filter(array_merge(
                    $existing['_trashedDriveFileIds'] ?? [],
                    [$existing['_syncedAttachments']['linkFile']['fileId']]
                ))));
            } else {
                $nextKat['_syncedAttachments'] = $existing['_syncedAttachments'];
                if (!empty($existing['_trashedDriveFileIds'])) $nextKat['_trashedDriveFileIds'] = $existing['_trashedDriveFileIds'];
            }
        }
        return $nextKat;
    }

    if ($mod === 'stiker_material') {
        $namaMaterial = trim((string)($payload['namaMaterial'] ?? $existing['namaMaterial'] ?? ''));
        if ($namaMaterial === '') {
            throw new InvalidArgumentException('Nama Material Stiker wajib diisi.');
        }
        return [
            'id' => $id,
            'kode' => $kode,
            'tanggal' => $tanggal,
            'pic' => $pic,
            'catatan' => $catatan,
            'namaMaterial' => $namaMaterial,
            'jenisStiker' => trim((string)($payload['jenisStiker'] ?? $existing['jenisStiker'] ?? 'Label Produk')),
            'ukuran' => trim((string)($payload['ukuran'] ?? $existing['ukuran'] ?? '')),
            'bahan' => trim((string)($payload['bahan'] ?? $existing['bahan'] ?? 'Vinyl Glossy')),
            'jumlahCetak' => max(0, (int)($payload['jumlahCetak'] ?? $existing['jumlahCetak'] ?? 0)),
            'vendor' => trim((string)($payload['vendor'] ?? $existing['vendor'] ?? '')),
            'status' => trim((string)($payload['status'] ?? $existing['status'] ?? 'Siap Cetak')),
            'fileDesain' => trim((string)($payload['fileDesain'] ?? $existing['fileDesain'] ?? '')),
            'designConfig' => $payload['designConfig'] ?? $existing['designConfig'] ?? null,
            'updatedAt' => $now,
        ];
    }

    if ($mod === 'rencana_pameran') {
        $namaPameran = trim((string)($payload['namaPameran'] ?? $existing['namaPameran'] ?? ''));
        if ($namaPameran === '') {
            throw new InvalidArgumentException('Nama Pameran / Event wajib diisi.');
        }
        return [
            'id' => $id,
            'kode' => $kode,
            'tanggal' => $tanggal,
            'tanggalSelesai' => trim((string)($payload['tanggalSelesai'] ?? $existing['tanggalSelesai'] ?? $tanggal)),
            'pic' => $pic,
            'catatan' => $catatan,
            'namaPameran' => $namaPameran,
            'lokasi' => trim((string)($payload['lokasi'] ?? $existing['lokasi'] ?? '')),
            'tipeBooth' => trim((string)($payload['tipeBooth'] ?? $existing['tipeBooth'] ?? '3x3m Standard')),
            'estimasiAnggaran' => max(0, (int)preg_replace('/[^\d]/', '', (string)($payload['estimasiAnggaran'] ?? $existing['estimasiAnggaran'] ?? 0))),
            'kebutuhanMaterial' => trim((string)($payload['kebutuhanMaterial'] ?? $existing['kebutuhanMaterial'] ?? '')),
            'targetLeads' => trim((string)($payload['targetLeads'] ?? $existing['targetLeads'] ?? '')),
            'status' => trim((string)($payload['status'] ?? $existing['status'] ?? 'Perencanaan')),
            'updatedAt' => $now,
        ];
    }

    if ($mod === 'sample_proyek') {
        $namaMaterial = trim((string)($payload['namaMaterial'] ?? $existing['namaMaterial'] ?? ''));
        if ($namaMaterial === '') {
            throw new InvalidArgumentException('Nama Material Sample wajib diisi.');
        }
        $untukProyek = trim((string)($payload['untukProyek'] ?? $existing['untukProyek'] ?? ''));
        if ($untukProyek === '') {
            throw new InvalidArgumentException('Untuk Proyek wajib diisi.');
        }
        $tglKirim = trim((string)($payload['tglKirim'] ?? $existing['tglKirim'] ?? ''));
        $tglSampai = trim((string)($payload['tglSampai'] ?? $existing['tglSampai'] ?? ''));
        $fotoSample = trim((string)($payload['fotoSample'] ?? $existing['fotoSample'] ?? ''));
        $buktiPenerima = trim((string)($payload['buktiPenerima'] ?? $existing['buktiPenerima'] ?? ''));
        $nextSample = [
            'id' => $id,
            'kode' => $kode,
            'tanggal' => $tglKirim !== '' ? $tglKirim : ($tglSampai !== '' ? $tglSampai : $tanggal),
            'pic' => $pic,
            'catatan' => $catatan,
            'namaMaterial' => $namaMaterial,
            'fotoSample' => $fotoSample,
            'fotoSampleFileName' => trim((string)($payload['fotoSampleFileName'] ?? ($fotoSample === ($existing['fotoSample'] ?? '') ? ($existing['fotoSampleFileName'] ?? '') : ''))),
            'untukProyek' => $untukProyek,
            'namaPenerima' => trim((string)($payload['namaPenerima'] ?? $existing['namaPenerima'] ?? '')),
            'waPenerima' => trim((string)($payload['waPenerima'] ?? $existing['waPenerima'] ?? '')),
            'buktiPenerima' => $buktiPenerima,
            'buktiPenerimaFileName' => trim((string)($payload['buktiPenerimaFileName'] ?? ($buktiPenerima === ($existing['buktiPenerima'] ?? '') ? ($existing['buktiPenerimaFileName'] ?? '') : ''))),
            'tglSampai' => $tglSampai,
            'tglKirim' => $tglKirim,
            'namaPengirim' => trim((string)($payload['namaPengirim'] ?? $existing['namaPengirim'] ?? '')),
            'namaDistributor' => trim((string)($payload['namaDistributor'] ?? $existing['namaDistributor'] ?? '')),
            'expedisi' => trim((string)($payload['expedisi'] ?? $existing['expedisi'] ?? '')),
            'statusSample' => trim((string)($payload['statusSample'] ?? $existing['statusSample'] ?? 'Masih di siapkan')),
            'driveFolderId' => trim((string)($payload['driveFolderId'] ?? $existing['driveFolderId'] ?? '')),
            'driveFolderUrl' => trim((string)($payload['driveFolderUrl'] ?? $existing['driveFolderUrl'] ?? '')),
            'updatedAt' => $now,
        ];
        if (!empty($existing['_syncedAttachments']) && is_array($existing['_syncedAttachments'])) {
            $nextSynced = $existing['_syncedAttachments'];
            $trashedIds = is_array($existing['_trashedDriveFileIds'] ?? null) ? $existing['_trashedDriveFileIds'] : [];
            foreach (['fotoSample' => $fotoSample, 'buktiPenerima' => $buktiPenerima] as $sf => $newVal) {
                $oldVal = trim((string)($existing[$sf] ?? ''));
                if ($oldVal !== $newVal) {
                    if (!empty($nextSynced[$sf]['fileId'])) {
                        $trashedIds[] = (string)$nextSynced[$sf]['fileId'];
                    }
                    unset($nextSynced[$sf]);
                }
            }
            if (!empty($nextSynced)) $nextSample['_syncedAttachments'] = $nextSynced;
            $trashedIds = array_values(array_unique(array_filter($trashedIds)));
            if (!empty($trashedIds)) $nextSample['_trashedDriveFileIds'] = $trashedIds;
        }
        return $nextSample;
    }

    if ($mod === 'id_tukang') {
        $namaProyek = trim((string)($payload['namaProyek'] ?? $existing['namaProyek'] ?? ''));
        if ($namaProyek === '') {
            throw new InvalidArgumentException('Nama Proyek wajib diisi.');
        }
        $supervisor = trim((string)($payload['supervisor'] ?? $existing['supervisor'] ?? ''));
        if ($supervisor === '' || !isset(ID_TUKANG_SUPERVISORS[$supervisor])) {
            throw new InvalidArgumentException('Supervisor Proyek wajib dipilih.');
        }
        $supMeta = ID_TUKANG_SUPERVISORS[$supervisor];
        $hasSlotsPayload = isset($payload['slots']) && is_array($payload['slots']);
        $oldSlots = is_array($existing['slots'] ?? null) ? $existing['slots'] : [];
        $slots = [];
        for ($i = 0; $i < 16; $i++) {
            $src = $hasSlotsPayload ? ($payload['slots'][$i] ?? []) : ($oldSlots[$i] ?? []);
            $slots[] = normalizeIdTukangSlot($src, $i);
        }

        $nextRec = [
            'id' => $id,
            'kode' => $kode,
            'tanggal' => $tanggal,
            'pic' => $pic,
            'catatan' => $catatan,
            'namaProyek' => $namaProyek,
            'supervisor' => $supMeta['name'],
            'supervisorFolderId' => $supMeta['folderId'],
            'supervisorFolderUrl' => $supMeta['folderUrl'],
            'slots' => $slots,
            'driveFolderId' => trim((string)($payload['driveFolderId'] ?? $existing['driveFolderId'] ?? '')),
            'driveFolderUrl' => trim((string)($payload['driveFolderUrl'] ?? $existing['driveFolderUrl'] ?? '')),
            'updatedAt' => $now,
        ];

        $oldSynced = is_array($existing['_syncedAttachments'] ?? null) ? $existing['_syncedAttachments'] : null;
        $trashedIds = is_array($existing['_trashedDriveFileIds'] ?? null) ? $existing['_trashedDriveFileIds'] : [];
        if ($oldSynced !== null && is_array($oldSynced['slots'] ?? null)) {
            $nextSyncedSlots = [];
            for ($i = 0; $i < 16; $i++) {
                $slotKey = 'slot_' . ($i + 1);
                $prevMeta = $oldSynced['slots'][$slotKey] ?? null;
                $prevFoto = trim((string)($oldSlots[$i]['foto'] ?? ''));
                $curFoto = trim((string)($slots[$i]['foto'] ?? ''));
                if (!empty($prevMeta['fileId'])) {
                    if ($curFoto !== '' && $curFoto === $prevFoto) {
                        $nextSyncedSlots[$slotKey] = $prevMeta;
                    } else {
                        $trashedIds[] = $prevMeta['fileId'];
                    }
                }
            }
            if (count($nextSyncedSlots) > 0) {
                $nextRec['_syncedAttachments'] = array_merge($oldSynced, ['slots' => $nextSyncedSlots]);
            }
        }
        $trashedIds = array_values(array_unique(array_filter($trashedIds)));
        if (count($trashedIds) > 0) {
            $nextRec['_trashedDriveFileIds'] = $trashedIds;
        }
        return $nextRec;
    }

    throw new InvalidArgumentException("Module tidak dikenal: $mod");
}

function addHistory(array &$db, string $actor, string $action, string $moduleLabel, string $kode, string $summary): void {
    array_unshift($db['history'], [
        'id' => uuidV4(),
        'timestamp' => nowIso(),
        'actor' => $actor ?: ($db['profile']['nama'] ?? 'Ismail'),
        'action' => $action,
        'module' => $moduleLabel,
        'recordKode' => $kode ?: '-',
        'summary' => $summary,
        'driveSynced' => true,
        'driveFileUrl' => DRIVE_FOLDER_URL,
    ]);
    if (count($db['history']) > 120) {
        $db['history'] = array_slice($db['history'], 0, 120);
    }
}

function serveUploadedFile(string $rawName, bool $asDownload): void {
    $safeName = basename($rawName);
    $fullPath = UPLOADS_DIR . '/' . $safeName;
    if ($safeName === '' || !is_file($fullPath)) {
        http_response_code(404);
        echo 'File tidak ditemukan.';
        exit;
    }
    $ext = strtolower(pathinfo($safeName, PATHINFO_EXTENSION));
    $mime = MIME_MAP[$ext] ?? 'application/octet-stream';
    $size = filesize($fullPath);

    header('X-Content-Type-Options: nosniff');
    header('Content-Type: ' . $mime);
    header('Accept-Ranges: bytes');
    if ($asDownload) {
        header('Content-Disposition: attachment; filename="' . $safeName . '"');
        header('Content-Length: ' . $size);
        readfile($fullPath);
        exit;
    }

    $range = $_SERVER['HTTP_RANGE'] ?? '';
    if ($range !== '' && preg_match('/bytes=(\d*)-(\d*)/', $range, $m)) {
        $start = $m[1] === '' ? 0 : (int)$m[1];
        $end = $m[2] === '' ? $size - 1 : min((int)$m[2], $size - 1);
        if ($start >= 0 && $start <= $end && $end < $size) {
            $length = $end - $start + 1;
            http_response_code(206);
            header("Content-Range: bytes $start-$end/$size");
            header("Content-Length: $length");
            $fp = fopen($fullPath, 'rb');
            fseek($fp, $start);
            $remaining = $length;
            while ($remaining > 0 && !feof($fp)) {
                $chunk = fread($fp, min(65536, $remaining));
                if ($chunk === false) break;
                echo $chunk;
                $remaining -= strlen($chunk);
            }
            fclose($fp);
            exit;
        }
    }

    header('Content-Length: ' . $size);
    readfile($fullPath);
    exit;
}

function resolveLocalUploadName(string $link): ?string {
    if (preg_match('/^\/uploads\/([^?#]+)/', $link, $m)) {
        return basename(urldecode($m[1]));
    }
    if (strpos($link, 'action=file') !== false) {
        $parts = parse_url($link);
        if (!empty($parts['query'])) {
            parse_str($parts['query'], $q);
            if (!empty($q['name'])) return basename((string)$q['name']);
        }
    }
    return null;
}

try {
    ensureDirectories();
    $action = (string)($_GET['action'] ?? 'health');
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($action === 'health') {
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        sendJson(200, ['ok' => true, 'serverMode' => 'php', 'onlineMode' => true, 'driveStatus' => buildDriveStatus($res['db'])]);
    }

    if ($action === 'login' && $method === 'POST') {
        $body = readJsonInput();
        $username = trim((string)($body['username'] ?? ''));
        $password = (string)($body['password'] ?? '');
        if ($username === LOGIN_USERNAME && $password === LOGIN_PASSWORD) {
            $res = withDbLock(static fn (array $db) => ['db' => $db], false);
            sendJson(200, [
                'ok' => true,
                'user' => ['username' => LOGIN_USERNAME, 'nama' => $res['db']['profile']['nama'] ?? 'Ismail'],
            ]);
        }
        sendJson(401, ['ok' => false, 'error' => 'Username atau Password salah.']);
    }

    if ($action === 'bootstrap') {
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        sendJson(200, [
            'ok' => true,
            'serverMode' => 'php',
            'db' => $res['db'],
            'driveStatus' => buildDriveStatus($res['db']),
            'driveFolderUrl' => DRIVE_FOLDER_URL,
        ]);
    }

    if ($action === 'records') {
        $mod = (string)($_GET['module'] ?? '');
        if (!in_array($mod, MODULES, true)) {
            sendJson(404, ['ok' => false, 'error' => 'Menu tidak ditemukan.']);
        }
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        sendJson(200, ['ok' => true, 'records' => $res['db']['records'][$mod] ?? []]);
    }

    if ($action === 'create' && $method === 'POST') {
        $mod = (string)($_GET['module'] ?? '');
        if (!in_array($mod, MODULES, true)) {
            sendJson(404, ['ok' => false, 'error' => 'Menu tidak ditemukan.']);
        }
        $body = readJsonInput();
        $res = withDbLock(static function (array $db) use ($mod, $body): array {
            $item = sanitizeRecord($db, $mod, $body);
            array_unshift($db['records'][$mod], $item);
            $now = nowIso();
            $db['lastUpdated'] = $now;
            $db['lastDriveSync'] = $now;
            $actor = $db['profile']['nama'] ?? 'Ismail';
            $label = MODULE_META[$mod]['label'];
            $titleVal = $item['namaItem'] ?? $item['namaProyek'] ?? $item['namaContent'] ?? $item['namaProduk'] ?? $item['namaMaterial'] ?? $item['namaPameran'] ?? $item['kode'];
            addHistory($db, $actor, 'Tambah Data', $label, $item['kode'] ?? '-', "Menambahkan \"$titleVal\" ke menu $label.");
            return ['db' => $db, 'item' => $item];
        });
        writeStagingSnapshots($res['db'], [$mod, 'profil_riwayat']);
        $hasGas = getGasWebAppUrl($res['db']) !== '';
        sendJson(201, [
            'ok' => true,
            'item' => $res['item'],
            'db' => $res['db'],
            'driveStatus' => buildDriveStatus($res['db'], $hasGas ? 'syncing' : 'synced'),
            'bgSyncTask' => $hasGas ? ['taskType' => 'sync_record', 'moduleName' => $mod, 'recordId' => (string)($res['item']['id'] ?? '')] : null,
        ]);
    }

    if ($action === 'update' && ($method === 'POST' || $method === 'PUT')) {
        $mod = (string)($_GET['module'] ?? '');
        $id = (string)($_GET['id'] ?? '');
        if (!in_array($mod, MODULES, true) || $id === '') {
            sendJson(404, ['ok' => false, 'error' => 'Data atau menu tidak valid.']);
        }
        $body = readJsonInput();
        $res = withDbLock(static function (array $db) use ($mod, $id, $body): array {
            $list = $db['records'][$mod] ?? [];
            $foundIdx = -1;
            foreach ($list as $idx => $rec) {
                if (($rec['id'] ?? '') === $id) {
                    $foundIdx = $idx;
                    break;
                }
            }
            if ($foundIdx === -1) {
                throw new RuntimeException('Data tidak ditemukan.');
            }
            $updated = sanitizeRecord($db, $mod, $body, $list[$foundIdx]);
            $db['records'][$mod][$foundIdx] = $updated;
            $now = nowIso();
            $db['lastUpdated'] = $now;
            $db['lastDriveSync'] = $now;
            $actor = $db['profile']['nama'] ?? 'Ismail';
            $label = MODULE_META[$mod]['label'];
            $titleVal = $updated['namaItem'] ?? $updated['namaProyek'] ?? $updated['namaContent'] ?? $updated['namaProduk'] ?? $updated['namaMaterial'] ?? $updated['namaPameran'] ?? $updated['kode'];
            addHistory($db, $actor, 'Edit Data', $label, $updated['kode'] ?? '-', "Memperbarui \"$titleVal\" di menu $label.");
            return ['db' => $db, 'item' => $updated];
        });
        writeStagingSnapshots($res['db'], [$mod, 'profil_riwayat']);
        $hasGas = getGasWebAppUrl($res['db']) !== '';
        sendJson(200, [
            'ok' => true,
            'item' => $res['item'],
            'db' => $res['db'],
            'driveStatus' => buildDriveStatus($res['db'], $hasGas ? 'syncing' : 'synced'),
            'bgSyncTask' => $hasGas ? ['taskType' => 'sync_record', 'moduleName' => $mod, 'recordId' => (string)($res['item']['id'] ?? '')] : null,
        ]);
    }

    if ($action === 'mutasi' && $method === 'POST') {
        $mod = (string)($_GET['module'] ?? '');
        $id = (string)($_GET['id'] ?? '');
        if (!in_array($mod, STOCK_MODULES, true) || $id === '') {
            sendJson(404, ['ok' => false, 'error' => 'Menu stok tidak valid.']);
        }
        $body = readJsonInput();
        $res = withDbLock(static function (array $db) use ($mod, $id, $body): array {
            $list = $db['records'][$mod] ?? [];
            $foundIdx = -1;
            foreach ($list as $idx => $rec) {
                if (($rec['id'] ?? '') === $id) {
                    $foundIdx = $idx;
                    break;
                }
            }
            if ($foundIdx === -1) {
                throw new RuntimeException('Item stok tidak ditemukan.');
            }
            $cur = $list[$foundIdx];
            $tipe = (string)($body['tipe'] ?? '');
            $qty = (int)($body['jumlah'] ?? 0);
            if ($qty <= 0) {
                throw new InvalidArgumentException('Jumlah mutasi stok harus lebih dari 0.');
            }
            $now = nowIso();
            $tanggal = trim((string)($body['tanggal'] ?? todayIso()));
            $mutasiLog = is_array($cur['mutasiLog'] ?? null) ? $cur['mutasiLog'] : [];

            if ($tipe === 'masuk') {
                $hargaMasukBaru = max(0, (int)preg_replace('/[^\d]/', '', (string)($body['hargaMasuk'] ?? 0)));
                $hargaSatuanBaru = max(0, (int)preg_replace('/[^\d]/', '', (string)($body['hargaSatuan'] ?? 0)));
                if (!$hargaSatuanBaru && $hargaMasukBaru > 0) {
                    $hargaSatuanBaru = (int)round($hargaMasukBaru / $qty);
                }
                $nextMasuk = ((int)$cur['stokMasuk']) + $qty;
                $nextSisa = $nextMasuk - ((int)$cur['stokKeluar']);
                $namaPenerimaBaru = trim((string)($body['namaPenerima'] ?? ''));
                $vendorBaru = trim((string)($body['vendorMasuk'] ?? $cur['vendorMasuk'] ?? ''));
                $waBaru = trim((string)($body['nomorWhatsappVendor'] ?? $cur['nomorWhatsappVendor'] ?? ''));
                $kebutuhanBaru = trim((string)($body['kebutuhan'] ?? ''));
                $invoiceBaru = trim((string)($body['invoiceMasuk'] ?? ''));
                $invFileNameBaru = trim((string)($body['invoiceMasukFileName'] ?? $body['invoiceFileName'] ?? ''));
                $logEntry = [
                    'id' => uuidV4(),
                    'tipe' => 'masuk',
                    'tanggal' => $tanggal,
                    'namaPenerima' => $namaPenerimaBaru,
                    'vendorMasuk' => $vendorBaru,
                    'nomorWhatsappVendor' => $waBaru,
                    'kebutuhan' => $kebutuhanBaru,
                    'invoiceMasuk' => $invoiceBaru,
                    'invoiceMasukFileName' => $invFileNameBaru,
                    'jumlah' => $qty,
                    'hargaMasuk' => $hargaMasukBaru,
                    'hargaSatuan' => $hargaSatuanBaru ?: ((int)($cur['hargaSatuan'] ?? 0)),
                    'createdAt' => $now,
                ];
                array_unshift($mutasiLog, $logEntry);
                $updated = array_merge($cur, [
                    'tanggal' => $tanggal,
                    'stokMasuk' => $nextMasuk,
                    'sisaStok' => $nextSisa,
                    'statusStok' => resolveStockStatus((int)$nextSisa, $cur['statusStokManual'] ?? ''),
                    'namaPenerima' => $namaPenerimaBaru ?: ($cur['namaPenerima'] ?? ''),
                    'vendorMasuk' => $vendorBaru ?: ($cur['vendorMasuk'] ?? ''),
                    'nomorWhatsappVendor' => $waBaru ?: ($cur['nomorWhatsappVendor'] ?? ''),
                    'kebutuhan' => $kebutuhanBaru ?: ($cur['kebutuhan'] ?? ''),
                    'invoiceMasuk' => $invoiceBaru ?: ($cur['invoiceMasuk'] ?? ''),
                    'invoiceMasukFileName' => $invFileNameBaru ?: ($cur['invoiceMasukFileName'] ?? ''),
                    'hargaMasuk' => ((int)($cur['hargaMasuk'] ?? 0)) + $hargaMasukBaru,
                    'hargaSatuan' => $hargaSatuanBaru ?: ((int)($cur['hargaSatuan'] ?? 0)),
                    'mutasiLog' => $mutasiLog,
                    'updatedAt' => $now,
                ]);
                $detail = 'Vendor: ' . ($vendorBaru ?: '-');
            } elseif ($tipe === 'keluar') {
                if ($qty > (int)$cur['sisaStok']) {
                    throw new InvalidArgumentException("Jumlah stok keluar ($qty) melebihi sisa stok tersedia ({$cur['sisaStok']} {$cur['satuan']}).");
                }
                $namaPenerima = trim((string)($body['namaPenerima'] ?? ''));
                if ($namaPenerima === '') {
                    throw new InvalidArgumentException('Nama Penerima wajib diisi untuk Stok Keluar.');
                }
                $nextKeluar = ((int)$cur['stokKeluar']) + $qty;
                $nextSisa = ((int)$cur['stokMasuk']) - $nextKeluar;
                $hargaSatuan = (int)($cur['hargaSatuan'] ?? 0);
                $kebutuhan = trim((string)($body['kebutuhan'] ?? ''));
                $buktiBaru = trim((string)($body['buktiKeluar'] ?? ''));
                $bkFileNameBaru = trim((string)($body['buktiKeluarFileName'] ?? $body['buktiFileName'] ?? ''));
                $logEntry = [
                    'id' => uuidV4(),
                    'tipe' => 'keluar',
                    'tanggal' => $tanggal,
                    'namaPenerima' => $namaPenerima,
                    'vendorPenerima' => trim((string)($body['vendorPenerima'] ?? '')),
                    'buktiKeluar' => $buktiBaru,
                    'buktiKeluarFileName' => $bkFileNameBaru,
                    'kebutuhan' => $kebutuhan,
                    'jumlah' => $qty,
                    'hargaSatuan' => $hargaSatuan,
                    'hargaTotalKeluar' => $qty * $hargaSatuan,
                    'createdAt' => $now,
                ];
                array_unshift($mutasiLog, $logEntry);
                $updated = array_merge($cur, [
                    'tanggal' => $tanggal,
                    'stokKeluar' => $nextKeluar,
                    'sisaStok' => $nextSisa,
                    'statusStok' => resolveStockStatus((int)$nextSisa, $cur['statusStokManual'] ?? ''),
                    'buktiKeluar' => $buktiBaru !== '' ? $buktiBaru : ($cur['buktiKeluar'] ?? ''),
                    'buktiKeluarFileName' => $bkFileNameBaru !== '' ? $bkFileNameBaru : ($cur['buktiKeluarFileName'] ?? ''),
                    'mutasiLog' => $mutasiLog,
                    'updatedAt' => $now,
                ]);
                if (array_key_exists('hargaKeluar', $cur) && $cur['hargaKeluar'] !== '' && $cur['hargaKeluar'] !== null) {
                    $updated['hargaKeluar'] = (int)$cur['hargaKeluar'] + ($qty * $hargaSatuan);
                }
                $detail = "Penerima: $namaPenerima (" . ($kebutuhan ?: '-') . ')';
            } else {
                throw new InvalidArgumentException('Tipe mutasi harus "masuk" atau "keluar".');
            }

            $db['records'][$mod][$foundIdx] = $updated;
            $db['lastUpdated'] = $now;
            $db['lastDriveSync'] = $now;
            $actor = $db['profile']['nama'] ?? 'Ismail';
            $label = MODULE_META[$mod]['label'];
            $symbol = $tipe === 'masuk' ? "+$qty" : "-$qty";
            addHistory($db, $actor, $tipe === 'masuk' ? 'Stok Masuk' : 'Stok Keluar', $label, $updated['kode'] ?? '-', "Mutasi $symbol {$updated['satuan']} \"{$updated['namaItem']}\" ($detail) • Sisa: {$updated['sisaStok']}.");
            return ['db' => $db, 'item' => $updated];
        });
        writeStagingSnapshots($res['db'], [$mod, 'profil_riwayat']);
        $hasGas = getGasWebAppUrl($res['db']) !== '';
        sendJson(200, [
            'ok' => true,
            'item' => $res['item'],
            'db' => $res['db'],
            'driveStatus' => buildDriveStatus($res['db'], $hasGas ? 'syncing' : 'synced'),
            'bgSyncTask' => $hasGas ? ['taskType' => 'sync_record', 'moduleName' => $mod, 'recordId' => (string)($res['item']['id'] ?? '')] : null,
        ]);
    }

    if ($action === 'delete_mutasi' && ($method === 'POST' || $method === 'DELETE')) {
        $mod = (string)($_GET['module'] ?? '');
        $id = (string)($_GET['id'] ?? '');
        if (!in_array($mod, STOCK_MODULES, true) || $id === '') {
            sendJson(404, ['ok' => false, 'error' => 'Menu atau item stok tidak valid.']);
        }
        $body = readJsonInput();
        $res = withDbLock(static function (array $db) use ($mod, $id, $body): array {
            $list = $db['records'][$mod] ?? [];
            $foundIdx = -1;
            foreach ($list as $idx => $rec) {
                if (($rec['id'] ?? '') === $id) {
                    $foundIdx = $idx;
                    break;
                }
            }
            if ($foundIdx === -1) {
                throw new RuntimeException('Item stok tidak ditemukan.');
            }
            $cur = $list[$foundIdx];
            $tipe = trim((string)($body['tipe'] ?? ''));
            if ($tipe !== 'masuk' && $tipe !== 'keluar') {
                throw new InvalidArgumentException('Tipe data mutasi harus "masuk" atau "keluar".');
            }
            $mutasiId = trim((string)($body['mutasiId'] ?? ''));
            $mutasiIndex = isset($body['mutasiIndex']) ? (int)$body['mutasiIndex'] : -1;
            $logs = is_array($cur['mutasiLog'] ?? null) ? array_values($cur['mutasiLog']) : [];

            $matchingIndices = [];
            foreach ($logs as $li => $m) {
                if (is_array($m) && ($m['tipe'] ?? '') === $tipe) {
                    $matchingIndices[] = $li;
                }
            }

            $targetLogIdx = -1;
            if ($mutasiId !== '' && $mutasiId !== 'initial' && $mutasiId !== 'initial-out') {
                foreach ($logs as $li => $m) {
                    if (is_array($m) && ($m['tipe'] ?? '') === $tipe && (string)($m['id'] ?? '') === $mutasiId) {
                        $targetLogIdx = $li;
                        break;
                    }
                }
            }
            if ($targetLogIdx === -1 && $mutasiIndex >= 0 && $mutasiIndex < count($matchingIndices)) {
                $targetLogIdx = $matchingIndices[$mutasiIndex];
            }

            $targetEntry = $targetLogIdx !== -1 ? $logs[$targetLogIdx] : null;
            if (!$targetEntry && (($tipe === 'masuk' && !((int)($cur['stokMasuk'] ?? 0) > 0)) || ($tipe === 'keluar' && !((int)($cur['stokKeluar'] ?? 0) > 0)))) {
                throw new RuntimeException('Data Stok ' . ($tipe === 'masuk' ? 'Masuk' : 'Keluar') . ' tidak ditemukan.');
            }

            $nextLogs = [];
            foreach ($logs as $li => $m) {
                if ($li !== $targetLogIdx) $nextLogs[] = $m;
            }

            $now = nowIso();
            if ($tipe === 'masuk') {
                $removedQty = $targetEntry ? max(0, (int)($targetEntry['jumlah'] ?? 0)) : (int)($cur['stokMasuk'] ?? 0);
                $removedHarga = $targetEntry
                    ? max(0, (int)($targetEntry['hargaMasuk'] ?? ($removedQty * (int)($targetEntry['hargaSatuan'] ?? ($cur['hargaSatuan'] ?? 0)))))
                    : max(0, (int)($cur['hargaMasuk'] ?? 0));
                $nextMasuk = $targetEntry ? max(0, ((int)($cur['stokMasuk'] ?? 0)) - $removedQty) : 0;
                $curKeluar = max(0, (int)($cur['stokKeluar'] ?? 0));
                if ($nextMasuk < $curKeluar) {
                    $sat = (string)($cur['satuan'] ?? 'Pcs');
                    throw new InvalidArgumentException("Tidak dapat menghapus Data Stok Masuk ini karena jumlah Stok Keluar tercatat ($curKeluar $sat) melebihi sisa Stok Masuk ($nextMasuk $sat). Hapus Data Stok Keluar terlebih dahulu.");
                }
                $nextSisa = max(0, $nextMasuk - $curKeluar);
                $remainingMasuk = array_values(array_filter($nextLogs, static fn($m) => is_array($m) && ($m['tipe'] ?? '') === 'masuk'));
                $nextHargaMasuk = $nextMasuk === 0 ? 0 : max(0, ((int)($cur['hargaMasuk'] ?? 0)) - $removedHarga);
                $nextHargaSatuan = (int)($cur['hargaSatuan'] ?? 0);
                if ($nextMasuk === 0) {
                    $nextHargaSatuan = 0;
                } elseif (count($remainingMasuk) > 0) {
                    $nextHargaSatuan = (int)($remainingMasuk[0]['hargaSatuan'] ?? 0) ?: (int)round($nextHargaMasuk / $nextMasuk);
                } elseif ($nextHargaMasuk > 0) {
                    $nextHargaSatuan = (int)round($nextHargaMasuk / $nextMasuk);
                }
                $latestMasuk = $remainingMasuk[0] ?? null;
                $updated = array_merge($cur, [
                    'tanggal' => (string)($nextLogs[0]['tanggal'] ?? ($cur['tanggal'] ?? todayIso())),
                    'stokMasuk' => $nextMasuk,
                    'sisaStok' => $nextSisa,
                    'statusStok' => resolveStockStatus((int)$nextSisa, $cur['statusStokManual'] ?? ''),
                    'hargaMasuk' => $nextHargaMasuk,
                    'hargaSatuan' => $nextHargaSatuan,
                    'namaPenerima' => $latestMasuk ? (string)($latestMasuk['namaPenerima'] ?? '') : ($nextMasuk === 0 ? '' : (string)($cur['namaPenerima'] ?? '')),
                    'vendorMasuk' => $latestMasuk ? (string)($latestMasuk['vendorMasuk'] ?? '') : ($nextMasuk === 0 ? '' : (string)($cur['vendorMasuk'] ?? '')),
                    'nomorWhatsappVendor' => $latestMasuk ? (string)($latestMasuk['nomorWhatsappVendor'] ?? '') : ($nextMasuk === 0 ? '' : (string)($cur['nomorWhatsappVendor'] ?? '')),
                    'kebutuhan' => $latestMasuk ? (string)($latestMasuk['kebutuhan'] ?? '') : ($nextMasuk === 0 ? '' : (string)($cur['kebutuhan'] ?? '')),
                    'invoiceMasuk' => $latestMasuk ? (string)($latestMasuk['invoiceMasuk'] ?? '') : ($nextMasuk === 0 ? '' : (string)($cur['invoiceMasuk'] ?? '')),
                    'invoiceMasukFileName' => $latestMasuk ? (string)($latestMasuk['invoiceMasukFileName'] ?? '') : ($nextMasuk === 0 ? '' : (string)($cur['invoiceMasukFileName'] ?? '')),
                    'mutasiLog' => $nextLogs,
                    'updatedAt' => $now,
                ]);
            } else {
                $removedQty = $targetEntry ? max(0, (int)($targetEntry['jumlah'] ?? 0)) : (int)($cur['stokKeluar'] ?? 0);
                $nextKeluar = $targetEntry ? max(0, ((int)($cur['stokKeluar'] ?? 0)) - $removedQty) : 0;
                $nextSisa = max(0, ((int)($cur['stokMasuk'] ?? 0)) - $nextKeluar);
                $remainingKeluar = array_values(array_filter($nextLogs, static fn($m) => is_array($m) && ($m['tipe'] ?? '') === 'keluar'));
                $latestKeluar = $remainingKeluar[0] ?? null;
                $updated = array_merge($cur, [
                    'tanggal' => (string)($nextLogs[0]['tanggal'] ?? ($cur['tanggal'] ?? todayIso())),
                    'stokKeluar' => $nextKeluar,
                    'sisaStok' => $nextSisa,
                    'statusStok' => resolveStockStatus((int)$nextSisa, $cur['statusStokManual'] ?? ''),
                    'buktiKeluar' => $latestKeluar ? (string)($latestKeluar['buktiKeluar'] ?? '') : ($nextKeluar === 0 ? '' : (string)($cur['buktiKeluar'] ?? '')),
                    'buktiKeluarFileName' => $latestKeluar ? (string)($latestKeluar['buktiKeluarFileName'] ?? '') : ($nextKeluar === 0 ? '' : (string)($cur['buktiKeluarFileName'] ?? '')),
                    'mutasiLog' => $nextLogs,
                    'updatedAt' => $now,
                ]);
            }

            if (!empty($cur['_syncedAttachments']) && is_array($cur['_syncedAttachments'])) {
                $curSynced = $cur['_syncedAttachments'];
                $nextSynced = $curSynced;
                $nextSynced['mutasi'] = is_array($curSynced['mutasi'] ?? null) ? $curSynced['mutasi'] : [];
                $trashed = is_array($cur['_trashedDriveFileIds'] ?? null) ? $cur['_trashedDriveFileIds'] : [];
                $slotKey = $targetEntry ? (($tipe === 'masuk' ? 'in_' : 'out_') . ($targetEntry['id'] ?? '')) : '';
                $candMeta = $slotKey !== '' ? ($nextSynced['mutasi'][$slotKey] ?? null) : null;
                if ($slotKey !== '') unset($nextSynced['mutasi'][$slotKey]);
                $stillUsed = [];
                foreach (['fotoItem', 'invoiceMasuk', 'buktiKeluar'] as $uf) {
                    $uv = trim((string)($updated[$uf] ?? ''));
                    if ($uv !== '') $stillUsed[$uv] = true;
                }
                foreach ($updated['mutasiLog'] ?? [] as $m) {
                    if (!is_array($m)) continue;
                    foreach (['invoiceMasuk', 'buktiKeluar'] as $mf) {
                        $uv = trim((string)($m[$mf] ?? ''));
                        if ($uv !== '') $stillUsed[$uv] = true;
                    }
                }
                $rmVal = $targetEntry ? trim((string)($targetEntry[$tipe === 'masuk' ? 'invoiceMasuk' : 'buktiKeluar'] ?? '')) : trim((string)($cur[$tipe === 'masuk' ? 'invoiceMasuk' : 'buktiKeluar'] ?? ''));
                if (is_array($candMeta) && !empty($candMeta['fileId']) && $rmVal !== '' && !isset($stillUsed[$rmVal])) {
                    $trashed[] = (string)$candMeta['fileId'];
                } elseif (!$targetEntry && $rmVal !== '' && !isset($stillUsed[$rmVal])) {
                    $topKey = $tipe === 'masuk' ? 'invoiceMasuk' : 'buktiKeluar';
                    if (!empty($nextSynced[$topKey]['fileId'])) $trashed[] = (string)$nextSynced[$topKey]['fileId'];
                    unset($nextSynced[$topKey]);
                }
                if ($tipe === 'masuk' && empty($updated['invoiceMasuk'])) unset($nextSynced['invoiceMasuk']);
                if ($tipe === 'keluar' && empty($updated['buktiKeluar'])) unset($nextSynced['buktiKeluar']);
                $updated['_syncedAttachments'] = $nextSynced;
                if (!empty($trashed)) $updated['_trashedDriveFileIds'] = array_values(array_unique(array_filter($trashed)));
            }

            $db['records'][$mod][$foundIdx] = $updated;
            $db['lastUpdated'] = $now;
            $db['lastDriveSync'] = $now;
            $actor = $db['profile']['nama'] ?? 'Ismail';
            $label = MODULE_META[$mod]['label'];
            $actionTitle = $tipe === 'masuk' ? 'Hapus Data Masuk' : 'Hapus Data Keluar';
            addHistory($db, $actor, $actionTitle, $label, $updated['kode'] ?? '-', "Menghapus riwayat " . ($tipe === 'masuk' ? 'Stok Masuk' : 'Stok Keluar') . " ($removedQty {$updated['satuan']}) pada \"{$updated['namaItem']}\" • Sisa: {$updated['sisaStok']}.");
            return ['db' => $db, 'item' => $updated, 'removed' => $targetEntry ?: ['tipe' => $tipe, 'jumlah' => $removedQty]];
        });
        writeStagingSnapshots($res['db'], [$mod, 'profil_riwayat']);
        $hasGas = getGasWebAppUrl($res['db']) !== '';
        sendJson(200, [
            'ok' => true,
            'item' => $res['item'],
            'removed' => $res['removed'],
            'db' => $res['db'],
            'driveStatus' => buildDriveStatus($res['db'], $hasGas ? 'syncing' : 'synced'),
            'bgSyncTask' => $hasGas ? ['taskType' => 'sync_record', 'moduleName' => $mod, 'recordId' => (string)($res['item']['id'] ?? '')] : null,
        ]);
    }

    if ($action === 'delete' && ($method === 'POST' || $method === 'DELETE')) {
        $mod = (string)($_GET['module'] ?? '');
        $id = (string)($_GET['id'] ?? '');
        if (!in_array($mod, MODULES, true) || $id === '') {
            sendJson(404, ['ok' => false, 'error' => 'Data atau menu tidak valid.']);
        }
        $res = withDbLock(static function (array $db) use ($mod, $id): array {
            $list = $db['records'][$mod] ?? [];
            $foundIdx = -1;
            foreach ($list as $idx => $rec) {
                if (($rec['id'] ?? '') === $id) {
                    $foundIdx = $idx;
                    break;
                }
            }
            if ($foundIdx === -1) {
                throw new RuntimeException('Data tidak ditemukan.');
            }
            $removed = $list[$foundIdx];
            array_splice($db['records'][$mod], $foundIdx, 1);
            $now = nowIso();
            $db['lastUpdated'] = $now;
            $db['lastDriveSync'] = $now;
            $actor = $db['profile']['nama'] ?? 'Ismail';
            $label = MODULE_META[$mod]['label'];
            $titleVal = $removed['namaItem'] ?? $removed['namaProyek'] ?? $removed['namaContent'] ?? $removed['namaProduk'] ?? $removed['namaMaterial'] ?? $removed['namaPameran'] ?? $removed['kode'];
            addHistory($db, $actor, 'Hapus Data', $label, $removed['kode'] ?? '-', "Menghapus \"$titleVal\" dari menu $label.");
            return ['db' => $db, 'removed' => $removed];
        });
        writeStagingSnapshots($res['db'], [$mod, 'profil_riwayat']);
        $hasGas = getGasWebAppUrl($res['db']) !== '';
        sendJson(200, [
            'ok' => true,
            'removed' => $res['removed'],
            'db' => $res['db'],
            'driveStatus' => buildDriveStatus($res['db'], $hasGas ? 'syncing' : 'synced'),
            'bgSyncTask' => $hasGas ? ['taskType' => 'delete_record', 'moduleName' => $mod, 'removed' => $res['removed']] : null,
        ]);
    }

    if ($action === 'sync_bg' && $method === 'POST') {
        $body = readJsonInput();
        $taskType = trim((string)($body['taskType'] ?? 'sync_record'));
        $mod = trim((string)($body['moduleName'] ?? ''));
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        $finalDb = $res['db'];
        if ($taskType === 'delete_record' && $mod !== '' && !empty($body['removed'])) {
            $finalDb = deleteRecordWithGasIfConfigured($finalDb, $mod, (array)$body['removed']);
            writeStagingSnapshots($finalDb, [$mod, 'profil_riwayat']);
        } elseif ($taskType === 'sync_record' && $mod !== '') {
            $recordId = trim((string)($body['recordId'] ?? ''));
            $freshRecord = findRecordById($finalDb, $mod, $recordId);
            if ($freshRecord !== null) {
                $finalDb = syncRecordWithGasIfConfigured($finalDb, $mod, $freshRecord);
                writeStagingSnapshots($finalDb, [$mod, 'profil_riwayat']);
            }
        }
        $gasErr = $finalDb['lastGasError'] ?? null;
        sendJson(200, [
            'ok' => $gasErr === null,
            'error' => $gasErr,
            'db' => $finalDb,
            'driveStatus' => buildDriveStatus($finalDb, $gasErr !== null ? 'error' : 'synced'),
        ]);
    }

    if ($action === 'profile' && ($method === 'POST' || $method === 'PUT')) {
        $body = readJsonInput();
        $res = withDbLock(static function (array $db) use ($body): array {
            $nama = trim((string)($body['nama'] ?? $db['profile']['nama'] ?? ''));
            if ($nama === '') {
                throw new InvalidArgumentException('Nama Karyawan tidak boleh kosong.');
            }
            $db['profile'] = array_merge($db['profile'], [
                'nama' => $nama,
                'jabatan' => trim((string)($body['jabatan'] ?? $db['profile']['jabatan'] ?? '')) ?: 'Marketing Promosi',
                'divisi' => trim((string)($body['divisi'] ?? $db['profile']['divisi'] ?? '')) ?: 'Divisi Operasional Marketing',
                'email' => trim((string)($body['email'] ?? $db['profile']['email'] ?? '')),
                'telepon' => trim((string)($body['telepon'] ?? $db['profile']['telepon'] ?? '')),
                'lokasi' => trim((string)($body['lokasi'] ?? $db['profile']['lokasi'] ?? '')),
                'avatarUrl' => trim((string)($body['avatarUrl'] ?? $db['profile']['avatarUrl'] ?? '')),
                'avatarDriveUrl' => trim((string)($body['avatarDriveUrl'] ?? $db['profile']['avatarDriveUrl'] ?? '')),
                'statusOnline' => true,
                'updatedAt' => nowIso(),
            ]);
            $now = nowIso();
            $db['lastUpdated'] = $now;
            $db['lastDriveSync'] = $now;
            addHistory($db, $nama, 'Update Profil', 'Profil Karyawan', 'PROFILE', "Memperbarui profil karyawan: $nama ({$db['profile']['jabatan']}).");
            return ['db' => $db, 'profile' => $db['profile']];
        });
        writeStagingSnapshots($res['db'], ['profil_riwayat']);
        sendJson(200, ['ok' => true, 'profile' => $res['profile'], 'db' => $res['db'], 'driveStatus' => buildDriveStatus($res['db'])]);
    }

    if ($action === 'upload' && $method === 'POST') {
        $originalName = 'lampiran.bin';
        $mimeType = 'application/octet-stream';
        $storedName = '';
        $ctxMod = trim((string)($_POST['moduleName'] ?? ''));
        $ctxItem = trim((string)($_POST['itemName'] ?? ''));
        $localOnly = !empty($_POST['localOnly']) && $_POST['localOnly'] !== '0';

        if (!empty($_FILES['file']) && ($_FILES['file']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
            $originalName = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename((string)$_FILES['file']['name']));
            $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
            if (in_array($ext, ['php', 'phtml', 'phar', 'cgi', 'pl', 'sh'], true)) {
                $originalName .= '.txt';
            }
            $mimeType = (string)($_FILES['file']['type'] ?: (MIME_MAP[$ext] ?? 'application/octet-stream'));
            $storedName = round(microtime(true) * 1000) . '_' . bin2hex(random_bytes(3)) . '_' . $originalName;
            if (!move_uploaded_file($_FILES['file']['tmp_name'], UPLOADS_DIR . '/' . $storedName)) {
                throw new RuntimeException('Gagal menyimpan file upload di server.');
            }
        } else {
            $body = readJsonInput();
            if ($ctxMod === '') $ctxMod = trim((string)($body['moduleName'] ?? ''));
            if ($ctxItem === '') $ctxItem = trim((string)($body['itemName'] ?? ''));
            if (!$localOnly && !empty($body['localOnly'])) $localOnly = true;
            $originalName = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename((string)($body['fileName'] ?? 'lampiran.bin')));
            $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
            if (in_array($ext, ['php', 'phtml', 'phar', 'cgi', 'pl', 'sh'], true)) {
                $originalName .= '.txt';
            }
            $mimeType = (string)($body['mimeType'] ?? (MIME_MAP[$ext] ?? 'application/octet-stream'));
            $dataBase64 = (string)($body['dataBase64'] ?? '');
            if ($dataBase64 === '') {
                sendJson(400, ['ok' => false, 'error' => 'File upload kosong.']);
            }
            if (strpos($dataBase64, ',') !== false) {
                $parts = explode(',', $dataBase64, 2);
                $dataBase64 = $parts[1];
            }
            $decoded = base64_decode($dataBase64, true);
            if ($decoded === false) {
                sendJson(400, ['ok' => false, 'error' => 'Encoding file upload tidak valid.']);
            }
            $storedName = round(microtime(true) * 1000) . '_' . bin2hex(random_bytes(3)) . '_' . $originalName;
            file_put_contents(UPLOADS_DIR . '/' . $storedName, $decoded);
        }

        $fileUrl = './api.php?action=file&name=' . rawurlencode($storedName);
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        if ($localOnly) {
            sendJson(200, [
                'ok' => true,
                'fileName' => $originalName,
                'mimeType' => $mimeType,
                'localUrl' => $fileUrl,
                'driveId' => null,
                'driveUrl' => null,
                'folderId' => null,
                'folderUrl' => null,
                'driveSynced' => false,
                'deferredDriveSync' => true,
                'driveStatus' => buildDriveStatus($res['db']),
            ]);
        }
        $gasRes = uploadFileToGasIfConfigured($res['db'], UPLOADS_DIR . '/' . $storedName, $storedName, $mimeType, $ctxMod, $ctxItem);
        $driveUrl = $gasRes['driveUrl'] ?? ($gasRes['fileUrl'] ?? $fileUrl);
        sendJson(200, [
            'ok' => true,
            'fileName' => $originalName,
            'mimeType' => $mimeType,
            'localUrl' => $fileUrl,
            'driveId' => $gasRes['fileId'] ?? null,
            'driveUrl' => $driveUrl,
            'folderId' => $gasRes['folderId'] ?? null,
            'folderUrl' => $gasRes['folderUrl'] ?? null,
            'driveSynced' => true,
            'driveStatus' => buildDriveStatus($res['db']),
        ]);
    }

    if ($action === 'file') {
        $name = (string)($_GET['name'] ?? '');
        $asDownload = ((string)($_GET['download'] ?? '0')) === '1';
        serveUploadedFile($name, $asDownload);
    }

    if ($action === 'download_ekatalog') {
        $id = (string)($_GET['id'] ?? '');
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        $item = null;
        foreach ($res['db']['records']['e_katalog'] ?? [] as $r) {
            if (($r['id'] ?? '') === $id) {
                $item = $r;
                break;
            }
        }
        if ($item === null) {
            sendJson(404, ['ok' => false, 'error' => 'Katalog tidak ditemukan.']);
        }
        $localName = resolveLocalUploadName((string)($item['linkFile'] ?? ''));
        if ($localName !== null && is_file(UPLOADS_DIR . '/' . $localName)) {
            serveUploadedFile($localName, true);
        }
        $safeName = preg_replace('/[^a-zA-Z0-9._-]/', '_', (string)(($item['fileName'] ?? '') ?: (($item['kode'] ?? 'Katalog') . '_' . ($item['namaProduk'] ?? 'Material') . '.html')));
        if (substr($safeName, -5) !== '.html') $safeName .= '.html';
        $e = static fn ($s) => htmlspecialchars((string)($s ?? ''), ENT_QUOTES, 'UTF-8');
        $doc = "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>{$e($item['namaProduk'] ?? '')}</title><style>body{font-family:sans-serif;max-width:760px;margin:40px auto;padding:24px;color:#0f172a;line-height:1.6}h1{color:#1e3a8a;border-bottom:3px solid #2563eb;padding-bottom:10px}.box{background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:18px;margin-top:16px}.row{margin-bottom:8px}strong{color:#1e3a8a}</style></head><body><h1>{$e($item['namaProduk'] ?? '')}</h1><p>Tanggal Update: {$e($item['tanggal'] ?? '')} | Kode: {$e($item['kode'] ?? '')}</p><div class=\"box\"><div class=\"row\"><strong>Kategori:</strong> {$e($item['kategori'] ?? '-')}</div><div class=\"row\"><strong>Spesifikasi:</strong> {$e($item['spesifikasi'] ?? '-')}</div><div class=\"row\"><strong>Harga:</strong> {$e($item['harga'] ?? '-')}</div><div class=\"row\"><strong>Status:</strong> {$e($item['status'] ?? '-')}</div><div class=\"row\"><strong>Catatan:</strong> {$e($item['catatan'] ?? '-')}</div></div></body></html>";
        header('Content-Type: text/html; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . $safeName . '"');
        echo $doc;
        exit;
    }

    if ($action === 'download_content') {
        $id = (string)($_GET['id'] ?? '');
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        $item = null;
        foreach ($res['db']['records']['content_promosi'] ?? [] as $r) {
            if (($r['id'] ?? '') === $id) {
                $item = $r;
                break;
            }
        }
        if ($item === null) {
            sendJson(404, ['ok' => false, 'error' => 'Content tidak ditemukan.']);
        }
        $localName = resolveLocalUploadName((string)($item['linkAsset'] ?? ''));
        if ($localName !== null && is_file(UPLOADS_DIR . '/' . $localName)) {
            serveUploadedFile($localName, true);
        }
        $title = (string)($item['namaContent'] ?? $item['judul'] ?? 'Content_Promosi');
        $safeName = preg_replace('/[^a-zA-Z0-9._-]/', '_', (string)(($item['fileName'] ?? '') ?: (($item['kode'] ?? 'CNT') . '_' . $title . '.html')));
        if (substr($safeName, -5) !== '.html') $safeName .= '.html';
        $e = static fn ($s) => htmlspecialchars((string)($s ?? ''), ENT_QUOTES, 'UTF-8');
        $doc = "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>{$e($title)}</title><style>body{font-family:sans-serif;max-width:760px;margin:40px auto;padding:24px;color:#0f172a;line-height:1.6}h1{color:#1e3a8a;border-bottom:3px solid #2563eb;padding-bottom:10px}.box{background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:18px;margin-top:16px}.row{margin-bottom:8px}strong{color:#1e3a8a}</style></head><body><h1>{$e($title)}</h1><div class=\"box\"><div class=\"row\"><strong>Tanggal Update:</strong> {$e($item['tanggal'] ?? '-')}</div><div class=\"row\"><strong>Tgl Target Posting:</strong> {$e($item['tglTargetPosting'] ?? '-')}</div><div class=\"row\"><strong>Kegiatan Lainnya:</strong> {$e($item['kegiatanLainnya'] ?? '-')}</div><div class=\"row\"><strong>Nama Proyek:</strong> {$e($item['namaProyek'] ?? '-')}</div><div class=\"row\"><strong>Sosial Media:</strong> {$e($item['sosialMedia'] ?? '-')}</div><div class=\"row\"><strong>Status Content:</strong> {$e($item['statusContent'] ?? '-')}</div></div></body></html>";
        header('Content-Type: text/html; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . $safeName . '"');
        echo $doc;
        exit;
    }

    if ($action === 'export') {
        $mod = (string)($_GET['module'] ?? '');
        if (!in_array($mod, MODULES, true) && $mod !== 'profil_riwayat') {
            sendJson(404, ['ok' => false, 'error' => 'Module tidak ditemukan.']);
        }
        $res = withDbLock(static fn (array $db) => ['db' => $db], false);
        $filename = $mod === 'profil_riwayat' ? 'Profil_dan_Riwayat.csv' : MODULE_META[$mod]['csv'];
        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . $filename . '"');
        echo buildCsvContent($res['db'], $mod);
        exit;
    }

    if ($action === 'sync' && $method === 'POST') {
        $res = withDbLock(static function (array $db): array {
            $now = nowIso();
            $db['lastDriveSync'] = $now;
            return ['db' => $db];
        });
        $finalDb = syncAllWithGasIfConfigured($res['db']);
        writeStagingSnapshots($finalDb, array_merge(MODULES, ['profil_riwayat']));
        sendJson(200, ['ok' => true, 'db' => $finalDb, 'driveStatus' => buildDriveStatus($finalDb)]);
    }

    if ($action === 'gas_script') {
        $scriptPath = __DIR__ . '/google-apps-script/Code.gs';
        if (!is_file($scriptPath)) {
            $scriptPath = dirname(__DIR__) . '/google-apps-script/Code.gs';
        }
        if (!is_file($scriptPath)) {
            sendJson(404, ['ok' => false, 'error' => 'File Code.gs belum tersedia di server.']);
        }
        header('Content-Type: text/plain; charset=utf-8');
        if (((string)($_GET['download'] ?? '0')) === '1') {
            header('Content-Disposition: attachment; filename="Code.gs"');
        }
        readfile($scriptPath);
        exit;
    }

    if ($action === 'gas_config') {
        if ($method === 'GET') {
            $res = withDbLock(static fn (array $db) => ['db' => $db], false);
            sendJson(200, [
                'ok' => true,
                'gasWebAppUrl' => getGasWebAppUrl($res['db']),
                'driveStatus' => buildDriveStatus($res['db']),
            ]);
        }
        if ($method === 'POST') {
            $body = readJsonInput();
            $url = trim((string)($body['gasWebAppUrl'] ?? ''));
            if ($url !== '' && !preg_match('/^https?:\/\/.+/i', $url)) {
                sendJson(400, ['ok' => false, 'error' => 'URL Web App Google Script tidak valid.']);
            }
            $pingRes = null;
            if ($url !== '') {
                $pingRes = callGasWebApp($url, ['action' => 'ping'], 25);
                if (empty($pingRes['ok'])) {
                    sendJson(400, ['ok' => false, 'error' => $pingRes['error'] ?? 'Gagal terhubung ke Google Script Web App.']);
                }
            }
            $res = withDbLock(static function (array $db) use ($url): array {
                $db['gasWebAppUrl'] = $url;
                $db['lastGasError'] = null;
                $db['lastUpdated'] = nowIso();
                return ['db' => $db];
            });
            $finalDb = $res['db'];
            $syncAll = null;
            if ($url !== '' && (($body['testAndSync'] ?? true) !== false)) {
                $finalDb = syncAllWithGasIfConfigured($finalDb);
                writeStagingSnapshots($finalDb, array_merge(MODULES, ['profil_riwayat']));
            }
            sendJson(200, [
                'ok' => true,
                'gasWebAppUrl' => getGasWebAppUrl($finalDb),
                'ping' => $pingRes,
                'db' => $finalDb,
                'driveStatus' => buildDriveStatus($finalDb),
            ]);
        }
    }

    sendJson(404, ['ok' => false, 'error' => 'Action API tidak dikenal.']);
} catch (Throwable $err) {
    sendJson(400, ['ok' => false, 'error' => $err->getMessage() ?: 'Terjadi kesalahan server PHP.']);
}
