import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import path from 'node:path';
import {
  DRIVE_FOLDER_ID,
  DRIVE_FOLDER_URL,
  GSHEETS_SPREADSHEET_ID,
  GSHEETS_SPREADSHEET_URL,
  MODULE_META,
  MODULES,
} from './store.js';

const execFileAsync = promisify(execFile);

const GDRIVE_BIN = process.env.GDRIVE_BIN || 'gdrive';
const GSHEETS_BIN = process.env.GSHEETS_BIN || 'gsheets';

function isGsheetsEnabled() {
  return process.env.GSHEETS_ENABLED === '1';
}

async function runGdrive(args, timeoutMs = 45000) {
  const { stdout, stderr } = await execFileAsync(GDRIVE_BIN, args, {
    timeout: timeoutMs,
    maxBuffer: 10 * 1024 * 1024,
  });
  return { stdout: stdout?.trim() || '', stderr: stderr?.trim() || '' };
}

async function runGsheets(args, timeoutMs = 45000) {
  if (!isGsheetsEnabled()) {
    throw new Error('Plugin Google Sheets (gsheets) belum diaktifkan.');
  }
  const { stdout, stderr } = await execFileAsync(GSHEETS_BIN, args, {
    timeout: timeoutMs,
    maxBuffer: 10 * 1024 * 1024,
  });
  return { stdout: stdout?.trim() || '', stderr: stderr?.trim() || '' };
}

