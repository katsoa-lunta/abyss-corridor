/* 全 TE 速通走查：按攻略 goto 序列自动选择，定位 te_f 断点 */
const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'js', 'story.js'));
require(path.join(__dirname, '..', 'js', 'story2.js'));
require(path.join(__dirname, '..', 'js', 'story3.js'));
const STORY = window.STORY;

// 攻略：每个选择点希望去的 label（按顺序匹配，匹配到即走）
const ROUTE = [
  'exp_shelf', 'exp_frame', 'cloth_open', 'cloth_get', 'act3_death',
  'replay_correct', 'act4_torn', 'act6_sober', 'sober_soft', 'sober_end', 'te_mirror',
  'h_intro', 'h_nurse_station', 'h_rooms', 'h_stairs', 'h_ward_talk',
  'h_replay_ok', 'h_lie_pass', 'h_confront', 'h_sober', 'te_hospital',
  'revisit_3', 'g_intro', 'g_paint1', 'g_paint2', 'g_talk', 'g_death', 'g_replay_ok', 'g_confront', 'g_sober', 'te_gallery',
  'f_intro', 'te_f'
];
function needOK(need, f) {
  if (!need) return true;
  if (Array.isArray(need)) return need.every(n => needOK(n, f));
  if (need.startsWith('!')) return !f[need.slice(1)];
  return !!f[need];
}
let label = STORY.start, idx = 0, flags = {}, steps = 0;
const done = new Set();
const log = [];
while (steps++ < 2000) {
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
    let pick = avail.find(o => ROUTE.includes(o.goto) && !done.has(o.goto));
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
    console.log('◆ 结局:', c.ending.id, '| shards:', ['shard1', 'shard2', 'shard3'].map(k => k + '=' + !!flags[k]).join(' '));
    if (c.ending.continue) { label = c.ending.continue; idx = 0; continue; }
    break;
  }
  idx++;
}
console.log('路径:', log.join(' → '));
