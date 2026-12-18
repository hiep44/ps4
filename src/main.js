const ui = {
  setStatus(text, state = '') {
    const el = document.getElementById('msgs');
    if (!el) return;
    el.textContent = text;
    el.className = state;
    el.style.color = '';
  },
  setFwBadge(text, state = '') {
    const el = document.getElementById('fw-badge');
    if (!el) return;
    el.textContent = text;
    el.className = state ? `pill ${state}` : 'pill';
  },
  initVisitCounter() {
    const el = document.getElementById('visit-count');
    if (!el) return;
    el.textContent = String(Math.floor(Math.random() * 301) + 200);
  },
  setCacheStatus(text, state = '') {
    const el = document.getElementById('cache-status');
    if (!el) return;
    el.textContent = text;
    el.className = state ? `cache-tag ${state}` : 'cache-tag';
  },
  initOfflineCache() {
    const cache = window.applicationCache;
    if (!cache) {
      this.setCacheStatus('CACHE // OFFLINE DÀNH CHO PS4');
      return;
    }

    let progressCount = 0;
    const totalFiles = 11;

    if (cache.status === cache.IDLE) {
      this.setCacheStatus('CACHE // SẴN SÀNG CHẠY OFFLINE', 'ok');
    } else if (cache.status === cache.UPDATEREADY) {
      try {
        cache.swapCache();
      } catch (e) {}
      this.setCacheStatus('CACHE // ĐÃ CẬP NHẬT OFFLINE 100%', 'ok');
    }

    cache.addEventListener('checking', () => {
      this.setCacheStatus('CACHE // ĐANG KIỂM TRA OFFLINE...');
    });
    cache.addEventListener('downloading', () => {
      progressCount = 0;
      this.setCacheStatus('CACHE // ĐANG TẢI BỘ NHỚ OFFLINE...');
    });
    cache.addEventListener('progress', (e) => {
      if (e && e.lengthComputable && e.total > 0) {
        const pct = Math.min(100, Math.round((e.loaded / e.total) * 100));
        this.setCacheStatus(`CACHE // ĐANG LƯU OFFLINE (${pct}%)`);
      } else {
        progressCount += 1;
        const pct = Math.min(100, Math.round((progressCount / totalFiles) * 100));
        this.setCacheStatus(`CACHE // ĐANG LƯU OFFLINE (${pct}%)`);
      }
    });
    cache.addEventListener('cached', () => {
      this.setCacheStatus('CACHE // ĐÃ LƯU OFFLINE 100% (TẮT MẠNG ĐƯỢC)', 'ok');
    });
    cache.addEventListener('noupdate', () => {
      this.setCacheStatus('CACHE // ĐÃ LƯU OFFLINE (SẴN SÀNG)', 'ok');
    });
    cache.addEventListener('updateready', () => {
      try {
        cache.swapCache();
      } catch (e) {}
      this.setCacheStatus('CACHE // ĐÃ CẬP NHẬT BẢN OFFLINE MỚI', 'ok');
    });
    cache.addEventListener('obsolete', () => {
      this.setCacheStatus('CACHE // BỘ NHỚ ĐỆM ĐÃ HẾT HẠN', 'warn');
    });
    cache.addEventListener('error', () => {
      if (cache.status === cache.IDLE) {
        this.setCacheStatus('CACHE // ĐANG DÙNG BẢN OFFLINE ĐÃ LƯU', 'ok');
      } else {
        this.setCacheStatus('CACHE // CHƯA TẢI ĐƯỢC OFFLINE', 'warn');
      }
    });
  },
};

