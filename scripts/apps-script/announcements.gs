/**
 * Bansamyaek School website: announcements feed.
 *
 * Google Apps Script bound to the school's "ประกาศเว็บไซต์" spreadsheet. Setup steps (Thai) are in
 * docs/guides/announcements-setup.th.md. Deployed as a web app (execute as: the school account,
 * access: anyone); the website (lib/announcements.ts) reads its JSON every few minutes.
 *
 * Tabs (created by setupSheets):
 *   ประกาศ      official documents: title, date, file link(s) (one PDF, or the page images in order),
 *               optional category, pin to homepage, hide.
 *   ประกาศด่วน  short notices shown as a bar on every page: text, level, optional link, start/end date, hide.
 *   ข่าว        school news for /news and the homepage: title, date, category, Facebook post link,
 *               optional summary and cover photo (Drive image, or a Facebook image address that the
 *               script saves to Drive), hide.
 *
 * Only public fields are returned. Files must be shared "anyone with the link"; other files are left out.
 * Menu "เว็บไซต์โรงเรียน" → "ตรวจสอบประกาศ" writes a status for every row.
 * After changing this code, publish it with Deploy → Manage deployments → Edit → Version: New version
 * (the web app URL stays the same); the menu functions use the saved code straight away.
 * Drive is read (file type, name, sharing). The only Drive change: a Facebook image address pasted as a
 * news cover is downloaded once into the "รูปปกข่าว" folder (Facebook image links expire), shared
 * "anyone with the link", and the cell is replaced by the Drive link. This runs from the menu check and,
 * once the owner turns it on in the menu, right after each edit (installable trigger, runs as the owner).
 *
 * @OnlyCurrentDoc
 */

const TZ_SITE = 'Asia/Bangkok';
const DOCS_SHEET = 'ประกาศ';
const ALERTS_SHEET = 'ประกาศด่วน';
const NEWS_SHEET = 'ข่าว';
const STATUS_HEADER = 'สถานะ (ระบบตรวจ)';
const DOC_COLUMNS = {
  title: 'ชื่อเรื่อง (ตามเอกสาร)',
  date: 'วันที่ประกาศ',
  files: 'ลิงก์ไฟล์',
  category: 'ประเภท (ไม่บังคับ)',
  pinned: 'ปักหมุดหน้าแรก',
  hidden: 'ซ่อน',
};
const ALERT_COLUMNS = {
  text: 'ข้อความประกาศ',
  level: 'ระดับ',
  url: 'ลิงก์ (ไม่บังคับ)',
  start: 'เริ่มแสดง',
  end: 'หยุดแสดง',
  hidden: 'ซ่อน',
};
const LEVELS = { 'ด่วน': 'urgent', 'แจ้งเพื่อทราบ': 'info' };
const NEWS_COLUMNS = {
  title: 'หัวข้อข่าว',
  date: 'วันที่',
  category: 'ประเภท',
  url: 'ลิงก์โพสต์ Facebook',
  summary: 'สรุปสั้นๆ (ไม่บังคับ)',
  cover: 'รูปปก (ไม่บังคับ)',
  hidden: 'ซ่อน',
};
const NEWS_CATEGORIES = { 'กิจกรรม': 'activity', 'ประกาศ': 'notice', 'รางวัล–ผลงาน': 'award' };
const FACEBOOK_HOST = /^https:\/\/((www|m|web|business)\.)?(facebook\.com|fb\.watch|fb\.me)\/\S+$/i;
const MAX_SUMMARY = 300;
// "Copy image address" on a Facebook photo gives a signed CDN link that stops working after some weeks.
const FACEBOOK_IMAGE = /^https:\/\/[-\w.]+\.(fbcdn\.net|fbsbx\.com)\/\S+$/i;
const COVER_FOLDER_NAME = 'รูปปกข่าว';
const MAX_COVER_BYTES = 15 * 1024 * 1024;
const COVER_TRIGGER = 'saveCoversOnEdit';
const FEED_CACHE_KEY = 'feed';
const FEED_CACHE_SECONDS = 120;
const FILE_CACHE_SECONDS = 600;
const MAX_TEXT = 300;

