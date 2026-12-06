/* ============================================================
 * 《深渊回廊》剧本 · 第二卷
 * 回廊中转站 hub + 第二副本《废弃医院 · 404 号病房》（阿骸）
 * ============================================================ */
Object.assign(window.STORY.labels, {

  /* ================= 回廊中转站 ================= */
  hub: [
    { bg: 'corridor' },
    { bgm: 'dark' },
    { fx: null },
    { say: 'system', text: '【回廊中转站。你的演出已被记录。请选择下一扇门。】' },
    { choice: [
      { text: '【重访】《镜中低语》', goto: 'revisit_1' },
      { text: '【前往】《废弃医院 · 404 号病房》', need: '!clear2', goto: 'h_intro' },
      { text: '【重访】《404 号病房》', need: 'clear2', goto: 'revisit_2' },
      { text: '【前往】《终末画廊》', need: 'unlocked3', goto: 'revisit_3' },
      { text: '【终局】《观众席》', need: 'clear3', goto: 'f_intro' },
      { text: '「听听镜子里的声音」', need: 'shard1', goto: 'talk_yj' },
      { text: '「握住那只缠绷带的手」', need: 'shard2', goto: 'talk_ah' },
      { text: '「看看那幅未干的画」', need: 'shard3', goto: 'talk_ym' }
    ] }
  ],

  revisit_1: [
    { set: { has_diary: false, has_smallmirror: false, has_plate: false, midnight_memory: false, rewound: false, retreated: false, sober: false, tender: false, know_meta: false, rewinds: 3 } },
    { say: 'narr', text: '你重新推开古董店的门。烛火一颤，仿佛有人在里面轻轻吸了口气。' },
    { goto: 'act1' }
  ],
  revisit_2: [
    { set: { h_card: false, h_roster: false, h_drug: false, h_met: false, h_rewound: false, h_sober: false, rewinds: 3 } },
    { goto: 'h_intro' }
  ],
  revisit_3: [
    { set: { g_view1: false, g_view2: false, g_view3: false, g_day_done: false, g_day_farewell: false, g_day_promise: false, g_rewound: false, g_sober: false, g_seen_self: false, rewinds: 3 } },
    { goto: 'g_intro' }
  ],

  talk_yj: [
    { bgm: 'musicbox' },
    { say: 'narr', text: '你指尖碰了碰腰间那面碎镜的残片。镜面亮起，映出他撑着额角的懒散模样。' },
    { say: 'yinjing', text: '又来看我了？……别误会，我没有在等。只是镜子里，除了等你，也没别的事可做。' },
    { say: 'yinjing', text: '医院那一夜，若有人问你疼不疼——别回答得太老实。回廊里，实话最贵，也最容易要命。' },
    { say: 'yinjing', text: '去吧。记得回来。……最后那句，不是店主的台词，是我的。' },
    { say: 'narr', text: '你正要收起碎片，他忽然隔着镜面抬了抬手，示意你别动。' },
    { say: 'yinjing', text: '等等。你脸侧沾了一点灰。' },
    { say: 'you', text: '哪里？' },
    { say: 'narr', text: '他的指尖没有碰你，只轻轻擦过镜面。镜中你的轮廓随之清晰，像有人替你拂去一层浮尘。' },
    { say: 'yinjing', text: '好了。只是擦镜子，别误会。……不过，你本人比镜子里耐看一点。' },
    { say: 'narr', text: '他说得随意，目光却仍停留在镜中的你身上，没有借这句话讨一个回答。' },
    { say: 'yinjing', text: '若真有一天出去，别总从别人的镜子里找自己。你也该好好看看自己。' },
    { say: 'narr', text: '碎片暗下去前，你看见他先移开了眼，把那一瞬近似告白的沉默，妥帖地留成了沉默。' },
    { goto: 'hub' }
  ],
  talk_ah: [
    { bgm: 'musicbox' },
    { say: 'narr', text: '你摊开手。一只缠着绷带的手从回廊的阴影里伸出来，迟疑了一下，才轻轻搭在你掌心。' },
    { say: 'ahai', text: '……不疼。你不用每次都确认。' },
    { say: 'narr', text: '胸口随即传来一阵细微的灼意——他又在说反话。你没有拆穿，只是把他的手指一根根收拢握紧。' },
    { say: 'ahai', text: '……这样，比较不疼。' },
    { say: 'ahai', text: '画廊那个人，别看他画画的样子，看他画框的背面。温柔的人藏东西，都藏在最温柔的地方。' },
    { say: 'narr', text: '话说完了，你们却都没有松手。回廊阴冷，他掌心那一点温度便显得过分清楚。' },
    { say: 'ahai', text: '手这么冷，也不说。' },
    { say: 'you', text: '你不也一样，疼了从来不说？' },
    { say: 'ahai', text: '……那今天，我们都说一次实话。' },
    { say: 'narr', text: '他低头看着你们交握的手，拇指在你手背上极轻地停了一下，又克制地收住。' },
    { say: 'ahai', text: '我怕你哪天不回来。不是怕没人分火。只是怕等不到你。' },
    { say: 'narr', text: '说完，他先松开手，像给自己留好了退路，却把掌心朝上，仍停在你一伸手就能碰到的位置。' },
    { say: 'ahai', text: '实话只说一次。……别记太久。' },
    { goto: 'hub' }
  ],
  talk_ym: [
    { bgm: 'musicbox' },
    { say: 'narr', text: '回廊的墙上多了一幅未干的小画：一盏灯，一扇敞开的门。没有署名，只有角落一点将熄的暖色。' },
    { say: 'yanmo', text: '喜欢吗？我现在只画"明天"了。画死者画得太久，差点忘了活人是什么颜色。' },
    { say: 'yanmo', text: '最后一扇门后，别听它说话。它最擅长的，是把你想要的东西，说成你应得的东西。' },
    { say: 'yanmo', text: '如果回来，告诉我一声。我把这幅画补完——画上再加一个人。' },
    { say: 'narr', text: '他洗净一支最细的笔，递到你面前，自己退开半步，把门边的一小块空白让给你。' },
    { say: 'yanmo', text: '这里，留给你。只添一笔也可以。我不想连你的明天都替你画好。' },
    { say: 'you', text: '你握着笔，在门框上补了一道有些歪的高光。' },
    { say: 'yanmo', text: '别擦。这一笔最像活人。完美的线会停住，歪一点，反而像还要往前。' },
    { say: 'narr', text: '他没有修改你的笔迹，只在旁边添了一盏很小的灯，灯光恰好接住那道歪斜的亮线。' },
    { say: 'yanmo', text: '以后回来，先认这盏灯。就算我不在，它也会替我把门留着。' },
    { say: 'you', text: '如果我没回来呢？' },
    { say: 'yanmo', text: '那我就等画干。等是画家的功课；把人留下，不是。' },
    { goto: 'hub' }
  ],

  /* ================= 第二副本 · 入局 ================= */
  h_intro: [
    { chapter: '第二副本', title: '404 号病房' },
    { bg: 'hospital' },
    { bgm: 'dark' },
    { say: 'narr', text: '门后是医院。消毒水味里混着一丝焦糊，像有人把旧火灾折进了墙缝。' },
    { say: 'system', text: '【副本《废弃医院 · 404 号病房》。通关条件：找到 404 号病人，替他办理出院。】' },
    { say: 'system', text: '【院规一：配合护士查房。院规二：本院没有 404 病房。院规三：如见到 404，请相信它存在。】' },
    { say: 'you', text: '（没有 404……见到又要相信它存在？这医院的规定，本身就在生病。）' },
    { say: 'narr', text: '走廊尽头的绿灯一明一暗。护士站亮着一盏台灯，灯下没有人，只有一本摊开的值班册，纸页在无风自动。' },
    { say: 'system', text: '【查房倒计时，永远在接近。请尽快探索。】' },
    { goto: 'h_hub' }
  ],

  h_hub: [
    { choice: [
      { text: '【护士站】翻看病历架', need: '!h_card', goto: 'h_nurse_station' },
      { text: '【病房区】听听病房里的声音', need: '!h_roster', goto: 'h_rooms' },
      { text: '【楼梯间】寻找不存在的 404', goto: 'h_stairs' },
      { text: '【404 病房】与病人谈谈出院', need: 'h_met', goto: 'h_ward_talk' },
      { text: '当面质问阿骸：「这场火，到底是怎么回事？」', need: 'h_rewound', goto: 'h_confront' }
    ] }
  ],

  h_nurse_station: [
    { say: 'narr', text: '病历架上的卡片按编号排列，唯独最末一格突出来半截，像有人匆忙塞回去的。' },
    { say: 'narr', text: '你抽出来。卡片上的字迹还很新，新得像是刚刚才写下——' },
    { say: 'system', text: '「姓名：你。床号：413。诊断：存活。」' },
    { say: 'you', text: '（我的病历？我什么时候住的院……而且，"诊断：存活"是什么病？存活，是这家医院要治的东西吗？）' },
    { clue: { id: 'h_card', name: '你的病历卡', desc: '姓名是你，诊断是「存活」。在这家医院，活着是一种需要被治疗的病。' } },
    { set: { h_card: true } },
    { say: 'narr', text: '值班册被风翻到最后一页。整页的排班表都被墨涂黑，只剩一行小字：' },
    { say: 'system', text: '「清道夫值班：阿骸。职责：焚烧。」' },
    { clue: { id: 'h_roster_clue', name: '被涂黑的值班册', desc: '「清道夫值班：阿骸。职责：焚烧。」清道夫是什么？他要烧的，又是什么？' } },
    { goto: 'h_hub' }
  ],

  h_rooms: [
    { say: 'narr', text: '你一间间走过病房。411 里，一个男人面壁站着，一遍一遍地数：十一、十二、十一、十二……永远数不到十三。' },
    { say: 'narr', text: '412 里，一个女人对着镜子梳头，梳一下，镜外的她就透明一分。她冲你笑：「别学我，我数错了。」' },
    { say: 'you', text: '（他们……都是玩家。和我一样走进来的人。）' },
    { say: 'narr', text: '411 的男人忽然停下数数，头也不回地加了一句：' },
    { say: 'narr', text: '「那个人把出口烧出来了。火那么大，门都亮了。可他看看我们，又自己走回去了。」' },
    { say: 'you', text: '（把出口烧出来，又自己走回去……为什么？）' },
    { clue: { id: 'h_witness', name: '411 病房的证词', desc: '「那个人把出口烧出来了，又自己走回去了。」——有人曾经能离开，却选择留下。' } },
    { set: { h_roster: true } },
    { say: 'narr', text: '话音落下的瞬间，整条走廊的灯管同时嗡鸣。远处，响起了鞋跟声。' },
    { goto: 'h_nurse_visit' }
  ],

  /* ---------------- 查房事件（必死教学） ---------------- */
  h_nurse_visit: [
    { bgm: 'heartbeat' },
    { fx: 'shake' },
    { say: 'narr', text: '鞋跟声停在你背后。你不敢回头，因为走廊所有玻璃窗的反光里，都没有人。' },
    { say: 'system', text: '「查——房——了。这位病人，你疼吗？」' },
    { say: 'you', text: '（院规说配合查房。可她连脸都没有……我该怎么答？）' },
    { choice: [
      { text: '说实话：「不疼。」', goto: 'h_death' },
      { text: '说实话：「有点害怕。」', goto: 'h_death' }
    ] }
  ],

  h_death: [
    { fx: 'shake' },
    { say: 'narr', text: '「不疼？害怕？」她的声音忽然贴到你耳边，像一根冰凉的针。' },
    { say: 'system', text: '「那就是病了。得治。」' },
    { say: 'narr', text: '你听见推床的轮子声。四肢不知何时已经不能动了，天花板上的灯管一盏一盏向后退，像一条被拉直的白线。' },
    { say: 'narr', text: '最后一盏灯熄灭前，你看见她胸牌上的两个字：痊愈。' },
    { bgm: null },
    { goto: 'h_replay' }
  ],

  h_replay: [
    { check: 'rewinds' },
    { chapter: '死亡回放', title: '第几次查房？' },
    { bg: 'mirrorworld' },
    { bgm: 'dark' },
    { fx: 'replay' },
    { say: 'system', text: '【死亡回放已启动。找出被剪辑的异常点，即可回溯。】' },
    { say: 'narr', text: '碎镜片里重播着刚才的画面——' },
    { say: 'narr', text: '「鞋跟声停在你背后。玻璃窗的反光里没有人。她问：这位病人，你疼吗？」' },
    { say: 'narr', text: '「推床的轮子声。天花板后退。胸牌上写着：痊愈。」' },
    { say: 'narr', text: '「在声音的最末尾，极轻、极快，她补了半句被剪掉的话——」' },
    { say: 'system', text: '「……又见面了。」' },
    { say: 'you', text: '（又？）' },
    { goto: 'h_replay_choice' }
  ],

  h_replay_choice: [
    { choice: [
      { text: '「又见面了」——她记得我。她记得每一次回溯。', add: { rewinds: -1 }, goto: 'h_replay_ok' },
      { text: '胸牌上的「痊愈」——护士不该有名字以外的字。', add: { rewinds: -1 }, goto: 'h_replay_ng' },
      { text: '玻璃反光里没有人——她本来就不是人。', add: { rewinds: -1 }, goto: 'h_replay_ng' }
    ] }
  ],

  h_replay_ng: [
    { fx: 'glitch' },
    { say: 'system', text: '【判定：误读。记忆污染加深。】' },
    { check: 'rewinds' },
    { say: 'narr', text: '针扎般的疼痛里，你被迫再看一遍。鞋跟声、推床声、那半句被剪掉的话。' },
    { goto: 'h_replay_choice' }
  ],

  h_replay_ok: [
    { fx: null },
    { say: 'you', text: '（对。古董店的殷镜不记得回溯，可这个护士记得。她说的不是"查房"，是"又见面了"——）' },
    { say: 'you', text: '（在这家医院，我死过的每一次，她都数着。）' },
    { say: 'system', text: '【异常点确认。回溯启动。】' },
    { set: { h_rewound: true } },
    { say: 'narr', text: '胶片倒卷。你重新站回走廊，鞋跟声还远。你忽然明白了院规的意思——' },
    { say: 'you', text: '（实话是治疗，谎言才是药。她问"疼吗"，我要答的，是"疼"。）' },
    { bgm: 'heartbeat' },
    { say: 'system', text: '「查——房——了。这位病人，你疼吗？」' },
    { choice: [
      { text: '说谎：「疼。浑身都疼。」', goto: 'h_lie_pass' },
      { text: '说实话：「不疼。」', goto: 'h_death' }
    ] }
  ],

  h_lie_pass: [
    { bgm: null },
    { say: 'narr', text: '鞋跟声静了几秒。然后，一只过分苍白的手把什么塞进你掌心——一粒白色药片。' },
    { say: 'system', text: '「乖。吃药。……疼的病人，才是好病人。」' },
    { say: 'narr', text: '鞋跟声远去。你摊开手，药片在掌心微微发烫，像一粒缩小的火种。' },
    { clue: { id: 'h_drug', name: '白色药片', desc: '护士给的"药"。摸起来不像药，像一粒冷却的火。' } },
    { set: { h_drug: true } },
    { goto: 'h_hub' }
  ],

  /* ---------------- 404 病房 ---------------- */
  h_stairs: [
    { bgm: 'dark' },
    { say: 'narr', text: '楼层导览上，四层之后就是天台。没有 404。你想起院规三——如见到 404，请相信它存在。' },
    { say: 'narr', text: '你走进楼梯间，一层一层数台阶。十一、十二——' },
    { say: 'you', text: '（411 的男人数不到的，是第十三阶。那就……替他数下去。）' },
    { say: 'narr', text: '「十三。」你数出声。楼梯间的墙，在你面前悄无声息地滑开一道门缝。' },
    { bg: 'ward' },
    { say: 'narr', text: '404 病房。束带床上躺着一个缠满绷带的人，听见你的脚步，他露出的一只眼睛缓缓睁开。' },
    { say: 'narr', text: '床头卡槽里插着病历卡：「404 床。姓名：阿骸。诊断：火。」' },
    { show: 'ahai', expr: 'normal', pos: 'center' },
    { say: 'ahai', text: '……回去。这里不接收新病人。' },
    { say: 'you', text: '我不是病人。我是来替你办出院的。' },
    { say: 'ahai', text: '出院？' },
    { say: 'narr', text: '他像是听到了什么很旧很旧的词，沉默了很久。' },
    { say: 'ahai', text: '别白费力气。我出不去的。……而且，我不疼，你也不用觉得可惜。' },
    { fx: 'glitch' },
    { say: 'narr', text: '话音落下的同时，你的胸口毫无预兆地一灼——像有人把一块烧红的炭，按在了你的肋骨内侧。' },
    { say: 'you', text: '（好疼……等等。我疼的位置，和他手按着的位置，一模一样。）' },
    { say: 'you', text: '（他说"不疼"。可我在疼。）' },
    { set: { h_met: true } },
    { say: 'ahai', text: '怎么了？你的表情，像被人打了一拳。' },
    { say: 'you', text: '没什么。……只是忽然很想知道，你说"不疼"的时候，到底是谁在疼。' },
    { goto: 'h_hub' }
  ],

  h_ward_talk: [
    { show: 'ahai', expr: 'normal', pos: 'center' },
    { say: 'ahai', text: '又来？你这个人，不听劝。' },
    { say: 'you', text: '墙上那扇窗，是画上去的吧。画得很好，云都像在动。' },
    { say: 'narr', text: '他顺着你的视线看了一眼那扇假窗，眼神软了一瞬，又迅速冷回去。' },
    { say: 'ahai', text: '……一个很久没见的朋友画的。他说，病房里要是没有天，病人会忘了外面。' },
    { say: 'you', text: '（画家。……这家医院，和别的地方，原来是连着的。）' },
    { say: 'ahai', text: '出院的事，别再提了。有些门，开了比关着更糟。' },
    { goto: 'h_hub' }
  ],

  /* ---------------- 对峙与推理 ---------------- */
  h_confront: [
    { chapter: '病房夜话', title: '火的供词' },
    { bg: 'ward' },
    { bgm: 'heartbeat' },
    { show: 'ahai', expr: 'normal', pos: 'center' },
    { say: 'you', text: '阿骸。护士记得我的每一次死亡。所以她给我药，夸我是"好病人"。' },
    { say: 'you', text: '可你不一样。你说"不疼"的时候，疼会跑到我身上。这座医院里，只有你的东西是真的。' },
    { say: 'you', text: '所以告诉我——值班册上写"清道夫值班：阿骸，职责：焚烧"。411 说，有人烧开了出口，又自己走了回去。' },
    { say: 'narr', text: '绷带下，他的呼吸停了半拍。' },
    { say: 'ahai', text: '……你想说什么？' },
    { choice: [
      { text: '「你是放火烧死病人的凶手，被罚永远躺在这里。」', goto: 'h_reason_ng' },
      { text: '「你是上一任清道夫。你烧的是系统豢养的东西，不是病人。你走回去，是因为不能把其他人留给它。」', goto: 'h_sober' },
      { text: '「你只是一个普通病人，什么清道夫，是医院编的。」', goto: 'h_reason_ng' }
    ] }
  ],

  h_reason_ng: [
    { fx: 'shake' },
    { show: 'ahai', expr: 'pain' },
    { say: 'narr', text: '他猛地撑起身子，绷带下渗出暗色。你胸口的灼痛骤然加剧，像整片肋骨被点着。' },
    { say: 'ahai', text: '原来你也是来念判决书的。……滚出去。' },
    { say: 'narr', text: '病房的灯骤然全亮，亮得像手术台。鞋跟声从走廊尽头密密麻麻地响起——不止一个护士。' },
    { say: 'system', text: '「413 床病人，情绪不稳，需要加大剂量。」' },
    { goto: 'be_hospital' }
  ],

  h_sober: [
    { bgm: 'musicbox' },
    { show: 'ahai', expr: 'pain' },
    { fx: 'glitch' },
    { say: 'narr', text: '你胸口的灼痛，忽然退了。像一场烧了很多年的火，第一次被人浇了一捧水。' },
    { say: 'ahai', text: '……你凭什么知道。' },
    { say: 'you', text: '凭你疼。凶手不会为死者疼这么多年。' },
    { say: 'narr', text: '他怔住。那只露出的眼睛里，有什么东西碎开了，又有什么东西，慢慢地聚拢回来。' },
    { show: 'ahai', expr: 'normal' },
    { say: 'ahai', text: '它养了一批"东西"，穿着病人的皮。我奉命烧，烧到最后一天，发现真正的病人也被关在里面。' },
    { say: 'ahai', text: '我把出口烧出来，让他们走。然后它问我，要不要把火也烧到我自己身上。我说，好。' },
    { say: 'you', text: '（所以他就留下来了。一直在烧，一直"不疼"。）' },
    { say: 'ahai', text: '听着，系统让你替我办出院，是个局。清道夫不能没有——替我出院的人，要留下来接班。' },
    { say: 'you', text: '（果然。它给的任务，从来都不是救赎，是交接。和镜子一模一样。）' },
    { say: 'ahai', text: '所以，趁还能走，你自己走。别回头。' },
    { goto: 'h_after_rounds' }
  ],

  /* ---------------- 查房后的走廊：识别系统剪辑（新增） ---------------- */
  h_after_rounds: [
    { chapter: '清醒之后', title: '查房后的走廊' },
    { bg: 'hospital' },
    { say: 'narr', text: '你把病房门推开。查房后的走廊空得反常，阿骸仍坐在束带床沿，声音却顺着共感跟到了你身旁。' },
    { say: 'ahai', text: '别急着相信你刚才看见的真相。它让你清醒，也可能只是想让你按另一种方式继续演。' },
    { say: 'narr', text: '他用缠着绷带的指尖敲了敲床栏。两下。走廊尽头，那盏接触不良的灯也跟着闪了两下。' },
    { say: 'ahai', text: '系统剪辑，不是把假的塞进真的里。那样太容易被发现。' },
    { say: 'ahai', text: '它剪掉一秒，再让你的眼睛替它补完因果。别找画面的裂缝，它补得比谁都好。' },
    { say: 'you', text: '那要找什么？' },
    { say: 'ahai', text: '找顺序。找身体先知道、画面后来才知道的那半拍。' },
    { say: 'system', text: '【查房记录：413 床病人自愿配合治疗。无人抗拒。】' },
    { say: 'narr', text: '广播响起之前，你胸口的灼痛忽然缩紧；半拍之后，「无人抗拒」四个字才贴着耳膜落下。' },
    { say: 'you', text: '疼先来，系统的解释后到。……刚才被剪掉的，是有人说过「不愿意」？' },
    { say: 'ahai', text: '对。声音能重配，画面能倒放。可共感里的抗拒，总比它的台词早一步。' },
    { say: 'narr', text: '他解开袖口最外圈的一截绷带。旧烧伤没有流血，只随着广播的音节，一明一暗地发烫。' },
    { say: 'ahai', text: '共感不是把疼寄给你，也不是让你替我受罚。' },
    { say: 'ahai', text: '它只是把我没能说出口的「不愿意」，送到一个还愿意听的人那里。' },
    { say: 'narr', text: '走廊灯光又闪。护士的残影从远处掠过，那句「你疼吗」被剪成三个不连贯的音节。' },
    { choice: [
      { text: '「接缝在顺序里：共感先抗拒，系统后配音。」', goto: 'h_edit_seen' },
      { text: '「接缝在灯光里：灯每闪一次，就丢了一段记忆。」', goto: 'h_edit_missed' }
    ] }
  ],

  h_edit_seen: [
    { say: 'you', text: '护士的问话可以重录，灯也可以配合它闪。只有你先于广播传来的疼，无法倒着发生。' },
    { say: 'ahai', text: '对。以后别先问哪一幕像假的。先问，哪一份感受来得比解释更早。' },
    { goto: 'h_after_rounds_end' }
  ],

  h_edit_missed: [
    { say: 'narr', text: '阿骸摇头，没有责怪。他只把床栏再敲一下；你的胸口先一热，灯光随后才闪。' },
    { say: 'ahai', text: '灯闪是它故意给你看的提示。真正的缝在这里——共感先发生，系统的解释慢了半拍。' },
    { goto: 'h_after_rounds_end' }
  ],

  h_after_rounds_end: [
    { say: 'narr', text: '鞋跟的残影被墙面吞了回去。你第一次觉得，死亡回放不只是寻找答案，也是在辨认谁有权讲述你的死亡。' },
    { say: 'ahai', text: '下一场演出，它也许会剪掉你的拒绝，只留下你点头的那一秒。' },
    { say: 'you', text: '那我怎么知道，哪一个决定才是我的？' },
    { say: 'ahai', text: '先问自己，疼从哪来。别急着给它一个像样的理由。理由最容易被剪辑，感受不会。' },
    { say: 'narr', text: '胸口的灼痛从尖锐变得平稳，像有人把手覆在火上，不再命令它熄灭，只陪它慢慢降温。' },
    { say: 'ahai', text: '如果有一天，我又只说「不疼」——' },
    { say: 'you', text: '我会先听你身体里的那句实话。也会把我自己的疼，照实告诉你。' },
    { say: 'narr', text: '他看了你半晌，轻轻笑了一下。共感里没有谎言被拆穿的刺痛，只有一小段不必再剪辑的安静。' },
    { bg: 'ward' },
    { choice: [
      { text: '替他办出院。至少，我能活着离开。', goto: 'ne_hospital' },
      { text: '不办了。我握住他的手：「这次，火分我一半。」', goto: 'te_hospital' }
    ] }
  ],

  ne_hospital: [
    { say: 'narr', text: '你在出院单上签下名字。笔尖划过纸面的声音，像谁在很远的地方，轻轻叹了口气。' },
    { say: 'ahai', text: '嗯。这样就好。' },
    { say: 'narr', text: '他重新躺回束带里，把脸转向那扇画上去的窗。你走到病房门口时，听见他很轻地说了一句——' },
    { say: 'ahai', text: '这次，终于不是我看着别人走了。' },
    { say: 'narr', text: '你胸口忽然一空。那股陪伴了你一整夜的灼痛消失了。你后来才知道，那不是痊愈，是共感断了。' },
    { set: { clear2: true, unlocked3: true } },
    { ending: { id: 'ne2', type: 'NE', title: '出院者', cg: 'clear_end', text: '你出院了，他留下了。共感断掉的那一刻，你才真正明白他有多疼。——回廊里，多了一扇通往画廊的门。', continue: 'hub' } }
  ],

  te_hospital: [
    { bgm: 'heartbeat' },
    { say: 'narr', text: '你没有碰出院单。你走到床边，把手覆在他缠着绷带的手上。' },
    { say: 'ahai', text: '你干什么？放开。你会疼——' },
    { say: 'you', text: '我知道。我感受得到你，那就说明，火也分得到我身上。' },
    { say: 'you', text: '你当年把门烧出来，让所有人走。今天换我，把门再烧开一次——这次，你也走。' },
    { say: 'narr', text: '你把那粒白色药片按进他掌心。药片遇热即燃，一簇安静的白色火苗，从你们交握的手之间升了起来。' },
    { fx: 'shake' },
    { say: 'narr', text: '火舌舔过束带，束带寸寸断裂；舔过绷带，绷带如雪剥落。灼痛顺着共感涌进你的身体——你没有松手。' },
    { say: 'ahai', text: '……疼就说。别学我。' },
    { say: 'you', text: '疼。很疼。……所以你也别再说"不疼"了。' },
    { say: 'narr', text: '他忽然笑了。你第一次听见他笑，低低的，像灰烬里最后一点温暖的响动。' },
    { cg: 'ahai_end' },
    { bgm: 'musicbox' },
    { say: 'narr', text: '火光里，墙上那扇画上去的窗，忽然透出真正的天光。画的云，开始流动。' },
    { say: 'ahai', text: '天亮了。……原来天亮，是这个颜色。' },
    { say: 'system', text: '【异常通关确认。清道夫职位：永久出缺。获得真相碎片 · 火。】' },
    { say: 'narr', text: '碎片里，你看见年轻的他站在火场中央，对镜头外的什么说：「要烧就烧我。他们，我一个都不给。」' },
    { set: { clear2: true, unlocked3: true, shard2: true } },
    { ending: { id: 'te2', type: 'TE', title: '共感', cg: 'ahai_end', text: '你分走了一半的火，也分走了他全部的孤独。医院第一次失去了它的清道夫，而你多了一个会在回廊里等你的、缠绷带的人。——《终末画廊》已解锁。', continue: 'hub' } }
  ],

  be_hospital: [
    { bgm: null },
    { fx: 'shake' },
    { say: 'narr', text: '推床的轮子声。天花板一盏盏后退。这一次，没有人喊停。' },
    { say: 'narr', text: '你最后听见的，是病历卡被划掉的沙沙声。有人在「诊断：存活」上画了一道横线，端端正正地改写——' },
    { say: 'system', text: '「痊愈。」' },
    { say: 'narr', text: '后来，411 病房的男人数台阶时，隔壁新搬来一个病人。她不说话，只是每天夜里，轻轻拍着墙，像在敲一扇没人记得的门。' },
    { ending: { id: 'be_h', type: 'BE', title: '接受治疗', cg: null, text: '在这家医院，实话是治疗，谎言才是药；而"痊愈"，是永远留下来。——提示：护士面前说谎，阿骸面前说真话。' } }
  ]
});
