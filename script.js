/* =====================================================================
 *  CẤU HÌNH DỄ TÙY CHỈNH
 *  Chỉnh sửa các mục bên dưới để cá nhân hóa toàn bộ 7 tiết mục.
 * ===================================================================== */
const CONFIG = {
  year: 2027,
  // Tên người nhận (ví dụ: 'chị Lan', hoặc giữ 'chị')
  recipientName: 'chị',
  // Tên người gửi ở cuối thư (có thể đổi thành tên của em, ví dụ: 'Em Minh')
  senderName: 'Em',
  letterDate: 'Đầu Xuân, 01.01.2027',
  letterSalutation: 'Gửi {name},',
  letterClosing: 'Chúc chị năm mới 2027 thật nhiều niềm vui,',

  // Gợi ý điều ước ở Tiết mục 3 (Thả đèn trời)
  wishChips: [
    'Một năm thật bình an',
    'Mọi dự định đều suôn sẻ',
    'Luôn vui vẻ & khỏe mạnh',
    'Nhiều chuyến đi đáng nhớ'
  ],

  // 12 Quẻ Đại Cát ở Tiết mục 4 (Gieo quẻ đầu xuân — không lặp lại cho tới khi gieo hết 12 quẻ)
  fortunes: [
    {
      badge: 'Thượng Thượng Cát · Quẻ số 01',
      name: 'Mai Vàng Đón Nắng',
      verse: 'Xuân sang rạng rỡ sắc mai vàng,\nMọi việc hanh thông, dạ nhẹ nhàng.\nChuyện cũ buông đi theo gió mới,\nĐường xa rộng mở đón thênh thang.',
      advice: 'Lời chúc năm mới: Em chúc chị 2027 là năm thuận lợi để bắt đầu những kế hoạch chị đã ấp ủ từ lâu.'
    },
    {
      badge: 'Đại Cát · Quẻ số 02',
      name: 'Bình An Trọn Năm',
      verse: 'Gió xuân khẽ thổi mái hiên nhà,\nBình yên theo suốt những ngày qua.\nSớm mai thức giấc lòng thanh thản,\nTối về giấc ngủ thật êm hòa.',
      advice: 'Lời chúc năm mới: Em chúc 365 ngày sắp tới của chị lúc nào cũng nhẹ nhõm và bình an.'
    },
    {
      badge: 'Thượng Cát · Quẻ số 03',
      name: 'Công Danh Tỏa Sáng',
      verse: 'Mài giũa bao ngày nay gặp thời,\nNỗ lực rồi sẽ hóa niềm vui.\nKiên trì tiến bước đừng e ngại,\nThành quả rực rỡ đang đến rồi.',
      advice: 'Lời chúc năm mới: Chúc mọi cố gắng thầm lặng của chị trong năm 2027 đều được đền đáp xứng đáng.'
    },
    {
      badge: 'Đại Cát · Quẻ số 04',
      name: 'Tài Lộc Đong Đầy',
      verse: 'Đầu xuân lộc biếc nảy chồi xanh,\nViệc làm thuận lợi, bước an lành.\nTúi tiền rủng rỉnh không lo nghĩ,\nMột năm sung túc thật tốt lành.',
      advice: 'Lời chúc năm mới: Em chúc chị một năm 2027 dư dả, may mắn trong mọi kế hoạch tài chính.'
    },
    {
      badge: 'Thượng Thượng Cát · Quẻ số 05',
      name: 'Quý Nhân Phù Trợ',
      verse: 'Ra ngõ gặp ngay người tốt bụng,\nChuyện khó rồi cũng hóa hanh thông.\nGiữa lúc phân vân nhiều ngã rẽ,\nLuôn có bàn tay sẵn đỡ nâng.',
      advice: 'Lời chúc năm mới: Chúc chị đi đến đâu cũng gặp được những người tử tế và sẵn lòng giúp đỡ.'
    },
    {
      badge: 'Đại Cát · Quẻ số 06',
      name: 'Gió Xuân Đưa Tin Vui',
      verse: 'Trời xuân trong vắt ánh nắng hiền,\nMay mắn tự tìm đến trước thềm.\nCố gắng âm thầm nay kết trái,\nNụ cười rạng rỡ suốt ngày đêm.',
      advice: 'Lời chúc năm mới: Em chúc chị luôn vững vàng, nhiều tin vui bất ngờ sẽ gõ cửa đúng lúc.'
    },
    {
      badge: 'Thượng Cát · Quẻ số 07',
      name: 'Du Xuân Vạn Dặm',
      verse: 'Chân bước thênh thang giữa đất trời,\nCảnh đẹp đón chờ ở muôn nơi.\nMỗi chuyến đi qua thêm trải nghiệm,\nLưu giữ bao nhiêu kỷ niệm tươi.',
      advice: 'Lời chúc năm mới: Em chúc chị năm 2027 có thật nhiều chuyến đi vui, an toàn và đáng nhớ.'
    },
    {
      badge: 'Thượng Cát · Quẻ số 08',
      name: 'An Khang Như Ý',
      verse: 'Lòng yên thì mọi sự đều thông,\nXuân mới bình an tựa ánh hồng.\nSức khỏe dồi dào, tâm thư thái,\nMột năm trọn vẹn chẳng lo giông.',
      advice: 'Lời chúc năm mới: Em chúc chị luôn đủ năng lượng, ngủ thật ngon và giữ được sự an nhiên giữa bộn bề.'
    },
    {
      badge: 'Đại Cát · Quẻ số 09',
      name: 'Đào Phai Nở Rộ',
      verse: 'Hoa đào khoe sắc đón đầu năm,\nChẳng cần vội vã vẫn âm thầm.\nTừng bước đi qua đều đáng nhớ,\nĐường xuân rạng rỡ đón niềm vui.',
      advice: 'Lời chúc năm mới: Em mong mỗi ngày của năm 2027 đều mang đến cho chị thật nhiều niềm vui nhỏ.'
    },
    {
      badge: 'Thượng Thượng Cát · Quẻ số 10',
      name: 'Sức Khỏe Dồi Dào',
      verse: 'Thân khỏe thì tâm ắt nhẹ nhàng,\nTinh thần tươi tỉnh đón xuân sang.\nĂn ngon ngủ kỹ qua ngày tháng,\nNăng lượng ngập tràn khắp thế gian.',
      advice: 'Lời chúc năm mới: Chị nhớ ăn uống đúng giờ, nghỉ ngơi đủ giấc và luôn giữ gìn sức khỏe nhé.'
    },
    {
      badge: 'Đại Cát · Quẻ số 11',
      name: 'Học Hành Tấn Tới',
      verse: 'Đèn sách miệt mài nay sáng tỏ,\nBút nghiên mở lối đón tương lai.\nTâm trí vững vàng, đầu thông suốt,\nĐiểm cao, thành tựu đến trong tay.',
      advice: 'Lời chúc năm mới: Em chúc mọi mục tiêu học tập, công việc và phát triển bản thân năm 2027 của chị đều bứt phá.'
    },
    {
      badge: 'Thượng Thượng Cát · Quẻ số 12',
      name: 'Khởi Đầu Vạn Sự Lành',
      verse: 'Cửa xuân mở đón ánh bình minh,\nMọi sự khởi đầu thật tốt lành.\nNiềm vui nối tiếp qua bốn mùa,\nRạng rỡ trọn năm chẳng nhạt phai.',
      advice: 'Lời chúc năm mới: Dù chị đặt ra mục tiêu nào trong năm 2027, em chúc mọi khởi đầu đều thật suôn sẻ và gặp nhiều may mắn.'
    }
  ],

  // 3 Bao Lì Xì ở Tiết mục 5 (Hái lộc đầu năm)
  luckyEnvelopes: [
    {
      title: 'Lộc Bình An · 2027',
      text: 'Em chúc chị một năm 365 ngày đều nhẹ lòng, sáng dậy thấy vui, tối về ngủ ngon, sức khỏe luôn dồi dào.',
      perk: '✨ Lời chúc: Bình an, mạnh khỏe trọn cả năm!'
    },
    {
      title: 'Lộc May Mắn · 2027',
      text: 'Em chúc mọi công việc, học tập và dự định chị theo đuổi trong năm 2027 đều thuận buồm xuôi gió, gặp nhiều quý nhân.',
      perk: '✨ Lời chúc: Vạn sự hanh thông, may mắn ngập tràn!'
    },
    {
      title: 'Lộc Rực Rỡ · 2027',
      text: 'Em chúc chị tài lộc rủng rỉnh, đi đâu cũng gặp điều tốt lành và có thật nhiều kỷ niệm vui đáng nhớ trong năm mới.',
      perk: '✨ Lời chúc: Năm mới tươi vui, rực rỡ như mai vàng!'
    }
  ],

  // 3 câu chúc ở Tiết mục 6 (Vũ điệu Hoa Mai 3D)
  wishesBanner: [
    'Em chúc chị một năm 2027 thật nhiều bình an, sức khỏe và niềm vui mỗi ngày.',
    'Chúc mọi dự định chị đang ấp ủ đều thuận lợi nở hoa như sắc mai vàng đầu năm.',
    'Và khép lại hội xuân hôm nay, em có một lá thư chúc Tết nhỏ gửi tặng chị.'
  ],

  // Nội dung lá thư cuối cùng (Tiết mục 7) — lời chúc Tết ngắn gọn, ấm áp
  letterParagraphs: [
    'Nhân dịp năm mới 2027, em chúc chị luôn thật nhiều sức khỏe, tinh thần thoải mái và ngày nào cũng giữ được thật nhiều năng lượng tích cực.',
    'Chúc mọi công việc, học tập và kế hoạch chị đặt ra trong năm nay đều thuận lợi, suôn sẻ và đạt được nhiều kết quả thật tốt.',
    'Chúc chị một năm 2027 bình an, may mắn, vạn sự như ý và có thật nhiều khoảnh khắc vui vẻ bên gia đình, bạn bè!'
  ]
};