function parseJsonSafe(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    const idxObj = raw.indexOf('{');
    const idxArr = raw.indexOf('[');
    const start = idxObj === -1 ? idxArr : idxArr === -1 ? idxObj : Math.min(idxObj, idxArr);
    if (start >= 0) {
      try {
        return JSON.parse(raw.slice(start));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function sanitizeFolderName(name, fallback = 'Item') {
  const cleaned = String(name || '')
    .replace(/[\\/:*?"<>|\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return (cleaned || fallback).slice(0, 110);
}

function guessMimeFromExt(filePath) {
  const ext = path.extname(String(filePath || '')).toLowerCase();
  const map = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.mov': 'video/quicktime',
    '.pdf': 'application/pdf',
  };
  return map[ext] || 'application/octet-stream';
}

async function callGasWebApp(gasUrl, payload, timeoutMs = 45000) {
  const url = String(gasUrl || '').trim();
  if (!url) throw new Error('URL Google Apps Script belum diatur.');
  const res = await fetch(url, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await res.text();
  const parsed = parseJsonSafe(text);
  if (!res.ok || !parsed || parsed.ok !== true) {
    throw new Error(parsed?.error || `Google Script gagal merespons (HTTP ${res.status}).`);
  }
  return parsed;
}

export class DriveSyncManager {
  constructor(store, stagingDir) {
    this.store = store;
    this.stagingDir = stagingDir;
    fs.mkdirSync(this.stagingDir, { recursive: true });
    this.queue = Promise.resolve();
    this.fileCache = new Map(); // root folder files: name -> { id, name, mimeType, webViewLink }
    this.menuFolderChildrenCache = new Map(); // menuFolderId -> Map(name -> entry)
    this.itemFolderFilesCache = new Map(); // itemFolderId -> Map(name -> entry)
    this.attachmentsFolderId = null;
    this.status = {
      connected: Boolean(this.store.getGasWebAppUrl()),
      state: 'idle', // idle | syncing | synced | error
      folderId: DRIVE_FOLDER_ID,
      folderUrl: DRIVE_FOLDER_URL,
      spreadsheetId: GSHEETS_SPREADSHEET_ID,
      spreadsheetUrl: GSHEETS_SPREADSHEET_URL,
      gsheetsConnected: isGsheetsEnabled(),
      gasConnected: Boolean(this.store.getGasWebAppUrl()),
      gasWebAppUrl: this.store.getGasWebAppUrl(),
      lastGasError: null,
      menuFolderErrors: {},
      sheetErrors: {},
      lastSync: null,
      lastError: null,
      files: {},
    };
  }

  getStatus() {
    const gasUrl = this.store.getGasWebAppUrl();
    const gasConnected = Boolean(gasUrl);
    return {
      ...this.status,
      connected: this.status.connected || gasConnected,
      gsheetsConnected: isGsheetsEnabled() || gasConnected,
      gasConnected,
      gasWebAppUrl: gasUrl,
      menuFolderErrors: { ...this.status.menuFolderErrors },
      sheetErrors: { ...this.status.sheetErrors },
      files: { ...this.status.files },
    };
  }

  async pingGas(gasUrl) {
    try {
      return await callGasWebApp(gasUrl, { action: 'ping' }, 25000);
    } catch (err) {
      return { ok: false, error: err.message || 'Gagal terhubung ke Google Script.' };
    }
  }

  enqueue(taskFn) {
    const run = this.queue.then(taskFn, taskFn);
    this.queue = run.catch(() => {});
    return run;
  }

  async refreshFileCache() {
    const { stdout } = await runGdrive(['readonly', 'ls', DRIVE_FOLDER_ID, '--json']);
    const list = parseJsonSafe(stdout) || [];
    this.fileCache.clear();
    for (const item of list) {
      const link =
        item.webViewLink ||
        (item.mimeType === 'application/vnd.google-apps.folder'
          ? `https://drive.google.com/drive/folders/${item.id}`
          : `https://drive.google.com/file/d/${item.id}/view`);
      this.fileCache.set(item.name, {
        id: item.id,
        name: item.name,
        mimeType: item.mimeType,
        webViewLink: link,
      });
      if (item.name === 'Lampiran_File' && item.mimeType === 'application/vnd.google-apps.folder') {
        this.attachmentsFolderId = item.id;
      }
    }
    this.status.connected = true;
    return this.fileCache;
  }

  async _listFolderMap(folderId, targetMapCache) {
    const { stdout } = await runGdrive(['readonly', 'ls', folderId, '--json']);
    const list = parseJsonSafe(stdout) || [];
    const map = new Map();
    for (const item of list) {
      map.set(item.name, {
        id: item.id,
        name: item.name,
        mimeType: item.mimeType,
        webViewLink:
          item.webViewLink ||
          (item.mimeType === 'application/vnd.google-apps.folder'
            ? `https://drive.google.com/drive/folders/${item.id}`
            : `https://drive.google.com/file/d/${item.id}/view`),
      });
    }
    if (targetMapCache) {
      targetMapCache.set(folderId, map);
    }
    return map;
  }

  async _upsertFile(localPath, fileName, mimeType, parentId = DRIVE_FOLDER_ID, existingEntry = null) {
    const existing = existingEntry || (parentId === DRIVE_FOLDER_ID ? this.fileCache.get(fileName) : null);
    if (existing?.id) {
      const args = ['mutate', 'update', existing.id, localPath, '--json'];
      if (mimeType) args.push('--mime-type', mimeType);
      const { stdout } = await runGdrive(args);
      const parsed = parseJsonSafe(stdout);
      const entry = {
        id: parsed?.id || existing.id,
        name: parsed?.name || fileName,
        mimeType: parsed?.mimeType || existing.mimeType || mimeType,
        webViewLink: parsed?.webViewLink || existing.webViewLink || `https://drive.google.com/file/d/${existing.id}/view`,
      };
      if (parentId === DRIVE_FOLDER_ID) {
        this.fileCache.set(fileName, entry);
      }
      return entry;
    }

    const args = ['mutate', 'upload', localPath, '--parent', parentId, '--json'];
    if (mimeType) args.push('--mime-type', mimeType);
    const { stdout } = await runGdrive(args);
    const parsed = parseJsonSafe(stdout);
    const id = parsed?.id;
    const entry = {
      id,
      name: parsed?.name || fileName,
      mimeType: parsed?.mimeType || mimeType,
      webViewLink: parsed?.webViewLink || (id ? `https://drive.google.com/file/d/${id}/view` : DRIVE_FOLDER_URL),
    };
    if (parentId === DRIVE_FOLDER_ID && id) {
      this.fileCache.set(fileName, entry);
    }
    return entry;
  }

  async _ensureAttachmentsFolder() {
    if (this.attachmentsFolderId) return this.attachmentsFolderId;
    await this.refreshFileCache();
    if (this.attachmentsFolderId) return this.attachmentsFolderId;
    const { stdout } = await runGdrive([
      'mutate',
      'mkdir',
      'Lampiran_File',
      '--parent',
      DRIVE_FOLDER_ID,
      '--json',
    ]);
    const parsed = parseJsonSafe(stdout);
    if (parsed?.id) {
      this.attachmentsFolderId = parsed.id;
      this.fileCache.set('Lampiran_File', {
        id: parsed.id,
        name: 'Lampiran_File',
        mimeType: 'application/vnd.google-apps.folder',
        webViewLink: parsed.webViewLink || `https://drive.google.com/drive/folders/${parsed.id}`,
      });
      return this.attachmentsFolderId;
    }
    await this.refreshFileCache();
    return this.attachmentsFolderId || DRIVE_FOLDER_ID;
  }

  async _ensureMenuItemFolder(moduleName, itemTitle) {
    const meta = MODULE_META[moduleName];
    if (!meta?.driveFolderId) return null;

    const folderName = sanitizeFolderName(itemTitle, meta.prefix || 'Item');
    let childrenMap = this.menuFolderChildrenCache.get(meta.driveFolderId);
    if (!childrenMap) {
      childrenMap = await this._listFolderMap(meta.driveFolderId, this.menuFolderChildrenCache);
    }
    let found = childrenMap.get(folderName);
    if (found?.id) {
      return found;
    }

    const { stdout } = await runGdrive([
      'mutate',
      'mkdir',
      folderName,
      '--parent',
      meta.driveFolderId,
      '--json',
    ]);
    const parsed = parseJsonSafe(stdout);
    if (parsed?.id) {
      found = {
        id: parsed.id,
        name: parsed.name || folderName,
        mimeType: 'application/vnd.google-apps.folder',
        webViewLink: parsed.webViewLink || `https://drive.google.com/drive/folders/${parsed.id}`,
      };
      childrenMap.set(folderName, found);
      return found;
    }
    return null;
  }

  async _syncRecordToMenuDriveFolder(moduleName, record) {
    const meta = MODULE_META[moduleName];
    if (!meta?.driveFolderId || !record) return null;

    const titleField = meta.subfolderField || 'namaItem';
    const rawName = record[titleField] || record.namaItem || record.namaContent || record.namaProduk || record.kode;
    try {
      const folder = await this._ensureMenuItemFolder(moduleName, rawName);
      if (!folder?.id) return null;

      if (record.id && (record.driveFolderId !== folder.id || record.driveFolderUrl !== folder.webViewLink)) {
        this.store.setRecordDriveFolder(moduleName, record.id, {
          driveFolderId: folder.id,
          driveFolderUrl: folder.webViewLink,
        });
      }

      let itemFiles = this.itemFolderFilesCache.get(folder.id);
      if (!itemFiles) {
        itemFiles = await this._listFolderMap(folder.id, this.itemFolderFilesCache);
      }

      // Write clean JSON metadata snapshot inside the item's Drive subfolder
      const summaryFileName = `${sanitizeFolderName(record.kode || rawName, 'Data')}_Detail.json`;
      const summaryLocalPath = path.join(this.stagingDir, `item_${record.id || Date.now()}.json`);
      const exportCopy = { ...record };
      for (const field of ['fotoItem', 'linkAsset', 'linkFile']) {
        if (typeof exportCopy[field] === 'string' && exportCopy[field].startsWith('data:') && exportCopy[field].length > 5000) {
          exportCopy[field] = '[Inline Media Tersimpan]';
        }
      }
      fs.writeFileSync(summaryLocalPath, JSON.stringify(exportCopy, null, 2), 'utf8');
      const existingSummary = itemFiles.get(summaryFileName);
      const uploadedSummary = await this._upsertFile(
        summaryLocalPath,
        summaryFileName,
        'application/json',
        folder.id,
        existingSummary
      );
      itemFiles.set(summaryFileName, uploadedSummary);

      // Upload any local uploaded attachments referenced on this record into the item subfolder
      const uploadCandidates = [
        record.fotoItem,
        record.invoiceMasuk,
        record.linkAsset,
        record.linkFile,
        ...(Array.isArray(record.mutasiLog)
          ? record.mutasiLog.flatMap((m) => [m.invoiceMasuk, m.buktiKeluar])
          : []),
      ].filter((u) => typeof u === 'string' && u.startsWith('/uploads/'));

      for (const relUrl of uploadCandidates) {
        const rel = relUrl.slice('/uploads/'.length);
        const diskPath = path.join(this.store.uploadsDir, path.basename(rel));
        if (!fs.existsSync(diskPath)) continue;
        const fname = path.basename(diskPath);
        if (!itemFiles.has(fname)) {
          const uploadedAsset = await this._upsertFile(diskPath, fname, null, folder.id);
          itemFiles.set(fname, uploadedAsset);
        }
      }

      delete this.status.menuFolderErrors[moduleName];
      return folder;
    } catch (err) {
      this.status.menuFolderErrors[moduleName] = err.message || 'Gagal akses folder Drive menu.';
      return null;
    }
  }

  async _syncAllMenuItemFolders(targetModules) {
    const db = this.store.getDb();
    for (const mod of targetModules) {
      if (!MODULE_META[mod]?.driveFolderId) continue;
      const records = db.records[mod] || [];
      for (const rec of records) {
        await this._syncRecordToMenuDriveFolder(mod, rec);
        if (this.status.menuFolderErrors[mod]) {
          // Stop trying further items in this folder if parent folder itself isn't accessible yet
          break;
        }
      }
    }
  }

  async _syncGoogleSheets(targetModules) {
    if (!isGsheetsEnabled()) return;
    for (const mod of targetModules) {
      const meta = MODULE_META[mod];
      if (!meta?.sheetName) continue;
      try {
        const { headers, rows } = this.store.toTableData(mod);
        const matrix = [headers, ...rows];
        await runGsheets(['mutate', 'clear', GSHEETS_SPREADSHEET_ID, `${meta.sheetName}!A:Z`]);
        const batchPath = path.join(this.stagingDir, `sheet_${mod}.json`);
        fs.writeFileSync(
          batchPath,
          JSON.stringify([{ op: 'write', range: `${meta.sheetName}!A1`, data: matrix }], null, 2),
          'utf8'
        );
        await runGsheets(['mutate', 'batch', GSHEETS_SPREADSHEET_ID, '-f', batchPath]);
        delete this.status.sheetErrors[mod];
      } catch (err) {
        this.status.sheetErrors[mod] = err.message || `Gagal sinkron ke Sheet "${meta.sheetName}".`;
      }
    }
  }

  async initializeOnStartup() {
    return this.enqueue(async () => {
      try {
        this.status.state = 'syncing';
        const curBefore = this.store.getDb();
        const gasUrl = this.store.getGasWebAppUrl();
        if (gasUrl && curBefore.lastDriveSync) {
          const pingRes = await this.pingGas(gasUrl);
          if (pingRes?.ok) {
            this.status.connected = true;
            this.status.state = 'synced';
            this.status.lastSync = curBefore.lastDriveSync;
            this.status.lastGasError = null;
            this.status.lastError = null;
            this.refreshFileCache().catch(() => {});
            return { ok: true, status: this.getStatus() };
          }
        }

        try {
          await this.refreshFileCache();
          const master = this.fileCache.get('opr-marketing-db.json');
          if (master?.id) {
            const tmpDownload = path.join(this.stagingDir, 'remote-db.json');
            await runGdrive(['readonly', 'download', master.id, '--out', tmpDownload]);
            if (fs.existsSync(tmpDownload)) {
              const raw = fs.readFileSync(tmpDownload, 'utf8');
              const parsed = parseJsonSafe(raw);
              if (parsed && parsed.records) {
                const curDb = this.store.getDb();
                const localTs = Date.parse(curDb.lastUpdated || '') || 0;
                const remoteTs = Date.parse(parsed.lastUpdated || '') || 0;
                const localIsNewer = localTs > remoteTs;

                for (const m of MODULES) {
                  const remoteArr = Array.isArray(parsed.records[m]) ? parsed.records[m] : [];
                  const localArr = Array.isArray(curDb.records[m]) ? curDb.records[m] : [];
                  if (remoteArr.length < localArr.length || (localIsNewer && localArr.length > 0)) {
                    parsed.records[m] = localArr;
                  } else {
                    const byKey = new Map();
                    for (const lr of localArr) {
                      if (lr?.id) byKey.set(lr.id, lr);
                      if (lr?.kode) byKey.set(lr.kode, lr);
                    }
                    parsed.records[m] = remoteArr.map((rr) => {
                      const lr = byKey.get(rr?.id) || byKey.get(rr?.kode);
                      if (!lr) return rr;
                      return {
                        ...rr,
                        fotoItem: rr.fotoItem || lr.fotoItem || '',
                        linkAsset: rr.linkAsset || lr.linkAsset || '',
                        linkFile: rr.linkFile || lr.linkFile || '',
                        mimeType: rr.mimeType || lr.mimeType || '',
                        fileName: rr.fileName || lr.fileName || '',
                        driveFolderId: rr.driveFolderId || lr.driveFolderId || '',
                        driveFolderUrl: rr.driveFolderUrl || lr.driveFolderUrl || '',
                      };
                    });
                  }
                }
                if (localIsNewer && curDb.lastUpdated) {
                  parsed.lastUpdated = curDb.lastUpdated;
                }
                if (
                  (!parsed.gasWebAppUrl || /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(String(parsed.gasWebAppUrl).trim())) &&
                  curDb.gasWebAppUrl &&
                  !/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(String(curDb.gasWebAppUrl).trim())
                ) {
                  parsed.gasWebAppUrl = curDb.gasWebAppUrl;
                }
                this.store.replaceFromRemote(parsed);
              }
            }
          }
        } catch (gdriveInitErr) {
          if (!gasUrl) throw gdriveInitErr;
        }
        await this._syncFilesInternal([...MODULES, 'profil_riwayat']);
        this.status.state = 'synced';
        this.status.connected = true;
        this.status.lastSync = new Date().toISOString();
        this.status.lastError = null;
        return { ok: true, status: this.getStatus() };
      } catch (err) {
        this.status.state = 'error';
        this.status.lastError = err.message || 'Gagal inisialisasi Google Drive.';
        console.error('[DriveSync Init Error]', err);
        return { ok: false, error: this.status.lastError, status: this.getStatus() };
      }
    });
  }

  _cloneRecordWithInlineFiles(record) {
    if (!record || typeof record !== 'object') return record;
    const inlineLocalVal = (raw) => {
      const val = String(raw || '');
      if (!val.startsWith('/uploads/')) return val;
      const diskPath = path.join(this.store.uploadsDir, path.basename(val.slice('/uploads/'.length)));
      try {
        if (fs.existsSync(diskPath) && fs.statSync(diskPath).size <= 15 * 1024 * 1024) {
          const mime = guessMimeFromExt(diskPath);
          const b64 = fs.readFileSync(diskPath).toString('base64');
          return `data:${mime};base64,${b64}`;
        }
      } catch {}
      return val;
    };
    const clone = { ...record };
    const mediaFields = ['fotoItem', 'invoiceMasuk', 'buktiKeluar', 'linkAsset', 'linkFile'];
    for (const field of mediaFields) {
      clone[field] = inlineLocalVal(clone[field]);
    }
    if (Array.isArray(clone.slots)) {
      clone.slots = clone.slots.map((s) => (s && typeof s === 'object' ? { ...s, foto: inlineLocalVal(s.foto) } : s));
    }
    if (Array.isArray(clone.mutasiLog)) {
      clone.mutasiLog = clone.mutasiLog.map((m) => {
        if (!m || typeof m !== 'object') return m;
        return {
          ...m,
          invoiceMasuk: inlineLocalVal(m.invoiceMasuk),
          buktiKeluar: inlineLocalVal(m.buktiKeluar),
        };
      });
    }
    return clone;
  }

  async _syncViaGas(targets, focusRecord = null) {
    const gasUrl = this.store.getGasWebAppUrl();
    if (!gasUrl) return null;

    const db = this.store.getDb();
    const sheetModules = targets.filter((m) => Boolean(MODULE_META[m]?.sheetName));

    try {
      if (focusRecord?.action === 'delete' && focusRecord?.moduleName && focusRecord?.record) {
        const mod = focusRecord.moduleName;
        const gasRes = await callGasWebApp(gasUrl, {
          action: 'delete_record',
          moduleName: mod,
          removed: focusRecord.record,
          remainingRecords: db.records[mod] || [],
          db,
        });
        delete this.status.menuFolderErrors[mod];
        delete this.status.sheetErrors[mod];
        this.status.lastGasError = null;
        return gasRes;
      }

      if (focusRecord?.moduleName && focusRecord?.record) {
        const mod = focusRecord.moduleName;
        const cloned = this._cloneRecordWithInlineFiles(focusRecord.record);
        const gasRes = await callGasWebApp(gasUrl, {
          action: 'sync_record',
          moduleName: mod,
          record: cloned,
          allRecords: db.records[mod] || [],
          db,
        });
        if (gasRes?.folderInfo?.folderId && focusRecord.record.id) {
          this.store.setRecordDriveFolder(mod, focusRecord.record.id, {
            driveFolderId: gasRes.folderInfo.folderId,
            driveFolderUrl: gasRes.folderInfo.folderUrl || '',
          });
        }
        delete this.status.menuFolderErrors[mod];
        delete this.status.sheetErrors[mod];
        this.status.lastGasError = null;
        return gasRes;
      }

      const modulesToPush = sheetModules.length > 0
        ? sheetModules
        : MODULES.filter((m) => Boolean(MODULE_META[m]?.sheetName));
      let lastRes = null;
      for (let i = 0; i < modulesToPush.length; i++) {
        const mod = modulesToPush[i];
        const isLast = i === modulesToPush.length - 1;
        const payloadDb = isLast ? db : { records: { [mod]: db.records?.[mod] || [] } };
        const gasRes = await callGasWebApp(gasUrl, {
          action: 'sync_all',
          modules: [mod],
          db: payloadDb,
        }, 90000);
        if (gasRes?.folderMap) {
          this.store.applyDriveFolderMap(gasRes.folderMap);
        }
        lastRes = gasRes;
      }
      this.status.menuFolderErrors = {};
      this.status.sheetErrors = {};
      this.status.lastGasError = null;
      return lastRes;
    } catch (err) {
      this.status.lastGasError = err.message || 'Gagal sinkronisasi ke Google Script.';
      throw err;
    }
  }

  async _backupRootViaGdrive(targets) {
    if (this.fileCache.size === 0) {
      await this.refreshFileCache();
    }
    const updatedFilesMap = {};
    const masterPath = path.join(this.stagingDir, 'opr-marketing-db.json');
    fs.writeFileSync(masterPath, JSON.stringify(this.store.getDb(), null, 2), 'utf8');
    const masterEntry = await this._upsertFile(masterPath, 'opr-marketing-db.json', 'application/json');
    updatedFilesMap['opr-marketing-db.json'] = masterEntry;

    for (const mod of targets) {
      const fileName =
        mod === 'profil_riwayat'
          ? 'Profil_dan_Riwayat.csv'
          : MODULE_META[mod]?.driveCsvName;
      if (!fileName) continue;
      const csvContent = this.store.toCsv(mod);
      const csvPath = path.join(this.stagingDir, fileName);
      fs.writeFileSync(csvPath, csvContent, 'utf8');
      const entry = await this._upsertFile(csvPath, fileName, 'text/csv');
      updatedFilesMap[fileName] = entry;
    }
    this.status.files = Object.fromEntries(this.fileCache.entries());
    this.store.markDriveSynced(updatedFilesMap);
    return updatedFilesMap;
  }

  async _syncFilesInternal(targetModules = [...MODULES, 'profil_riwayat'], focusRecord = null) {
    const targets = targetModules.includes('all') ? [...MODULES, 'profil_riwayat'] : targetModules;
    const gasUrl = this.store.getGasWebAppUrl();
    const updatedFilesMap = {};

    // Tulis snapshot CSV lokal terlebih dahulu agar Drive Staging selalu mutakhir
    for (const mod of targets) {
      const fileName =
        mod === 'profil_riwayat'
          ? 'Profil_dan_Riwayat.csv'
          : MODULE_META[mod]?.driveCsvName;
      if (!fileName) continue;
      fs.writeFileSync(path.join(this.stagingDir, fileName), this.store.toCsv(mod), 'utf8');
    }

    // 1. Prioritaskan Google Apps Script Web App jika terhubung (menangani 6 folder Drive + subfolder item + 6 Sheet)
    if (gasUrl) {
      await this._syncViaGas(targets, focusRecord);
      this.store.markDriveSynced(updatedFilesMap);
      if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(String(gasUrl).trim())) {
        this._backupRootViaGdrive(targets).catch(() => {});
      }
      return updatedFilesMap;
    }

    // 2. Fallback gdrive CLI + optional gsheets CLI jika GAS belum diset
    const gdriveFiles = await this._backupRootViaGdrive(targets);
    if (focusRecord?.moduleName && focusRecord?.record && focusRecord?.action !== 'delete') {
      await this._syncRecordToMenuDriveFolder(focusRecord.moduleName, focusRecord.record);
    } else if (focusRecord?.action !== 'delete') {
      await this._syncAllMenuItemFolders(targets);
    }
    await this._syncGoogleSheets(targets);
    this.store.markDriveSynced(gdriveFiles);
    return gdriveFiles;
  }

  async syncModules(targetModules = [...MODULES, 'profil_riwayat'], focusRecord = null) {
    return this.enqueue(async () => {
      try {
        this.status.state = 'syncing';
        const files = await this._syncFilesInternal(targetModules, focusRecord);
        this.status.state = 'synced';
        this.status.connected = true;
        this.status.lastSync = new Date().toISOString();
        this.status.lastError = null;
        return { ok: true, files, status: this.getStatus() };
      } catch (err) {
        this.status.state = 'error';
        this.status.lastError = err.message || 'Gagal sinkronisasi ke Google Drive.';
        console.error('[DriveSync Push Error]', err);
        return { ok: false, error: this.status.lastError, status: this.getStatus() };
      }
    });
  }

  async pullFromDrive() {
    return this.enqueue(async () => {
      try {
        this.status.state = 'syncing';
        const gasUrl = this.store.getGasWebAppUrl();
        let updated = false;
        if (gasUrl) {
          try {
            const gasRes = await callGasWebApp(gasUrl, { action: 'get_db' }, 30000);
            if (gasRes?.db?.records) {
              this.store.replaceFromRemote({ ...gasRes.db, gasWebAppUrl: gasUrl });
              updated = true;
            }
          } catch {}
        }
        if (!updated) {
          await this.refreshFileCache();
          const master = this.fileCache.get('opr-marketing-db.json');
          if (master?.id) {
            const tmpDownload = path.join(this.stagingDir, 'remote-db.json');
            await runGdrive(['readonly', 'download', master.id, '--out', tmpDownload]);
            const parsed = parseJsonSafe(fs.readFileSync(tmpDownload, 'utf8'));
            if (parsed && parsed.records) {
              const isLocalhostUrl = (u) => /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(String(u || '').trim());
              const nextGas = parsed.gasWebAppUrl && !isLocalhostUrl(parsed.gasWebAppUrl)
                ? parsed.gasWebAppUrl
                : gasUrl && !isLocalhostUrl(gasUrl)
                  ? gasUrl
                  : '';
              this.store.replaceFromRemote({ ...parsed, gasWebAppUrl: nextGas });
            }
          }
          this.status.files = Object.fromEntries(this.fileCache.entries());
        }
        this.status.state = 'synced';
        this.status.connected = true;
        this.status.lastSync = new Date().toISOString();
        this.status.lastError = null;
        return { ok: true, status: this.getStatus() };
      } catch (err) {
        this.status.state = 'error';
        this.status.lastError = err.message || 'Gagal membaca data dari Google Drive.';
        console.error('[DriveSync Pull Error]', err);
        return { ok: false, error: this.status.lastError, status: this.getStatus() };
      }
    });
  }

  async uploadAttachment(localPath, fileName, mimeType, targetContext = null) {
    return this.enqueue(async () => {
      try {
        this.status.state = 'syncing';
        let uploaded = null;
        const gasUrl = this.store.getGasWebAppUrl();

        if (gasUrl && fs.existsSync(localPath)) {
          const b64 = fs.readFileSync(localPath).toString('base64');
          const resolvedMime = mimeType || guessMimeFromExt(localPath);
          const gasRes = await callGasWebApp(gasUrl, {
            action: 'upload_file',
            moduleName: targetContext?.moduleName || '',
            itemName: targetContext?.itemName || '',
            fileName,
            mimeType: resolvedMime,
            dataBase64: `data:${resolvedMime};base64,${b64}`,
          });
          uploaded = {
            id: gasRes.fileId || null,
            name: gasRes.fileName || fileName,
            mimeType: gasRes.mimeType || resolvedMime,
            webViewLink: gasRes.driveUrl || gasRes.fileUrl || DRIVE_FOLDER_URL,
            folderId: gasRes.folderId || null,
            folderUrl: gasRes.folderUrl || null,
          };
          this.status.lastGasError = null;
        } else {
          if (targetContext?.moduleName && targetContext?.itemName && MODULE_META[targetContext.moduleName]?.driveFolderId) {
            try {
              const folder = await this._ensureMenuItemFolder(targetContext.moduleName, targetContext.itemName);
              if (folder?.id) {
                uploaded = await this._upsertFile(localPath, fileName, mimeType || null, folder.id);
                const existingMap = this.itemFolderFilesCache.get(folder.id) || new Map();
                existingMap.set(fileName, uploaded);
                this.itemFolderFilesCache.set(folder.id, existingMap);
                delete this.status.menuFolderErrors[targetContext.moduleName];
              }
            } catch (err) {
              this.status.menuFolderErrors[targetContext.moduleName] = err.message || 'Gagal upload ke folder Drive menu.';
            }
          }
          if (!uploaded) {
            const folderId = await this._ensureAttachmentsFolder();
            uploaded = await this._upsertFile(localPath, fileName, mimeType || null, folderId);
          }
        }
        this.status.state = 'synced';
        this.status.lastSync = new Date().toISOString();
        this.status.lastError = null;
        return { ok: true, file: uploaded, status: this.getStatus() };
      } catch (err) {
        this.status.state = 'error';
        this.status.lastError = err.message || 'Gagal mengunggah lampiran ke Google Drive.';
        console.error('[DriveSync Upload Error]', err);
        return { ok: false, error: this.status.lastError, status: this.getStatus() };
      }
    });
  }
}
