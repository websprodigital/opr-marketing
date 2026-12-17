/**
 * Code.gs — Operasional Marketing (Agra) — Google Apps Script Web App
 * Versi: 2026-12 (ID/Kartu Nama Tukang: 1 template, 8 foto per A4)
 *
 * DEPLOY: Deploy > New deployment > Web app
 *   Execute as: Me   |   Who has access: Anyone
 * Salin URL "/exec" ke menu Pengaturan Google Script di website.
 * Setiap mengganti isi script, buat "New deployment / Manage deployments > Edit > New version".
 *
 * Aksi yang dilayani (sesuai backend Node.js & PHP):
 *   ping, get_db, sync_record, sync_all, delete_record, upload_file
 */

const CONFIG = {
  ROOT_FOLDER_ID: '1cMvAKbo0Eir9w5fYIdbasdEUvDfCxuKU',
  SPREADSHEET_ID: '13jBCAdJqi31pDC1-XiFjLZ3BET1HNaiy8kCKZgMKfmM',
  DB_FILE_NAME: 'opr-marketing-db.json',
  ATTACH_FOLDER_NAME: 'Lampiran Website',
  WRITE_SHEETS: true, // tulis ringkasan data tiap modul ke Spreadsheet
  ID_TUKANG_SHEET: 'ID Tukang', // tab ringkasan ID Tukang (1 baris per tukang)
  MODULES: {
    stok_promosi:          { sheet: 'Stok Promosi',          folderId: '1ZOJQic_4ipO8E8RtFTop_fbJn4thGRqQ', sub: 'namaItem' },
    stok_promosi_wavin:    { sheet: 'Stok Promosi Wavin',    folderId: '1ICkfNS3X7eOup9WY2pGoF1hl8pFWj-z-', sub: 'namaItem' },
    stok_promosi_conwood:  { sheet: 'Stok Promosi Conwood',  folderId: '1pacUpYUFVmrc3rB-lnjR_0nnWNy1pO45', sub: 'namaItem' },
    content_promosi:       { sheet: 'Content Promosi',       folderId: '14DpWnTTTnlTe0bWAHOYzRvqf8qARWE48', sub: 'namaContent' },
    e_katalog:             { sheet: 'E-Katalog',             folderId: '1AnFxtSCokHFWR7pQpStIeu7G94MevdbT', sub: 'namaProduk' },
    stok_bahan_aps_tukang: { sheet: 'Stok APD Tukang',       folderId: '1xz3qJBjkJz-gxyFsMvf7AIVCspsviKLS', sub: 'namaItem' },
    stok_pentaris_promosi: { sheet: 'Stok Pentaris Promosi', folderId: '1W-qNDQZJjLabo9Uymr7muxSmQCpeVec7', sub: 'namaItem' },
    stiker_material:       { sheet: 'Edit Stiker Material',  folderId: '',                                  sub: '' },
    rencana_pameran:       { sheet: 'Rencana Pameran',       folderId: '',                                  sub: '' },
    sample_proyek:         { sheet: 'Data Sample',           sheetGid: '1766903304', folderId: '1THMxbC8HP1FL5JxtD_0IjtyIhfTigFpc', sub: 'untukProyek' },
    id_tukang:             { sheet: '',                      folderId: '1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe', sub: 'namaProyek' },
  },
  // Folder Drive per Supervisor Proyek (ID Tukang)
  SUPERVISORS: {
    'Pak Joko':  '1UZU4aGbCwpZJJwRhR8xDhL2c1-YLlSAe',
    'Pak Mahir': '1Qa12zay553Z9RODvXau1q9kvGboDEDVx',
    'Pak Andi':  '1AsUDV4sozaiLrcifz29qMlbmxMmjCqJ3',
    'Pak Eko':   '1Ap4r0mlfnGvsBhmgCMcqB-goIQR6mBoJ',
    'Pak Kohar': '16_s-dsvwYRu1XBTa9Iig4x-q4G-0yv_A',
    'Koh Andre': '1kHO0D9mMU0AlTS8UuGH6HjQSZcUygap2',
  },
};