// ---------------------------------------------------------------------------
// Web app and menu
// ---------------------------------------------------------------------------

function doGet() {
  const cache = CacheService.getScriptCache();
  let json = cache.get(FEED_CACHE_KEY);
  if (!json) {
    json = JSON.stringify(buildFeed());
    try {
      cache.put(FEED_CACHE_KEY, json, FEED_CACHE_SECONDS);
    } catch (e) {
      // Larger than the cache limit (100 KB): serve uncached.
    }
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

/** Any edit clears the cached feed, so changes reach the website on its next refresh. */
function onEdit() {
  CacheService.getScriptCache().remove(FEED_CACHE_KEY);
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('เว็บไซต์โรงเรียน')
    .addItem('ตรวจสอบประกาศ', 'checkSheets')
    .addSeparator()
    .addItem('ตั้งค่าตาราง (ทำครั้งแรกครั้งเดียว)', 'setupSheets')
    .addItem('เปิดการเก็บรูปปกจาก Facebook อัตโนมัติ (ทำครั้งเดียว)', 'installCoverTrigger')
    .addToUi();
}

function buildFeed() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    documents: readDocuments(ss, false).filter((r) => r.item).map((r) => r.item),
    alerts: readAlerts(ss).filter((r) => r.item).map((r) => r.item),
    news: readNews(ss, false).filter((r) => r.item).map((r) => r.item),
  };
}

// ---------------------------------------------------------------------------
// Reading rows
// ---------------------------------------------------------------------------

/** Rows of a tab as { row, get(key) }, columns found by their header text. */
function readTable(sheet, columns) {
  if (!sheet) return { rows: [], statusColumn: -1 };
  const values = sheet.getDataRange().getValues();
  const header = values[0].map((h) => String(h).trim());
  const index = {};
  Object.keys(columns).forEach((key) => (index[key] = header.indexOf(columns[key])));
  const rows = values.slice(1).map((cells, i) => ({
    row: i + 2,
    get: (key) => (index[key] >= 0 ? cells[index[key]] : ''),
  }));
  return {
    rows,
    index,
    statusColumn: header.indexOf(STATUS_HEADER) + 1,
    missing: Object.keys(columns).filter((k) => index[k] < 0),
  };
}

const text = (value) => (value === null || value === undefined ? '' : String(value).trim());
const isBlank = (values) => values.every((v) => text(v) === '' || v === false);

/**
 * ISO date (yyyy-mm-dd, Gregorian) from a date cell or a d/m/yyyy text. A Buddhist-era year
 * (e.g. 9/12/2569) is converted.
 */
function toIsoDate(value, timeZone) {
  let iso = '';
  if (value instanceof Date && !isNaN(value.getTime())) {
    iso = Utilities.formatDate(value, timeZone, 'yyyy-MM-dd');
  } else {
    const m = text(value).match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/);
    if (m) iso = m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  }
  if (!iso) return '';
  const year = Number(iso.slice(0, 4));
  if (year > 2400) iso = year - 543 + iso.slice(4);
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !isNaN(Date.parse(iso)) ? iso : '';
}

/** Drive file ids in a cell: one or more file links (…/d/<id>/… or ?id=<id>). */
function driveIds(value) {
  const ids = [];
  const re = /\/d\/([-\w]{20,})|[?&]id=([-\w]{20,})/g;
  let m;
  while ((m = re.exec(text(value)))) {
    const id = m[1] || m[2];
    if (ids.indexOf(id) < 0) ids.push(id);
  }
  return ids;
}

/** Type, name and sharing of a Drive file; cached for a few minutes. */
function fileInfo(id, fresh) {
  const cache = CacheService.getScriptCache();
  const key = 'file:' + id;
  if (!fresh) {
    const cached = cache.get(key);
    if (cached) return JSON.parse(cached);
  }
  let info;
  try {
    const file = DriveApp.getFileById(id);
    const mime = file.getMimeType();
    const access = file.getSharingAccess();
    info = {
      found: !file.isTrashed(),
      kind: mime === 'application/pdf' ? 'pdf' : mime.indexOf('image/') === 0 ? 'image' : 'other',
      name: file.getName(),
      shared: access === DriveApp.Access.ANYONE || access === DriveApp.Access.ANYONE_WITH_LINK,
    };
  } catch (e) {
    info = { found: false };
  }
  cache.put(key, JSON.stringify(info), FILE_CACHE_SECONDS);
  return info;
}

