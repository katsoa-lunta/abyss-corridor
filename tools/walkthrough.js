/* 全 TE 速通走查：按攻略 goto 序列自动选择，定位 te_f 断点 */
const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'js', 'story.js'));
require(path.join(__dirname, '..', 'js', 'story2.js'));
require(path.join(__dirname, '..', 'js', 'story3.js'));
const STORY = window.STORY;

// 攻略：按列表优先级选择尚未走过的目标；覆盖全部新增段与全 TE 主路线。
const ROUTE = [
  'exp_shelf', 'exp_frame', 'midnight_mirror', 'exp_cloth', 'cloth_open', 'act3_death',
  'replay_correct', 'act4_torn', 'act6_sober', 'sober_soft', 'te_mirror',
  'talk_yj', 'h_intro', 'h_nurse_station', 'h_rooms', 'h_stairs', 'h_ward_talk',
  'h_replay_ok', 'h_lie_pass', 'h_confront', 'h_sober', 'h_edit_seen', 'te_hospital',
  'talk_ah', 'revisit_3', 'g_paint1', 'g_paint2', 'g_painting_day', 'g_day_farewell',
  'g_death', 'g_replay_ok', 'g_talk', 'g_confront', 'g_sober', 'te_gallery',
  'talk_ym', 'f_intro', 'te_final'
];
function needOK(need, f) {
  if (!need) return true;
  if (Array.isArray(need)) return need.every(n => needOK(n, f));
  if (need.startsWith('!')) return !f[need.slice(1)];
  return !!f[need];
}
let label = STORY.start, idx = 0, flags = {}, steps = 0;
const done = new Set();
const visited = new Set();
const log = [];
const endingsSeen = [];
while (steps++ < 4000) {
  visited.add(label);
  const cmds = STORY.labels[label];
  if (!cmds) { console.log('❌ 未知label', label); break; }
  const c = cmds[idx];
  if (!c) { console.log('❌ 越界', label, idx); break; }
  if (c.say) { idx++; continue; }
  if (c.set) { flags = { ...flags, ...c.set }; idx++; continue; }
  if (c.add) { flags = { ...flags }; for (const k in c.add) flags[k] = (flags[k] || 0) + c.add[k]; idx++; continue; }
  if (c.check === 'rewinds') { if ((flags.rewinds || 0) <= 0) { label = 'be1'; idx = 0; } else idx++; continue; }
  if (c.choice) {
    const avail = c.choice.filter(o => needOK(o.need, flags));
    let pick = null;
    for (const target of ROUTE) {
      if (done.has(target)) continue;
      pick = avail.find(o => o.goto === target) || null;
      if (pick) break;
    }
    if (!pick) pick = avail.find(o => /sober|_ok$|_pass$|act6|^te_/.test(o.goto) && !done.has(o.goto));
    if (!pick) pick = avail.find(o => !/^be|_ng$|_wrong$/.test(o.goto) && !done.has(o.goto));
    if (!pick) pick = avail.find(o => ROUTE.includes(o.goto));
    if (!pick) {
      console.log('❌ 断点 @', label, '| 可选:', avail.map(o => o.goto).join(', '));
      break;
    }
    done.add(pick.goto);
    log.push(label + ' -> ' + pick.goto);
    if (pick.add) for (const k in pick.add) flags[k] = (flags[k] || 0) + pick.add[k];
    if (pick.set) Object.assign(flags, pick.set);
    label = pick.goto; idx = 0; continue;
  }
  if (c.goto) { label = c.goto; idx = 0; continue; }
  if (c.ending) {
    endingsSeen.push(c.ending.id);
    console.log('◆ 结局:', c.ending.id, '| shards:', ['shard1', 'shard2', 'shard3'].map(k => k + '=' + !!flags[k]).join(' '));
    if (c.ending.continue) { label = c.ending.continue; idx = 0; continue; }
    break;
  }
  idx++;
}
console.log('完整路线:', log.join(' → '));

const expectedEndings = ['te', 'te2', 'te3', 'te_f'];
const requiredScenes = [
  'midnight_mirror', 'talk_yj', 'h_after_rounds', 'h_edit_seen', 'talk_ah',
  'g_painting_day', 'g_day_farewell', 'g_day_return', 'talk_ym', 'te_final'
];
const missingScenes = requiredScenes.filter(label => !visited.has(label));
const ok = steps <= 4000
  && JSON.stringify(endingsSeen) === JSON.stringify(expectedEndings)
  && ['shard1', 'shard2', 'shard3'].every(k => flags[k] === true)
  && missingScenes.length === 0;
console.log('结局序列:', endingsSeen.join(' → ') || '(未抵达结局)');
console.log('新增段覆盖:', requiredScenes.map(label => label + '=' + visited.has(label)).join(' '));
if (!ok) {
  console.error('❌ 全 TE 走查失败', { steps, endingsSeen, missingScenes, shards: { shard1: !!flags.shard1, shard2: !!flags.shard2, shard3: !!flags.shard3 } });
  process.exitCode = 1;
} else {
  console.log(`✅ 全 TE 走查通过：${steps - 1} 步，三碎片齐备，新增段全部覆盖。`);
}