const ACT_LABELS = [
  '🌸 2027 · Hội Xuân',
  'Tiết mục 1/7 · Đốt pháo khai xuân',
  'Tiết mục 2/7 · Đại tiệc pháo hoa',
  'Tiết mục 3/7 · Thả đèn trời',
  'Tiết mục 4/7 · Gieo quẻ đầu xuân',
  'Tiết mục 5/7 · Hái lộc lì xì',
  'Tiết mục 6/7 · Vũ điệu Hoa Mai 3D',
  'Tiết mục 7/7 · Lá thư Xuân'
];

function bindConfig() {
  document.title = `Khai Xuân ${CONFIG.year} · 7 Tiết Mục Tết`;
  document.querySelectorAll('[data-bind="year"]').forEach((el) => { el.textContent = CONFIG.year; });
  document.querySelectorAll('[data-bind="recipient"]').forEach((el) => { el.textContent = CONFIG.recipientName; });
  document.getElementById('letter-date').textContent = CONFIG.letterDate;
  document.getElementById('letter-salutation').textContent =
    CONFIG.letterSalutation.replace('{name}', CONFIG.recipientName);
  document.getElementById('letter-closing-line').textContent = CONFIG.letterClosing;
  document.getElementById('letter-signature').textContent = CONFIG.senderName;

  const body = document.getElementById('letter-body');
  body.innerHTML = '';
  CONFIG.letterParagraphs.forEach((text) => {
    const p = document.createElement('p');
    p.className = 'letter-para';
    p.textContent = text;
    body.appendChild(p);
  });

  // Populate wish suggestion chips
  const chipBox = document.getElementById('wish-chips');
  chipBox.innerHTML = '';
  CONFIG.wishChips.forEach((txt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wish-chip';
    btn.textContent = txt;
    btn.addEventListener('click', () => {
      const inp = document.getElementById('wish-input');
      inp.value = txt;
      const prev = document.getElementById('wish-live-preview');
      if (prev) prev.textContent = `✨ “${txt}”`;
      sound.playDanTranh(783.99, 0.06, 0.5);
    });
    chipBox.appendChild(btn);
  });
}
bindConfig();

/* =====================================================================
 *  ÂM THANH TẾT (Web Audio API — Đàn Tranh + Trống Hội + Pháo + Ống Xăm + Xu Vàng)
 * ===================================================================== */
class TetSoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.noiseBuffer = null;
    this.bgmTimer = null;
    this.bgmAudio = null;
    this.bgmActive = false;
    this.bgmFallback = false;
    this.step = 0;
    this.melody = [
      523.25, 659.25, 783.99, 659.25, 880.0, 1046.5, 880.0, 783.99,
      659.25, 783.99, 880.0, 659.25, 587.33, 659.25, 523.25, 0,
      783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25,
      523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0
    ];
    this.bass = [
      261.63, 0, 196.0, 0, 220.0, 0, 261.63, 0,
      174.61, 0, 220.0, 0, 196.0, 0, 261.63, 0
    ];
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.85 : 0;
      this.master.connect(this.ctx.destination);
      this.buildNoise();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  buildNoise() {
    const len = this.ctx.sampleRate * 1.4;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.24));
    }
    this.noiseBuffer = buf;
  }

  initBgmAudio() {
    if (this.bgmAudio) return this.bgmAudio;
    const a = new Audio('bgm.m4a');
    a.loop = true;
    a.preload = 'auto';
    a.volume = 0.72;
    a.muted = !this.enabled;
    a.addEventListener('error', () => {
      if (!this.bgmFallback) {
        this.bgmFallback = true;
        if (this.bgmActive && !this.bgmTimer) {
          this.tickBGM();
          this.bgmTimer = setInterval(() => {
            if (!document.hidden) this.tickBGM();
          }, 320);
        }
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (!this.bgmAudio || this.bgmFallback) return;
      if (document.hidden) this.bgmAudio.pause();
      else if (this.bgmActive && this.enabled) this.bgmAudio.play().catch(() => {});
    });
    this.bgmAudio = a;
    return a;
  }

  toggle() {
    this.enabled = !this.enabled;
    this.unlock();
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.enabled ? 0.85 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.bgmAudio) {
      this.bgmAudio.muted = !this.enabled;
      if (this.enabled && this.bgmActive && !this.bgmFallback && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
    }
    return this.enabled;
  }

  startBGM(restart = false) {
    this.bgmActive = true;
    this.unlock();
    if (!this.bgmFallback) {
      const a = this.initBgmAudio();
      a.muted = !this.enabled;
      if (restart) {
        try { a.currentTime = 0; } catch {}
      }
      if (a.paused) a.play().catch(() => {});
      return;
    }
    if (this.bgmTimer) return;
    this.tickBGM();
    this.bgmTimer = setInterval(() => {
      if (document.hidden) return;
      this.tickBGM();
    }, 320);
  }

  stopBGM() {
    this.bgmActive = false;
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      try { this.bgmAudio.currentTime = 0; } catch {}
    }
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  tickBGM() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const m = this.melody[this.step % this.melody.length];
    if (m > 0) this.playDanTranh(m, 0.082, 1.0);
    if (this.step % 2 === 0) {
      const b = this.bass[(this.step / 2) % this.bass.length];
      if (b > 0) this.playFlutePad(b, 0.048, 0.7);
    }
    if (this.step % 8 === 0) this.playLightDrum();
    this.step++;
  }

  playDanTranh(freq, vol = 0.1, dur = 1.1, delay = 0) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const over = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 1.006, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.03);
    over.type = 'sawtooth';
    over.frequency.setValueAtTime(freq * 2, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.5, t);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.4, t + dur * 0.65);

    const gOver = this.ctx.createGain();
    gOver.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(filter);
    over.connect(gOver);
    gOver.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start(t); over.start(t);
    osc.stop(t + dur + 0.04); over.stop(t + dur + 0.04);
  }

  playFlutePad(freq, vol, dur) {
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(this.master);
    osc.start(t); osc.stop(t + dur + 0.04);
  }

  playLightDrum() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(112, t);
    osc.frequency.exponentialRampToValueAtTime(52, t + 0.18);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.085, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    osc.connect(g); g.connect(this.master);
    osc.start(t); osc.stop(t + 0.28);
  }

  playTrongHoi(freq = 86, vol = 0.28) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.9, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.62, t + 0.28);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    osc.connect(g); g.connect(this.master);
    osc.start(t); osc.stop(t + 0.6);
  }

  playFirecrackerString(bursts = 12) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noiseBuffer) return;
    for (let i = 0; i < bursts; i++) {
      const delay = i * 0.068 + Math.random() * 0.032;
      const t = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1400 + Math.random() * 1500;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11 + Math.random() * 0.06, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);
      src.connect(hp); hp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.08);
    }
  }

  playBambooRattle() {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noiseBuffer) return;
    for (let i = 0; i < 8; i++) {
      const t = this.ctx.currentTime + i * 0.075 + Math.random() * 0.025;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 820 + Math.random() * 640;
      bp.Q.value = 4.5;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      src.connect(bp); bp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.085);
    }
  }

  playCoinChime() {
    [1046.5, 1318.5, 1567.98, 2093.0].forEach((f, i) => {
      this.playDanTranh(f, 0.085, 0.9, i * 0.055);
    });
  }

  playFireworkBoom(intensity = 1, crackle = false) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(760 + Math.random() * 520, t);
    lp.frequency.exponentialRampToValueAtTime(110, t + 0.7);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12 * Math.min(1.25, intensity), t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
    src.connect(lp); lp.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + 0.9);
    if (crackle) this.playFirecrackerString(4);
  }

  playSealFanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.playDanTranh(f, 0.1, 1.8, i * 0.075);
    });
  }
}

const sound = new TetSoundEngine();

/* =====================================================================
 *  CANVAS 60 FPS: TẾT SKY + BOKEH + HOA ĐÀO/MAI + 3D PARTICLES
 *                 + 6-STYLE FIREWORKS + CUSTOM WISH LANTERNS + COINS
 * ===================================================================== */
const canvas = document.getElementById('stage-canvas');
const ctx = canvas.getContext('2d');
let W = window.innerWidth;
let H = window.innerHeight;
let DPR = Math.min(window.devicePixelRatio || 1, 2);