/** Document rows: { row, item (published fields) or null, problems [], blank }. */
function readDocuments(ss, fresh) {
  const table = readTable(ss.getSheetByName(DOCS_SHEET), DOC_COLUMNS);
  const timeZone = ss.getSpreadsheetTimeZone();
  const firstFiles = {};
  return table.rows.map((r) => {
    const result = { row: r.row, item: null, problems: [], blank: false, hidden: r.get('hidden') === true };
    if (isBlank([r.get('title'), r.get('date'), r.get('files')])) {
      result.blank = true;
      return result;
    }
    if (result.hidden) return result;

    const title = text(r.get('title')).slice(0, MAX_TEXT);
    const date = toIsoDate(r.get('date'), timeZone);
    const ids = driveIds(r.get('files'));
    if (!title) result.problems.push('ยังไม่มีชื่อเรื่อง');
    if (!date) result.problems.push(text(r.get('date')) ? 'วันที่ไม่ถูกต้อง' : 'ยังไม่ได้ใส่วันที่');
    if (ids.length === 0) {
      result.problems.push(/\/folders\//.test(text(r.get('files'))) ? 'เป็นลิงก์โฟลเดอร์ ต้องใช้ลิงก์ไฟล์' : 'ไม่พบลิงก์ไฟล์ Google Drive');
    }

    const files = [];
    ids.forEach((id, i) => {
      const info = fileInfo(id, fresh);
      const label = ids.length > 1 ? 'ไฟล์ที่ ' + (i + 1) + ' ' : 'ไฟล์ ';
      if (!info.found) result.problems.push(label + 'เปิดไม่ได้หรือถูกลบ');
      else if (!info.shared) result.problems.push(label + 'ยังไม่ได้แชร์แบบ "ทุกคนที่มีลิงก์"');
      else files.push({ id: id, kind: info.kind, name: info.name });
    });
    if (files.length > 1 && files[0].kind === 'image' && files.some((f) => f.kind !== 'image')) {
      result.problems.push('มีทั้งรูปและไฟล์ชนิดอื่น: เว็บจะแสดงเฉพาะรูป');
    }

    // The first file's id is the announcement's web address, so it must be unique.
    if (files.length > 0 && firstFiles[files[0].id]) {
      result.problems.push('ใช้ไฟล์เดียวกับแถว ' + firstFiles[files[0].id] + ' (ประกาศซ้ำ)');
    } else if (title && date && files.length > 0) {
      firstFiles[files[0].id] = r.row;
      result.item = {
        title: title,
        date: date,
        category: text(r.get('category')).slice(0, 60),
        pinned: r.get('pinned') === true,
        files: files,
      };
    }
    return result;
  });
}

function alertId(parts) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, parts.join('|'), Utilities.Charset.UTF_8);
  return digest
    .slice(0, 8)
    .map((b) => ('0' + (b & 0xff).toString(16)).slice(-2))
    .join('');
}