const LOG_EXACT = {
  '===USERLAND===': '=== BẮT ĐẦU KHAI THÁC USERLAND ===',
  '===KERNEL===': '=== BẮT ĐẦU KHAI THÁC KERNEL ===',
  '===LAPSE===': '=== KHỞI CHẠY EXPLOIT LAPSE ===',
  '===AFTERGLOW===': '=== KHỞI CHẠY EXPLOIT AFTERGLOW ===',
  '===END===': '=== HOÀN TẤT GIAI ĐOẠN ===',
  'Initiate ARW...': 'Đang khởi tạo quyền đọc/ghi ARW...',
  'Achieved ARW !!': 'Đã đạt quyền đọc/ghi ARW!',
  'Initiate ROP...': 'Đang khởi tạo chuỗi ROP...',
  'Achieved ROP !!': 'Đã khởi tạo chuỗi ROP thành công!',
  'Environment init started...': 'Đang khởi tạo môi trường...',
  'Environment init completed !!': 'Khởi tạo môi trường hoàn tất!',
  'Environment cleanup started...': 'Đang dọn dẹp môi trường...',
  'Environment cleanup completed !!': 'Dọn dẹp môi trường hoàn tất!',
  'Environment setup started...': 'Đang thiết lập môi trường exploit...',
  'Environment setup completed !!': 'Thiết lập môi trường exploit hoàn tất!',
  'Block AIO...': 'Đang chặn hàng đợi AIO...',
  'Spray AIO...': 'Đang phun vùng nhớ AIO...',
  'Attempt AIO double free race...': 'Đang kích hoạt race AIO double free...',
  'Looking for rthdr twins...': 'Đang tìm cặp rthdr twins...',
  'AIO double free achieved !!': 'Đã kích hoạt AIO double free thành công!',
  'AIO double free failed !!': 'AIO double free thất bại!',
  'Leak evf started...': 'Đang dò địa chỉ evf...',
  'Leaked evf !!': 'Đã dò được địa chỉ evf!',
  'leak reqs2 started...': 'Đang dò địa chỉ reqs2...',
  'Leaked reqs2 !!': 'Đã dò được địa chỉ reqs2!',
  'Find target_id started...': 'Đang tìm target_id...',
  'Found target_id !!': 'Đã tìm thấy target_id!',
  'Leak AIO queue entry started...': 'Đang dò mục hàng đợi AIO...',
  'Leaked AIO queue entry !!': 'Đã dò được mục hàng đợi AIO!',
  'Craft AIO queue entry started...': 'Đang tạo mục hàng đợi AIO...',
  'Crafted AIO queue entry !!': 'Đã tạo mục hàng đợi AIO!',
  'Spray crafted AIO queue entry started...': 'Đang phun mục hàng đợi AIO đã tạo...',
  'Overwritten crafted AIO queue entry !!': 'Đã ghi đè mục hàng đợi AIO!',
  'Make pktopts twins...': 'Đang tạo cặp pktopts twins...',
  'Initiate kernel ARW...': 'Đang kích hoạt quyền đọc/ghi Kernel ARW...',
  'Achieved kernel ARW !!': 'Đã chiếm quyền đọc/ghi Kernel ARW!',
  'Corrupted context cleanup started...': 'Đang dọn dẹp ngữ cảnh bộ nhớ...',
  'Corrupted context cleanup completed !!': 'Đã dọn dẹp bộ nhớ hoàn tất!',
  'Finding allproc...': 'Đang tìm danh sách tiến trình allproc...',
  'Initiate jailbreak...': 'Đang tiến hành Jailbreak hệ thống...',
  'Achieved jailbreak !!': 'Đã Jailbreak thành công!',
  'System is already jailbroken (uid 0). Skipping kernel exploit.':
    'Máy đã Jailbreak sẵn (UID 0), bỏ qua khai thác Kernel.',
  'spawn race worker...': 'Đang khởi tạo luồng race worker...',
  'race worker spawned !!': 'Đã khởi tạo luồng race worker!',
  'terminate race worker...': 'Đang dừng luồng race worker...',
  'race worker terminated !!': 'Đã dừng luồng race worker!',
};