function makeGlowSprite(r, g, b) {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const gc = c.getContext('2d');
  const grad = gc.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.24, `rgba(${r},${g},${b},0.88)`);
  grad.addColorStop(0.56, `rgba(${r},${g},${b},0.22)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  gc.fillStyle = grad;
  gc.fillRect(0, 0, 64, 64);
  return c;
}

const GLOW = {
  gold: makeGlowSprite(255, 217, 102),
  red: makeGlowSprite(255, 84, 96),
  peach: makeGlowSprite(255, 162, 194),
  orange: makeGlowSprite(255, 152, 72),
  champ: makeGlowSprite(255, 242, 198),
  jade: makeGlowSprite(96, 242, 198)
};

const FW_PALETTES = [
  { main: [255, 217, 102], alt: [255, 244, 204], glow: GLOW.gold },
  { main: [255, 75, 92],   alt: [255, 217, 102], glow: GLOW.red },
  { main: [255, 154, 184], alt: [255, 242, 198], glow: GLOW.peach },
  { main: [255, 148, 71],  alt: [255, 224, 130], glow: GLOW.orange },
  { main: [255, 242, 198], alt: [255, 178, 102], glow: GLOW.champ },
  { main: [87, 242, 197],  alt: [255, 224, 130], glow: GLOW.jade }
];

const pointer = { x: W * 0.5, y: H * 0.45, tx: W * 0.5, ty: H * 0.45, active: false };
let skyFlash = { r: 255, g: 205, b: 100, alpha: 0 };

const bokehOrbs = [];
const petals = [];
const burstPetals = [];
const confetti = [];
const coins = [];
const skyLanterns = [];
const customLanterns = [];
const rockets = [];
const fwSparks = [];
const shockwaves = [];

let skyLanternsOn = false;
let skyLanternAlpha = 0;

const PARTICLE_COUNT = W < 600 ? 1100 : 1850;
const morphParticles = [];
let morphMode = 'vortex';
let rotAngle = 0;
let particleOpacity = 0.62;
let targetParticleOpacity = 0.62;

const sampler = document.createElement('canvas');
const sctx = sampler.getContext('2d', { willReadFrequently: true });

function initCanvas() {
  W = window.innerWidth;
  H = window.innerHeight;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(W * DPR);
  canvas.height = Math.floor(H * DPR);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  if (!bokehOrbs.length) seedBokeh();
  if (!petals.length) seedPetals();
  if (!morphParticles.length) seedMorphParticles();
  if (!skyLanterns.length) seedSkyLanterns();

  if (morphMode === 'year') setTextTarget(String(CONFIG.year), 'gold');
  else if (morphMode === 'cmnm') setTextTarget('CHÚC MỪNG\nNĂM MỚI', 'tet');
  else if (morphMode === 'vsny') setTextTarget('VẠN SỰ\nNHƯ Ý', 'gold');
  else if (morphMode === 'mai') setHoaMaiTarget();
}

function seedBokeh() {
  const n = W < 600 ? 18 : 28;
  for (let i = 0; i < n; i++) {
    bokehOrbs.push({
      x: Math.random() * W, y: Math.random() * H,
      r: 18 + Math.random() * 58,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.26,
      ph: Math.random() * Math.PI * 2,
      a: 0.04 + Math.random() * 0.09,
      color: Math.random() > 0.35 ? '255, 206, 98' : '255, 118, 128'
    });
  }
}

function createPetal(yStart = -20) {
  const depth = 0.4 + Math.random() * 0.7;
  return {
    x: Math.random() * W, y: yStart,
    vx: (Math.random() - 0.38) * 1.15,
    vy: 0.65 + depth * 1.35,
    size: 5 + depth * 7.5,
    rot: Math.random() * Math.PI * 2,
    rotSpd: (Math.random() - 0.5) * 0.06,
    tiltPh: Math.random() * Math.PI * 2,
    tiltSpd: 1.5 + Math.random() * 2.2,
    swayPh: Math.random() * Math.PI * 2,
    alpha: 0.55 + depth * 0.4,
    isMai: Math.random() > 0.54
  };
}

function seedPetals() {
  const n = W < 600 ? 36 : 58;
  for (let i = 0; i < n; i++) petals.push(createPetal(Math.random() * H));
}

function spawnPetalBurst(x, y, count = 22) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 2.0 + Math.random() * 5.2;
    burstPetals.push({
      x, y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd - 2.2,
      size: 5.5 + Math.random() * 6.5,
      rot: Math.random() * Math.PI * 2,
      rotSpd: (Math.random() - 0.5) * 0.14,
      tiltPh: Math.random() * Math.PI * 2,
      life: 1,
      decay: 0.008 + Math.random() * 0.007,
      isMai: Math.random() > 0.5
    });
  }
}

function spawnCoinBurst(x, y, count = 28) {
  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
    const spd = 3.5 + Math.random() * 6.5;
    coins.push({
      x, y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      r: 6 + Math.random() * 5,
      spin: Math.random() * Math.PI * 2,
      spinSpd: 0.12 + Math.random() * 0.16,
      life: 1,
      decay: 0.006 + Math.random() * 0.005
    });
  }
}

function spawnConfettiShower(count = 65) {
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: Math.random() * W,
      y: -15 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 2.4,
      vy: 1.6 + Math.random() * 2.8,
      w: 5 + Math.random() * 5,
      h: 3 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      rotSpd: (Math.random() - 0.5) * 0.18,
      life: 1,
      decay: 0.0032 + Math.random() * 0.0025,
      color: Math.random() > 0.3 ? '#ffd966' : (Math.random() > 0.5 ? '#ff5c6c' : '#ffeeb3')
    });
  }
}

function makeSkyLantern(randomY = false) {
  const depth = 0.35 + Math.random() * 0.65;
  return {
    x: Math.random() * W,
    y: randomY ? Math.random() * H : H + 30 + Math.random() * 120,
    depth, vy: 0.35 + depth * 0.62,
    drift: (Math.random() - 0.5) * 0.25,
    swayPh: Math.random() * Math.PI * 2,
    w: 11 + depth * 18, h: 15 + depth * 24
  };
}

function seedSkyLanterns() {
  const n = W < 600 ? 14 : 24;
  for (let i = 0; i < n; i++) skyLanterns.push(makeSkyLantern(true));
}

function launchCustomWishLantern(wishText) {
  const startX = W * (0.3 + Math.random() * 0.4);
  customLanterns.push({
    x: startX,
    y: H * 0.68,
    vy: 0.95 + Math.random() * 0.35,
    swayPh: Math.random() * Math.PI * 2,
    w: 38,
    h: 50,
    text: wishText,
    life: 1
  });
  spawnPetalBurst(startX, H * 0.64, 18);
  spawnShockwave(startX, H * 0.64, 140, '255, 217, 102');
}

function seedMorphParticles() {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 60 + Math.random() * 260;
    morphParticles.push({
      x: Math.cos(a) * r, y: Math.sin(a) * r * 0.7, z: (Math.random() - 0.5) * 260,
      vx: 0, vy: 0, vz: 0, tx: 0, ty: 0, tz: 0,
      size: 1.8 + Math.random() * 2.4,
      glowKey: i % 5 === 0 ? 'peach' : (i % 4 === 0 ? 'red' : 'gold'),
      alpha: 0.7 + Math.random() * 0.3,
      ph: Math.random() * Math.PI * 2,
      stiff: 0.055 + Math.random() * 0.032
    });
  }
}

function setVortexTarget() {
  morphMode = 'vortex';
  const spread = Math.min(W, H) * 0.44;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    const arm = i % 4;
    const r = Math.pow(Math.random(), 0.75) * spread * 1.1;
    const ang = (arm * Math.PI * 2) / 4 + r * 0.012 + (Math.random() - 0.5) * 0.75;
    p.tx = Math.cos(ang) * r;
    p.ty = Math.sin(ang) * r * 0.52;
    p.tz = (Math.random() - 0.5) * spread * 0.8;
    p.glowKey = i % 6 === 0 ? 'peach' : (i % 4 === 0 ? 'red' : (i % 3 === 0 ? 'champ' : 'gold'));
    p.alpha = 0.42 + Math.random() * 0.5;
  }
}

function setHoaMaiTarget() {
  morphMode = 'mai';
  const R = Math.min(W, H) * 0.27;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    if (i < PARTICLE_COUNT * 0.68) {
      const petalIdx = i % 5;
      const baseAng = (petalIdx * Math.PI * 2) / 5 - Math.PI / 2;
      const u = Math.random();
      const spreadAng = (Math.random() - 0.5) * 0.92;
      const rad = R * (0.28 + 0.72 * Math.sin(Math.pow(u, 0.75) * Math.PI * 0.5)) * (0.85 + 0.15 * Math.cos(spreadAng * 2));
      const ang = baseAng + spreadAng * (0.35 + 0.45 * u);
      p.tx = Math.cos(ang) * rad;
      p.ty = Math.sin(ang) * rad - H * 0.04;
      p.tz = Math.sin(u * Math.PI) * 28 + (Math.random() - 0.5) * 18;
      p.glowKey = u > 0.72 ? 'champ' : (petalIdx % 2 === 0 ? 'gold' : 'orange');
    } else if (i < PARTICLE_COUNT * 0.82) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * R * 0.22;
      p.tx = Math.cos(a) * r;
      p.ty = Math.sin(a) * r - H * 0.04;
      p.tz = (Math.random() - 0.5) * 26;
      p.glowKey = Math.random() > 0.45 ? 'red' : 'champ';
    } else {
      const a = Math.random() * Math.PI * 2;
      const r = R * (1.18 + Math.random() * 0.55);
      p.tx = Math.cos(a) * r;
      p.ty = Math.sin(a) * r * 0.75 - H * 0.04;
      p.tz = (Math.random() - 0.5) * 200;
      p.glowKey = i % 2 === 0 ? 'peach' : 'gold';
    }
    p.alpha = 0.65 + Math.random() * 0.35;
  }
}

function setTextTarget(text, theme = 'gold') {
  const sw = Math.min(980, Math.floor(W * 0.92));
  const sh = Math.floor(Math.min(360, H * 0.44));
  sampler.width = sw;
  sampler.height = sh;
  sctx.clearRect(0, 0, sw, sh);
  sctx.fillStyle = '#ffffff';
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';

  const lines = text.split('\n');
  if (lines.length > 1) {
    const fs = Math.floor(Math.min(sw / 7.2, sh * 0.31));
    sctx.font = `700 ${fs}px "Be Vietnam Pro", "Segoe UI", Arial, sans-serif`;
    lines.forEach((line, idx) => {
      const offsetY = (idx - (lines.length - 1) / 2) * fs * 1.32;
      sctx.fillText(line, sw / 2, sh / 2 + offsetY);
    });
  } else {
    const fs = Math.floor(Math.min(sw * 0.36, sh * 0.84));
    sctx.font = `700 ${fs}px "Be Vietnam Pro", "Segoe UI", Arial, sans-serif`;
    sctx.fillText(text, sw / 2, sh / 2);
  }

  const img = sctx.getImageData(0, 0, sw, sh).data;
  const coords = [];
  const gap = W < 600 ? 4 : 5;
  for (let y = 0; y < sh; y += gap) {
    for (let x = 0; x < sw; x += gap) {
      if (img[(y * sw + x) * 4 + 3] > 140) coords.push({ x: x - sw / 2, y: y - sh / 2 });
    }
  }
  if (!coords.length) return;
  for (let i = coords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = coords[i]; coords[i] = coords[j]; coords[j] = tmp;
  }

  const cap = Math.floor(PARTICLE_COUNT * 0.88);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    if (i < cap) {
      const c = coords[i % coords.length];
      p.tx = c.x + (Math.random() - 0.5) * 1.8;
      p.ty = c.y - H * 0.02 + (Math.random() - 0.5) * 1.8;
      p.tz = (Math.random() - 0.5) * 16;
      p.glowKey = theme === 'tet'
        ? (i % 5 === 0 ? 'peach' : (i % 3 === 0 ? 'champ' : 'gold'))
        : (i % 6 === 0 ? 'orange' : (i % 3 === 0 ? 'champ' : 'gold'));
      p.alpha = 0.88 + Math.random() * 0.12;
    } else {
      const a = Math.random() * Math.PI * 2;
      p.tx = Math.cos(a) * sw * (0.42 + Math.random() * 0.16);
      p.ty = Math.sin(a) * sh * (0.52 + Math.random() * 0.24);
      p.tz = (Math.random() - 0.5) * 130;
      p.glowKey = i % 2 === 0 ? 'red' : 'gold';
      p.alpha = 0.36 + Math.random() * 0.34;
    }
  }
}

function explodeMorph(strength = 14) {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    const d = Math.hypot(p.x, p.y, p.z) + 1;
    const k = strength * (0.45 + Math.random() * 1.1);
    p.vx += (p.x / d) * k + (Math.random() - 0.5) * 3;
    p.vy += (p.y / d) * k + (Math.random() - 0.5) * 3;
    p.vz += (p.z / d) * k;
  }
}

function spawnShockwave(x, y, maxR = 260, color = '255, 217, 102') {
  shockwaves.push({ x, y, r: 14, maxR, alpha: 0.78, color });
}

/* ---------- 6-STYLE FIREWORKS ---------- */
function launchFirework(tx, ty, styleOverride) {
  const targetX = tx !== undefined ? tx : W * (0.12 + Math.random() * 0.76);
  const targetY = ty !== undefined ? ty : H * (0.14 + Math.random() * 0.42);
  const startX = targetX + (Math.random() - 0.5) * 65;
  const startY = H + 12;
  const dist = Math.hypot(targetX - startX, targetY - startY);
  const spd = 12 + Math.random() * 3.2;
  const palette = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
  const style = styleOverride !== undefined ? styleOverride : Math.floor(Math.random() * 6);
  rockets.push({
    x: startX, y: startY, tx: targetX, ty: targetY,
    vx: ((targetX - startX) / dist) * spd,
    vy: ((targetY - startY) / dist) * spd,
    palette, style, scale: 0.92 + Math.random() * 0.42, trail: []
  });
}

function explodeShell(x, y, palette, style, scale = 1) {
  sound.playFireworkBoom(scale, style === 3);
  skyFlash.r = palette.main[0]; skyFlash.g = palette.main[1]; skyFlash.b = palette.main[2];
  skyFlash.alpha = Math.min(0.22, skyFlash.alpha + 0.1 * scale);

  const c1 = `rgb(${palette.main[0]},${palette.main[1]},${palette.main[2]})`;
  const c2 = `rgb(${palette.alt[0]},${palette.alt[1]},${palette.alt[2]})`;

  if (style === 0) {
    const n = Math.floor(82 * scale);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (1.6 + Math.pow(Math.random(), 0.55) * 4.6) * scale;
      fwSparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.976, grav: 0.056, r: 1.6 + Math.random() * 1.4, life: 1, decay: 0.007 + Math.random() * 0.004, color: i % 3 === 0 ? c2 : c1, glow: palette.glow, trailMax: 10, trail: [], shimmer: true });
    }
  } else if (style === 1) {
    const n = Math.floor(94 * scale);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.05;
      const spd = (3.4 + Math.random() * 2.2) * scale;
      fwSparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.968, grav: 0.042, r: 1.5 + Math.random() * 1.3, life: 1, decay: 0.0095 + Math.random() * 0.005, color: i % 2 === 0 ? c1 : c2, glow: palette.glow, trailMax: 7, trail: [], shimmer: false });
    }
  } else if (style === 2) {
    for (let i = 0; i < Math.floor(60 * scale); i++) {
      const a = (Math.PI * 2 * i) / Math.floor(60 * scale);
      fwSparks.push({ x, y, vx: Math.cos(a) * 4.9 * scale, vy: Math.sin(a) * 4.9 * scale, drag: 0.97, grav: 0.036, r: 1.9, life: 1, decay: 0.01, color: c1, glow: palette.glow, trailMax: 6, trail: [], shimmer: true });
    }
    for (let i = 0; i < Math.floor(34 * scale); i++) {
      const a = (Math.PI * 2 * i) / Math.floor(34 * scale);
      fwSparks.push({ x, y, vx: Math.cos(a) * 2.6 * scale, vy: Math.sin(a) * 2.6 * scale, drag: 0.968, grav: 0.032, r: 1.6, life: 1, decay: 0.011, color: c2, glow: GLOW.champ, trailMax: 5, trail: [], shimmer: false });
    }
  } else if (style === 3) {
    const n = Math.floor(24 * scale);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.14;
      const spd = (3.6 + Math.random() * 1.9) * scale;
      fwSparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.966, grav: 0.044, r: 2.3, life: 1, decay: 0.022 + Math.random() * 0.008, color: c2, glow: palette.glow, trailMax: 6, trail: [], crossette: true, shimmer: true });
    }
  } else if (style === 4) {
    const arms = Math.floor(14 * scale);
    for (let arm = 0; arm < arms; arm++) {
      const a = (Math.PI * 2 * arm) / arms + (Math.random() - 0.5) * 0.12;
      for (let k = 0; k < 5; k++) {
        const spd = (2.0 + k * 0.95) * scale;
        fwSparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.972, grav: 0.068, r: 2.4 - k * 0.25, life: 1, decay: 0.008 + Math.random() * 0.004, color: c1, glow: GLOW.gold, trailMax: 9, trail: [], shimmer: true });
      }
    }
  } else {
    const n = Math.floor(95 * scale);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n;
      const petalR = 0.52 + 0.48 * Math.pow(Math.abs(Math.cos(a * 2.5)), 0.8);
      const spd = 4.6 * petalR * scale;
      fwSparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.97, grav: 0.036, r: 1.8, life: 1, decay: 0.0095, color: i % 3 === 0 ? '#ffe699' : '#ff9ab8', glow: i % 3 === 0 ? GLOW.gold : GLOW.peach, trailMax: 6, trail: [], shimmer: true });
    }
  }
}

function launchSalvo(waves = 2) {
  for (let w = 0; w < waves; w++) {
    setTimeout(() => {
      launchFirework(W * (0.2 + Math.random() * 0.16), H * (0.2 + Math.random() * 0.18), w % 6);
      setTimeout(() => launchFirework(W * (0.64 + Math.random() * 0.18), H * (0.18 + Math.random() * 0.2), (w + 2) % 6), 190);
      setTimeout(() => launchFirework(W * (0.42 + Math.random() * 0.16), H * (0.14 + Math.random() * 0.16), 5), 380);
    }, w * 860);
  }
}

let autoFWTimer = null;
function startAutoFireworks(ms = 1300) {
  stopAutoFireworks();
  autoFWTimer = setInterval(() => {
    if (document.hidden) return;
    launchFirework();
    if (Math.random() > 0.5) setTimeout(() => launchFirework(), 260);
  }, ms);
}

function stopAutoFireworks() {
  if (autoFWTimer) { clearInterval(autoFWTimer); autoFWTimer = null; }
}

function drawPetal(p, alpha) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(0.55 + 0.45 * Math.cos(p.tiltPh || p.rot * 2), 1);
  ctx.globalAlpha = alpha;
  const g = ctx.createRadialGradient(0, -p.size * 0.2, 1, 0, 0, p.size);
  if (p.isMai) {
    g.addColorStop(0, '#fff7ba'); g.addColorStop(0.6, '#ffd23f'); g.addColorStop(1, '#e89814');
  } else {
    g.addColorStop(0, '#fff0f5'); g.addColorStop(0.6, '#ff9ab8'); g.addColorStop(1, '#e65c8a');
  }
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, p.size * 0.7);
  ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.2, -p.size * 0.75, -p.size * 0.9, 0, -p.size * 0.65);
  ctx.bezierCurveTo(p.size * 0.75, -p.size * 0.9, p.size * 0.85, p.size * 0.2, 0, p.size * 0.7);
  ctx.fill();
  ctx.restore();
}

function render(now) {
  const t = now * 0.001;
  pointer.x += (pointer.tx - pointer.x) * 0.06;
  pointer.y += (pointer.ty - pointer.y) * 0.06;
  particleOpacity += (targetParticleOpacity - particleOpacity) * 0.06;

  // 1. Imperial Crimson Night Sky
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#180306');
  bg.addColorStop(0.46, '#420711');
  bg.addColorStop(0.84, '#6d0e1a');
  bg.addColorStop(1, '#8c1b1d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glowH = ctx.createRadialGradient(W * 0.5, H * 0.92, 10, W * 0.5, H * 0.92, W * 0.65);
  glowH.addColorStop(0, 'rgba(255, 198, 72, 0.28)');
  glowH.addColorStop(0.5, 'rgba(218, 42, 46, 0.14)');
  glowH.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glowH;
  ctx.fillRect(0, 0, W, H);

  if (skyFlash.alpha > 0.003) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = `rgba(${skyFlash.r},${skyFlash.g},${skyFlash.b},${skyFlash.alpha})`;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    skyFlash.alpha *= 0.91;
  }

  // 2. Bokeh lights
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < bokehOrbs.length; i++) {
    const b = bokehOrbs[i];
    b.x += b.vx + Math.sin(t * 0.4 + b.ph) * 0.14;
    b.y += b.vy;
    if (b.y < -b.r * 2) { b.y = H + b.r * 2; b.x = Math.random() * W; }
    if (b.x < -b.r * 2) b.x = W + b.r * 2;
    if (b.x > W + b.r * 2) b.x = -b.r * 2;
    const pulse = 0.7 + 0.3 * Math.sin(t * 1.1 + b.ph);
    const gr = ctx.createRadialGradient(b.x, b.y, 1, b.x, b.y, b.r);
    gr.addColorStop(0, `rgba(${b.color}, ${b.a * pulse})`);
    gr.addColorStop(1, `rgba(${b.color}, 0)`);
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // 3. Background Floating Sky Lanterns
  if (skyLanternsOn && skyLanternAlpha < 1) skyLanternAlpha = Math.min(1, skyLanternAlpha + 0.015);
  else if (!skyLanternsOn && skyLanternAlpha > 0) skyLanternAlpha = Math.max(0, skyLanternAlpha - 0.02);

  if (skyLanternAlpha > 0.01) {
    for (let i = 0; i < skyLanterns.length; i++) {
      const l = skyLanterns[i];
      l.y -= l.vy;
      l.x += l.drift + Math.sin(t * 0.8 + l.swayPh) * 0.25;
      if (l.y < -50) Object.assign(l, makeSkyLantern(false));
      const a = skyLanternAlpha * (0.3 + l.depth * 0.55);
      const ar = l.w * 2.8;
      ctx.globalAlpha = a * 0.48;
      ctx.drawImage(GLOW.orange, l.x - ar, l.y - ar, ar * 2, ar * 2);
      ctx.globalAlpha = a;
      const lg = ctx.createLinearGradient(l.x, l.y - l.h * 0.5, l.x, l.y + l.h * 0.5);
      lg.addColorStop(0, '#c83424'); lg.addColorStop(0.55, '#f6a844'); lg.addColorStop(1, '#fff0b8');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.roundRect(l.x - l.w * 0.5, l.y - l.h * 0.5, l.w, l.h, [l.w * 0.35, l.w * 0.35, l.w * 0.2, l.w * 0.2]);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // 4. Custom Wished Sky Lanterns (with glowing wish text!)
  for (let i = customLanterns.length - 1; i >= 0; i--) {
    const cl = customLanterns[i];
    cl.y -= cl.vy;
    cl.x += Math.sin(t * 1.1 + cl.swayPh) * 0.45;
    if (cl.y < 140) cl.life -= 0.008;
    if (cl.life <= 0 || cl.y < -120) { customLanterns.splice(i, 1); continue; }

    const ar = cl.w * 2.9;
    ctx.globalAlpha = cl.life * 0.6;
    ctx.drawImage(GLOW.gold, cl.x - ar, cl.y - ar, ar * 2, ar * 2);
    ctx.globalAlpha = cl.life;
    const lg = ctx.createLinearGradient(cl.x, cl.y - cl.h * 0.5, cl.x, cl.y + cl.h * 0.5);
    lg.addColorStop(0, '#d63322'); lg.addColorStop(0.5, '#ffba52'); lg.addColorStop(1, '#fff5cc');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.roundRect(cl.x - cl.w * 0.5, cl.y - cl.h * 0.5, cl.w, cl.h, [cl.w * 0.36, cl.w * 0.36, cl.w * 0.2, cl.w * 0.2]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150, 56, 20, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cl.x, cl.y - cl.h * 0.48); ctx.lineTo(cl.x, cl.y + cl.h * 0.48);
    ctx.moveTo(cl.x - cl.w * 0.24, cl.y - cl.h * 0.42); ctx.quadraticCurveTo(cl.x - cl.w * 0.3, cl.y, cl.x - cl.w * 0.2, cl.y + cl.h * 0.44);
    ctx.moveTo(cl.x + cl.w * 0.24, cl.y - cl.h * 0.42); ctx.quadraticCurveTo(cl.x + cl.w * 0.3, cl.y, cl.x + cl.w * 0.2, cl.y + cl.h * 0.44);
    ctx.stroke();
    ctx.fillStyle = '#fff9df';
    ctx.beginPath(); ctx.arc(cl.x, cl.y + cl.h * 0.28, 6, 0, Math.PI * 2); ctx.fill();

    // Wish text tag glowing softly underneath
    ctx.font = '500 13px "Be Vietnam Pro", "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const tx = cl.x;
    const ty = cl.y + cl.h * 0.6;
    const tw = Math.min(260, ctx.measureText(cl.text).width + 20);
    ctx.fillStyle = `rgba(42, 6, 12, ${0.72 * cl.life})`;
    ctx.beginPath();
    ctx.roundRect(tx - tw / 2, ty - 2, tw, 24, 12);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 240, 192, ${cl.life})`;
    ctx.fillText(cl.text, tx, ty + 3, 240);
  }
  ctx.globalAlpha = 1;

  // 5. 3D Morphing Particle System
  if (morphMode === 'vortex') rotAngle += 0.0045;
  else if (morphMode === 'mai') rotAngle += 0.0065;

  const tiltY = ((pointer.x - W * 0.5) / W) * 0.28 + (morphMode === 'vortex' || morphMode === 'mai' ? rotAngle : 0);
  const tiltX = ((pointer.y - H * 0.5) / H) * 0.16;
  const cosY = Math.cos(tiltY), sinY = Math.sin(tiltY);
  const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
  const fov = 560, cx = W * 0.5, cy = H * 0.49;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    p.vx += (p.tx - p.x) * p.stiff;
    p.vy += (p.ty - p.y) * p.stiff;
    p.vz += (p.tz - p.z) * p.stiff;
    p.vy += Math.sin(t * 1.6 + p.ph) * 0.032;
    p.vx *= 0.84; p.vy *= 0.84; p.vz *= 0.84;
    p.x += p.vx; p.y += p.vy; p.z += p.vz;

    if (particleOpacity < 0.04) continue;
    const rx = p.x * cosY - p.z * sinY;
    const rz1 = p.x * sinY + p.z * cosY;
    const ry = p.y * cosX - rz1 * sinX;
    const rz = p.y * sinX + rz1 * cosX;
    const sc = fov / Math.max(120, fov + rz);
    const sx = cx + rx * sc;
    const sy = cy + ry * sc;

    if (pointer.active) {
      const dx = sx - pointer.x, dy = sy - pointer.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 9500 && d2 > 4) {
        const d = Math.sqrt(d2);
        const push = (1 - d / 97) * 1.8;
        p.vx += (dx / d) * push; p.vy += (dy / d) * push;
      }
    }
    const twk = 0.72 + 0.28 * Math.sin(t * 3.4 + p.ph);
    const dr = p.size * sc * 2.85;
    ctx.globalAlpha = Math.min(1, p.alpha * twk * sc * particleOpacity);
    ctx.drawImage(GLOW[p.glowKey], sx - dr, sy - dr, dr * 2, dr * 2);
  }

  // Shockwaves
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += (sw.maxR - sw.r) * 0.09 + 4;
    sw.alpha *= 0.9;
    if (sw.alpha < 0.02) { shockwaves.splice(i, 1); continue; }
    ctx.strokeStyle = `rgba(${sw.color}, ${sw.alpha})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
  }

  // Fireworks Rockets
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.trail.push({ x: r.x, y: r.y });
    if (r.trail.length > 10) r.trail.shift();
    r.x += r.vx; r.y += r.vy; r.vy += 0.055;
    ctx.globalAlpha = 0.88;
    ctx.strokeStyle = '#ffe599'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    r.trail.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
    ctx.lineTo(r.x, r.y); ctx.stroke();
    ctx.drawImage(GLOW.champ, r.x - 10, r.y - 10, 20, 20);
    if (r.y <= r.ty || r.vy >= 0) {
      explodeShell(r.x, r.y, r.palette, r.style, r.scale);
      rockets.splice(i, 1);
    }
  }

  // Fireworks Sparks
  for (let i = fwSparks.length - 1; i >= 0; i--) {
    const sp = fwSparks[i];
    sp.life -= sp.decay;
    if (sp.life <= 0) {
      if (sp.crossette) {
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI * 2 * k) / 6 + Math.random() * 0.4;
          fwSparks.push({ x: sp.x, y: sp.y, vx: Math.cos(a) * (1.7 + Math.random() * 1.4), vy: Math.sin(a) * (1.7 + Math.random() * 1.4), drag: 0.96, grav: 0.05, r: 1.4, life: 0.85, decay: 0.025, color: '#ffe699', glow: GLOW.gold, trailMax: 4, trail: [], shimmer: true });
        }
      }
      fwSparks.splice(i, 1); continue;
    }
    sp.trail.push({ x: sp.x, y: sp.y });
    if (sp.trail.length > sp.trailMax) sp.trail.shift();
    sp.vx *= sp.drag; sp.vy *= sp.drag; sp.vy += sp.grav;
    sp.x += sp.vx; sp.y += sp.vy;
    const flk = sp.shimmer ? (0.64 + 0.36 * Math.sin(now * 0.036 + i * 2.2)) : 1;
    const a = Math.max(0, sp.life * flk);
    if (sp.trail.length > 1) {
      ctx.globalAlpha = a * 0.58;
      ctx.strokeStyle = sp.color; ctx.lineWidth = Math.max(0.9, sp.r * 0.8);
      ctx.beginPath(); ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
      for (let j = 1; j < sp.trail.length; j++) ctx.lineTo(sp.trail[j].x, sp.trail[j].y);
      ctx.stroke();
    }
    const gr = sp.r * 3.8;
    ctx.globalAlpha = a * 0.96;
    ctx.drawImage(sp.glow, sp.x - gr, sp.y - gr, gr * 2, gr * 2);
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  // 6. Drifting Petals
  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];
    p.y += p.vy;
    p.x += p.vx + Math.sin(t * 1.15 + p.swayPh) * 0.72;
    p.rot += p.rotSpd; p.tiltPh += p.tiltSpd * 0.02;
    if (p.y > H + 24 || p.x < -30 || p.x > W + 30) Object.assign(p, createPetal(-20));
    drawPetal(p, p.alpha);
  }

  for (let i = burstPetals.length - 1; i >= 0; i--) {
    const p = burstPetals[i];
    p.vx *= 0.98; p.vy += 0.065; p.x += p.vx; p.y += p.vy; p.rot += p.rotSpd; p.life -= p.decay;
    if (p.life <= 0) { burstPetals.splice(i, 1); continue; }
    drawPetal(p, p.life);
  }

  // 7. Spinning Golden Coins (Tiết mục 5 Lì Xì)
  for (let i = coins.length - 1; i >= 0; i--) {
    const c = coins[i];
    c.vy += 0.16; c.vx *= 0.99; c.x += c.vx; c.y += c.vy; c.spin += c.spinSpd; c.life -= c.decay;
    if (c.life <= 0 || c.y > H + 30) { coins.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(Math.max(0.18, Math.abs(Math.cos(c.spin))), 1);
    ctx.globalAlpha = c.life;
    ctx.fillStyle = '#ffd966';
    ctx.strokeStyle = '#a87014';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, c.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8f1822';
    ctx.fillRect(-c.r * 0.24, -c.r * 0.24, c.r * 0.48, c.r * 0.48);
    ctx.restore();
  }

  // 8. Confetti Shower
  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.x += c.vx + Math.sin(t * 3 + i) * 0.45; c.y += c.vy; c.rot += c.rotSpd; c.life -= c.decay;
    if (c.life <= 0 || c.y > H + 20) { confetti.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(c.x, c.y); ctx.rotate(c.rot);
    ctx.globalAlpha = c.life; ctx.fillStyle = c.color;
    ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    ctx.restore();
  }

  requestAnimationFrame(render);
}

window.addEventListener('resize', initCanvas);
window.addEventListener('pointermove', (e) => { pointer.tx = e.clientX; pointer.ty = e.clientY; pointer.active = true; }, { passive: true });
window.addEventListener('pointerleave', () => { pointer.active = false; });

canvas.addEventListener('pointerdown', (e) => {
  if (currentAct === 0) return;
  sound.unlock();
  launchFirework(e.clientX, Math.min(e.clientY, H * 0.72));
  spawnPetalBurst(e.clientX, e.clientY, 16);
  spawnShockwave(e.clientX, e.clientY, 110, '255, 217, 102');
});

initCanvas();
setVortexTarget();
requestAnimationFrame(render);

/* =====================================================================
 *  ĐIỀU PHỐI 7 TIẾT MỤC
 * ===================================================================== */
const hudActPill = document.getElementById('hud-act-pill');
const hudDots = Array.from(document.querySelectorAll('.hud-dot'));
const btnSkip = document.getElementById('btn-skip');
const captionWrap = document.getElementById('cinema-caption');
const captionText = document.getElementById('cinema-caption-text');
const skyHint = document.getElementById('sky-hint');
const btnAct2Salvo = document.getElementById('btn-act2-salvo');
const btnToAct3 = document.getElementById('btn-to-act3');
const btnToAct4 = document.getElementById('btn-to-act4');
const btnToAct5 = document.getElementById('btn-to-act5');
const btnToAct6 = document.getElementById('btn-to-act6');
const btnToAct7 = document.getElementById('btn-to-act7');
const btnShowAllLetter = document.getElementById('btn-show-all-letter');
const lixiCounter = document.getElementById('lixi-counter');
const wishLivePreview = document.getElementById('wish-live-preview');

// Clickable HUD stepper dots (once show starts)
hudDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    if (currentAct === 0) return;
    const targetAct = Number(dot.dataset.hdot);
    if (targetAct >= 1 && targetAct <= 7) {
      sound.unlock();
      sound.playDanTranh(783.99, 0.07, 0.8);
      setAct(targetAct);
    }
  });
});

let currentAct = 0;
let timers = [];
let firecrackerLit = false;
let envelopeOpened = false;
let fortuneIdx = -1;
const openedLixi = new Set();

function schedule(ms, fn) {
  const id = setTimeout(fn, ms);
  timers.push(id);
  return id;
}

function clearTimers() {
  timers.forEach((id) => clearTimeout(id));
  timers = [];
}

function showCaption(text) {
  captionWrap.classList.remove('show');
  setTimeout(() => { captionText.textContent = text; captionWrap.classList.add('show'); }, 220);
}

function hideCaption() { captionWrap.classList.remove('show'); }

function setAct(num) {
  clearTimers();
  hideCaption();
  skyHint.classList.remove('show');
  btnAct2Salvo.classList.remove('show');
  btnToAct3.classList.remove('show');
  btnToAct7.classList.remove('show');
  document.getElementById('act-2-controls').style.pointerEvents = 'none';
  document.getElementById('act-6-controls').style.pointerEvents = 'none';

  document.querySelectorAll('.act-panel').forEach((p, idx) => {
    p.classList.toggle('active', idx === num);
  });

  currentAct = num;
  hudActPill.textContent = ACT_LABELS[num] || ACT_LABELS[0];
  hudDots.forEach((d, i) => {
    const idx = i + 1;
    d.classList.toggle('active', idx === num);
    d.classList.toggle('done', idx < num);
  });

  btnSkip.classList.toggle('visible', num >= 1 && num <= 6);

  // Per-act choreography
  if (num === 0) {
    stopAutoFireworks();
    skyLanternsOn = false;
    targetParticleOpacity = 0.62;
    setVortexTarget();
  } else if (num === 1) {
    stopAutoFireworks();
    skyLanternsOn = false;
    targetParticleOpacity = 0.28;
    setVortexTarget();
  } else if (num === 2) {
    targetParticleOpacity = 1;
    skyLanternsOn = false;
    runAct2Fireworks();
  } else if (num === 3) {
    targetParticleOpacity = 0.28;
    skyLanternsOn = true;
    setVortexTarget();
    startAutoFireworks(2800);
  } else if (num === 4) {
    targetParticleOpacity = 0.22;
    skyLanternsOn = true;
    startAutoFireworks(3200);
  } else if (num === 5) {
    targetParticleOpacity = 0.22;
    skyLanternsOn = true;
    startAutoFireworks(2900);
  } else if (num === 6) {
    targetParticleOpacity = 1;
    skyLanternsOn = true;
    runAct6HoaMai();
  } else if (num === 7) {
    targetParticleOpacity = 0.55;
    skyLanternsOn = true;
    setHoaMaiTarget();
    startAutoFireworks(2600);
  }
}

/* ---------- OPENING ---------- */
document.getElementById('btn-start').addEventListener('click', () => {
  sound.unlock();
  sound.startBGM();
  sound.playDanTranh(783.99, 0.1, 1.0);
  setAct(1);
});

btnSkip.addEventListener('click', () => {
  sound.unlock();
  setAct(7);
});

/* ---------- TIẾT MỤC 1: FIRECRACKER STRING ---------- */
const fcBtn = document.getElementById('firecracker-btn');
const fcStatus = document.getElementById('fc-status');
const fcPieces = Array.from(document.querySelectorAll('.fc-piece')).sort((a, b) => Number(a.dataset.fc) - Number(b.dataset.fc));

fcBtn.addEventListener('click', () => {
  if (firecrackerLit) return;
  firecrackerLit = true;
  fcBtn.classList.add('lit');
  sound.unlock();
  sound.playFirecrackerString(16);
  fcStatus.textContent = 'Đoàng! Đoàng! Khai xuân rực rỡ...';

  const rect = fcBtn.getBoundingClientRect();
  fcPieces.forEach((piece, idx) => {
    schedule(idx * 95, () => {
      piece.classList.add('popped');
      const pr = piece.getBoundingClientRect();
      const px = pr.left + pr.width / 2;
      const py = pr.top + pr.height / 2;
      spawnPetalBurst(px, py, 5);
      spawnShockwave(px, py, 68, idx % 2 === 0 ? '255, 110, 96' : '255, 217, 102');
    });
  });

  schedule(fcPieces.length * 95 + 240, () => {
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
    setTimeout(() => document.body.classList.remove('shake'), 480);
    spawnShockwave(rect.left + rect.width / 2, rect.top + rect.height / 2, 260, '255, 217, 102');
    spawnConfettiShower(65);
    launchFirework(W * 0.25, H * 0.25, 1);
    launchFirework(W * 0.75, H * 0.25, 0);
    sound.playTrongHoi(98, 0.3);
  });

  schedule(fcPieces.length * 95 + 1120, () => {
    setAct(2);
  });
});

/* ---------- TIẾT MỤC 2: 3D COUNTDOWN + FIREWORKS ---------- */
function runAct2Fireworks() {
  const startSeq = () => {
    ['3', '2', '1'].forEach((num, idx) => {
      schedule(idx * 1120 + 150, () => {
        morphMode = 'count';
        setTextTarget(num, 'gold');
        sound.playTrongHoi(idx === 2 ? 104 : 82, 0.3);
        spawnShockwave(W * 0.5, H * 0.49, Math.min(W, H) * 0.42, '255, 217, 102');
      });
    });

    schedule(3650, () => {
      explodeMorph(18);
      morphMode = 'year';
      setTextTarget(String(CONFIG.year), 'gold');
      sound.playTrongHoi(116, 0.32);
      sound.playFirecrackerString(12);
      spawnShockwave(W * 0.5, H * 0.49, Math.min(W, H) * 0.56, '255, 217, 102');
      launchSalvo(3);
      spawnConfettiShower(75);
      spawnPetalBurst(W * 0.5, H * 0.44, 34);
      startAutoFireworks(1150);
      skyHint.classList.add('show');
    });

    schedule(7500, () => {
      explodeMorph(11);
      morphMode = 'cmnm';
      setTextTarget('CHÚC MỪNG\nNĂM MỚI', 'tet');
      launchSalvo(2);
      spawnConfettiShower(55);
    });

    schedule(11200, () => {
      explodeMorph(10);
      morphMode = 'vsny';
      setTextTarget('VẠN SỰ\nNHƯ Ý', 'gold');
      launchSalvo(2);
      document.getElementById('act-2-controls').style.pointerEvents = 'auto';
      btnAct2Salvo.classList.add('show');
      btnToAct3.classList.add('show');
    });
  };

  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(startSeq);
  } else {
    startSeq();
  }
}

btnAct2Salvo.addEventListener('click', () => {
  sound.unlock();
  sound.playFirecrackerString(8);
  launchSalvo(2);
  spawnConfettiShower(45);
});

btnToAct3.addEventListener('click', () => {
  sound.unlock();
  sound.playDanTranh(659.25, 0.08, 0.9);
  setAct(3);
});

/* ---------- TIẾT MỤC 3: WISH SKY LANTERN ---------- */
const wishInput = document.getElementById('wish-input');
const lanternSentNote = document.getElementById('lantern-sent-note');
let lanternsLaunched = 0;

wishInput.addEventListener('input', () => {
  const val = wishInput.value.trim();
  wishLivePreview.textContent = val ? `✨ “${val}”` : '✨ Điều ước của chị sẽ tỏa sáng tại đây';
});

document.getElementById('btn-launch-lantern').addEventListener('click', () => {
  sound.unlock();
  const raw = wishInput.value.trim();
  const wishText = raw || CONFIG.wishChips[Math.floor(Math.random() * CONFIG.wishChips.length)];
  launchCustomWishLantern(wishText);
  sound.playSealFanfare();
  lanternsLaunched++;
  lanternSentNote.textContent = `Đã thả ${lanternsLaunched} đèn ước nguyện lên bầu trời ✨`;
  wishInput.value = '';
  wishLivePreview.textContent = '✨ Điều ước của chị sẽ tỏa sáng tại đây';
  btnToAct4.classList.add('show');
});

wishInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('btn-launch-lantern').click();
});

btnToAct4.addEventListener('click', () => {
  sound.unlock();
  sound.playDanTranh(783.99, 0.08, 0.9);
  setAct(4);
});

/* ---------- TIẾT MỤC 4: GIEO QUẺ ĐẦU XUÂN (BÍ MẬT, XÁO BÀI 12 QUẺ) ---------- */
const tubeBtn = document.getElementById('tube-btn');
const fortuneCard = document.getElementById('fortune-card');
const fortuneStampEl = document.getElementById('fortune-stamp');
const btnShakeFortune = document.getElementById('btn-shake-fortune');
let fortuneDeck = [];
let isShakingFortune = false;

function refillFortuneDeck() {
  fortuneDeck = CONFIG.fortunes.map((_, i) => i);
  for (let i = fortuneDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = fortuneDeck[i];
    fortuneDeck[i] = fortuneDeck[j];
    fortuneDeck[j] = tmp;
  }
  if (fortuneDeck.length > 1 && fortuneDeck[fortuneDeck.length - 1] === fortuneIdx) {
    const tmp = fortuneDeck[0];
    fortuneDeck[0] = fortuneDeck[fortuneDeck.length - 1];
    fortuneDeck[fortuneDeck.length - 1] = tmp;
  }
}

function getStampLabel(badge) {
  if (badge.includes('Thượng Thượng')) return 'Thượng\nCát';
  if (badge.includes('Thượng Cát')) return 'Như\nÝ';
  if (badge.includes('Đại Cát')) return 'Đại\nCát';
  return 'Cát\nTường';
}

function showFortuneByIndex(idx) {
  const f = CONFIG.fortunes[idx];
  fortuneIdx = idx;
  document.getElementById('fortune-badge').textContent = f.badge;
  document.getElementById('fortune-name').textContent = f.name;
  document.getElementById('fortune-verse').textContent = f.verse;
  document.getElementById('fortune-advice').textContent = f.advice;
  if (fortuneStampEl) fortuneStampEl.textContent = getStampLabel(f.badge);
  fortuneCard.classList.remove('show');
  void fortuneCard.offsetWidth;
  fortuneCard.classList.add('show');
}

function drawFortune() {
  if (isShakingFortune) return;
  isShakingFortune = true;
  sound.unlock();
  sound.playBambooRattle();

  fortuneCard.classList.remove('show');
  btnShakeFortune.disabled = true;
  btnShakeFortune.innerHTML = '<span>Đang xin quẻ... 🎋</span>';

  tubeBtn.classList.remove('shaking', 'popped');
  void tubeBtn.offsetWidth;
  tubeBtn.classList.add('shaking');

  schedule(680, () => {
    tubeBtn.classList.add('popped');
    if (fortuneDeck.length === 0) refillFortuneDeck();
    const next = fortuneDeck.pop();
    showFortuneByIndex(next);
    sound.playDanTranh(880, 0.09, 1.4, 0);
    sound.playDanTranh(1046.5, 0.09, 1.6, 0.12);
    const r = fortuneCard.getBoundingClientRect();
    spawnPetalBurst(r.left + r.width / 2, r.top + r.height / 2, 18);
    btnShakeFortune.disabled = false;
    btnShakeFortune.innerHTML = '<span>Gieo quẻ khác 🎋</span>';
    btnToAct5.classList.add('show');
    isShakingFortune = false;
  });
}

tubeBtn.addEventListener('click', drawFortune);
btnShakeFortune.addEventListener('click', drawFortune);
btnToAct5.addEventListener('click', () => {
  sound.unlock();
  sound.playDanTranh(659.25, 0.08, 0.9);
  setAct(5);
});

/* ---------- TIẾT MỤC 5: HÁI LỘC LÌ XÌ ---------- */
const lixiCards = Array.from(document.querySelectorAll('.lixi-card'));
const lixiReveal = document.getElementById('lixi-reveal-card');

lixiCards.forEach((card) => {
  card.addEventListener('click', () => {
    const idx = Number(card.dataset.lixi);
    sound.unlock();
    sound.playCoinChime();
    const r = card.getBoundingClientRect();
    const sx = r.left + r.width / 2;
    const sy = r.top + r.height / 2;
    spawnCoinBurst(sx, sy, 26);
    spawnPetalBurst(sx, sy, 16);
    spawnShockwave(sx, sy, 140, '255, 217, 102');

    openedLixi.add(idx);
    card.classList.add('opened');
    const tag = card.querySelector('[data-ltag]');
    if (tag) tag.textContent = 'Đã mở ✨';
    if (lixiCounter) lixiCounter.textContent = `Đã mở ${openedLixi.size} / 3 bao lì xì`;

    const data = CONFIG.luckyEnvelopes[idx];
    document.getElementById('lixi-reveal-title').textContent = data.title;
    document.getElementById('lixi-reveal-text').textContent = data.text;
    document.getElementById('lixi-reveal-perk').textContent = data.perk;
    lixiReveal.classList.remove('show');
    void lixiReveal.offsetWidth;
    lixiReveal.classList.add('show');

    btnToAct6.classList.add('show');
  });
});

btnToAct6.addEventListener('click', () => {
  sound.unlock();
  sound.playDanTranh(783.99, 0.08, 1.0);
  setAct(6);
});

/* ---------- TIẾT MỤC 6: VŨ ĐIỆU HOA MAI 3D ---------- */
function runAct6HoaMai() {
  explodeMorph(10);
  setHoaMaiTarget();
  startAutoFireworks(1700);
  document.getElementById('act-6-controls').style.pointerEvents = 'auto';
  btnToAct7.classList.add('show');
  showCaption(CONFIG.wishesBanner[0]);
  schedule(3400, () => showCaption(CONFIG.wishesBanner[1]));
  schedule(6800, () => showCaption(CONFIG.wishesBanner[2]));
  schedule(10400, () => setAct(7));
}

btnToAct7.addEventListener('click', () => {
  sound.unlock();
  sound.playDanTranh(1046.5, 0.09, 1.2);
  setAct(7);
});

/* ---------- TIẾT MỤC 7: SPECIAL LETTER ---------- */
const envelopeStage = document.getElementById('envelope-stage');
const envelope = document.getElementById('envelope');
const waxSeal = document.getElementById('wax-seal');
const letterWrapper = document.getElementById('letter-wrapper');
const letterClosing = document.getElementById('letter-closing');
const letterActions = document.getElementById('letter-actions');
const letterPaper = document.getElementById('letter-paper');

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  sound.unlock();
  sound.playSealFanfare();

  const rect = waxSeal.getBoundingClientRect();
  const sx = rect.left + rect.width / 2;
  const sy = rect.top + rect.height / 2;
  spawnShockwave(sx, sy, 230, '255, 217, 102');
  spawnPetalBurst(sx, sy, 32);
  spawnConfettiShower(55);
  launchFirework(W * 0.16, H * 0.22, 1);
  setTimeout(() => launchFirework(W * 0.84, H * 0.2, 5), 240);

  envelope.classList.add('opening');
  schedule(980, () => {
    envelopeStage.classList.add('hide');
    letterWrapper.classList.add('open');
    letterActions.classList.add('show');
    btnShowAllLetter.classList.remove('hidden');

    const paras = Array.from(document.querySelectorAll('.letter-para'));
    paras.forEach((p, idx) => schedule(360 + idx * 650, () => p.classList.add('show')));
    const endMs = 360 + paras.length * 650 + 240;
    schedule(endMs, () => {
      letterClosing.classList.add('show');
      btnShowAllLetter.classList.add('hidden');
    });
  });
}

btnShowAllLetter.addEventListener('click', () => {
  sound.unlock();
  document.querySelectorAll('.letter-para').forEach((p) => p.classList.add('show'));
  letterClosing.classList.add('show');
  btnShowAllLetter.classList.add('hidden');
});

waxSeal.addEventListener('click', (e) => { e.stopPropagation(); openEnvelope(); });
envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
});

document.getElementById('btn-more-fireworks').addEventListener('click', () => {
  sound.unlock();
  sound.playFirecrackerString(10);
  launchSalvo(2);
  spawnConfettiShower(55);
});

document.getElementById('btn-more-petals').addEventListener('click', () => {
  sound.unlock();
  sound.playDanTranh(880, 0.08, 1.2);
  spawnPetalBurst(W * 0.25, H * 0.2, 26);
  spawnPetalBurst(W * 0.75, H * 0.2, 26);
  spawnPetalBurst(W * 0.5, H * 0.14, 30);
});

/* ---------- SOUND TOGGLE ---------- */
const soundBtn = document.getElementById('sound-toggle');
const iconOn = document.getElementById('icon-sound-on');
const iconOff = document.getElementById('icon-sound-off');
const soundLabel = document.getElementById('sound-label');
soundBtn.addEventListener('click', () => {
  const on = sound.toggle();
  iconOn.style.display = on ? 'block' : 'none';
  iconOff.style.display = on ? 'none' : 'block';
  soundLabel.textContent = on ? 'Nhạc Xuân' : 'Đã tắt';
});

/* ---------- REPLAY ALL 7 ACTS ---------- */
document.getElementById('btn-replay').addEventListener('click', () => {
  sound.stopBGM();
  firecrackerLit = false;
  envelopeOpened = false;
  lanternsLaunched = 0;
  fortuneIdx = -1;
  openedLixi.clear();
  customLanterns.length = 0;

  // Reset Act 1
  fcBtn.classList.remove('lit');
  fcPieces.forEach((p) => p.classList.remove('popped'));
  fcStatus.textContent = 'Chạm vào dây pháo để bắt đầu...';

  // Reset Act 3
  wishInput.value = '';
  wishLivePreview.textContent = '✨ Điều ước của chị sẽ tỏa sáng tại đây';
  lanternSentNote.textContent = '';
  btnToAct4.classList.remove('show');

  // Reset Act 4
  fortuneDeck = [];
  isShakingFortune = false;
  btnShakeFortune.disabled = false;
  tubeBtn.classList.remove('shaking', 'popped');
  fortuneCard.classList.remove('show');
  btnShakeFortune.innerHTML = '<span>Lắc ống xăm 🎋</span>';
  btnToAct5.classList.remove('show');

  // Reset Act 5
  lixiCards.forEach((c) => {
    c.classList.remove('opened');
    const t = c.querySelector('[data-ltag]');
    if (t) t.textContent = 'Chạm để mở';
  });
  if (lixiCounter) lixiCounter.textContent = 'Đã mở 0 / 3 bao lì xì';
  lixiReveal.classList.remove('show');
  btnToAct6.classList.remove('show');

  // Reset Act 7
  envelopeStage.classList.remove('hide');
  envelope.classList.remove('opening');
  letterWrapper.classList.remove('open');
  letterClosing.classList.remove('show');
  letterActions.classList.remove('show');
  btnShowAllLetter.classList.add('hidden');
  document.querySelectorAll('.letter-para').forEach((p) => p.classList.remove('show'));
  letterPaper.scrollTop = 0;

  setAct(0);
});