/** Alert rows: { row, item or null, problems [], blank, state }. */
function readAlerts(ss) {
  const table = readTable(ss.getSheetByName(ALERTS_SHEET), ALERT_COLUMNS);
  const timeZone = ss.getSpreadsheetTimeZone();
  const today = Utilities.formatDate(new Date(), TZ_SITE, 'yyyy-MM-dd');
  return table.rows.map((r) => {
    const result = { row: r.row, item: null, problems: [], blank: false, hidden: r.get('hidden') === true, state: '' };
    if (isBlank([r.get('text'), r.get('url'), r.get('start'), r.get('end')])) {
      result.blank = true;
      return result;
    }
    if (result.hidden) return result;

    const message = text(r.get('text')).slice(0, MAX_TEXT);
    const levelText = text(r.get('level'));
    const level = LEVELS[levelText] || 'info';
    const url = text(r.get('url'));
    const start = text(r.get('start')) ? toIsoDate(r.get('start'), timeZone) : '';
    const end = text(r.get('end')) ? toIsoDate(r.get('end'), timeZone) : '';
    // Missing text or unreadable dates keep the notice off the site; a bad level or link only warns.
    const blocking = [];
    if (!message) blocking.push('ยังไม่มีข้อความ');
    if (text(r.get('start')) && !start) blocking.push('วันเริ่มแสดงไม่ถูกต้อง');
    if (text(r.get('end')) && !end) blocking.push('วันหยุดแสดงไม่ถูกต้อง');
    if (start && end && end < start) blocking.push('วันหยุดแสดงอยู่ก่อนวันเริ่มแสดง');
    result.problems = blocking.slice();
    if (levelText && !LEVELS[levelText]) result.problems.push('ระดับไม่ถูกต้อง (ใช้เป็น "แจ้งเพื่อทราบ")');
    if (url && !/^https:\/\/\S+$/i.test(url)) result.problems.push('ลิงก์ไม่ได้ขึ้นต้นด้วย https:// จึงไม่แสดงลิงก์');
    if (!end) result.problems.push('ยังไม่ได้ใส่วันหยุดแสดง แถบจะแสดงจนกว่าจะติ๊กซ่อน');

    if (blocking.length === 0) {
      result.state = end && end < today ? 'หมดเวลาแสดงแล้ว' : start && start > today ? 'รอแสดงวันที่ ' + start : 'กำลังแสดงบนเว็บ';
      result.item = {
        id: alertId([level, message, start, end]),
        level: level,
        text: message,
        url: /^https:\/\/\S+$/i.test(url) ? url : '',
        start: start,
        end: end,
      };
    }
    return result;
  });
}

/** Category key from the cell; tolerates other dashes and spaces in "รางวัล–ผลงาน". */
function newsCategory(value) {
  return NEWS_CATEGORIES[text(value).replace(/\s*[-–—]\s*/g, '–')] || '';
}

/**
 * News rows: { row, item or null, problems [], blank }. coverErrors: row → why saving its Facebook
 * image failed (from saveFacebookCovers), for the status column.
 */
