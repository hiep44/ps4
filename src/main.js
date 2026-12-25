const ui = {
  msgs: null,
  fwBadge: null,
  init() {
    this.msgs = document.getElementById('msgs');
    this.fwBadge = document.getElementById('fw-badge');
    const visit = document.getElementById('visit-count');
    if (visit) visit.textContent = String((Math.random() * 301 | 0) + 200);
  },
  setStatus(text, state = '') {
    const el = this.msgs;
    if (!el) return;
    if (el.textContent !== text) el.textContent = text;
    if (el.className !== state) el.className = state;
  },
  setFwBadge(text, state = '') {
    const el = this.fwBadge;
    if (!el) return;
    if (el.textContent !== text) el.textContent = text;
    const cls = state ? 'pill ' + state : 'pill';
    if (el.className !== cls) el.className = cls;
  },
};

const LOG_MAP = {
  '===USERLAND===': 'Bắt đầu Userland...',
  '===KERNEL===': 'Bắt đầu Kernel...',
  'Achieved ARW !!': 'Đã đạt quyền đọc/ghi ARW!',
  'Achieved ROP !!': 'Đã khởi tạo ROP!',
  'Achieved kernel ARW !!': 'Đã đạt quyền Kernel ARW!',
  'Achieved jailbreak !!': 'Đã Jailbreak thành công!',
  'AIO double free achieved !!': 'AIO double free thành công!',
  'AIO double free failed !!': 'AIO double free thất bại!',
  'System is already jailbroken (uid 0). Skipping kernel exploit.': 'Máy đã Jailbreak sẵn (UID 0).',
};

const logger = {
  verbose: false,
  liveLog: null,
  last: '',
  init() {
    this.liveLog = document.getElementById('liveLog');
    if (this.liveLog) this.liveLog.textContent = '[+] Đang khởi động WebKit...';
  },
  info(msg) {
    this.log('[+]', msg);
  },
  error(msg) {
    this.log('[-]', msg);
    const el = ui.msgs;
    if (el && el.className !== 'bad' && el.className !== 'ok') {
      ui.setStatus('Có lỗi xảy ra! Hãy nhấn "Tải lại / Chạy lại" hoặc khởi động lại PS4.', 'bad');
    }
  },
  debug(msg) {
    if (this.verbose) this.log('[*]', msg);
  },
  log(prefix, msg) {
    const el = this.liveLog;
    if (!el) return;
    const raw = String(msg);
    const text = LOG_MAP[raw] || raw;
    const line = prefix + ' ' + text;
    if (this.last !== line) {
      this.last = line;
      el.textContent = line;
    }
  },
};

window.onerror = function (message, source, line, column) {
  logger.error(String(message) + ' @' + source + ':' + line + ':' + column);
  return true;
};

window.onunhandledrejection = function (event) {
  const err = event && event.reason;
  logger.error(err && err.message ? err.message : String(err));
};

function load_script(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => {
      script.onload = script.onerror = null;
      resolve();
    };
    script.onerror = () => {
      script.onload = script.onerror = null;
      reject(new Error('Failed to load script: ' + src));
    };
    document.head.appendChild(script);
  });
}

async function load_file(src) {
  const res = await fetch(src);
  if (!res.ok) throw new Error('HTTP ' + res.status + ': ' + src);
  return new Uint8Array(await res.arrayBuffer());
}

async function main() {
  await load_script('src/misc.js');

  try {
    version.init();
  } catch (err) {
    ui.setFwBadge('Thiết bị: Không phải PlayStation 4', 'bad');
    ui.setStatus('Hãy mở trang này trên trình duyệt của máy PS4 (FW 9.00 – 14.02).', 'bad');
    throw err;
  }

  if (version.console !== 4) {
    ui.setFwBadge('Thiết bị: PlayStation ' + version.console + ' (Không hỗ trợ)', 'bad');
    ui.setStatus('Host chỉ hỗ trợ PS4. Thiết bị hiện tại là PlayStation ' + version.console + '.', 'bad');
    throw new Error('PS4 only host. Detected PlayStation ' + version.console);
  }

  const fw = version.toString();
  ui.setFwBadge('PlayStation 4 • Firmware ' + fw, 'ok');
  ui.setStatus('Đang khởi chạy Userland trên PS4 ' + fw + '...');

  await load_script('src/ps4/impl.js');
  await load_script('src/userland.js');
  await userland_main();

  ui.setStatus('Đang khởi chạy Kernel & nạp GoldHEN (FW ' + fw + ')...');

  await load_script('src/kernel.js');
  await kernel_main();
}

ui.init();
logger.init();
main();
