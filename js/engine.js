/* ============================================================
 * 《深渊回廊》引擎
 * 信任怀疑叙事 / 谎言glitch / 死亡回放 / 回溯计数 / 线索物品栏 /
 * 条件选项 / 多结局图鉴 / 恐怖演出 / 存档读档 / 自动播放
 * ============================================================ */
(function () {
  'use strict';
  const ASSET = {
    bg: (id) => `assets/bg/${id}.png`,
    char: (name, expr) => `assets/chars/cut/${name}_${expr}.png`,
    cg: (id) => `assets/cg/${id}.png`,
    bgm: (id) => `assets/bgm/${id}.mp3`
  };
  const CHAR_NAMES = { yinjing: '殷镜', ahai: '阿骸', yanmo: '颜墨' };
  const EXPRS = {
    yinjing: ['normal', 'smile', 'blank'],
    ahai: ['normal', 'smile', 'pain'],
    yanmo: ['normal', 'smile', 'sad']
  };
  const ENDINGS = [
    { id: 'te', type: 'TE', title: '镜外之人', cg: 'true_end', hint: '不替它开门的人。' },
    { id: 'ne', type: 'NE', title: '通关者', cg: 'clear_end', hint: '活下来了。讣告寄往下一个地址。' },
    { id: 'be1', type: 'BE', title: '溺于回放', cg: null, hint: '在死亡里坐成观众。' },
    { id: 'be2', type: 'BE', title: '镜中轮回', cg: null, hint: '试探是最危险的回答。' },
    { id: 'be3', type: 'BE', title: '错误的名字', cg: null, hint: '把物证拼在一起，再开口。' },
    { id: 'ne2', type: 'NE', title: '出院者', cg: 'clear_end', hint: '你出院了。他留下了。' },
    { id: 'te2', type: 'TE', title: '共感', cg: 'ahai_end', hint: '为他剪断束带，然后请他说真话。' },
    { id: 'be_h', type: 'BE', title: '接受治疗', cg: null, hint: '当病人承认「我有病」，治疗就开始了。' },
    { id: 'ne3', type: 'NE', title: '藏品', cg: 'clear_end', hint: '你把他留在了画里。' },
    { id: 'te3', type: 'TE', title: '最后一幅画', cg: 'yanmo_end', hint: '让他允许你看见最后一幅画。' },
    { id: 'be_g', type: 'BE', title: '成为颜料', cg: null, hint: '你的颜色，成了他的新画作。' },
    { id: 'be_f', type: 'BE', title: '新观众', cg: 'title', hint: '你进来了。演出即将开始。' },
    { id: 'ne_f', type: 'NE', title: '独活者', cg: 'clear_end', hint: '你忘了。忘得干净。' },
    { id: 'te_f', type: 'TE', title: '谢幕', cg: 'true_end', hint: '为死过的所有人，鼓一次掌。' }
  ];
  const S = {
    screen: 'title',
    label: null, idx: 0,
    flags: {}, clues: {},
    chars: {}, bg: null, bgm: null,
    playerName: '你',
    chapterTitle: '',
    typing: false, typeTimer: null, fullText: '',
    waitingChoice: false,
    auto: false, autoTimer: null, skip: false,
    hidden: false, currentPreview: ''
  };
  const CFG = Object.assign(
    { textSpeed: 30, bgmVolume: 0.5, autoDelay: 2400 },
    JSON.parse(localStorage.getItem('mw_config') || '{}')
  );
  let UNLOCK = JSON.parse(localStorage.getItem('mw_unlock') || '{}');
  const $ = (id) => document.getElementById(id);
  const el = {
    title: $('title-screen'), game: $('game-screen'), ending: $('ending-screen'),
    bgA: $('bg-a'), bgB: $('bg-b'),
    charLayer: $('char-layer'), cgLayer: $('cg-layer'),
    chapterCard: $('chapter-card'), fxLayer: $('fx-layer'),
    dialog: $('dialog-box'), dName: $('dialog-name'), dText: $('dialog-text'), dNext: $('next-indicator'),
    choiceBox: $('choice-box'), toolbar: $('toolbar'), toast: $('toast'),
    modal: $('modal'), modalContent: $('modal-content'),
    endBg: $('ending-bg'), endTitle: $('ending-title'), endText: $('ending-text'), endType: $('ending-type'),
    endContinue: $('end-continue')
  };
  const bgmAudio = new Audio();
  bgmAudio.loop = true;
  let audioUnlocked = false;
  function saveCfg() { localStorage.setItem('mw_config', JSON.stringify(CFG)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function playerName() { return S.playerName || '你'; }
  function fillName(text) { return text.replace(/你/g, playerName() === '你' ? '你' : playerName()); }
  function playBGM(id) {
    if (S.bgm === id) return;
    S.bgm = id;
    if (!id) { bgmAudio.pause(); return; }
    bgmAudio.src = ASSET.bgm(id);
    bgmAudio.volume = CFG.bgmVolume;
    if (audioUnlocked) bgmAudio.play().catch(() => {});
  }
  document.addEventListener('pointerdown', () => {
    if (!audioUnlocked) {
      audioUnlocked = true;
      if (S.bgm) bgmAudio.play().catch(() => {});
    }
  });
  /* 白噪音（谎言提示音，WebAudio 合成） */
  let actx = null;
  function noiseBurst() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const dur = 0.16, sr = actx.sampleRate;
      const buf = actx.createBuffer(1, sr * dur, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.12 * (1 - i / data.length);
      const src = actx.createBufferSource();
      src.buffer = buf;
      src.connect(actx.destination);
      src.start();
    } catch (e) { /* 静默 */ }
  }
  /* ---------------- 演出 ---------------- */
  function setFX(fx) {
    el.fxLayer.className = '';
    if (fx === 'replay') el.fxLayer.classList.add('fx-replay');
    else if (fx === 'shake') {
      el.fxLayer.classList.add('fx-shake');
      setTimeout(() => el.fxLayer.classList.remove('fx-shake'), 600);
    } else if (fx === 'glitch') {
      el.fxLayer.classList.add('fx-glitch');
      noiseBurst();
      setTimeout(() => el.fxLayer.classList.remove('fx-glitch'), 500);
    }
  }
  let toastTimer = null;
  function toast(text) {
    el.toast.textContent = text;
    el.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('visible'), 2600);
  }
  /* ---------------- 背景 / 立绘 / CG ---------------- */
  let bgActive = el.bgA;
  function renderBG(id, instant) {
    if (!id) return;
    const next = bgActive === el.bgA ? el.bgB : el.bgA;
    next.style.backgroundImage = `url("${ASSET.bg(id)}")`;
    if (instant) {
      next.style.transition = 'none'; bgActive.style.transition = 'none';
      next.style.opacity = 1; bgActive.style.opacity = 0;
      requestAnimationFrame(() => { next.style.transition = ''; bgActive.style.transition = ''; });
    } else { next.style.opacity = 1; bgActive.style.opacity = 0; }
    bgActive = next;
  }
  function renderChars() {
    Object.keys(CHAR_NAMES).forEach(name => {
      let node = $('char-' + name);
      const info = S.chars[name];
      if (!info) {
        if (node) { node.classList.add('char-out'); setTimeout(() => node.remove(), 450); }
        return;
      }
      const src = ASSET.char(name, info.expr);
      if (!node) {
        node = document.createElement('img');
        node.id = 'char-' + name;
        node.className = 'char-sprite char-in';
        node.src = src;
        el.charLayer.appendChild(node);
        setTimeout(() => node.classList.remove('char-in'), 500);
      } else if (node.getAttribute('src') !== src) {
        node.style.opacity = 0.3;
        const img = new Image();
        img.onload = () => { node.src = src; node.style.opacity = ''; };
        img.src = src;
      }
      node.dataset.pos = info.pos || 'center';
    });
  }
  function highlightSpeaker(who) {
    Object.keys(CHAR_NAMES).forEach(name => {
      const node = $('char-' + name);
      if (!node) return;
      if (who === 'narr' || who === 'system') node.classList.remove('dim');
      else node.classList.toggle('dim', who !== name);
    });
  }
  function showCG(id) {
    if (!id) { el.cgLayer.classList.remove('visible'); return; }
    el.cgLayer.style.backgroundImage = `url("${ASSET.cg(id)}")`;
    el.cgLayer.classList.add('visible');
  }
  /* ---------------- 打字机 ---------------- */
  function typeText(text, lie) {
    clearInterval(S.typeTimer);
    S.typing = true;
    S.fullText = text;
    el.dText.textContent = '';
    el.dText.classList.remove('lie-line');
    el.dNext.style.visibility = 'hidden';
    let i = 0;
    const speed = S.skip ? 4 : CFG.textSpeed;
    S.typeTimer = setInterval(() => {
      i++;
      el.dText.textContent = text.slice(0, i);
      if (i >= text.length) finishType(lie);
    }, speed);
  }
  function finishType(lie) {
    clearInterval(S.typeTimer);
    S.typing = false;
    el.dText.textContent = S.fullText;
    if (lie) {
      el.dText.classList.add('lie-line');
      setTimeout(() => el.dText.classList.remove('lie-line'), 900);
    }
    el.dNext.style.visibility = 'visible';
  }
  /* ---------------- 条件与数值 ---------------- */
  function flagVal(k) { return S.flags[k]; }
  function needOK(need) {
    if (!need) return true;
    if (Array.isArray(need)) return need.every(needOK);
    if (need.startsWith('!')) return !flagVal(need.slice(1));
    return !!flagVal(need);
  }
  /* ---------------- 指令执行 ---------------- */
  function curLabel() { return STORY.labels[S.label]; }
  function run() {
    if (S.screen !== 'game') return;
    let guard = 0;
    while (S.screen === 'game') {
      if (++guard > 500) { console.error('指令溢出', S.label, S.idx); return; }
      const cmds = curLabel();
      if (!cmds) { console.error('未知章节', S.label); return; }
      if (S.idx >= cmds.length) { console.error('章节越界', S.label); return; }
      const c = cmds[S.idx];
      if (c.say) {
        renderSay(c);
        S.idx++;
        quickSave();
        return;
      }
      S.idx++;
      if (c.bg) { renderBG(c.bg); S.bg = c.bg; }
      else if (c.bgm !== undefined) playBGM(c.bgm);
      else if (c.set) Object.assign(S.flags, c.set);
      else if (c.add) Object.keys(c.add).forEach(k => S.flags[k] = (S.flags[k] || 0) + c.add[k]);
      else if (c.clue) {
        S.clues[c.clue.id] = c.clue;
        toast('获得线索 · ' + c.clue.name);
      }
      else if (c.show) {
        const prev = S.chars[c.show] || {};
        S.chars[c.show] = { expr: c.expr || prev.expr || 'normal', pos: c.pos || prev.pos || 'center' };
        renderChars();
      }
      else if (c.hide) { delete S.chars[c.hide]; renderChars(); }
      else if (c.chapter) { showChapter(c.chapter, c.title); S.chapterTitle = c.chapter + ' · ' + c.title; }
      else if (c.fx !== undefined) setFX(c.fx);
      else if (c.check === 'rewinds') {
        if ((S.flags.rewinds || 0) <= 0) { S.label = 'be1'; S.idx = 0; }
      }
      else if (c.choice) { renderChoice(c.choice); return; }
      else if (c.goto) { S.label = c.goto; S.idx = 0; }
      else if (c.cg !== undefined) showCG(c.cg);
      else if (c.ending) { showEnding(c.ending); return; }
    }
  }
  function renderSay(c) {
    el.choiceBox.classList.remove('visible');
    el.dialog.classList.remove('hidden-ui');
    S.hidden = false;
    let name = '';
    if (CHAR_NAMES[c.say]) name = CHAR_NAMES[c.say];
    else if (c.say === 'you') name = playerName();
    else if (c.say === 'system') name = '回廊系统';
    el.dName.textContent = name;
    el.dName.style.display = name ? '' : 'none';
    el.dName.dataset.who = c.say;
    el.dialog.dataset.who = c.say;
    highlightSpeaker(c.say);
    S.currentPreview = fillName(c.text).slice(0, 40);
    typeText(fillName(c.text), c.lie);
  }
  function advance() {
    if (S.screen !== 'game' || S.waitingChoice) return;
    if (S.typing) { finishType(); return; }
    run();
    if (S.auto) scheduleAuto();
  }
  function scheduleAuto() {
    clearTimeout(S.autoTimer);
    if (!S.auto) return;
    S.autoTimer = setTimeout(() => {
      if (S.auto && !S.typing && !S.waitingChoice && S.screen === 'game') advance();
      else if (S.auto) scheduleAuto();
    }, CFG.autoDelay);
  }
  function renderChoice(options) {
    S.waitingChoice = true;
    el.dNext.style.visibility = 'hidden';
    el.choiceBox.innerHTML = '';
    options.filter(o => needOK(o.need)).forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = fillName(opt.text);
      btn.onclick = (e) => {
        e.stopPropagation();
        if (opt.add) Object.keys(opt.add).forEach(k => S.flags[k] = (S.flags[k] || 0) + opt.add[k]);
        if (opt.set) Object.assign(S.flags, opt.set);
        S.waitingChoice = false;
        el.choiceBox.classList.remove('visible');
        if (opt.goto) { S.label = opt.goto; S.idx = 0; }
        run();
      };
      el.choiceBox.appendChild(btn);
    });
    el.choiceBox.classList.add('visible');
  }
  function showChapter(ch, title) {
    el.chapterCard.innerHTML = `<div class="chapter-jp">${esc(ch)}</div><div class="chapter-name">${esc(title)}</div><div class="chapter-line"></div>`;
    el.chapterCard.classList.add('visible');
    setTimeout(() => el.chapterCard.classList.remove('visible'), 2400);
  }
  /* ---------------- 结局 ---------------- */
  function showEnding(ed) {
    UNLOCK[ed.id] = true;
    localStorage.setItem('mw_unlock', JSON.stringify(UNLOCK));
    if (ed.cg) el.endBg.style.backgroundImage = `url("${ASSET.cg(ed.cg)}")`;
    else el.endBg.style.backgroundImage = S.bg ? `url("${ASSET.bg(S.bg)}")` : '';
    el.endType.textContent = ed.type === 'BE' ? 'BAD END' : (ed.type === 'TE' ? 'TRUE END' : 'NORMAL END');
    el.endType.dataset.type = ed.type;
    el.endTitle.textContent = ed.title;
    el.endText.textContent = fillName(ed.text);
    el.endContinue.style.display = ed.continue ? '' : 'none';
    el.endContinue.dataset.goto = ed.continue || '';
    switchScreen('ending');
  }
  /* ---------------- 存档 ---------------- */
  function snapshot() {
    return {
      label: S.label, idx: S.idx, flags: S.flags, clues: S.clues, chars: S.chars,
      bg: S.bg, bgm: S.bgm, playerName: S.playerName,
      chapterTitle: S.chapterTitle, preview: S.currentPreview,
      time: new Date().toLocaleString('zh-CN', { hour12: false })
    };
  }
  function quickSave() {
    if (S.label) localStorage.setItem('mw_auto', JSON.stringify(snapshot()));
  }
  function restore(data) {
    stopAuto();
    S.label = data.label; S.idx = data.idx;
    S.flags = data.flags || {}; S.clues = data.clues || {}; S.chars = data.chars || {};
    S.bg = data.bg; S.playerName = data.playerName || '你';
    S.chapterTitle = data.chapterTitle || '';
    S.waitingChoice = false;
    switchScreen('game');
    el.charLayer.innerHTML = '';
    renderChars();
    if (S.bg) renderBG(S.bg, true);
    S.bgm = null; playBGM(data.bgm);
    showCG(null); setFX(null);
    el.dialog.classList.remove('hidden-ui');
    run();
  }
  /* ---------------- 弹窗 ---------------- */
  function openModal(html) { el.modalContent.innerHTML = html; el.modal.classList.add('visible'); }
  function closeModal() { el.modal.classList.remove('visible'); }
  function slotHTML(mode) {
    let rows = '';
    for (let i = 1; i <= 6; i++) {
      const raw = localStorage.getItem('mw_save_' + i);
      const d = raw ? JSON.parse(raw) : null;
      rows += `<div class="slot ${d ? '' : 'empty'}" data-slot="${i}">
        <div class="slot-no">${String(i).padStart(2, '0')}</div>
        <div class="slot-info">
          <div class="slot-chapter">${d ? esc(d.chapterTitle || '未知章节') : '—— 空存档 ——'}</div>
          <div class="slot-preview">${d ? esc(d.preview || '') : ''}</div>
          <div class="slot-time">${d ? d.time : ''}</div>
        </div></div>`;
    }
    return `<div class="modal-title">${mode === 'save' ? '保存进度' : '读取进度'}</div>
      <div class="slot-list">${rows}</div>
      <button class="modal-close" onclick="MW.closeModal()">关闭</button>`;
  }
  function openSlots(mode) {
    openModal(slotHTML(mode));
    el.modalContent.querySelectorAll('.slot').forEach(node => {
      node.onclick = () => {
        const i = node.dataset.slot;
        if (mode === 'save') {
          if (!S.label) return;
          localStorage.setItem('mw_save_' + i, JSON.stringify(snapshot()));
          closeModal();
        } else {
          const raw = localStorage.getItem('mw_save_' + i);
          if (raw) { closeModal(); restore(JSON.parse(raw)); }
        }
      };
    });
  }
  function openClues() {
    const list = Object.values(S.clues);
    const body = list.length
      ? list.map(c => `<div class="clue-item"><div class="clue-name">◈ ${esc(c.name)}</div><div class="clue-desc">${esc(c.desc)}</div></div>`).join('')
      : '<div class="clue-empty">还没有收集到线索。你的判断，只能依靠物证。</div>';
    const rw = S.flags.rewinds !== undefined ? `<div class="clue-rewind">剩余回溯次数：${S.flags.rewinds}</div>` : '';
    openModal(`<div class="modal-title">物 证</div>${rw}${body}
      <button class="modal-close" onclick="MW.closeModal()">关闭</button>`);
  }
  function openGallery() {
    const cards = ENDINGS.map(ed => {
      const un = UNLOCK[ed.id];
      return `<div class="cg-card ${un ? '' : 'locked'}" data-end="${un ? ed.id : ''}">
        ${un
          ? `${ed.cg ? `<img src="${ASSET.cg(ed.cg)}">` : '<div class="cg-be-mark">†</div>'}
             <div class="cg-name"><b data-type="${ed.type}">${ed.type}</b> ${ed.title}</div>`
          : `<div class="cg-lock">？<br><span>${ed.type} · 未解锁</span></div>`}
      </div>`;
    }).join('');
    openModal(`<div class="modal-title">结局图鉴</div><div class="cg-grid">${cards}</div>
      <div class="gallery-tip">已解锁 ${ENDINGS.filter(e => UNLOCK[e.id]).length} / ${ENDINGS.length}。每个结局，都是回廊的一次「演出」。</div>
      <button class="modal-close" onclick="MW.closeModal()">关闭</button>`);
    el.modalContent.querySelectorAll('.cg-card').forEach(node => {
      const id = node.dataset.end;
      if (!id) return;
      node.onclick = () => {
        const ed = ENDINGS.find(e => e.id === id);
        openModal(`<div class="modal-title">${ed.type} · ${ed.title}</div>
          ${ed.cg ? `<img class="cg-full" src="${ASSET.cg(ed.cg)}">` : '<div class="cg-be-mark big">†</div>'}
          <div class="gallery-tip">${ed.hint}</div>
          <button class="modal-close" onclick="MW.closeModal()">关闭</button>`);
      };
    });
  }
  function openConfig() {
    openModal(`<div class="modal-title">设置</div>
      <div class="cfg-row"><span>文字速度</span>
        <input id="cfg-speed" type="range" min="8" max="80" value="${CFG.textSpeed}">
        <span id="cfg-speed-v">${CFG.textSpeed}ms</span></div>
      <div class="cfg-row"><span>音乐音量</span>
        <input id="cfg-vol" type="range" min="0" max="100" value="${Math.round(CFG.bgmVolume * 100)}">
        <span id="cfg-vol-v">${Math.round(CFG.bgmVolume * 100)}%</span></div>
      <div class="cfg-row"><span>自动播放间隔</span>
        <input id="cfg-auto" type="range" min="800" max="6000" step="200" value="${CFG.autoDelay}">
        <span id="cfg-auto-v">${(CFG.autoDelay / 1000).toFixed(1)}s</span></div>
      <button class="modal-close" onclick="MW.closeModal()">关闭</button>`);
    $('cfg-speed').oninput = (e) => { CFG.textSpeed = +e.target.value; $('cfg-speed-v').textContent = CFG.textSpeed + 'ms'; saveCfg(); };
    $('cfg-vol').oninput = (e) => { CFG.bgmVolume = e.target.value / 100; bgmAudio.volume = CFG.bgmVolume; $('cfg-vol-v').textContent = e.target.value + '%'; saveCfg(); };
    $('cfg-auto').oninput = (e) => { CFG.autoDelay = +e.target.value; $('cfg-auto-v').textContent = (CFG.autoDelay / 1000).toFixed(1) + 's'; saveCfg(); };
  }
  function openNameInput() {
    openModal(`<div class="modal-title">入 局</div>
      <div class="name-tip">讣告上需要一个名字。（留空则以「你」称呼）</div>
      <input id="name-input" maxlength="8" placeholder="你的名字">
      <button class="modal-close primary" id="name-ok">签下名字</button>
      <button class="modal-close" onclick="MW.closeModal()">返回</button>`);
    $('name-ok').onclick = () => {
      const v = $('name-input').value.trim();
      S.playerName = v || '你';
      closeModal();
      newGame();
    };
  }
  /* ---------------- 流程 ---------------- */
  function switchScreen(name) {
    S.screen = name;
    el.title.classList.toggle('visible', name === 'title');
    el.game.classList.toggle('visible', name === 'game');
    el.ending.classList.toggle('visible', name === 'ending');
    if (name !== 'game') stopAuto();
  }
  function newGame() {
    S.label = STORY.start; S.idx = 0;
    S.flags = {}; S.clues = {}; S.chars = {}; S.bg = null; S.chapterTitle = '';
    S.waitingChoice = false;
    el.charLayer.innerHTML = '';
    switchScreen('game');
    playBGM(null); showCG(null); setFX(null);
    run();
  }
  function toTitle() { stopAuto(); switchScreen('title'); playBGM('musicbox'); }
  function stopAuto() {
    S.auto = false; S.skip = false;
    clearTimeout(S.autoTimer);
    $('btn-auto').classList.remove('active');
    $('btn-skip').classList.remove('active');
  }
  /* ---------------- 事件 ---------------- */
  $('btn-start').onclick = openNameInput;
  $('btn-continue').onclick = () => {
    const raw = localStorage.getItem('mw_auto');
    if (raw) restore(JSON.parse(raw));
  };
  $('btn-load').onclick = () => openSlots('load');
  $('btn-gallery').onclick = openGallery;
  $('btn-config').onclick = openConfig;
  $('t-save').onclick = (e) => { e.stopPropagation(); openSlots('save'); };
  $('t-load').onclick = (e) => { e.stopPropagation(); openSlots('load'); };
  $('t-config').onclick = (e) => { e.stopPropagation(); openConfig(); };
  $('t-clue').onclick = (e) => { e.stopPropagation(); openClues(); };
  $('t-title').onclick = (e) => { e.stopPropagation(); quickSave(); toTitle(); };
  $('btn-auto').onclick = (e) => {
    e.stopPropagation();
    S.auto = !S.auto;
    $('btn-auto').classList.toggle('active', S.auto);
    if (S.auto) scheduleAuto(); else clearTimeout(S.autoTimer);
  };
  $('btn-skip').onclick = (e) => {
    e.stopPropagation();
    S.skip = !S.skip;
    $('btn-skip').classList.toggle('active', S.skip);
    if (S.skip) { S.auto = true; CFG.autoDelay = 260; $('btn-auto').classList.add('active'); scheduleAuto(); }
    else stopAuto();
  };
  $('t-hide').onclick = (e) => {
    e.stopPropagation();
    S.hidden = !S.hidden;
    el.dialog.classList.toggle('hidden-ui', S.hidden);
    el.toolbar.classList.toggle('hidden-ui', S.hidden);
  };
  el.game.addEventListener('click', (e) => {
    if (e.target.closest('#toolbar') || e.target.closest('#choice-box') || e.target.closest('#modal')) return;
    if (S.hidden) { S.hidden = false; el.dialog.classList.remove('hidden-ui'); el.toolbar.classList.remove('hidden-ui'); return; }
    advance();
  });
  el.modal.addEventListener('click', (e) => { if (e.target === el.modal) closeModal(); });
  el.endContinue.onclick = () => {
    const next = el.endContinue.dataset.goto;
    if (!next) return;
    S.label = next; S.idx = 0;
    S.flags = Object.assign({}, S.flags);
    S.chars = {}; S.waitingChoice = false;
    el.charLayer.innerHTML = '';
    switchScreen('game');
    showCG(null); setFX(null);
    run();
  };
  $('end-load').onclick = () => {
    const raw = localStorage.getItem('mw_auto');
    if (raw) restore(JSON.parse(raw));
    else toTitle();
  };
  $('end-restart').onclick = openNameInput;
  $('end-title-btn').onclick = toTitle;
  document.addEventListener('keydown', (e) => {
    if (S.screen !== 'game') return;
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); advance(); }
    if (e.key === 'Control') S.skip = true;
  });
  document.addEventListener('keyup', (e) => { if (e.key === 'Control') S.skip = false; });
  /* ---------------- 启动 ---------------- */
  Object.keys(EXPRS).forEach(n => EXPRS[n].forEach(ex => { const i = new Image(); i.src = ASSET.char(n, ex); }));
  ['shop', 'mirrors', 'corridor', 'mirrorworld', 'hospital', 'ward', 'gallery', 'painting_town', 'theater'].forEach(b => { const i = new Image(); i.src = ASSET.bg(b); });
  $('btn-continue').classList.toggle('disabled', !localStorage.getItem('mw_auto'));
  switchScreen('title');
  playBGM('musicbox');
  window.MW = { closeModal };
})();