function readNews(ss, fresh, coverErrors) {
  const table = readTable(ss.getSheetByName(NEWS_SHEET), NEWS_COLUMNS);
  const timeZone = ss.getSpreadsheetTimeZone();
  const seen = {};
  return table.rows.map((r) => {
    const result = { row: r.row, item: null, problems: [], blank: false, hidden: r.get('hidden') === true };
    if (isBlank([r.get('title'), r.get('date'), r.get('url'), r.get('summary'), r.get('cover')])) {
      result.blank = true;
      return result;
    }
    if (result.hidden) return result;

    const title = text(r.get('title')).slice(0, MAX_TEXT);
    const date = toIsoDate(r.get('date'), timeZone);
    const category = newsCategory(r.get('category'));
    const url = text(r.get('url'));
    // Missing title, date or category keeps the news off the site; a bad link or cover only warns.
    const blocking = [];
    if (!title) blocking.push('ยังไม่มีหัวข้อข่าว');
    if (!date) blocking.push(text(r.get('date')) ? 'วันที่ไม่ถูกต้อง' : 'ยังไม่ได้ใส่วันที่');
    if (!category) blocking.push(text(r.get('category')) ? 'ประเภทไม่ถูกต้อง' : 'ยังไม่ได้เลือกประเภท');
    result.problems = blocking.slice();

    let link = '';
    if (!url) result.problems.push('ยังไม่มีลิงก์โพสต์ Facebook (การ์ดข่าวจะไม่มีลิงก์อ่านต่อ)');
    else if (!FACEBOOK_HOST.test(url)) result.problems.push('ลิงก์ไม่ใช่โพสต์ Facebook (ขึ้นต้นด้วย https://www.facebook.com/) จึงไม่แสดงลิงก์');
    else link = url;
    if (link && seen[link]) result.problems.push('ลิงก์โพสต์ซ้ำกับแถว ' + seen[link]);
    else if (link) seen[link] = r.row;

    let cover = '';
    const coverCell = text(r.get('cover'));
    if (FACEBOOK_IMAGE.test(coverCell)) {
      result.problems.push(
        (coverErrors && coverErrors[r.row]) || 'รูปปกจาก Facebook ยังไม่ได้บันทึกลง Drive (กดเมนู ตรวจสอบประกาศ)',
        'จะแสดงกรอบสีแทนรูปปก',
      );
    } else if (FACEBOOK_HOST.test(coverCell)) {
      result.problems.push('รูปปกเป็นลิงก์โพสต์ ไม่ใช่ลิงก์รูป: คลิกขวาที่รูปใน Facebook → คัดลอกที่อยู่รูปภาพ', 'จะแสดงกรอบสีแทนรูปปก');
    } else if (coverCell) {
      const id = driveIds(coverCell)[0];
      const info = id ? fileInfo(id, fresh) : null;
      if (!id) result.problems.push(/\/folders\//.test(coverCell) ? 'รูปปกเป็นลิงก์โฟลเดอร์ ต้องใช้ลิงก์ไฟล์รูป' : 'ไม่พบลิงก์รูปปกใน Google Drive');
      else if (!info.found) result.problems.push('รูปปกเปิดไม่ได้หรือถูกลบ');
      else if (info.kind !== 'image') result.problems.push('รูปปกต้องเป็นไฟล์รูป (JPG หรือ PNG)');
      else if (!info.shared) result.problems.push('รูปปกยังไม่ได้แชร์แบบ "ทุกคนที่มีลิงก์"');
      else cover = id;
      if (id && !cover) result.problems.push('จะแสดงกรอบสีแทนรูปปก');
    }

    if (blocking.length === 0) {
      result.item = {
        id: alertId([date, title, link]),
        title: title,
        date: date,
        category: category,
        summary: text(r.get('summary')).slice(0, MAX_SUMMARY),
        url: link,
        cover: cover,
      };
    }
    return result;
  });
}

// ---------------------------------------------------------------------------
// News covers from Facebook
// ---------------------------------------------------------------------------

/**
 * Saves every Facebook image address in the news cover column to the cover folder and replaces the
 * cell with the Drive link. Returns { saved, errors: row → message }.
 */
function saveFacebookCovers(ss) {
  const result = { saved: 0, errors: {} };
  const sheet = ss.getSheetByName(NEWS_SHEET);
  const table = readTable(sheet, NEWS_COLUMNS);
  if (!sheet || table.index.cover < 0) return result;
  const pending = table.rows.filter((r) => FACEBOOK_IMAGE.test(text(r.get('cover'))));
  if (pending.length === 0) return result;

  // An edit and the menu check can run together: one saves, the other finds nothing left to do.
  const lock = LockService.getDocumentLock();
  if (!lock.tryLock(30000)) return result;
  try {
    const timeZone = ss.getSpreadsheetTimeZone();
    let folder = null;
    pending.forEach((r) => {
      const cell = sheet.getRange(r.row, table.index.cover + 1);
      const url = text(cell.getValue());
      if (!FACEBOOK_IMAGE.test(url)) return; // already saved by the other run
      try {
        const blob = downloadImage(url);
        const date = toIsoDate(r.get('date'), timeZone) || Utilities.formatDate(new Date(), TZ_SITE, 'yyyy-MM-dd');
        const title = text(r.get('title')).replace(/[\\/:*?"<>|\s]+/g, ' ').trim().slice(0, 60);
        blob.setName('ปกข่าว ' + date + (title ? ' ' + title : '') + imageExtension(blob.getContentType()));
        folder = folder || coverFolder();
        const file = folder.createFile(blob);
        try {
          file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        } catch (e) {
          // The folder is already shared "anyone with the link"; the check reports a file that is not.
        }
        cell.setValue(file.getUrl());
        result.saved++;
      } catch (e) {
        const message = String((e && e.message) || e);
        // Our own messages are already in Thai; anything else (network, Drive) is shown as Google
        // wrote it, so the cause can be found from the status column.
        if (message.indexOf('บันทึกรูป') !== 0) console.error('Cover row ' + r.row + ': ' + message);
        result.errors[r.row] = message.indexOf('บันทึกรูป') === 0
          ? message
          : /permission/i.test(message)
            ? 'บันทึกรูปไม่ได้: ยังไม่ได้อนุญาตสิทธิ์ครบ กดเมนู เว็บไซต์โรงเรียน → เปิดการเก็บรูปปกจาก Facebook อัตโนมัติ แล้วติ๊ก "เลือกทั้งหมด" ในหน้าขออนุญาต'
            : 'บันทึกรูปจาก Facebook ไม่สำเร็จ (' + message.replace(/\s+/g, ' ').slice(0, 160) + ')';
      }
    });
  } finally {
    lock.releaseLock();
  }
  if (result.saved) CacheService.getScriptCache().remove(FEED_CACHE_KEY);
  return result;
}

/** The image at a Facebook CDN address; throws a Thai message for the status column. */
function downloadImage(url) {
  const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true, followRedirects: true });
  const code = response.getResponseCode();
  if (code !== 200) {
    throw new Error('บันทึกรูปจาก Facebook ไม่ได้ (ลิงก์รูปอาจหมดอายุ): คัดลอกที่อยู่รูปภาพใหม่อีกครั้ง');
  }
  const blob = response.getBlob();
  const type = String(blob.getContentType() || '').toLowerCase();
  if (!/^image\/(jpeg|png|webp|gif)$/.test(type)) {
    throw new Error('บันทึกรูปไม่ได้: ลิงก์นี้ไม่ใช่ไฟล์รูป (คลิกขวาที่รูป → คัดลอกที่อยู่รูปภาพ)');
  }
  if (blob.getBytes().length > MAX_COVER_BYTES) throw new Error('บันทึกรูปไม่ได้: ไฟล์รูปใหญ่เกิน 15 MB');
  return blob;
}

function imageExtension(type) {
  return { 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' }[String(type).toLowerCase()] || '.jpg';
}

/** The "รูปปกข่าว" folder (created in My Drive if it is missing). */
function coverFolder() {
  const folders = DriveApp.getFoldersByName(COVER_FOLDER_NAME);
  while (folders.hasNext()) {
    const folder = folders.next();
    if (!folder.isTrashed()) return folder;
  }
  return DriveApp.createFolder(COVER_FOLDER_NAME);
}

/** Installable on-edit trigger (runs as the owner who turned it on): saves a pasted image right away. */
function saveCoversOnEdit(e) {
  if (!e || !e.range || e.range.getSheet().getName() !== NEWS_SHEET) return;
  saveFacebookCovers(e.source || SpreadsheetApp.getActiveSpreadsheet());
}

/**
 * Google's consent screen lets people untick single permissions (e.g. "connect to an external
 * service"). From a menu, this shows the consent screen again for any permission still missing and
 * stops; the person then runs the menu item again.
 */
function requireAllPermissions() {
  if (typeof ScriptApp !== 'undefined' && typeof ScriptApp.requireAllScopes === 'function') {
    ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);
  }
}

/** Menu: turns on saving covers right after each edit. Safe to run again. */
function installCoverTrigger() {
  requireAllPermissions();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const exists = ScriptApp.getProjectTriggers().some((t) => t.getHandlerFunction() === COVER_TRIGGER);
  if (!exists) ScriptApp.newTrigger(COVER_TRIGGER).forSpreadsheet(ss).onEdit().create();
  const saved = saveFacebookCovers(ss).saved;
  ss.toast(
    (exists ? 'เปิดไว้แล้ว' : 'เปิดแล้ว') + ': วางลิงก์รูปจาก Facebook ในช่อง "' + NEWS_COLUMNS.cover + '" ระบบจะบันทึกรูปลงโฟลเดอร์ "' +
      COVER_FOLDER_NAME + '" ให้เอง' + (saved ? ' (บันทึกรูปที่ค้างอยู่ ' + saved + ' รูป)' : ''),
    'รูปปกข่าว',
    10,
  );
}

// ---------------------------------------------------------------------------
// Menu actions
// ---------------------------------------------------------------------------

/** Writes a status for every row, re-reading file sharing, and clears the cached feed. */
function checkSheets() {
  requireAllPermissions();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let problems = 0;
  const write = (sheetName, results, okText) => {
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) return;
    const column = statusColumn(sheet);
    results.forEach((r) => {
      const cell = sheet.getRange(r.row, column);
      if (r.blank) return cell.clearContent().setBackground(null);
      if (r.hidden) return cell.setValue('ซ่อนอยู่ (ไม่แสดงบนเว็บ)').setBackground('#eeeeee');
      const message = (r.item ? [okText(r)] : ['ไม่แสดงบนเว็บ']).concat(r.problems).join(' · ');
      if (r.problems.length) problems++;
      cell.setValue(message).setBackground(r.item ? (r.problems.length ? '#fff4cc' : '#d9f2dd') : '#fde2e1');
    });
  };
  write(DOCS_SHEET, readDocuments(ss, true), () => 'แสดงบนเว็บ');
  write(ALERTS_SHEET, readAlerts(ss), (r) => r.state);
  const covers = saveFacebookCovers(ss);
  write(NEWS_SHEET, readNews(ss, true, covers.errors), () => 'แสดงบนเว็บ');
  CacheService.getScriptCache().remove(FEED_CACHE_KEY);
  // With a non-Thai locale (e.g. United States) 9/12/2569 is read as 12 September: warn first.
  const localeWarning = isThaiLocale(ss) ? '' : 'Sheet ไม่ได้ตั้งภูมิภาคเป็นประเทศไทย วัน/เดือนอาจสลับกัน: ไฟล์ → การตั้งค่า → ภาษาและภูมิภาค → ไทย · ';
  ss.toast(localeWarning + (problems ? 'พบ ' + problems + ' แถวที่ต้องแก้ ดูคอลัมน์ "' + STATUS_HEADER + '"' : 'ทุกแถวเรียบร้อย'), 'ตรวจสอบประกาศ', 12);
}