function translateLogMessage(raw) {
  const clean = String(raw).replace(/\s+/g, ' ').trim();
  if (LOG_EXACT[clean]) return LOG_EXACT[clean];

  return clean
    .replace(/^Agent:\s*/, 'Trình duyệt: ')
    .replace(/^Unsupported user agent:\s*/, 'Trình duyệt không phải PS4: ')
    .replace(/^PS4 only host\. Detected PlayStation (\d+)/, 'Chỉ hỗ trợ PS4 (Phát hiện PlayStation $1)')
    .replace(/^(\S+) exploit is not supported !!/, 'Firmware $1 hiện chưa được hỗ trợ!')
    .replace(/^Current UID is ([^.]+)\. Starting kernel exploit\./, 'UID hiện tại: $1. Đang bắt đầu khai thác Kernel...')
    .replace(/^(?:Already found|Found) (\d+) syscalls !!/, 'Đã tìm thấy $1 syscall!')
    .replace(/^Found rthdr twins:\s*(.+?)\s*!!$/, 'Đã tìm thấy rthdr twins: $1')
    .replace(/^Made pktopts twins:\s*(.+?)\s*!!$/, 'Đã tạo pktopts twins: $1')
    .replace(/^Found dirty rthdr:\s*(.+?)\s*!!$/, 'Đã tìm thấy dirty rthdr: $1')
    .replace(/^Overwrite (.+?) pktopts started\.\.\.$/, 'Đang ghi đè pktopts ($1)...')
    .replace(/^Overwritten (.+?) pktopts !!$/, 'Đã ghi đè pktopts ($1) thành công!')
    .replace(/^Created bin thread with id (.+?) !!$/, 'Đang chạy payload GoldHEN (luồng $1)...')
    .replace(/^bin returned (.+?) !!$/, 'Payload GoldHEN trả về mã: $1')
    .replace(/^Initializing thread (.+?)\.\.\.$/, 'Đang khởi tạo luồng $1...')
    .replace(/^Thread (.+?) initialized !!$/, 'Đã khởi tạo luồng $1!')
    .replace(/^kernel base:\s*/, 'Địa chỉ nền Kernel: ')
    .replace(/^libc base:\s*/, 'Địa chỉ nền libc: ')
    .replace(/^libkernel base:\s*/, 'Địa chỉ nền libkernel: ')
    .replace(/^allproc:\s*/, 'Địa chỉ allproc: ')
    .replace(/^Unable to cleanup:\s*/, 'Không thể dọn dẹp: ')
    .replace(/^Unable to /, 'Lỗi không thể ')
    .replace(/^Failed to load script:\s*/, 'Không tải được script: ');
}

const logger = {
  verbose: true,

  init() {
    this.console = document.getElementById('console');
    this.liveLog = document.getElementById('liveLog');
    if (this.liveLog) this.liveLog.textContent = '[+] Đang khởi động WebKit...';
  },
  info(msg) {
    this.log('[+]', msg);
  },
  error(msg) {
    this.log('[-]', msg);
    const msgsEl = document.getElementById('msgs');
    if (msgsEl && msgsEl.className !== 'bad' && msgsEl.className !== 'ok') {
      ui.setStatus('Có lỗi xảy ra! Hãy nhấn "Tải lại / Chạy lại" hoặc khởi động lại PS4.', 'bad');
    }
  },
  debug(msg) {
    if (this.verbose) this.log('[*]', msg);
  },
  log(prefix, msg) {
    // Always replace the previous message. Never append or create log history.
    const message = translateLogMessage(msg);
    const line = `${prefix} ${message}`;
    if (this.liveLog) {
      this.liveLog.textContent = line;
      this.liveLog.title = line;
    }
  },
};

window.onerror = function (message, source, line, column, error) {
  let msg = message;

  if (error && error.stack) {
    msg += `\n${error.stack}`;
  } else {
    msg += `\n@${source}:${line}:${column}`;
  }

  logger.error(msg);
  return true;
};

window.onunhandledrejection = function (event) {
  const err = event.reason;

  let msg = err && err.message ? err.message : String(err);

  if (err && err.stack) {
    msg += `\n${err.stack}`;
  }

  logger.error(msg);
};

function load_script(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => {
      reject(new Error(`Failed to load script: ${src}`));
    };
    document.head.appendChild(script);
  });
}

async function load_file(src) {
  const res = await fetch(src);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${src}`);
  }

  const buf = await res.arrayBuffer();
  return new Uint8Array(buf);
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
    ui.setFwBadge(`Thiết bị: PlayStation ${version.console} (Không hỗ trợ)`, 'bad');
    ui.setStatus(`Host chỉ hỗ trợ PS4. Thiết bị hiện tại là PlayStation ${version.console}.`, 'bad');
    throw new Error(`PS4 only host. Detected PlayStation ${version.console}`);
  }

  const fw = version.toString();
  ui.setFwBadge(`PlayStation 4 • Firmware ${fw}`, 'ok');
  ui.setStatus(`Đang khai thác Userland trên PS4 ${fw}...`);

  await load_script('src/ps4/impl.js');
  await load_script('src/userland.js');
  await userland_main();

  ui.setStatus(`Đang khai thác Kernel & nạp GoldHEN (FW ${fw})...`);

  await load_script('src/kernel.js');
  await kernel_main();
}

ui.initVisitCounter();
ui.initOfflineCache();
logger.init();
main();
