/* 《深渊回廊》全三卷剧本验证：BFS 状态遍历 + 14 结局覆盖 + 素材引用检查 */
const fs = require('fs'), path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'js', 'story.js'));
require(path.join(__dirname, '..', 'js', 'story2.js'));
require(path.join(__dirname, '..', 'js', 'story3.js'));
const STORY = window.STORY;
const root = path.join(__dirname, '..');
const endings = new Set(), errors = [], assets = new Set(), visited = new Set();
let choiceNodes = 0, states = 0;

function checkAsset(p) {
  assets.add(p);
  if (!fs.existsSync(path.join(root, p))) errors.push('缺失素材 ' + p);
}
function needOK(need, flags) {
  if (!need) return true;
  if (Array.isArray(need)) return need.every(n => needOK(n, flags));
  if (need.startsWith('!')) return !flags[need.slice(1)];
  return !!flags[need];
}
const keyOf = (label, idx, flags) => label + '|' + idx + '|' + JSON.stringify(Object.keys(flags).sort().map(k => [k, flags[k]]));

// 探索 hub 只按固定顺序走一遍，跳过等价重访排列；推理、抉择与结局仍全分支遍历。
const HUB_ROUTES = {
  explore_hub: ['exp_shelf', 'exp_frame', 'midnight_mirror', 'exp_cloth', 'act4_torn', 'act3_death'],
  hub: ['h_intro', 'f_intro', 'revisit_3'],
  h_hub: ['h_nurse_station', 'h_rooms', 'h_confront', 'h_stairs', 'h_ward_talk'],
  g_hub: ['g_paint1', 'g_paint2', 'g_painting_day', 'g_talk', 'g_confront', 'g_death']
};

const queue = [{ label: STORY.start, idx: 0, flags: {} }];
while (queue.length) {
  if (++states > 400000) { errors.push('状态数异常'); break; }
  let { label, idx, flags } = queue.shift();
  let guard = 0;
  while (true) {
    if (++guard > 300) { errors.push('单状态指令溢出 @ ' + label); break; }
    const cmds = STORY.labels[label];
    if (!cmds) { errors.push('未知label ' + label); break; }
    if (idx >= cmds.length) { errors.push('越界 ' + label); break; }
    const c = cmds[idx];
    if (c.say) { idx++; continue; }
    if (c.bg) { checkAsset(`assets/bg/${c.bg}.png`); idx++; continue; }
    if (c.bgm !== undefined) { if (c.bgm) checkAsset(`assets/bgm/${c.bgm}.mp3`); idx++; continue; }
    if (c.show) { checkAsset(`assets/chars/cut/${c.show}_${c.expr || 'normal'}.png`); idx++; continue; }
    if (c.set) { flags = { ...flags, ...c.set }; idx++; continue; }
    if (c.add) {
      flags = { ...flags };
      Object.keys(c.add).forEach(k => flags[k] = (flags[k] || 0) + c.add[k]);
      idx++; continue;
    }
    if (c.clue || c.chapter || c.hide) { idx++; continue; }
    if (c.check === 'rewinds') {
      if ((flags.rewinds || 0) <= 0) { label = 'be1'; idx = 0; continue; }
      idx++; continue;
    }
    if (c.cg !== undefined) { if (c.cg) checkAsset(`assets/cg/${c.cg}.png`); idx++; continue; }
    if (c.choice) {
      choiceNodes++;
      const opts = c.choice.filter(o => needOK(o.need, flags) && !(o.text && o.text.includes('重访')));
      if (!opts.length) { errors.push('无可用选项 @ ' + label); break; }
      let branches = opts;
      if (HUB_ROUTES[label]) {
        const next = HUB_ROUTES[label].map(target => opts.find(o => o.goto === target)).find(Boolean);
        if (next) branches = [next];
      }
      branches.forEach(o => {
        let nf = { ...flags };
        if (o.add) Object.keys(o.add).forEach(k => nf[k] = (nf[k] || 0) + o.add[k]);
        if (o.set) Object.assign(nf, o.set);
        const k = keyOf(o.goto, 0, nf);
        if (!visited.has(k)) { visited.add(k); queue.push({ label: o.goto, idx: 0, flags: nf }); }
      });
      break;
    }
    if (c.goto) {
      const k = keyOf(c.goto, 0, flags);
      if (visited.has(k)) break;
      visited.add(k);
      label = c.goto; idx = 0; continue;
    }
    if (c.ending) {
      if (c.ending.cg) checkAsset(`assets/cg/${c.ending.cg}.png`);
      endings.add(c.ending.id);
      if (c.ending.continue) {
        const k = keyOf(c.ending.continue, 0, flags);
        if (!visited.has(k)) { visited.add(k); queue.push({ label: c.ending.continue, idx: 0, flags }); }
      }
      break;
    }
    if (c.fx !== undefined) { idx++; continue; }
    errors.push('未识别指令 @ ' + label + ' #' + idx + ' : ' + JSON.stringify(c).slice(0, 80));
    break;
  }
}

checkAsset('assets/cg/title.png');
console.log('=== 《深渊回廊》全三卷验证 ===');
console.log('遍历状态:', states, '| 选择点:', choiceNodes);
console.log('到达结局 (' + endings.size + '):', [...endings].sort().join(', '));
console.log('素材引用:', assets.size, '个');
const missing = ['be1', 'be2', 'be3', 'be_h', 'be_g', 'be_f', 'ne', 'ne2', 'ne3', 'ne_f', 'te', 'te2', 'te3', 'te_f'].filter(e => !endings.has(e));
if (missing.length) errors.push('未覆盖结局: ' + missing.join(','));
console.log(errors.length ? '❌ 问题:\n' + [...new Set(errors)].slice(0, 20).join('\n') : '✅ 全部通过：14 结局均可达、无死链、素材完整');