function isThaiLocale(ss) {
  return /^th/.test(ss.getSpreadsheetLocale());
}

function statusColumn(sheet) {
  const header = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0].map((h) => String(h).trim());
  const found = header.indexOf(STATUS_HEADER);
  if (found >= 0) return found + 1;
  const column = header.filter((h) => h !== '').length + 1;
  sheet.getRange(1, column).setValue(STATUS_HEADER).setFontWeight('bold').setBackground('#f3e8ef');
  sheet.setColumnWidth(column, 320);
  return column;
}

/** Creates the three tabs with headers, checkboxes, date checks and the level list. Safe to run again. */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  // Thai locale: dates are typed day/month/year. Bangkok time zone: "today" for start/end dates.
  if (!isThaiLocale(ss)) ss.setSpreadsheetLocale('th_TH');
  ss.setSpreadsheetTimeZone(TZ_SITE);
  const rows = 500;
  const make = (name, headers, widths, notes) => {
    const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setBackground('#f3e8ef').setWrap(true);
    sheet.setFrozenRows(1);
    widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));
    notes.forEach((note, i) => note && sheet.getRange(1, i + 1).setNote(note));
    return sheet;
  };
  const dateRule = SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false)
    .setHelpText('ใส่วันที่ เช่น 9/12/2569 หรือ 9/12/2026').build();

  const docs = make(
    DOCS_SHEET,
    [DOC_COLUMNS.title, DOC_COLUMNS.date, DOC_COLUMNS.files, DOC_COLUMNS.category, DOC_COLUMNS.pinned, DOC_COLUMNS.hidden, STATUS_HEADER],
    [420, 120, 360, 160, 110, 70, 320],
    [
      'พิมพ์ชื่อเรื่องให้ตรงกับที่พิมพ์ในเอกสารทุกตัวอักษร',
      'วันที่ที่ระบุในประกาศ',
      'ลิงก์ไฟล์ใน Google Drive: PDF 1 ไฟล์ หรือรูปหลายหน้า (วางทีละลิงก์ คั่นด้วยการขึ้นบรรทัดใหม่ เรียงตามหน้า)',
      'ไม่บังคับ เช่น จัดซื้อจัดจ้าง',
      'ติ๊กเพื่อแสดงเป็นประกาศหลักในหน้าแรก (ถ้าติ๊กหลายแถว จะใช้ฉบับที่ใหม่ที่สุด)',
      'ติ๊กเพื่อซ่อนจากเว็บ',
      'ระบบเขียนให้เมื่อกดเมนู เว็บไซต์โรงเรียน → ตรวจสอบประกาศ',
    ],
  );
  docs.getRange(2, 2, rows).setDataValidation(dateRule);
  docs.getRange(2, 3, rows).setWrap(true);
  docs.getRange(2, 5, rows, 2).insertCheckboxes();

  const alerts = make(
    ALERTS_SHEET,
    [ALERT_COLUMNS.text, ALERT_COLUMNS.level, ALERT_COLUMNS.url, ALERT_COLUMNS.start, ALERT_COLUMNS.end, ALERT_COLUMNS.hidden, STATUS_HEADER],
    [420, 130, 260, 120, 120, 70, 320],
    [
      'ข้อความสั้นๆ 1–2 บรรทัด',
      'ด่วน = แถบสีชมพู ปิดไม่ได้ · แจ้งเพื่อทราบ = แถบสีฟ้า ผู้ชมกดปิดได้',
      'ไม่บังคับ ต้องขึ้นต้นด้วย https://',
      'เว้นว่าง = แสดงทันที',
      'ควรใส่ทุกครั้ง แถบจะหายเองหลังวันนี้',
      'ติ๊กเพื่อซ่อนจากเว็บทันที',
      'ระบบเขียนให้เมื่อกดเมนู เว็บไซต์โรงเรียน → ตรวจสอบประกาศ',
    ],
  );
  alerts.getRange(2, 2, rows).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(Object.keys(LEVELS), true).setAllowInvalid(false).build(),
  );
  alerts.getRange(2, 4, rows, 2).setDataValidation(dateRule);
  alerts.getRange(2, 6, rows).insertCheckboxes();

  const news = make(
    NEWS_SHEET,
    [NEWS_COLUMNS.title, NEWS_COLUMNS.date, NEWS_COLUMNS.category, NEWS_COLUMNS.url, NEWS_COLUMNS.summary, NEWS_COLUMNS.cover, NEWS_COLUMNS.hidden, STATUS_HEADER],
    [360, 120, 130, 300, 320, 260, 70, 320],
    [
      'หัวข้อสั้นๆ 1 บรรทัด เช่น กิจกรรมวันเด็ก ประจำปี 2570',
      'วันที่ของกิจกรรมหรือวันที่โพสต์',
      'เลือกจากรายการ: กิจกรรม / ประกาศ / รางวัล–ผลงาน',
      'คัดลอกลิงก์ของโพสต์บนเพจ Facebook โรงเรียน (กด ... ที่โพสต์ → คัดลอกลิงก์)',
      'ไม่บังคับ 1–2 ประโยค',
      'ไม่บังคับ: คลิกขวาที่รูปในโพสต์ Facebook → คัดลอกที่อยู่รูปภาพ แล้ววางที่นี่ (ระบบบันทึกรูปลงโฟลเดอร์ "รูปปกข่าว" ให้) หรือวางลิงก์ไฟล์รูปใน Drive · ไม่มีรูป = แสดงกรอบสีพร้อมโลโก้',
      'ติ๊กเพื่อซ่อนจากเว็บ',
      'ระบบเขียนให้เมื่อกดเมนู เว็บไซต์โรงเรียน → ตรวจสอบประกาศ',
    ],
  );
  news.getRange(2, 2, rows).setDataValidation(dateRule);
  news.getRange(2, 3, rows).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(Object.keys(NEWS_CATEGORIES), true).setAllowInvalid(false).build(),
  );
  news.getRange(2, 5, rows).setWrap(true);
  news.getRange(2, 7, rows).insertCheckboxes();

  ss.toast('สร้างแท็บ "' + DOCS_SHEET + '", "' + ALERTS_SHEET + '" และ "' + NEWS_SHEET + '" เรียบร้อย', 'ตั้งค่าตาราง', 8);
}
