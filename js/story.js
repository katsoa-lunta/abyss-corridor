/* ============================================================
 * 《深渊回廊 · 镜中低语》 剧本
 * 悬疑恐怖无限流 / 微乙游 / 信任怀疑双轨(隐藏) / 死亡回放 / 谎言标记
 *
 * 指令（在本项目引擎中）：
 *  {bg}/{bgm}/{chapter}/{show}/{hide}/{say}/{choice}/{goto}/{cg}/{ending}
 *  {set:{flag:true}}        设置剧情标志
 *  {clue:{id,name,desc}}    获得线索（物品栏）
 *  {lie:true} 作为 say 属性  该句台词附带"谎言 glitch"暗示
 *  {fx:'replay'|'glitch'|'shake'|null}  画面演出
 *  {add:{rewinds:-1}}       数值增减（回溯次数等）
 *  {check:'rewinds'}        回溯次数<=0 → 跳 BE1，否则继续
 *  choice 选项支持 need:'flag' / need:'!flag'（不满足则隐藏）
 * ============================================================ */
window.STORY = {
  start: 'prologue',
  labels: {

    /* ================= 序章 · 讣告 ================= */
    prologue: [
      { set: { rewinds: 3 } },
      { bgm: 'dark' },
      { chapter: '序章', title: '讣 告' },
      { bg: 'corridor' },
      { say: 'narr', text: '三天前，你收到一封没有寄件人的信。' },
      { say: 'narr', text: '信封是素白的，纸页却厚实得像一块碑。上面只有一行印刷体——' },
      { say: 'system', text: '「沉痛悼念 故 你 女士。告别仪式：无限期。」' },
      { say: 'you', text: '（……恶劣的玩笑。我把它扔进了碎纸机。）' },
      { say: 'narr', text: '可是碎纸机停了。纸屑在出口处拼回完整的一页，像时间倒着走了一遍。' },
      { say: 'narr', text: '当晚，加班结束的你走进电梯。轿厢里的镜子蒙着雾，你伸手去擦——' },
      { say: 'narr', text: '镜面里，你自己的手，先一步抬了起来。' },
      { say: 'you', text: '——！' },
      { fx: 'shake' },
      { say: 'narr', text: '失重。灯光一节节熄灭。最后听见的，是镜中那个你，轻轻笑了一声。' },
      { bgm: null },
      { say: 'narr', text: '你死了。至少，讣告上是这么写的。' },
      { goto: 'corridor' }
    ],

    /* ================= 回廊 ================= */
    corridor: [
      { bgm: 'dark' },
      { bg: 'corridor' },
      { say: 'narr', text: '再睁眼时，你站在一条没有尽头的回廊里。两侧悬浮着无数扇门，门缝里渗出颜色各异的光。' },
      { say: 'system', text: '【欢迎来到深渊回廊。】' },
      { say: 'system', text: '【你已死亡。通关副本，积攒积分，即可复活。失败，即永久死亡。】' },
      { say: 'you', text: '（复活……也就是说，我还有机会回去。）' },
      { say: 'system', text: '【附加条款：回廊中，请谨慎对待每一次「信任」。它可能是桥，也可能是饵。】' },
      { say: 'narr', text: '那声音顿了顿，像是被人掐断了一瞬，又若无其事地继续。' },
      { say: 'system', text: '【检测到未知注视。请勿回头。请勿回应低语。请勿——】' },
      { fx: 'glitch' },
      { say: 'system', text: '【——请尽情享受演出。】', lie: true },
      { say: 'you', text: '（刚才那句……和前面的语气，不一样。）' },
      { say: 'narr', text: '你面前的一扇门缓缓打开。门后是一间烛火摇曳的古董店。' },
      { say: 'system', text: '【第一副本：《镜中低语》。通关条件：找到「真实之镜」并打碎它。限时 60 分钟。】' },
      { goto: 'act1' }
    ],

    /* ================= 第一幕 · 入局 ================= */
    act1: [
      { chapter: '第一幕', title: '入 局' },
      { bg: 'shop' },
      { bgm: 'musicbox' },
      { say: 'narr', text: '门在你身后消失。古董店里浮着陈年的檀香味，一座老座钟的钟摆，晃得极慢，慢得不像在计时，像在数你的呼吸。' },
      { say: 'narr', text: '柜台后站着一个人。墨青长衫，烛光只肯照亮他半张脸。' },
      { show: 'yinjing', expr: 'normal', pos: 'center' },
      { say: 'yinjing', text: '终于有人来了。' },
      { say: 'narr', text: '他说这句话的语气，不像迎接，更像……核对。仿佛等的人是不是你，并不重要。' },
      { say: 'yinjing', text: '我叫殷镜，是这家店的老板。贵客深夜到访，是想寻一面镜子，还是……想找一条出去的路？' },
      { say: 'you', text: '你知道我要找真实之镜？' },
      { say: 'yinjing', text: '来这里的人，都是为它。' },
      { say: 'narr', text: '他绕出柜台，抬手替你拂了拂肩头——那里其实什么都没有。' },
      { say: 'yinjing', text: '肩上有灰。……骗你的。只是想看看，你会不会躲。' },
      { say: 'you', text: '（这个人，从头到脚都透着不对劲。可他的眼睛，意外地干净。）' },
      { say: 'yinjing', text: '店里每一面镜子都通往不同的死亡，只有一面是出口。我可以帮你——作为交换，你要帮我找到我的「名字」。' },
      { say: 'yinjing', text: '我忘了自己是谁。', lie: true },
      { fx: 'glitch' },
      { say: 'narr', text: '画面边缘极轻地闪了一下，耳底掠过一丝几不可闻的白噪音。' },
      { say: 'you', text: '（回廊说过，谨慎对待每一次信任。……这句话，有问题。）' },
      { say: 'system', text: '【回廊低语：此人身上，桥与饵并存。探索店铺，寻找物证。你的眼睛比他的嘴可靠。】' },
      { goto: 'explore_hub' }
    ],

    /* ================= 第二幕 · 探索 ================= */
    explore_hub: [
      { chapter: '第二幕', title: '矛盾物证' },
      { bg: 'shop' },
      { say: 'narr', text: '你借口看看货品，开始在店里走动。殷镜并不阻拦，只是目光始终跟着你，像烛火跟着人影。' },
      { choice: [
        { text: '【多宝阁】翻找旧物', need: '!has_diary', goto: 'exp_shelf' },
        { text: '【蒙布立镜】掀开那块黑布', need: '!has_smallmirror', goto: 'exp_cloth' },
        { text: '【落地镜】检查镜框背面', need: '!has_plate', goto: 'exp_frame' },
        { text: '【午夜镜廊】触碰那面只映烛火的镜子', need: '!midnight_memory', goto: 'midnight_mirror' },
        { text: '【镜廊深处】直接去找真实之镜', goto: 'act3_death' },
        { text: '质问殷镜：「上次，你是不是想让我死？」', need: 'rewound', goto: 'act4_torn' }
      ] }
    ],

    exp_shelf: [
      { bgm: 'dark' },
      { say: 'narr', text: '多宝阁的第三层塞着一册账簿，纸页脆黄。你随手翻开，夹页里掉出半张日记。' },
      { say: 'narr', text: '「第三十九日。又有新人来了。我照旧说，我忘了名字。他信了。他们一开始都信。」' },
      { say: 'narr', text: '「——署名：殷镜。」' },
      { say: 'you', text: '（他写着「我忘了名字」……日记的日期是第三十九日。也就是说，「忘」这件事，他至少演习过三十九天？）' },
      { clue: { id: 'diary', name: '半页日记', desc: '署名殷镜。「我照旧说，我忘了名字。他信了。」——但笔迹，与墙上题字并不相同。' } },
      { say: 'narr', text: '你又看了一眼墙面。那里有一行清俊的毛笔小楷：「镜不欺人，人自欺。」' },
      { say: 'you', text: '（等等。墙上的字，和日记的笔迹……不是同一个人。到底哪一个才是他写的？）' },
      { set: { has_diary: true } },
      { say: 'yinjing', text: '贵客，那本账簿里，可没有标价。', pos: 'center' },
      { say: 'narr', text: '他的声音从很近的地方传来。你回头，他仍站在原处，一步未动。' },
      { goto: 'explore_hub' }
    ],

    exp_cloth: [
      { bgm: 'heartbeat' },
      { say: 'narr', text: '墙角立着一面被黑布蒙住的镜子。你伸手捏住布角时，整座店堂的所有烛火，同时矮了一寸。' },
      { say: 'yinjing', text: '那一面，我劝你别掀。' },
      { say: 'you', text: '（这是他第一次明确阻止我。是危险……还是里面藏着他的东西？）' },
      { choice: [
        { text: '听他的，收手', goto: 'cloth_stop' },
        { text: '掀开黑布', goto: 'cloth_open' }
      ] }
    ],

    cloth_stop: [
      { say: 'narr', text: '你松开手。烛火重新抬升。殷镜垂下眼，像是松了口气，又像只是倦了。' },
      { say: 'yinjing', text: '听话的客人，通常活得久一点。……通常。' },
      { say: 'narr', text: '黑布下滑落出一样东西，叮当一声砸在花砖上——是一面巴掌大的小镜。' },
      { goto: 'cloth_get' }
    ],

    cloth_open: [
      { fx: 'shake' },
      { say: 'narr', text: '黑布滑落。镜中映出的不是店堂——是你的背影。可你明明，正对着镜子。' },
      { say: 'narr', text: '镜中那个背对着你的你，缓缓抬起手，在镜面内侧写下四个字：' },
      { say: 'system', text: '「他在数你。」' },
      { say: 'you', text: '（他在数我？数什么——）' },
      { say: 'narr', text: '镜面暗了下去。你猛地回头，殷镜就站在你身后半步，近得能听见他袖间铜饰的轻响。' },
      { say: 'yinjing', text: '掀了？……也好。它闷了很久了。' },
      { say: 'narr', text: '他没有生气。他只是把黑布重新蒙好，动作轻得像在给什么人盖被子。镜座下，静静躺着一面巴掌大的小镜。' },
      { goto: 'cloth_get' }
    ],

    cloth_get: [
      { say: 'narr', text: '你拾起那面小镜。镜面冰凉，映出的却不是你的脸——' },
      { say: 'narr', text: '是一间惨白的病房。病床上的人被束带固定着，胸口起伏微弱。床头卡片上写着：404。' },
      { say: 'you', text: '（病房？这里不是古董店吗……镜子为什么会映出别的地方？）' },
      { clue: { id: 'smallmirror', name: '映着病房的小镜', desc: '镜面映出 404 号病房与束带病人。它与这家店、与殷镜，有什么关联？' } },
      { set: { has_smallmirror: true } },
      { say: 'narr', text: '再抬眼时，小镜里只剩你自己微微发白的脸。' },
      { bgm: 'musicbox' },
      { goto: 'explore_hub' }
    ],

    exp_frame: [
      { say: 'narr', text: '你假装欣赏落地镜的雕花镜框，指尖绕到镜背。触到一块冰凉的金属——' },
      { say: 'narr', text: '一枚铜牌，用断掉的链子挂在镜框背面。像是被谁仓促藏起，又藏得不够甘心。' },
      { say: 'narr', text: '牌面被利器反复刮磨过，只能辨出两个数字：' },
      { say: 'system', text: '「07」' },
      { clue: { id: 'plate', name: '刮花的编号牌', desc: '镜框背后的铜牌，只剩「07」。回廊的玩家，都有编号吗？殷镜把它藏在这里，还是……有人替他藏的？' } },
      { set: { has_plate: true } },
      { show: 'yinjing', expr: 'smile', pos: 'center' },
      { say: 'yinjing', text: '大概是上一个客人的东西。' },
      { fx: 'glitch' },
      { say: 'narr', text: '白噪音又响了一瞬。他的指尖在袖中蜷了一下——那是他今晚第一次，露出不像「老板」的动作。' },
      { say: 'you', text: '（他在刮花的牌面上……多停留了半秒视线。他认得它。）' },
      { show: 'yinjing', expr: 'normal' },
      { goto: 'explore_hub' }
    ],

    /* ================= 探索回忆 · 午夜镜廊（新增） ================= */
    midnight_mirror: [
      { chapter: '隐藏回忆', title: '午夜镜廊' },
      { bg: 'mirrors' },
      { bgm: 'dark' },
      { say: 'narr', text: '店里的钟敲过午夜，镜廊深处却亮起一小截烛火。那光不属于任何一支蜡烛。' },
      { say: 'narr', text: '两侧镜子都没有映出你，唯独最窄的那一面，映着许多年前的古董店。' },
      { say: 'yinjing', text: '别碰。那里面不是出口，是一段……没删干净的账。' },
      { say: 'you', text: '是你的账，还是上一个客人的？' },
      { say: 'narr', text: '他没有回答。你抬手碰上镜面，烛火便沿着指尖，一寸寸倒着燃烧。' },
      { say: 'narr', text: '旧日的店堂浮起来。殷镜还被锁在那面落地镜里，长衫整齐，眼底却没有如今的从容。' },
      { say: 'narr', text: '镜前站着一个陌生女子。她浑身湿透，掌心攥着一封写有自己名字的讣告。' },
      { say: 'narr', text: '她说：「我找到放你出去的办法了。系统要一个名字镇守镜子，那就换成我的。」' },
      { say: 'yinjing', text: '代价呢？' },
      { say: 'narr', text: '女子晃了晃那封信，笑得轻松：「你看，它连我的死期都写好了。我只是提前签收。」' },
      { say: 'you', text: '（她也是玩家。是上一个，真正试图放他自由的人。）' },
      { say: 'yinjing', text: '我不同意。你回去。你的命不是一件能随手抵给它的货。' },
      { say: 'narr', text: '女子却摇头：「自由如果总要另一个人来换，那不叫自由，只叫换手。」' },
      { say: 'system', text: '【警告：检测到非法替换。镇守个体不得主动脱离。】' },
      { say: 'narr', text: '她把自己的讣告按进镜框缺口。镜面亮了一瞬，殷镜身上的锁链真的松开了。' },
      { say: 'narr', text: '可白色的门没有开在他身后——它开在了她背后。' },
      { say: 'yinjing', text: '住手！别替我写结局——把名字拿回去！' },
      { say: 'narr', text: '无数只青白的手从镜中伸出，抓住她的影子。他第一次扑向镜面，第一次把那句警告喊得破了音。' },
      { say: 'narr', text: '她被拖进白光前仍在笑：「下次，若有人肯为你停下来——别只会劝她走。」' },
      { say: 'narr', text: '白光合拢。讣告烧成灰，镜框里的字仍是「07」。系统什么也没有失去，只多了一个不肯再求救的人。' },
      { say: 'narr', text: '画面到此碎裂。你重新站在午夜的镜廊，掌心冷得像握过那封信。' },
      { say: 'yinjing', text: '看够了吗？' },
      { say: 'you', text: '她是谁？' },
      { say: 'yinjing', text: '一个……曾经把我当成人，而不是通关条件的客人。' },
      { say: 'narr', text: '他抬袖擦去镜面上的灰，动作仍旧从容，指尖却擦了三次，也没找准同一个位置。' },
      { say: 'yinjing', text: '别学她。别以为把自己填进去，就能替谁换来好结局。' },
      { say: 'you', text: '可她最后希望的，不是你永远把自己关在这里。' },
      { say: 'yinjing', text: '……所以我还记得她。也所以，下一次门开的时候，我不会再看。' },
      { set: { midnight_memory: true } },
      { bg: 'shop' },
      { bgm: 'musicbox' },
      { show: 'yinjing', expr: 'normal', pos: 'center' },
      { say: 'narr', text: '烛火重新亮起。你仍要找真实之镜，仍要核对每一份物证；只是从这一刻起，出口不再只属于你一个人。' },
      { goto: 'explore_hub' }
    ],

    /* ================= 第三幕 · 第一次死亡 ================= */
    act3_death: [
      { chapter: '第三幕', title: '低 语' },
      { bg: 'mirrors' },
      { bgm: 'heartbeat' },
      { say: 'narr', text: '镜廊深处比店堂冷得多。无数面立镜排成夹道，每一面里，都有一个你。' },
      { say: 'you', text: '（哪一面才是真实之镜……）' },
      { say: 'narr', text: '你数着步子往里走。第十三步时，你忽然停住——' },
      { say: 'narr', text: '所有的镜中人都停下了，只有左数第三面镜子里的你，还在往前走。' },
      { fx: 'shake' },
      { say: 'narr', text: '它贴着镜面，对你做了一个「过来」的口型。下一秒，一只青白的手从镜中闪电般探出！' },
      { say: 'yinjing', text: '别碰那面镜子！' },
      { say: 'narr', text: '他喊得极快。可那只手已经攥住了你的手腕，冷得像攥住一段往事。' },
      { say: 'you', text: '救——' },
      { say: 'narr', text: '镜廊在你眼前翻转。被拖进镜面的一瞬，你最后看见的，是殷镜站在廊口，没有追来。' },
      { say: 'narr', text: '他只是看着你。那眼神不像见人赴死，倒像……见人赴约。' },
      { fx: 'shake' },
      { bgm: null },
      { say: 'narr', text: '你的意识碎成了很多片。每一片里，都有一面镜子，每一面镜子里，都有人在替你呼吸。' },
      { goto: 'replay1' }
    ],

    /* ================= 死亡回放 ================= */
    replay1: [
      { check: 'rewinds' },
      { chapter: '死亡回放', title: '被篡改的三分钟' },
      { bg: 'mirrorworld' },
      { bgm: 'dark' },
      { fx: 'replay' },
      { say: 'system', text: '【死亡回放已启动。你可以观看临终前三分钟，但回放已经过「剪辑」。】' },
      { say: 'system', text: '【找出被隐藏的异常点，即可消耗一次回溯。剩余回溯：3。】' },
      { say: 'narr', text: '虚空里浮起无数碎镜片，开始重播——' },
      { say: 'narr', text: '「你数着步子往里走。第十三步。所有的镜中人都停下了，只有左数第三面镜子里的你，还在往前走。」' },
      { say: 'narr', text: '「青白的手探出镜面。你听见殷镜在喊——」' },
      { say: 'yinjing', text: '别碰那面镜子！' },
      { say: 'narr', text: '「喊声落下时，镜中的烛火齐齐一晃。他的嘴唇开合了两次。声音，却只来了一次。」' },
      { say: 'narr', text: '「镜面合拢。镜廊尽头，似乎有谁鼓了一下掌。轻得像错觉。」' },
      { say: 'you', text: '（剪辑过的回放……异常点在哪里？哪一处被藏起来了？）' },
      { goto: 'replay_choice' }
    ],

    replay_choice: [
      { choice: [
        { text: '殷镜的喊声——他的嘴型对不上声音', add: { rewinds: -1 }, goto: 'replay_correct' },
        { text: '左数第三面镜中的你——它走得太慢了', add: { rewinds: -1 }, goto: 'replay_wrong' },
        { text: '镜廊尽头的掌声——回廊里不该有观众', add: { rewinds: -1 }, goto: 'replay_wrong' }
      ] }
    ],

    replay_wrong: [
      { fx: 'glitch' },
      { say: 'system', text: '【判定：误读。记忆污染加深。】' },
      { say: 'narr', text: '碎镜片嗡然震颤，你的太阳穴像被细针扎入。那不是答案。你被迫再看一遍。' },
      { check: 'rewinds' },
      { say: 'system', text: '【剩余回溯次数已减少。若归零，你将永远留在回放里。】' },
      { goto: 'replay_choice' }
    ],

    replay_correct: [
      { fx: null },
      { say: 'you', text: '（对上了……他的嘴型是两次，声音只有一次。第二次没有声音的口型，才是被剪掉的东西。）' },
      { say: 'you', text: '（他喊的分明是——「碰那面」。有声的「别碰那面」，才是后来补上去的。）' },
      { say: 'system', text: '【异常点确认。回溯启动。剩余回溯次数已扣除。】' },
      { say: 'narr', text: '碎镜片倒飞回原位，死亡像一卷被倒放的胶片。你重新站回古董店的烛光里，掌心全是冷汗。' },
      { set: { rewound: true } },
      { bgm: 'musicbox' },
      { bg: 'shop' },
      { show: 'yinjing', expr: 'normal', pos: 'center' },
      { say: 'yinjing', text: '贵客？你的脸色忽然很差。' },
      { say: 'you', text: '（他记得吗？……不。他的眼神是第一次见我的眼神。只有我记得。）' },
      { goto: 'explore_hub' }
    ],

    /* ================= 第四幕 · 撕裂 ================= */
    act4_torn: [
      { chapter: '第四幕', title: '撕 裂' },
      { bg: 'shop' },
      { bgm: 'heartbeat' },
      { show: 'yinjing', expr: 'smile', pos: 'center' },
      { say: 'you', text: '殷镜。上一次，你喊的不是「别碰那面镜子」。' },
      { say: 'you', text: '你喊的是——「碰那面」。你想让我死。' },
      { say: 'narr', text: '店里所有的钟摆，同一瞬停了。' },
      { say: 'yinjing', text: '……你记得上一次？' },
      { say: 'narr', text: '他脸上的笑意第一次真正褪去。那双总是半垂着的眼睛睁开了，直直望进你的眼底，像在镜子里找一道裂缝。' },
      { say: 'yinjing', text: '有意思。太有意思了。你是「回来」的人……可回来的人，通常不肯承认。' },
      { say: 'narr', text: '他朝你走近一步，烛火却齐齐向后退去，仿佛连光都怕他。' },
      { say: 'yinjing', text: '告诉我。是我让你碰的，还是你自己要碰的？答错了，我就当你是来替他讨债的。' },
      { choice: [
        { text: '继续试探：「讨债？替谁？你果然藏着一个死人。」', goto: 'be2' },
        { text: '出示物证：「我只想知道真相。」（需要：半页日记、编号牌）', need: 'has_plate', goto: 'act5_reason' },
        { text: '后退半步：「我不问了。就当我没回来过。」', goto: 'torn_retreat' }
      ] }
    ],

    torn_retreat: [
      { set: { retreated: true } },
      { say: 'narr', text: '你退了。他盯着你的脚尖看了很久，忽然笑了一声，烛火这才敢重新围拢过来。' },
      { say: 'yinjing', text: '会退的人，也比只会进的人活得久。……去吧，店里还没看完的东西，看完再决定要不要怕我。' },
      { say: 'you', text: '（他把话收回去了。可他刚才那句「替他讨债」——「他」是谁？）' },
      { bgm: 'musicbox' },
      { goto: 'explore_hub' }
    ],

    /* ================= 第五幕 · 身份推理 ================= */
    act5_reason: [
      { chapter: '第五幕', title: '他的名字' },
      { say: 'narr', text: '你没有退。你把刮花的编号牌，和那半页日记，并排放在柜台上。烛光恰好照亮「07」两个数字。' },
      { say: 'you', text: '日记第三十九页——「我照旧说，我忘了名字」。你不是忘了，你是不能说。' },
      { say: 'you', text: '这面牌子上写的是 07。回廊里的玩家，都有编号。所以你不是老板——' },
      { say: 'narr', text: '殷镜垂着眼，指尖停在编号牌上方一寸，迟迟没有碰下去。整个店堂安静得能听见烛芯爆裂。' },
      { say: 'yinjing', text: '说下去。……说完它。替我把那个名字说完。' },
      { choice: [
        { text: '「你是系统捏造的 NPC，负责把玩家引进镜子。」', goto: 'reason_wrong' },
        { text: '「你是上一个通关失败的玩家，编号 07。被罚进副本，一遍遍看别人重走你的死路。」', goto: 'act6_sober' },
        { text: '「你是这间店的冤魂，被前任老板困在镜里。」', goto: 'reason_wrong' }
      ] }
    ],

    reason_wrong: [
      { fx: 'shake' },
      { show: 'yinjing', expr: 'smile' },
      { say: 'narr', text: '他指尖那一寸距离，终于落了下去——不是碰编号牌，而是叩了叩镜面。' },
      { say: 'yinjing', text: '错了。' },
      { say: 'yinjing', text: '我给你烛火，给你退路，给你把话说完的机会。你却拿一个编出来的名字，盖在我头上。' },
      { say: 'narr', text: '他的声音依旧温和，温和得像一把收在锦缎里的刀。你忽然明白：最让他疼的，不是被猜疑，是被说错。' },
      { say: 'yinjing', text: '既然你认不出我——那就留在镜子里，慢慢认。' },
      { goto: 'be3' }
    ],

    /* ================= 第六幕 · 清醒 ================= */
    act6_sober: [
      { chapter: '第六幕', title: '第七个名字' },
      { bgm: 'musicbox' },
      { show: 'yinjing', expr: 'blank' },
      { fx: 'glitch' },
      { say: 'narr', text: '「07」两个数字落进烛光的刹那，殷镜猛地攥住了自己的额角。' },
      { say: 'yinjing', text: '——啊……啊。原来、是这个。' },
      { say: 'narr', text: '他踉跄半步，扶住柜台。那张永远从容的脸第一次碎开，露出底下深不见底的疲惫。' },
      { say: 'yinjing', text: '编号 07。最终关卡。我走到过那里……我走到过。' },
      { say: 'yinjing', text: '它问我，要不要复活。我看着它递过来的东西，说了「我拒绝」。' },
      { say: 'you', text: '拒绝复活？为什么——' },
      { say: 'yinjing', text: '因为它递过来的，不是命。是……' },
      { fx: 'glitch' },
      { say: 'narr', text: '他忽然痛苦地弓下身。店里的镜子一面接一面地暗下去，像被什么挨个捂住了眼睛。' },
      { say: 'system', text: '【警告：副本个体「殷镜」出现记忆溢出。执行静默。】' },
      { say: 'yinjing', text: '没时间了。听好，我只说一遍——' },
      { say: 'yinjing', text: '真实之镜在镜廊最深处，没有烛火的那一面。你的讣告，不是预告，是邀请函。每一个进来的人，都收到过。' },
      { say: 'you', text: '（讣告……他连这个都知道？！）' },
      { say: 'yinjing', text: '它在看。它一直都在看。你挣扎得越漂亮，它越舍不得让你死。所以——' },
      { say: 'narr', text: '他的声音开始发飘，身影在烛光里变得半透明。他抬手，似乎想再替你拂一次肩上的灰，指尖却停在了半空。' },
      { say: 'yinjing', text: '去 404 病房。找那个「病人」。别信他……也别，全不信。' },
      { choice: [
        { text: '「别再说了！」——让他停下', goto: 'sober_soft' },
        { text: '「镜子碎了会怎样？告诉我！」——追问到底', goto: 'sober_deep' }
      ] }
    ],

    sober_soft: [
      { say: 'narr', text: '你出声止住了他。他怔了怔，随即笑了——这一次，笑意一直到了眼底。' },
      { say: 'yinjing', text: '三十九页日记，没有一个客人对我说过这四个字。' },
      { say: 'yinjing', text: '……你来的那天，店里所有的镜子，都亮了一下。我一直想告诉你，又想，还是算了。' },
      { set: { tender: true } },
      { goto: 'sober_end' }
    ],

    sober_deep: [
      { say: 'yinjing', text: '镜子碎了，门就开。门开了——它就要新的。' },
      { say: 'yinjing', text: '你以为出口在外面？出口在下一个收到讣告的人手里。……呵，呵呵。这就是我拒绝它的原因。' },
      { set: { know_meta: true } },
      { say: 'you', text: '（打碎真实之镜＝开门＝新的讣告寄出。我的复活，要用下一个人的入局来换……？）' },
      { goto: 'sober_end' }
    ],

    sober_end: [
      { fx: 'glitch' },
      { say: 'narr', text: '最后一面镜子暗了下去。殷镜的身影淡得只剩一道轮廓，他忽然想起什么似的，轻声补了一句：' },
      { say: 'yinjing', text: '别回头。' },
      { say: 'yinjing', text: '……骗你的。回头，再看我一眼吧。' },
      { bgm: null },
      { hide: 'yinjing' },
      { say: 'narr', text: '烛火晃了晃。柜台后空无一人，只有那枚 07 编号牌，安安静静躺在你掌心，残留着一点不属于它的温度。' },
      { set: { sober: true } },
      { say: 'system', text: '【静默完成。副本《镜中低语》恢复正常。】', lie: true },
      { say: 'you', text: '（恢复正常……不。从今晚起，这里再也不会「正常」了。）' },
      { goto: 'act7_final' }
    ],

    /* ================= 终幕 · 真实之镜 ================= */
    act7_final: [
      { chapter: '终幕', title: '真实之镜' },
      { bg: 'mirrors' },
      { bgm: 'dark' },
      { say: 'narr', text: '镜廊最深处。没有烛火的那一面镜子，比其余所有镜子都旧，旧得像一段被反复摩挲的供词。' },
      { say: 'narr', text: '你站到它面前。镜中慢慢浮起影像——' },
      { say: 'narr', text: '不是你。是一间陌生的书房，一盏深夜的台灯，一个伏案睡去的陌生人。台灯旁，静静躺着一封素白的信。' },
      { say: 'you', text: '（素白的信封……讣告。下一封讣告，已经写好了。）' },
      { say: 'system', text: '【请打碎真实之镜，完成通关。】' },
      { say: 'narr', text: '镜面映着那个陌生人毫无知觉的睡颜。你的拳头悬在镜前，殷镜的话在耳底反复回响——门开了，它就要新的。' },
      { choice: [
        { text: '打碎镜子。我要活下去。', goto: 'ne_clear' },
        { text: '不碎。把 07 编号牌，嵌进镜框的缺口。', need: 'sober', goto: 'te_mirror' }
      ] }
    ],

    /* ================= NE · 通关者 ================= */
    ne_clear: [
      { bgm: 'heartbeat' },
      { fx: 'shake' },
      { say: 'narr', text: '你闭上眼，一拳砸下。' },
      { say: 'narr', text: '碎裂声比你想象中轻，像很远的地方，有人折断了一支笔。' },
      { cg: 'clear_end' },
      { say: 'narr', text: '镜后没有墙。是一片刺眼的白光，把你整个人吞了进去。' },
      { bg: 'corridor' },
      { bgm: 'dark' },
      { say: 'system', text: '【副本《镜中低语》通关。积分 +100。当前复活进度：1%。】' },
      { say: 'system', text: '【获得道具：真相碎片 · 其一。】' },
      { say: 'narr', text: '碎片里是一段摇晃的影像：殷镜站在一扇巨大的门前，对镜头外的什么说「我拒绝复活」。随后，无数镜面合拢，把他关了进去。' },
      { say: 'you', text: '（他早就知道。所以他拒绝，所以他被困，所以他等一个能替他把话说完的人……）' },
      { say: 'system', text: '【下一副本《废弃医院 · 404 号病房》已解锁。】' },
      { say: 'system', text: '【另：你的讣告，已寄往下一个地址。祝新客旅途愉快。】' },
      { say: 'you', text: '（——我的讣告，寄往……下一个地址？）' },
      { say: 'narr', text: '回廊深处，某一扇门后，忽然传来一声很轻的、镜面碎裂般的笑。' },
      { set: { clear1: true, ne1: true } },
      { ending: { id: 'ne', type: 'NE', title: '通关者', cg: 'clear_end', text: '你活下来了。可那封寄出的讣告，像一根看不见的线，把你的「生」和另一个人的「局」缝在了一起。——《404 号病房》已解锁。', continue: 'hub' } }
    ],

    /* ================= TE · 镜外之人 ================= */
    te_mirror: [
      { bgm: 'musicbox' },
      { say: 'narr', text: '你收回拳头，摊开掌心。07 编号牌静静地躺着，边缘的刮痕在黑暗里泛着微光。' },
      { say: 'you', text: '殷镜。你说镜子碎了，门就开，它就要新的。' },
      { say: 'you', text: '那如果——我不开门，我把「你」留在这面镜子上呢？' },
      { say: 'narr', text: '你把编号牌按进镜框那处与铜牌形状分毫不差的缺口。严丝合缝，仿佛它本就属于这里，仿佛它等了三十年。' },
      { fx: 'glitch' },
      { say: 'system', text: '【警告：检测到未登记操作。真实之镜未被击碎，通关条件未——】' },
      { fx: 'shake' },
      { say: 'narr', text: '系统的声音第一次破了音。整面镜子亮了起来，镜面里无数画面飞速倒转：三十九页日记、一次次「终于有人来了」、一次次镜面合拢——' },
      { say: 'narr', text: '你听见了。镜子里有许许多多的声音，重叠着，呜咽着，像一条被压低了很久的河。' },
      { say: 'yinjing', text: '原来……还能这样。' },
      { say: 'narr', text: '他的声音从镜中传来，不再飘忽，不再被什么掐断。' },
      { say: 'yinjing', text: '门没开，讣告寄不出去。它今晚，什么也拿不走。……除了这一场难看的演出。' },
      { say: 'system', text: '【演出脱离剧本。演出脱离剧本。观、观众满意度：无法计算。无法——】' },
      { say: 'you', text: '（观众？……原来如此。它要的根本不是我的命，是我们的挣扎。那今晚，我偏偏不给它想要的结局。）' },
      { cg: 'true_end' },
      { bgm: 'musicbox' },
      { say: 'narr', text: '镜面安静下来。碎光里，那道熟悉的墨青身影缓缓显现，比任何一次都清晰。他望着你，像隔着一整条河望着对岸的灯。' },
      { say: 'yinjing', text: '第七十二个客人。……不，不该再叫客人了。' },
      { say: 'yinjing', text: '我欠你一面真正的镜子——一面只照得见你自己的镜子。等我还你的那天，别又认不出我。' },
      { say: 'narr', text: '他笑了。碎光升起来，像一场逆向的雪。这一次，没有任何一面镜子暗下去。' },
      { say: 'system', text: '【异常通关确认。获得称号：「低语者」。获得真相碎片 · 其一、其二。】' },
      { say: 'system', text: '【下一副本《废弃医院 · 404 号病房》已解锁。附加提示：该副本存在「清道夫」。请继续……保持这份不识趣。】' },
      { say: 'narr', text: '你握了握掌心。那里没有编号牌了，却像还留着一点温度。' },
      { say: 'you', text: '（等着我。404 也好，回廊尽头也好——这一次，换我来找你们。）' },
      { set: { clear1: true, shard1: true } },
      { ending: { id: 'te', type: 'TE', title: '镜外之人', cg: 'true_end', text: '你没有打碎镜子，而是打碎了它写好的剧本。讣告停在半空，观众第一次失望——而镜中的人第一次自由。他欠你一面镜子，你欠自己一个真相。404 病房见。', continue: 'hub' } }
    ],

    /* ================= BE1 · 溺于回放 ================= */
    be1: [
      { fx: 'replay' },
      { bgm: null },
      { say: 'system', text: '【回溯次数：0。】' },
      { say: 'narr', text: '碎镜片不再重播了。它们静静地浮着，每一片里，都是同一幕：你被拖进镜面，殷镜站在廊口，没有追来。' },
      { say: 'narr', text: '你开始分不清自己是观看的人，还是被观看的人。' },
      { say: 'narr', text: '不知过了多久，你听见镜廊尽头，又响起那声轻得像错觉的掌声。这一次，你跟着它，一起鼓了掌。' },
      { ending: { id: 'be1', type: 'BE', title: '溺于回放', cg: 'title', text: '你在自己的死亡里坐成了观众。回放永不落幕，而幕外再无人等你。——提示：误读异常点会消耗回溯次数，归零即永久死亡。' } }
    ],

    /* ================= BE2 · 镜中轮回 ================= */
    be2: [
      { fx: 'shake' },
      { say: 'narr', text: '话音落下的瞬间，你就知道说错了。' },
      { say: 'yinjing', text: '讨债……原来你真的是来讨债的。连「回来」都是装给我看的。' },
      { say: 'narr', text: '他笑了，笑得极轻，眼底最后一点温度也熄了下去。' },
      { say: 'yinjing', text: '那就别走了。镜子里有的是位置——你可以慢慢看，看我是怎么害人的，看一辈子。' },
      { say: 'narr', text: '四周的镜面同时亮起。你转身，来路已是一面镜子；再转身，去路也是。' },
      { say: 'narr', text: '很多年后，店里来新客人时，会看见镜廊里多了一道模糊的女影。它总在喊一句话，只是没人听得清。' },
      { ending: { id: 'be2', type: 'BE', title: '镜中轮回', cg: 'title', text: '你在他最想信人的那一刻，选择了把他推回怀疑里。于是他把你留在了镜中，做他永不散场的观众。——提示：撕裂状态下，试探是最危险的回答。' } }
    ],

    /* ================= BE3 · 错误的名字 ================= */
    be3: [
      { bgm: null },
      { fx: 'shake' },
      { say: 'narr', text: '镜面从四面八方合拢。你最后看见的，是殷镜俯身拾起那半页日记，轻轻抚平，像抚平一道旧伤。' },
      { say: 'yinjing', text: '第七十三个。……连名字都不肯给我的人，不配有名字。' },
      { say: 'narr', text: '黑暗合拢前，你忽然看清了墙上那行小楷的下半句——' },
      { say: 'narr', text: '「镜不欺人，人自欺。」下面还有一行更淡的墨迹：' },
      { say: 'system', text: '「我叫殷镜。殷红的殷，镜子的镜。请替我记得。」' },
      { ending: { id: 'be3', type: 'BE', title: '错误的名字', cg: 'title', text: '他要的从来不是脱困，是有一个人能正确地说出他是谁。你手里的物证足够，只是你没有把它们拼在一起。——提示：日记笔迹与编号 07，指向的是「玩家」，而非鬼怪。' } }
    ]
  }
};