/* ====================== ENTRY POINTS ====================== */

function doGet() {
  return json_({ ok: true, message: 'Google Script Operasional Marketing aktif.', time: new Date().toISOString() });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    switch (String(body.action || '')) {
      case 'ping':          return json_({ ok: true, message: 'pong', time: new Date().toISOString() });
      case 'get_db':        return json_({ ok: true, db: readDb_() });
      case 'sync_record':   return json_(syncRecord_(body));
      case 'sync_all':      return json_(syncAll_(body));
      case 'delete_record': return json_(deleteRecord_(body));
      case 'upload_file':   return json_(uploadFile_(body));
      default:              return json_({ ok: false, error: 'Aksi tidak dikenal: ' + body.action });
    }
  } catch (err) {
    return json_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ====================== SYNC ====================== */

function mergeFolderInfoIntoRecord_(rec, folderInfo) {
  if (!rec || !folderInfo) return rec;
  if (folderInfo.folderId) rec.driveFolderId = folderInfo.folderId;
  if (folderInfo.folderUrl) rec.driveFolderUrl = folderInfo.folderUrl;
  if (folderInfo.attachmentsSaved) {
    const prev = rec._syncedAttachments || {};
    const next = Object.assign({}, prev);
    const saved = folderInfo.attachmentsSaved;
    ['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile', 'fileDesain', 'fotoSample', 'buktiPenerima'].forEach(function (f) {
      if (saved[f]) next[f] = saved[f];
    });
    if (saved.slots) {
      next.slots = Object.assign({}, prev.slots || {}, saved.slots);
    }
    if (saved.mutasi) {
      next.mutasi = Object.assign({}, prev.mutasi || {}, saved.mutasi);
    }
    rec._syncedAttachments = next;
  }
  return rec;
}

function syncRecord_(body) {
  const mod = String(body.moduleName || '');
  const record = body.record || {};
  const allRecords = Array.isArray(body.allRecords) && body.allRecords.length
    ? body.allRecords.slice()
    : (body.db && body.db.records && Array.isArray(body.db.records[mod]) ? body.db.records[mod].slice() : []);

  let folderInfo;
  if (mod === 'id_tukang') {
    folderInfo = idTukangSync_(record);
  } else {
    folderInfo = genericSyncFiles_(mod, record);
  }

  mergeFolderInfoIntoRecord_(record, folderInfo);

  const recId = record.id || '';
  const recKode = record.kode || '';
  let foundInAll = false;
  for (let i = 0; i < allRecords.length; i++) {
    const item = allRecords[i];
    if (item && ((recId && item.id === recId) || (recKode && item.kode === recKode))) {
      mergeFolderInfoIntoRecord_(item, folderInfo);
      foundInAll = true;
    }
  }
  if (!foundInAll && (recId || recKode)) {
    allRecords.unshift(record);
  }

  if (CONFIG.WRITE_SHEETS) {
    if (mod === 'id_tukang') writeIdTukangSheet_(allRecords);
    else if (mod === 'sample_proyek') writeSampleProyekSheet_(allRecords);
    else writeModuleSheet_(mod, allRecords);
  }

  if (body.db) {
    if (body.db.records && Array.isArray(body.db.records[mod])) {
      body.db.records[mod].forEach(function (item) {
        if (item && ((recId && item.id === recId) || (recKode && item.kode === recKode))) {
          mergeFolderInfoIntoRecord_(item, folderInfo);
        }
      });
    }
    try { saveDb_(body.db); } catch (dbErr) {}
  }

  return { ok: true, folderInfo: folderInfo };
}

function syncAll_(body) {
  const db = body.db || {};
  const mods = Array.isArray(body.modules) && body.modules.length ? body.modules : Object.keys(CONFIG.MODULES);
  const folderMap = {};

  mods.forEach(function (mod) {
    const list = (db.records && Array.isArray(db.records[mod])) ? db.records[mod] : [];
    const meta = CONFIG.MODULES[mod];
    if (mod === 'id_tukang') {
      list.forEach(function (rec) {
        if (!rec) return;
        const info = idTukangSync_(rec);
        mergeFolderInfoIntoRecord_(rec, info);
        const key = rec.id || rec.kode;
        if (key && info) {
          folderMap[key] = {
            moduleName: mod,
            driveFolderId: info.folderId,
            driveFolderUrl: info.folderUrl,
            attachmentsSaved: info.attachmentsSaved,
          };
        }
      });
      if (CONFIG.WRITE_SHEETS) writeIdTukangSheet_(list);
    } else {
      if (meta && meta.folderId) {
        list.forEach(function (rec) {
          if (!rec) return;
          const info = genericSyncFiles_(mod, rec);
          mergeFolderInfoIntoRecord_(rec, info);
          const key = rec.id || rec.kode;
          if (key && info) {
            folderMap[key] = {
              moduleName: mod,
              driveFolderId: info.folderId,
              driveFolderUrl: info.folderUrl,
              attachmentsSaved: info.attachmentsSaved,
            };
          }
        });
      }
      if (CONFIG.WRITE_SHEETS) {
        if (mod === 'sample_proyek') writeSampleProyekSheet_(list);
        else writeModuleSheet_(mod, list);
      }
    }
  });

  saveDb_(db);
  return { ok: true, folderMap: folderMap };
}

function deleteRecord_(body) {
  const mod = String(body.moduleName || '');
  const removed = body.removed || {};
  if (body.db) saveDb_(body.db);

  // Pindahkan file lampiran milik record ke Trash (bisa dipulihkan dari Drive)
  const synced = removed._syncedAttachments || {};
  const ids = [];
  Object.keys(synced).forEach(function (k) {
    const v = synced[k];
    if (v && v.fileId) ids.push(v.fileId);
    if (k === 'slots' || k === 'mutasi') {
      Object.keys(v || {}).forEach(function (kk) { if (v[kk] && v[kk].fileId) ids.push(v[kk].fileId); });
    }
  });
  (removed._trashedDriveFileIds || []).forEach(function (id) { ids.push(id); });
  trashFiles_(ids);

  if (CONFIG.WRITE_SHEETS) {
    if (mod === 'id_tukang') writeIdTukangSheet_(body.remainingRecords || []);
    else if (mod === 'sample_proyek') writeSampleProyekSheet_(body.remainingRecords || []);
    else writeModuleSheet_(mod, body.remainingRecords || []);
  }
  return { ok: true };
}

/* ====================== ID / KARTU NAMA TUKANG ====================== */
/**
 * Struktur Drive:  Folder Supervisor / <Nama Proyek> / Foto_Tukang_Gambar_#N_<Nama>.jpg
 * record.slots[i].foto:
 *   - "data:image/..;base64,..." => foto baru/berubah  -> diupload (file lama slot itu masuk Trash)
 *   - selain itu (mis. /uploads/..)  => sudah tersinkron -> hanya di-rename bila nama tukang berubah
 */
function idTukangSync_(record) {
  const supName = String(record.supervisor || '');
  const supFolderId = record.supervisorFolderId || CONFIG.SUPERVISORS[supName] || CONFIG.MODULES.id_tukang.folderId;
  const supFolder = getFolderSafe_(supFolderId, CONFIG.MODULES.id_tukang.folderId);
  const projName = sanitize_(record.namaProyek, 'Proyek');

  let folder = null;
  if (record.driveFolderId) {
    try {
      const candidate = DriveApp.getFolderById(record.driveFolderId);
      if (!candidate.isTrashed()) {
        let underSup = false;
        const parents = candidate.getParents();
        while (parents.hasNext()) {
          if (parents.next().getId() === supFolder.getId()) {
            underSup = true;
            break;
          }
        }
        if (!underSup) {
          try {
            candidate.moveTo(supFolder);
            underSup = true;
          } catch (mvErr) {
            underSup = false;
          }
        }
        if (underSup) {
          if (candidate.getName() !== projName) candidate.setName(projName);
          folder = candidate;
        }
      }
    } catch (x) { folder = null; }
  }
  if (!folder) folder = getOrCreateSubfolder_(supFolder, projName);

  const prevSlots = (record._syncedAttachments && record._syncedAttachments.slots) || {};
  const savedSlots = {};

  (record.slots || []).forEach(function (s, i) {
    if (!s) return;
    const slotNum = Number(s.slot) || (i + 1);
    const key = 'slot_' + slotNum;
    const foto = String(s.foto || '').trim();
    const prev = prevSlots[key];
    const cleanNama = String(s.nama || '').trim();
    const fileName = 'Foto_Tukang_Gambar_#' + slotNum + (cleanNama ? '_' + sanitize_(cleanNama, '') : '') + '.jpg';

    if (/^data:/i.test(foto)) {
      const parsed = parseDataUri_(foto, 'image/jpeg');
      if (!parsed) return;
      const digest = md5Hex_(parsed.bytes);
      if (prev && prev.fileId && prev.md5 === digest) {
        try {
          const existingFile = DriveApp.getFileById(prev.fileId);
          if (!existingFile.isTrashed()) {
            if (existingFile.getName() !== fileName) existingFile.setName(fileName);
            savedSlots[key] = Object.assign({}, prev, {
              fileName: fileName,
              folderId: folder.getId(),
              folderUrl: folder.getUrl(),
            });
            return;
          }
        } catch (x) { /* lanjut upload ulang jika file hilang */ }
      }
      if (prev && prev.fileId) trashFiles_([prev.fileId]);
      trashSlotFiles_(folder, slotNum);
      const blob = Utilities.newBlob(parsed.bytes, parsed.mime || 'image/jpeg', fileName);
      const file = folder.createFile(blob);
      savedSlots[key] = {
        fileId: file.getId(),
        fileName: fileName,
        mimeType: parsed.mime || 'image/jpeg',
        fileUrl: file.getUrl(),
        driveUrl: file.getUrl(),
        md5: digest,
        folderId: folder.getId(),
        folderUrl: folder.getUrl(),
      };
    } else if (foto && prev && prev.fileId) {
      try {
        const f = DriveApp.getFileById(prev.fileId);
        if (!f.isTrashed()) {
          if (f.getName() !== fileName) f.setName(fileName);
          savedSlots[key] = Object.assign({}, prev, { fileName: fileName });
        }
      } catch (x) { /* file hilang di Drive: abaikan */ }
    } else if (!foto && prev && prev.fileId) {
      trashFiles_([prev.fileId]);
    }
  });

  trashFiles_(record._trashedDriveFileIds || []);

  return {
    folderId: folder.getId(),
    folderUrl: folder.getUrl(),
    attachmentsSaved: { slots: savedSlots },
  };
}

function writeIdTukangSheet_(records) {
  const sh = getSheet_(CONFIG.ID_TUKANG_SHEET);
  if (!sh) return;
  const rows = [['Tanggal Update', 'Nama Proyek', 'Supervisor Proyek', 'Gambar #', 'Nama Tukang', 'Link Foto Drive', 'Folder Proyek']];
  (records || []).forEach(function (r) {
    if (!r) return;
    const synced = (r._syncedAttachments && r._syncedAttachments.slots) || {};
    (r.slots || []).forEach(function (s, i) {
      if (!s || (!s.nama && !s.foto)) return;
      const meta = synced['slot_' + (s.slot || i + 1)] || {};
      rows.push([
        r.tanggal || '',
        r.namaProyek || '',
        r.supervisor || '',
        s.slot || i + 1,
        s.nama || '',
        meta.fileUrl || '',
        r.driveFolderUrl || meta.folderUrl || '',
      ]);
    });
  });
  sh.clearContents();
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
  sh.setFrozenRows(1);
}

/* ====================== MODUL LAIN (generik) ====================== */

function genericSyncFiles_(mod, record) {
  const meta = CONFIG.MODULES[mod] || {};
  const baseId = meta.folderId || CONFIG.ROOT_FOLDER_ID;
  const base = getFolderSafe_(baseId, CONFIG.ROOT_FOLDER_ID);
  const itemName = meta.sub ? sanitize_(record[meta.sub], 'Item') : '';

  let folder = null;
  if (itemName && record.driveFolderId) {
    try {
      const candidate = DriveApp.getFolderById(record.driveFolderId);
      if (!candidate.isTrashed()) {
        if (candidate.getName() !== itemName) candidate.setName(itemName);
        folder = candidate;
      }
    } catch (x) { folder = null; }
  }
  if (!folder) {
    folder = itemName ? getOrCreateSubfolder_(base, itemName) : base;
  }

  const prevAtt = record._syncedAttachments || {};
  const saved = {};
  ['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile', 'fileDesain', 'fotoSample', 'buktiPenerima'].forEach(function (f) {
    const v = String(record[f] || '').trim();
    if (!/^data:/i.test(v)) return;
    const parsed = parseDataUri_(v);
    if (!parsed) return;
    const digest = md5Hex_(parsed.bytes);
    let prefix = '';
    let name = sanitize_(record[f + 'FileName'] || record.fileName || (f + '_' + Date.now()), f);
    if (mod === 'sample_proyek') {
      const ext = extFromMime_(parsed.mime, record[f + 'FileName']);
      if (f === 'fotoSample') {
        prefix = 'Foto_Material_';
        name = sanitize_(prefix + (record.namaMaterial || 'Sample'), 'Foto_Material') + ext;
      } else if (f === 'buktiPenerima') {
        prefix = 'Bukti_Penerima_';
        name = sanitize_(prefix + (record.namaPenerima || record.untukProyek || 'Penerima'), 'Bukti_Penerima') + ext;
      }
    }
    const prev = prevAtt[f];
    if (prev && prev.fileId && prev.md5 === digest) {
      try {
        const existingFile = DriveApp.getFileById(prev.fileId);
        if (!existingFile.isTrashed()) {
          if (existingFile.getName() !== name) existingFile.setName(name);
          saved[f] = Object.assign({}, prev, { fileName: name, folderId: folder.getId() });
          return;
        }
      } catch (x) { /* upload ulang jika file tidak ditemukan */ }
    }
    if (prev && prev.fileId) trashFiles_([prev.fileId]);
    trashByPrefixOrName_(folder, prefix, name);
    const file = folder.createFile(Utilities.newBlob(parsed.bytes, parsed.mime, name));
    saved[f] = { fileId: file.getId(), fileName: name, mimeType: parsed.mime, fileUrl: file.getUrl(), driveUrl: file.getUrl(), md5: digest, folderId: folder.getId() };
  });

  const prevMutasi = prevAtt.mutasi || {};
  const mutasi = {};
  (record.mutasiLog || []).forEach(function (m, idx) {
    if (!m) return;
    [['invoiceMasuk', 'in_'], ['buktiKeluar', 'out_']].forEach(function (p) {
      const v = String(m[p[0]] || '').trim();
      if (!/^data:/i.test(v)) return;
      const parsed = parseDataUri_(v);
      if (!parsed) return;
      const digest = md5Hex_(parsed.bytes);
      const mKey = p[1] + (m.id || idx);
      const name = sanitize_(m[p[0] + 'FileName'] || (p[0] + '_' + Date.now()), p[0]);
      const prevM = prevMutasi[mKey];
      if (prevM && prevM.fileId && prevM.md5 === digest) {
        try {
          const existingFile = DriveApp.getFileById(prevM.fileId);
          if (!existingFile.isTrashed()) {
            if (existingFile.getName() !== name) existingFile.setName(name);
            mutasi[mKey] = Object.assign({}, prevM, { fileName: name });
            return;
          }
        } catch (x) { /* upload ulang jika file tidak ditemukan */ }
      }
      if (prevM && prevM.fileId) trashFiles_([prevM.fileId]);
      const file = folder.createFile(Utilities.newBlob(parsed.bytes, parsed.mime, name));
      mutasi[mKey] = { fileId: file.getId(), fileName: name, mimeType: parsed.mime, fileUrl: file.getUrl(), md5: digest };
    });
  });

  trashFiles_(record._trashedDriveFileIds || []);

  return {
    folderId: folder.getId(),
    folderUrl: folder.getUrl(),
    attachmentsSaved: {
      fotoItem: saved.fotoItem,
      invoiceMasuk: saved.invoiceMasuk,
      buktiKeluar: saved.buktiKeluar,
      linkAsset: saved.linkAsset,
      linkFile: saved.linkFile,
      fileDesain: saved.fileDesain,
      fotoSample: saved.fotoSample,
      buktiPenerima: saved.buktiPenerima,
      mutasi: mutasi,
    },
  };
}

function writeSampleProyekSheet_(records) {
  const meta = CONFIG.MODULES.sample_proyek || {};
  const sh = getSheet_(meta.sheet || 'Data Sample', meta.sheetGid || '1766903304');
  if (!sh) return;
  const rows = [[
    'Kode',
    'Nama Material',
    'Foto Material (Drive)',
    'Untuk Proyek',
    'Nama Penerima',
    'Nomor WA Penerima',
    'Foto Bukti Penerima (Drive)',
    'Tgl Sample Sampai',
    'Tgl Kirim Sample',
    'Nama Pengirim',
    'Nama Distributor/Pabrik',
    'Expedisi Pengiriman',
    'Status Sample',
    'Folder Proyek',
  ]];
  (records || []).forEach(function (r) {
    if (!r) return;
    const att = r._syncedAttachments || {};
    const fotoSampleUrl = (att.fotoSample && att.fotoSample.fileUrl) || (/^https?:\/\//i.test(String(r.fotoSample || '')) ? r.fotoSample : '');
    const buktiPenerimaUrl = (att.buktiPenerima && att.buktiPenerima.fileUrl) || (/^https?:\/\//i.test(String(r.buktiPenerima || '')) ? r.buktiPenerima : '');
    rows.push([
      safeSheetCell_(r.kode),
      safeSheetCell_(r.namaMaterial),
      safeSheetCell_(fotoSampleUrl),
      safeSheetCell_(r.untukProyek),
      safeSheetCell_(r.namaPenerima),
      safeSheetCell_(r.waPenerima),
      safeSheetCell_(buktiPenerimaUrl),
      safeSheetCell_(r.tglSampai),
      safeSheetCell_(r.tglKirim),
      safeSheetCell_(r.namaPengirim),
      safeSheetCell_(r.namaDistributor),
      safeSheetCell_(r.expedisi),
      safeSheetCell_(r.statusSample),
      safeSheetCell_(r.driveFolderUrl),
    ]);
  });
  sh.clearContents();
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
  sh.setFrozenRows(1);
  SpreadsheetApp.flush();
}

function writeModuleSheet_(mod, records) {
  const meta = CONFIG.MODULES[mod];
  if (!meta || !meta.sheet) return;
  const sh = getSheet_(meta.sheet);
  if (!sh) return;
  const list = records || [];
  const headers = [];
  list.forEach(function (r) {
    Object.keys(r || {}).forEach(function (k) {
      const v = r[k];
      if (k.charAt(0) === '_' || (v && typeof v === 'object')) return;
      if (headers.indexOf(k) === -1) headers.push(k);
    });
  });
  sh.clearContents();
  if (!headers.length) return;
  const rows = [headers].concat(list.map(function (r) {
    return headers.map(function (h) {
      const v = r[h];
      if (v === undefined || v === null) return '';
      const s = String(v);
      return /^data:/i.test(s) ? '' : s.slice(0, 1000);
    });
  }));
  sh.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  sh.setFrozenRows(1);
}

function uploadFile_(body) {
  const mod = String(body.moduleName || '');
  const meta = CONFIG.MODULES[mod] || {};
  let folder;
  if (meta.folderId) {
    const base = getFolderSafe_(meta.folderId, CONFIG.ROOT_FOLDER_ID);
    folder = body.itemName ? getOrCreateSubfolder_(base, sanitize_(body.itemName, 'Item')) : base;
  } else {
    folder = getOrCreateSubfolder_(DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID), CONFIG.ATTACH_FOLDER_NAME);
  }
  const parsed = parseDataUri_(String(body.dataBase64 || ''), body.mimeType);
  if (!parsed) throw new Error('Data file tidak valid.');
  const name = sanitize_(body.fileName, 'file_' + Date.now());
  const file = folder.createFile(Utilities.newBlob(parsed.bytes, body.mimeType || parsed.mime, name));
  return {
    ok: true, fileId: file.getId(), fileName: name, mimeType: body.mimeType || parsed.mime,
    driveUrl: file.getUrl(), fileUrl: file.getUrl(), folderId: folder.getId(), folderUrl: folder.getUrl(),
  };
}

/* ====================== HELPER ====================== */

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function sanitize_(name, fallback) {
  const s = String(name || '').replace(/[\\\/:*?"<>|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  return (s || fallback || 'Item').slice(0, 110);
}

function getFolderSafe_(folderId, fallbackId) {
  const candidates = [folderId, fallbackId, CONFIG.ROOT_FOLDER_ID];
  for (let i = 0; i < candidates.length; i++) {
    const id = String(candidates[i] || '').trim();
    if (!id) continue;
    try {
      const f = DriveApp.getFolderById(id);
      if (f && !f.isTrashed()) return f;
    } catch (x) {}
  }
  return DriveApp.getRootFolder();
}

function getOrCreateSubfolder_(parent, name) {
  const it = parent.getFoldersByName(name);
  while (it.hasNext()) {
    const f = it.next();
    if (!f.isTrashed()) return f;
  }
  return parent.createFolder(name);
}

function extFromMime_(mime, origName) {
  const fn = String(origName || '');
  const dot = fn.lastIndexOf('.');
  if (dot !== -1 && fn.length - dot <= 6) {
    const ext = fn.slice(dot).toLowerCase();
    if (/^\.[a-z0-9]{2,5}$/.test(ext)) return ext;
  }
  const m = String(mime || '').toLowerCase();
  if (m.indexOf('png') !== -1) return '.png';
  if (m.indexOf('webp') !== -1) return '.webp';
  if (m.indexOf('gif') !== -1) return '.gif';
  if (m.indexOf('pdf') !== -1) return '.pdf';
  return '.jpg';
}

function trashByPrefixOrName_(folder, prefix, exactName) {
  const it = folder.getFiles();
  while (it.hasNext()) {
    const f = it.next();
    if (f.isTrashed()) continue;
    const fname = f.getName();
    if ((prefix && fname.indexOf(prefix) === 0) || (exactName && fname === exactName)) {
      try { f.setTrashed(true); } catch (x) {}
    }
  }
}

function trashSlotFiles_(folder, slotNum) {
  const prefix = 'Foto_Tukang_Gambar_#' + slotNum;
  const it = folder.getFiles();
  while (it.hasNext()) {
    const f = it.next();
    const fname = f.getName();
    if (fname.indexOf(prefix + '_') === 0 || fname.indexOf(prefix + '.') === 0) {
      try { f.setTrashed(true); } catch (x) {}
    }
  }
}

function trashFiles_(ids) {
  (ids || []).forEach(function (id) {
    if (!id) return;
    try { DriveApp.getFileById(id).setTrashed(true); } catch (x) {}
  });
}

function parseDataUri_(uri, fallbackMime) {
  const str = String(uri || '').trim();
  if (!/^data:/i.test(str)) return null;
  const commaIdx = str.indexOf(',');
  if (commaIdx === -1) return null;
  const header = str.slice(5, commaIdx);
  const dataPart = str.slice(commaIdx + 1);
  const parts = header.split(';').map(function (p) { return p.trim(); }).filter(Boolean);
  const isBase64 = parts.some(function (p) { return p.toLowerCase() === 'base64'; });
  const mimePart = parts.find(function (p) { return p.indexOf('/') !== -1; });
  const mime = mimePart || fallbackMime || 'application/octet-stream';
  const bytes = isBase64
    ? Utilities.base64Decode(dataPart.replace(/\s+/g, ''))
    : Utilities.newBlob(decodeURIComponent(dataPart)).getBytes();
  return { mime: mime, bytes: bytes };
}

function md5Hex_(bytes) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, bytes)
    .map(function (b) { return ('0' + ((b + 256) % 256).toString(16)).slice(-2); }).join('');
}

function safeSheetCell_(val) {
  if (val === undefined || val === null) return '';
  const s = String(val);
  if (/^[=+\-@]/.test(s)) return "'" + s;
  return s.slice(0, 1000);
}

function getSheet_(name, gid) {
  if (!CONFIG.SPREADSHEET_ID || (!name && !gid)) return null;
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  if (name) {
    const byName = ss.getSheetByName(name);
    if (byName) return byName;
  }
  const sheets = ss.getSheets();
  if (name) {
    const targetLower = String(name).trim().toLowerCase();
    for (let i = 0; i < sheets.length; i++) {
      if (String(sheets[i].getName() || '').trim().toLowerCase() === targetLower) return sheets[i];
    }
  }
  if (gid !== undefined && gid !== null && String(gid) !== '') {
    for (let i = 0; i < sheets.length; i++) {
      if (String(sheets[i].getSheetId()) === String(gid)) return sheets[i];
    }
  }
  return name ? ss.insertSheet(name) : null;
}

function stripLargeInlineMedia_(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(stripLargeInlineMedia_);
  const out = {};
  Object.keys(obj).forEach(function (k) {
    const v = obj[k];
    if (typeof v === 'string' && /^data:/i.test(v) && v.length > 8192) {
      out[k] = '';
    } else if (v && typeof v === 'object') {
      out[k] = stripLargeInlineMedia_(v);
    } else {
      out[k] = v;
    }
  });
  return out;
}

function readDb_() {
  try {
    const root = DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID);
    const it = root.getFilesByName(CONFIG.DB_FILE_NAME);
    while (it.hasNext()) {
      const f = it.next();
      if (!f.isTrashed()) {
        try { return JSON.parse(f.getBlob().getDataAsString()); } catch (x) { return null; }
      }
    }
  } catch (err) {}
  return null;
}

function saveDb_(db) {
  if (!db || typeof db !== 'object') return;
  const root = DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID);
  let targetDb = db;
  if (!db.profile && !db.version && db.records) {
    const existing = readDb_();
    if (existing && typeof existing === 'object') {
      existing.records = Object.assign({}, existing.records || {}, db.records);
      existing.lastUpdated = new Date().toISOString();
      targetDb = existing;
    }
  }
  let content = JSON.stringify(targetDb);
  if (content.length > 5 * 1024 * 1024) {
    content = JSON.stringify(stripLargeInlineMedia_(targetDb));
  }
  const it = root.getFilesByName(CONFIG.DB_FILE_NAME);
  while (it.hasNext()) {
    const f = it.next();
    if (!f.isTrashed()) {
      try {
        f.setContent(content);
        return;
      } catch (x) {
        try { f.setTrashed(true); } catch (tErr) {}
      }
    }
  }
  root.createFile(CONFIG.DB_FILE_NAME, content, MimeType.PLAIN_TEXT);
}

/** Jalankan sekali dari editor untuk memberi izin Drive & Spreadsheet. */
function authorize() {
  DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID).getName();
  if (CONFIG.SPREADSHEET_ID) SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID).getName();
}
