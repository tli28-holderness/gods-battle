/* 神战 · 一对一 —— 中 / 英 语言切换
 * 页面和游戏代码本身用中文书写。切换到英文时：
 *   1) 文本节点 / 属性按「整句词典 → 句式模板 → 分段(" · ") → 词汇表」的顺序翻译；
 *   2) 战斗日志（含 <strong> 标签）在 addLog 时整句翻译；
 *   3) 规则 / 图鉴的长文本由页面脚本直接使用英文版本。
 * 切回中文时，所有被翻译过的文本节点还原为原文。
 */
(() => {
  const CJK = /[一-鿿]/;
  const STORE = "gods-lang";

  /* ---------------- 整句词典 ---------------- */
  const EXACT = {
    /* 页面标题 / 顶栏 / 模式选择 */
    "神战 · 一对一":"Battle of the Gods · 1v1",
    "神战":"Battle of the Gods",
    "📖 规则":"📖 Rules","🗡 角色图鉴":"🗡 Codex","🏆 排行榜":"🏆 Leaderboard","登录 / 注册":"Log in / Sign up",
    "选择对战方式":"Choose Your Battle Mode",
    "与 AI 切磋，或与真人神使一决高下。":"Spar with the AI, or duel real players.",
    "人机对战":"Vs AI","在线匹配":"Online Match",
    "单人挑战 AI 神明，随时开始，无需登录。适合熟悉规则和技能。":"Challenge an AI god any time, no login needed. Perfect for learning the rules and skills.",
    "单人 · 游客可玩":"Solo · Guests welcome",
    "邀请指定玩家，或随机匹配在线的神使，与真人实时对决。":"Invite a specific player, or get matched with a random player online, and duel in real time.",
    "需要登录 · 战绩计入排行榜":"Login required · Results count toward the leaderboard",
    "在线大厅":"Online Lobby",
    "⚡ 随机匹配":"⚡ Random Match","✕ 取消匹配":"✕ Cancel Search","‹ 重新选角":"‹ Change God","‹ 返回":"‹ Back",
    "在线玩家":"Players Online",
    "选择你的神明":"Choose Your God",
    "五位神明，五种战斗方式。选择你的神明，进入神域决斗。":"Five gods, five fighting styles. Pick your god and enter the divine arena.",
    "上一位神明":"Previous god","下一位神明":"Next god","神明殿堂":"Hall of Gods",
    "左右滑动 · 拖拽 · 方向键浏览神明":"Swipe · drag · arrow keys to browse",
    "选择一位神明，查看其战斗风格":"Pick a god to see their fighting style",
    "单人决斗 · AI 对手":"Solo duel · AI opponent","在线对战 · 真人对手":"Online duel · Human opponent",
    "进入神域":"Enter the Arena","进入大厅":"Enter Lobby","已选择":"Selected",
    /* 战斗界面 */
    "神域决斗":"Divine Duel","重新选角":"Change God",
    "等待出招":"Awaiting your move","首回合聚气":"Turn 1: gather Qi","行动演出中":"Resolving…","对局结束":"Duel over",
    "双方行动已锁定":"Both actions locked","等待对手锁定…":"Waiting for opponent…","行动已锁定":"Action locked","锁定行动":"Lock Action",
    "特效说明":"Effect legend","物理攻击":"Physical","法术攻击":"Magic","护盾":"Shield","神域擂台":"Divine Arena",
    "你":"You","对手":"Opponent","生命":"HP","气":"Qi","格挡":"Block",
    "战况记录":"Battle Log","BATTLE LOG · 最新在上":"BATTLE LOG · newest first",
    "选择行动":"Choose Action","行动类别":"Action type","普通行动":"Basic","角色技能":"Skills",
    "本原型的结算规则":"Settlement rules of this prototype",
    "首回合双方必须聚气。通常双方同步选行动；获得先手时，先手方先选，后手方看到选择后再选。「夜袭」会在对手本回合技能生效前造成伤害，因此对手本回合新获得的无敌、护盾或格挡来不及防御。物伤只与物伤对撞、法伤只与法伤对撞：各有一段伤害直接相互抵消，无视数值大小（多段伤害只抵消其中一段）；物伤与法伤相遇不发生任何事，正常结算。普伤只有数值较高的一方造成伤害，数值相同时相互抵消。伤害依次经过格挡、免伤、护盾、生命；真伤无视护盾。护盾只吸收本回合首次受到的非真伤，之后的多段伤害不再被护盾吸收。普通控制在目标有护盾时不生效，而「造成伤害附带控制 / 恐惧」的技能只要实际造成伤害就会生效；受控或恐惧时不能行动，包括释放无敌技能。无敌只阻挡伤害，不会解除已有控制或负面效果。技能次数、护盾持续和复杂联动已按各角色做了可玩的简化处理。":
      "Both sides must gather Qi on turn 1. Normally both choose actions simultaneously; when a side has initiative, it chooses first and the other side chooses after seeing the choice. “Night Raid” deals damage before the opponent's skills take effect this turn, so any invulnerability, shield or block they gain this turn comes too late. Physical only clashes with physical, and magic only with magic: one hit from each side cancels directly, regardless of value (for multi-hit attacks only one segment is cancelled); physical against magic does nothing and resolves normally. With normal damage, only the higher side deals damage; equal values cancel out. Damage passes through block, immunity, shield, then HP; true damage ignores shields. A shield only absorbs the first non-true hit each turn; later hits of a multi-hit attack are not absorbed. Ordinary control fails against a shielded target, whereas “deal damage and control / fear” skills take effect whenever they actually deal damage; a controlled or feared fighter cannot act, even to cast an invulnerability skill. Invulnerability only blocks damage; it does not remove existing control or debuffs. Skill uses, shield duration and complex interactions have been simplified for each hero to keep the game playable.",
    "角色立绘、神域场景与特效均为页面内嵌 SVG / CSS 绘制，无需外部图片资源":"Character art, arena scenes and effects are drawn with inline SVG / CSS — no external image resources required",
    "再战一场":"Rematch","返回选择":"Back to Selection","返回大厅":"Back to Lobby",
    "神域胜者":"Victory","决斗结束":"Defeated","同归于尽":"Mutual destruction",
    "你赢得了这场神域决斗":"You won the duel","你在神域决斗中落败":"You were defeated","双方同归于尽":"Both fighters fell",
    "首回合固定聚气":"Turn 1: gather Qi (fixed)","选择一个行动后锁定回合":"Pick an action, then lock it in",
    "等待对手先手选择行动…":"Waiting for the opponent to choose first…",
    "首回合固定行动 · 气 +1":"Fixed turn-1 action · Qi +1","首回合必须聚气":"Must gather Qi on turn 1",
    "锁定中":"Locked","首回合":"Turn 1","气不足":"No Qi","已用尽":"Used up","锁定":"Locked","已锁定":"Locked",
    /* 基础行动 */
    "聚气":"Gather Qi","单拳":"Single Punch","双拳":"Double Punch","单劈":"Single Chop","双劈":"Double Chop","天眼":"Sky Eye",
    "单防":"Single Guard","双防":"Double Guard","裂防":"Splitting Guard","喷":"Spray","金龙之罩":"Golden Dragon Barrier","驱无":"Void Ward",
    "气 +1":"Qi +1","气 +3":"Qi +3",
    /* 状态 */
    "无敌":"Invulnerable","受控":"Controlled","恐惧":"Fear","沉默":"Silenced","压制":"Suppressed","技能免疫":"Skill Immune","控制":"Control","虚弱":"Weak",
    "幽幻守护（待挡 >3）":"Phantom Ward (blocks >3)",
    /* 英雄 */
    "夜魔之神·布莱克":"Black, God of Night","布莱克":"Black","冥神":"Underworld God","太阳神·阿波罗":"Apollo, the Sun God","阿波罗":"Apollo","战神":"God of War","· 你":"· You","· 对手":"· Opponent","冥府领域":"Underworld Domain",
    "目标生命低于 5 时，攻击额外附带 1 点真伤。":"When the target's HP is below 5, your attacks deal 1 extra true damage.",
    "对恐惧中的对手额外造成 3 点真伤；累计受到 5 次伤害后恐惧对手。":"Deals 3 extra true damage to a feared opponent; after taking damage 5 times, the opponent becomes feared.",
    "普通攻击改为法伤并 +1；释放技能后，下次普通攻击少消耗 2 点气。":"Basic attacks become magic damage and gain +1; after casting a skill, your next basic attack costs 2 less Qi.",
    "释放角色技能时，本回合获得无敌；普通攻击（单拳～天眼）所需气 -1。":"Casting a hero skill makes you invulnerable this turn; basic attacks (Single Punch – Sky Eye) cost 1 less Qi.",
    "先手突袭":"Ambush","暗影压制":"Shadow Pressure","恐惧追击":"Fear Pursuit","连段爆发":"Combo Burst","远程法术":"Ranged Magic","持续强化":"Sustained Buffs","技能无敌":"Skill Invulnerability","连拳爆发":"Flurry Burst",
    "夜袭":"Night Raid","魔眼":"Demon Eye","夜魔之球":"Nightmare Orb","隐球":"Hidden Orbs","黑暗抹杀":"Dark Annihilation","斗志复燃":"Rekindled Will","黎明前夜":"Night Before Dawn","幽幻之盾":"Phantom Shield","双重暗影":"Double Shadow","堕落复仇杀":"Fallen Vengeance",
    "暗影之刃":"Shadow Blades","暗黑地狱":"Dark Hell","灵魂干涉":"Soul Interference","黑暗凝聚":"Dark Condensation","邪恶心魔":"Evil Inner Demon","混沌狂击":"Chaos Strike","地狱冥魂震":"Hellsoul Quake",
    "辉光之辰":"Hour of Radiance","逐日之弓":"Sunchaser's Bow","灼热射击":"Scorching Shot","惩戒射击":"Smiting Shot","圣光普照":"Holy Light",
    "不灭斗气":"Undying Fighting Spirit","千裂拳":"Thousand-Split Fist","幻灭斩":"Illusion-Breaking Slash","战魂破":"War Soul Breaker","气力回复":"Vigor Recovery",
    "技能生效前命中":"hits before skills take effect","获得技能免疫":"gain skill immunity","解除控制及负面效果":"cleanse control & debuffs",
    "对手下 2 回合先选择行动":"opponent must choose first for 2 turns","本回合无敌":"invulnerable this turn","抵挡下一次超过 3 点的伤害":"blocks the next hit over 3 damage",
    "蓄力攻击 +3":"charged attack +3","释放时无视负面效果":"ignores debuffs when cast","追加真伤":"bonus true damage","吸取生命":"life steal",
    "强化下次攻击":"empowers your next attack","削弱对手攻击 2 回合":"weakens opponent's attacks for 2 turns","削弱对手攻击 1 回合":"weakens opponent's attacks for 1 turn",
    "下次伤害翻倍":"next damage doubled","标记":"Mark","强化接下来 3 次普通攻击":"empowers your next 3 basic attacks",
    "本回合无敌 · 物伤 3 · 穿透 1；之后 3 回合每回合物伤 1（穿透 1）并恢复 2":"Invulnerable this turn · Physical 3 · Pierce 1; then for 3 turns: Physical 1 (Pierce 1) and heal 2 each turn",
    "穿透 1；之后 3 回合每回合物伤 1（穿透 1）并恢复 2":"Pierce 1; then for 3 turns: Physical 1 (Pierce 1) and heal 2 each turn",
    "限用 1 次":"1 use","终极":"Ultimate","被动":"Passive",
    "暗影分身 · 空间撕裂 · 紫色黑洞":"Shadow Clones · Rift in Space · Violet Black Hole",
    "冥界之门 · 亡灵军团 · 幽魂巨手":"Gate of the Underworld · Undead Legion · Giant Spectral Hand",
    "战魂融合 · 红色冲锋 · 神影斩击":"Fused War Soul · Crimson Charge · Divine Shadow Slash",
    "太阳神环 · 逐日光箭 · 天空贯穿":"Solar Halo · Sunchasing Arrow · Sky-Piercing Strike",
    "异神":"Alien God","分身战术":"Clone Tactics","伤害转换":"Damage Conversion",
    "双方行动揭晓后，可将自己的一段伤害转化为物伤 / 法伤 / 真伤，使其与对手的伤害相抵或不相抵；整场限用 2 次。":"After both actions are revealed, you may convert one hit of your own damage to Physical / Magic / True, making it cancel — or not cancel — against the opponent's damage. 2 uses per match.",
    "幽能释放":"Void-Energy Release","异能护盾":"Alien Barrier","无尽分身":"Endless Clones","分身-爆":"Clone: Detonate","分身-挡":"Clone: Guard","分身-定":"Clone: Bind","分身-时空剪切":"Clone: Spacetime Shear",
    "异能吸收":"Ability Absorption","异能吞噬":"Ability Devour","蓄力冲锋":"Charged Rush","时空泯灭":"Spacetime Annihilation","穿梭攻击":"Shuttle Strike",
    "召唤 3 个分身":"Summon 3 clones","夺取":"Stolen","选择是否转换伤害":"Choose whether to convert damage",
    "本回合与下回合护盾 2":"Shield 2 this turn and next","本回合与下回合每回合恢复 2":"Heal 2 this turn and next",
    "复制对手本回合所用技能":"copy the skill the opponent uses this turn","其效果无效但伤害仍打在你身上":"its effects are negated but its damage still hits you",
    "蓄力 +1（最多连续 3 次）":"Charge +1 (up to 3 in a row)","普伤 = 连续蓄力次数 × 2（最高 6）":"Normal damage = consecutive charges × 2 (max 6)",
    "物伤 5":"Physical 5","沉默：对手本回合的非无敌技能无效":"Silence: the opponent's non-invulnerability skills this turn are negated",
    "蓄力失效":"Charge Disabled","护盾待发":"Shield Pending","恢复待发":"Heal Pending","蓄力已满":"Max charge","需先蓄力":"Charge first","已失效":"Disabled","不限次数":"unlimited uses","消耗 1 分身":"Cost 1 clone","消耗 3 分身":"Cost 3 clones","下回合真伤 1":"next turn True 1",
    "2 回合免疫技能伤害":"2 turns immune to skill damage","每吸收一次获得 1 分身":"gain 1 clone per hit absorbed","夺取并无效对手本回合技能":"seize & negate the opponent's skill this turn",
    "其伤害由你打出且无视免疫":"its damage is dealt by you, ignoring immunity","蓄力":"Charge Up","冲锋":"Rush","下回合攻击额外物伤 2；未攻击则真伤 1":"next turn's attack deals +2 physical; if you don't attack, 1 true damage instead",
    "本回合及下回合沉默对手技能":"silence the opponent's skills this turn and next",
    "分身不足":"No clones","不转换":"No conversion",
    "被动 · 转换伤害类型（剩余 2 次，仅对造成伤害的行动生效）":"Passive · Convert damage type (2 left; only affects actions that deal damage)",
    "圣辉星环 · 分身列阵 · 紫色星核":"Radiant Halo · Clone Formation · Violet Star Core",
    "真伤待发":"True Strike Pending",
    "伤害":"Damage","物伤":"Physical","法伤":"Magic","真伤":"True","普伤":"Normal","追加攻击":"Extra Strike",
    /* 图鉴 / 规则 */
    "角色图鉴":"Codex of Gods","游戏规则":"Game Rules",
    "基础规则":"Basics","行动一览":"Actions","回合结算":"Turn Order","伤害与防御":"Damage & Defense","状态效果":"Status Effects","在线对战":"Online Play","新手提示":"Tips",
    "所有神明还可使用通用的基础行动（聚气、拳劈、护盾类），详见“规则 → 行动一览”。带“终极”标记的技能拥有专属电影演出。":"All gods can also use the shared basic actions (gather Qi, punches & chops, shields) — see “Rules → Actions”. Skills marked “Ultimate” have their own cinematic.",
    /* 账号 */
    "神域账号":"Divine Account","创建神域账号":"Create Account","找回密码":"Reset Password","设置新密码":"Set New Password","我的神域档案":"My Profile",
    "登录":"Log in","注册":"Sign up","注册并登录":"Sign up & log in","发送重置邮件":"Send reset email","忘记密码？":"Forgot password?","返回登录":"Back to login","退出登录":"Log out",
    "用户名":"Username","邮箱":"Email","密码":"Password","2–16 个字符，将显示在排行榜":"2–16 characters, shown on the leaderboard","至少 8 位":"At least 8 characters",
    "关闭":"Close","登录（未配置）":"Log in (not configured)","尚未配置 Supabase，当前为游客模式":"Supabase is not configured; guest mode only","玩家":"Player",
    "还没有对局记录，去神域打一场吧。":"No matches yet — go fight one!","读取战绩中…":"Loading record…","战绩读取失败":"Failed to load record","局 ·":"games ·","胜":"W","负":"L","平":"D","· 胜率":"· win rate","胜率":"Win rate",
    "神域排行榜":"Divine Leaderboard","加载中…":"Loading…","神使":"Player","常用神明":"Favorite God",
    "排行榜需要先配置 Supabase。":"The leaderboard requires Supabase to be configured.","排行榜加载失败，请稍后再试。":"Failed to load the leaderboard. Please try again later.","还没有人上榜，快去打第一场！":"Nobody is on the board yet — play the first match!",
    "登录功能尚未配置：请在 index.html 中填入 Supabase 项目地址和 anon 公钥。当前可以游客身份正常游戏。":"Login is not configured: add the Supabase project URL and anon key to index.html. You can still play as a guest.",
    "用户名需为 2–16 个字符，只能包含文字、数字、下划线或连字符。":"Username must be 2–16 characters: letters, numbers, underscores or hyphens only.",
    "请输入有效的邮箱。":"Please enter a valid email.","密码至少 8 位。":"Password must be at least 8 characters.","这个用户名已经被使用了。":"That username is already taken.",
    "这个邮箱已经注册过了，请直接登录。":"That email is already registered — please log in.","注册成功！请到邮箱点击验证链接，验证后即可登录。":"Signed up! Check your email and click the verification link, then log in.",
    "注册成功，已登录。":"Signed up and logged in.","邮箱还没有验证，请先到邮箱点击验证链接。":"Your email isn't verified yet — click the link in your inbox first.","邮箱或密码不正确。":"Incorrect email or password.","登录成功。":"Logged in.",
    "请输入注册时的邮箱。":"Please enter the email you signed up with.","发送失败，请稍后再试。":"Failed to send. Please try again later.","如果该邮箱已注册，重置链接已发送，请查收邮件。":"If that email is registered, a reset link has been sent.",
    "新密码至少 8 位。":"New password must be at least 8 characters.","密码已更新，已为你登录。":"Password updated — you're logged in.",
    "游客模式：本局战绩未保存。":"Guest mode: this match was not saved.","登录后记录战绩":"Log in to save results","正在保存战绩…":"Saving result…","战绩保存失败（网络问题），本局未记录。":"Failed to save (network issue); this match was not recorded.","本局不计战绩。":"This match does not count.",
    /* 在线 */
    "对战邀请":"Duel Invite","接受":"Accept","拒绝":"Decline","邀请":"Invite","匹配中":"Searching","空闲":"Idle",
    "暂时没有其他玩家在线。你可以点击“随机匹配”等待，或把游戏链接发给朋友一起玩。":"No other players are online right now. Click “Random Match” to wait, or share the link with a friend.",
    "正在连接大厅…":"Connecting to the lobby…","已连接大厅。可以随机匹配，或邀请下方的在线玩家。":"Connected. Try a random match, or invite a player below.",
    "连接大厅失败，请检查网络，或稍后重试。（若持续失败，请确认 Supabase 已开启 Realtime）":"Couldn't connect to the lobby. Check your network and try again. (If it keeps failing, make sure Realtime is enabled in Supabase.)",
    "已取消匹配。":"Search cancelled.","正在匹配对手…":"Searching for an opponent…","连接对局失败，请重试。":"Couldn't connect to the duel. Please try again.",
    "对方没有进入对局（可能已取消），已返回大厅。":"Your opponent didn't join (they may have cancelled). Back in the lobby.",
    "在线对战需要连接服务器，目前无法使用。请稍后刷新页面再试。":"Online play needs a server connection and isn't available right now. Please refresh and try again later.",
    "现在离开将视为中途退出，本局不计战绩。确定离开吗？":"Leaving now counts as quitting mid-match, and this match won't be recorded. Leave anyway?",
    "对手已离开对局，本局不计战绩":"Your opponent left the match. This match is not recorded.",
    "冥神被动触发：对手陷入<strong>恐惧</strong>。":"Underworld God's passive triggers: the opponent is <strong>Feared</strong>.",
    "双方普伤相等，<strong>相互抵消</strong>。":"Both sides' normal damage is equal and <strong>cancels out</strong>.",
    "战魂破":"War Soul Breaker"
  };

  // 捕获组会先被 core() 翻译，所以这里以英文标签为键
  const dtl = {Physical:"physical damage",Magic:"magic damage",True:"true damage",Normal:"normal damage"};
  const be = s => s === "You" ? "are" : "is";
  const vb = (s, v) => s === "You" ? v : v + "s";
  const poss = s => s === "You" ? "Your" : s + "'s";

  /* ---------------- 句式模板 ---------------- */
  // 参数先经过 core() 递归翻译（名字、技能名等）
  const P = [
    /* ---- 战斗日志 ---- */
    [/^(.+?)受到(控制|恐惧|压制|沉默)影响，行动未能执行。$/, (f,e)=>`${f} ${be(f)} affected by ${e==="Silenced"?"Silence":e}; the action failed.`],
    [/^(.+?)发动被动，将伤害转换为<strong>(.+?)<\/strong>。$/, (f,t)=>`${f} ${vb(f,"use")} the passive: damage converted to <strong>${t}</strong>.`],
    [/^(.+?)召唤了分身（共 (\d+) 个）。$/, (f,n)=>`${f} ${vb(f,"summon")} clones (${n} in total).`],
    [/^(.+?)的异能吸收转化了这次伤害，获得 1 个分身。$/, t=>`${poss(t)} Ability Absorption converts the hit — gain 1 clone.`],
    [/^(.+?)发动异能吞噬，夺取了 <strong>(.+?)<\/strong>，该技能无效。$/, (f,a)=>`${f} ${vb(f,"use")} Ability Devour and ${vb(f,"seize")} <strong>${a}</strong>; that skill is negated.`],
    [/^(.+?)的 <strong>(.+?)<\/strong> 被时空泯灭沉默，无效。$/, (o,a)=>`${poss(o)} <strong>${a}</strong> is silenced by Spacetime Annihilation and has no effect.`],
    [/^(.+?)受到<strong>(恐惧|控制|沉默)<\/strong>效果。$/, (o,e)=>`${o} ${be(o)} afflicted with <strong>${e==="Silenced"?"Silence":e}</strong>.`],
    [/^(.+?)的<strong>地狱冥魂震<\/strong>余震（剩余 (\d+) 回合）。$/, (f,n)=>`${poss(f)} <strong>Hellsoul Quake</strong> aftershock hits (${n} turn${n==1?"":"s"} left).`],
    [/^(.+?)触发<strong>千裂拳标记<\/strong>，追加 1 点物伤。$/, f=>`${f} ${vb(f,"trigger")} the <strong>Thousand-Split Fist mark</strong> for 1 extra physical damage.`],
    [/^(.+?) 已先手选择 <strong>(.+?)<\/strong>；你可以看到其选择后再行动。$/, (w,a)=>`${w} chose first: <strong>${a}</strong>. You can act after seeing it.`],
    [/^AI 获得先手，已先选择 <strong>(.+?)<\/strong>；你可以看到其选择后再行动。$/, a=>`AI has initiative and chose first: <strong>${a}</strong>. You can act after seeing it.`],
    [/^(.+?)在行动前已被击倒，无法执行 <strong>(.+?)<\/strong>。$/, (f,a)=>`${f} ${be(f)} knocked out before acting and cannot use <strong>${a}</strong>.`],
    [/^(.+?)受到<strong>(\d+) 回合虚弱<\/strong>效果。$/, (o,n)=>`${o} ${be(o)} <strong>Weakened for ${n} turn${n==1?"":"s"}</strong>.`],
    [/^(.+?)的<strong>(.+?)<\/strong>效果已解除。$/, (f,l)=>`${poss(f)} <strong>${l}</strong> ${l.includes(",")?"effects were":"effect was"} cleansed.`],
    [/^(.+?)没有可解除的负面效果。$/, f=>`${f} ${vb(f,"have")==="have"?"have":"has"} no negative effects to cleanse.`],
    [/^(.+?)的普伤吞噬对手普伤。$/, a=>`${poss(a)} normal damage swallows the opponent's normal damage.`],
    [/^(物伤|法伤)对撞：(.+?)的(物伤|法伤) (\d+) 与 (.+?)的(物伤|法伤) (\d+)，<strong>无视数值大小，相互抵消<\/strong>。$/, (ty,a,t1,n1,b,t2,n2)=>`${ty} clash: ${poss(a)} ${t1} ${n1} and ${poss(b)} ${t2} ${n2} cancel each other out, <strong>regardless of value</strong>.`],
    [/^(.+?)的幽幻之盾守护效果抵挡了超过 3 点的强攻。$/, t=>`${poss(t)} Phantom Shield's guard effect blocked an attack of more than 3 damage.`],
    [/^(.+?)处于<strong>无敌<\/strong>，伤害无效。$/, t=>`${t} ${be(t)} <strong>invulnerable</strong>; the damage has no effect.`],
    [/^(.+?)的<strong>技能免疫<\/strong>抵挡伤害。$/, t=>`${poss(t)} <strong>skill immunity</strong> blocks the damage.`],
    [/^(.+?)格挡 (\d+) 点伤害。$/, (t,n)=>`${t} ${vb(t,"block")} ${n} damage.`],
    [/^(.+?)护盾吸收 (\d+) 点伤害。$/, (t,n)=>`${poss(t)} shield absorbs ${n} damage.`],
    [/^(.+?)对(.+?)造成<strong>(\d+) 点(物伤|法伤|真伤|普伤)<\/strong>。$/, (a,t,n,ty)=>`${a} ${vb(a,"deal")} <strong>${n} ${dtl[ty]}</strong> to ${t}.`],
    [/^(.+?)(恢复|吸取|冥魂回复)(\d+) 点生命。$/, (f,l,n)=>`${f} ${l==="吸取"?vb(f,"drain"):vb(f,"recover")} ${n} HP${l==="冥魂回复"?" (Hellsoul)":""}.`],
    [/^你选择了<strong>(.+?)<\/strong>，AI 派出<strong>(.+?)<\/strong>。$/, (a,b)=>`You chose <strong>${a}</strong>; the AI sends <strong>${b}</strong>.`],
    [/^你选择了<strong>(.+?)<\/strong>，对手 <strong>(.+?)<\/strong> 派出<strong>(.+?)<\/strong>。$/, (a,n,b)=>`You chose <strong>${a}</strong>; your opponent <strong>${n}</strong> sends <strong>${b}</strong>.`],
    [/^行动揭晓：你使用 <strong>(.+?)<\/strong>，(.+?) 使用 <strong>(.+?)<\/strong>。$/, (a,w,b)=>`Actions revealed: you use <strong>${a}</strong>, ${w} ${vb(w,"use")==="use"?"uses":"uses"} <strong>${b}</strong>.`],
    /* ---- 界面动态文本 ---- */
    [/^(.+?) 已先手选择$/, w=>`${w} chose first`],
    [/^(.+?) 先手已选择：(.+?) · 现在请你选择$/, (w,a)=>`${w} chose first: ${a} · now choose yours`],
    [/^你拥有先手：先选择行动，(.+?) 将在你锁定后决策$/, w=>`You have initiative: choose first — ${w} will decide after you lock in`],
    [/^已选择：(.+?) · (.+?) 已选择 (.+)$/, (a,w,b)=>`Selected: ${a} · ${w} chose ${b}`],
    [/^先手已选择：(.+?) · (.+?) 将根据你的选择应对$/, (a,w)=>`Initiative choice made: ${a} · ${w} will respond to it`],
    [/^已选择：(.+?) · (.+?) 尚未揭晓$/, (a,w)=>`Selected: ${a} · ${w}'s move is hidden`],
    [/^已选择 (.+?) · (.+)$/, (h,t)=>`Selected ${h} · ${t}`],
    [/^查看 (.+)$/, h=>`View ${h}`],
    [/^(.+?) 邀请你对战（对方神明：(.+?)）。接受后将立即开始。$/, (n,h)=>`${n} invites you to a duel (their god: ${h}). The match starts as soon as you accept.`],
    [/^（(\d+) 人在线）$/, n=>`(${n} online)`],
    [/^(.+?) 没有回应邀请。$/, n=>`${n} didn't respond to the invite.`],
    [/^已向 (.+?) 发出邀请，等待回应…$/, n=>`Invite sent to ${n}. Waiting for a reply…`],
    [/^(.+?) 拒绝了邀请。$/, n=>`${n} declined the invite.`],
    [/^正在进入与 (.+?) 的对决…$/, n=>`Entering the duel with ${n}…`],
    [/^出战神明：(.+)$/, h=>`Your god: ${h}`],
    [/^技能（(\d+)）$/, n=>`Skills (${n})`],
    [/^可用 (\d+) 次$/, n=>`${n} uses`],
    [/^(.+?) \((\d+) 次\)$/, (a,n)=>`${a} (${n} left)`],
    [/^(\d+) 回合$/, n=>`${n} turn${n==1?"":"s"}`],
    [/^✓ 战绩已记录到 (.+?) 的神域档案$/, n=>`✓ Result saved to ${n}'s profile`],
    [/^👤 (.+)$/, n=>`👤 ${n}`],
    [/^玩家(\w+)$/, n=>`Player ${n}`],
    [/^(.+?) (\d+ ?\/ ?\d+) · (.+?) (\d+ ?\/ ?\d+)$/, (a,ah,b,bh)=>`${a} ${ah} · ${b} ${bh}`],
    [/^([^\u0000-\u007f\u4e00-\u9fff\s]+) ([\u4e00-\u9fff].*)$/, (e,n)=>`${e} ${n}`],
    [/^注册失败：(.+)$/, e=>`Sign-up failed: ${e}`],
    [/^修改失败：(.+)$/, e=>`Update failed: ${e}`],
    [/^(\d+) 局 ·$/, n=>`${n} games ·`],
    /* ---- 状态栏 ---- */
    [/^虚弱 (\d+)$/, n=>`Weak ${n}`],
    [/^分身 ×(\d+)$/, n=>`Clones ×${n}`],
    [/^蓄力 (\d)\/3$/, n=>`Charge ${n}/3`],
    [/^蓄力中断 ×(\d+)$/, n=>`Charge Interrupted ×${n}`],
    [/^被动 · 转换伤害（剩余 (\d+) 次）：对手使用 (.+?)。可将你的一段伤害转为：$/, (n,a)=>`Passive · Convert damage (${n} left): the opponent uses ${a}. Convert one of your hits to:`],
    [/^第 (\d+) 段 · (.+?) (\d+)$/, (i,t,v)=>`Hit ${i} · ${t} ${v}`],
    [/^转为(.+)$/, t=>`Convert to ${t}`],
    [/^(.+?)发动被动，将第 (\d+) 段伤害转换为<strong>(.+?)<\/strong>。$/, (f,i,t)=>`${f} ${vb(f,"use")} the passive: hit ${i} converted to <strong>${t}</strong>.`],
    [/^(.+?)发动异能吞噬，复制了 <strong>(.+?)<\/strong>：其效果无效，仅伤害仍会命中。$/, (f,a)=>`${f} ${vb(f,"use")} Ability Devour and ${vb(f,"copy").replace("copys","copies")} <strong>${a}</strong>: its effects are negated, only its damage still lands.`],
    [/^(.+?)获得了技能 <strong>(.+?)<\/strong>。$/, (f,a)=>`${f} ${vb(f,"gain")} the skill <strong>${a}</strong>.`],
    [/^(.+?)蓄力（连续 (\d+) 次）。$/, (f,n)=>`${f} ${vb(f,"charge")} up (${n} in a row).`],
    [/^(.+?)的<strong>逐日之弓<\/strong>余威：本回合格挡 \+1（剩余 (\d+) 回合）。$/, (f,n)=>`${poss(f)} <strong>Sunchaser's Bow</strong> lingers: Block +1 this turn (${n} turn${n==1?"":"s"} left).`],
    [/^(.+?)的蓄力被中断，连续蓄力次数清零。$/, f=>`${poss(f)} charge is interrupted; the streak resets.`],
    [/^(.+?)发动冲锋，<strong>蓄力与冲锋失效<\/strong>，不再刷新。$/, f=>`${f} rushes — <strong>Charge & Rush are now disabled</strong> and do not refresh.`],
    [/^(.+?)的蓄力再次被中断，<strong>蓄力冲锋永久失效<\/strong>。$/, f=>`${poss(f)} charge is interrupted again — <strong>Charge & Rush are permanently disabled</strong>.`],
    [/^异能吸收 (\d+)$/, n=>`Absorbing ${n}`],
    [/^转换 ×(\d+)$/, n=>`Convert ×${n}`],
    [/^被动 · 转换伤害类型（剩余 (\d+) 次，仅对造成伤害的行动生效）$/, n=>`Passive · Convert damage type (${n} left; only affects actions that deal damage)`],
    [/^先手选择 (\d+) 回合$/, n=>`Must choose first (${n})`],
    [/^蓄力 \+(\d+)$/, n=>`Charge +${n}`],
    [/^逐日格挡 (\d+)$/, n=>`Sunchaser Block ${n}`],
    [/^冥魂余震 (\d+)$/, n=>`Hellsoul Aftershock ${n}`],
    [/^普攻强化 ×(\d+)$/, n=>`Empowered ×${n}`],
    [/^攻击强化 \+(\d+)$/, n=>`Attack Boost +${n}`],
    /* ---- 技能 / 行动描述片段 ---- */
    [/^(物伤|法伤|真伤|普伤) (\d+)(?: × (\d+))?$/, (t,n,m)=>`${t} ${n}${m?" × "+m:""}`],
    [/^消耗 (\d+) 气$/, n=>`Cost ${n} Qi`],
    [/^护盾 \+(\d+)$/, n=>`Shield +${n}`],
    [/^护盾 (\d+)$/, n=>`Shield ${n}`],
    [/^格挡 (\d+)$/, n=>`Block ${n}`],
    [/^恢复 (\d+)$/, n=>`Heal ${n}`],
    [/^穿透 (\d+)$/, n=>`Pierce ${n}`],
    [/^技能（(\d+)）$/, n=>`Skills (${n})`],
    [/^SPECIAL · (.+)$/, t=>`SPECIAL · ${t}`]
  ];

  /* ---------------- 词汇表（兜底，最长优先） ---------------- */
  const GLOSS = [
    ["物伤","physical damage"],["法伤","magic damage"],["真伤","true damage"],["普伤","normal damage"],
    ["无敌","invulnerable"],["护盾","shield"],["格挡","block"],["恢复","recover"],["生命","HP"],
    ["回合","turn"],["恐惧","Fear"],["控制","Control"],["虚弱","Weak"],["沉默","Silence"],["压制","Suppression"],
    ["相互抵消","cancel out"],["技能","skill"],["对手","opponent"],["点","pt"]
  ].sort((a,b)=>b[0].length-a[0].length);

  function core(c) {
    if (!CJK.test(c)) return c;
    if (EXACT[c] !== undefined) return EXACT[c];
    for (const [re, fn] of P) {
      const m = c.match(re);
      if (m) return fn(...m.slice(1).map(x => x === undefined ? x : core(x)));
    }
    if (c.includes(" · ")) {
      const parts = c.split(" · "), out = parts.map(core);
      if (out.some((x, i) => x !== parts[i])) return out.join(" · ");
    }
    if (c.includes("、")) {
      const parts = c.split("、"), out = parts.map(core);
      if (out.some((x, i) => x !== parts[i])) return out.join(", ");
    }
    let r = c;
    for (const [zh, en] of GLOSS) r = r.split(zh).join(en);
    return r;
  }
  EXACT["你"] = "You"; EXACT["AI"] = "AI";

  function tr(s) {
    if (typeof s !== "string" || !CJK.test(s)) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    return lead + core(s.trim()) + trail;
  }

  /* ---------------- DOM 翻译 ---------------- */
  let lang = "zh";
  try { lang = localStorage.getItem(STORE) || ""; } catch {}
  try { const q = new URLSearchParams(location.search).get("lang"); if (q === "en" || q === "zh") lang = q; } catch {}
  if (lang !== "en" && lang !== "zh") lang = /^zh/i.test(navigator.language || "") ? "zh" : "en";
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";

  const ATTRS = ["aria-label", "title", "placeholder", "alt", "data-reason"];
  const textOrig = new WeakMap(), attrOrig = new WeakMap();
  const skip = el => el.closest && el.closest("[data-no-i18n],script,style");

  function xText(n) {
    if (!CJK.test(n.data) || (n.parentElement && skip(n.parentElement))) return;
    const t = tr(n.data);
    if (t !== n.data) { textOrig.set(n, n.data); n.data = t; }
  }
  function xAttr(el, a) {
    const v = el.getAttribute(a);
    if (!v || !CJK.test(v) || skip(el)) return;
    const t = tr(v);
    if (t !== v) { let m = attrOrig.get(el); if (!m) attrOrig.set(el, m = {}); m[a] = v; el.setAttribute(a, t); }
  }
  function walk(root) {
    if (root.nodeType === 3) { xText(root); return; }
    if (root.nodeType !== 1) return;
    if (skip(root)) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n = root;
    do {
      if (n.nodeType === 3) xText(n);
      else if (n.nodeType === 1) { if (n !== root && skip(n)) continue; for (const a of ATTRS) if (n.hasAttribute(a)) xAttr(n, a); }
    } while ((n = tw.nextNode()));
  }
  function restore() {
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n = document.body;
    do {
      if (n.nodeType === 3) { if (textOrig.has(n)) { n.data = textOrig.get(n); textOrig.delete(n); } }
      else { const m = attrOrig.get(n); if (m) { for (const a in m) n.setAttribute(a, m[a]); attrOrig.delete(n); } }
    } while ((n = tw.nextNode()));
  }

  const obsOpts = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS };
  const obs = new MutationObserver(recs => {
    if (lang !== "en") return;
    obs.disconnect();
    try {
      for (const r of recs) {
        if (r.type === "characterData") xText(r.target);
        else if (r.type === "attributes") xAttr(r.target, r.attributeName);
        else r.addedNodes.forEach(walk);
      }
    } finally { obs.observe(document.body, obsOpts); }
  });

  const zhTitle = document.title;
  function applyLang(initial) {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    obs.disconnect();
    if (lang === "en") { walk(document.body); document.title = tr(zhTitle); }
    else { restore(); document.title = zhTitle; }
    obs.observe(document.body, obsOpts);
    document.querySelectorAll(".lang-switch [data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    if (!initial) window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }
  function setLang(l) {
    if (l !== "en" && l !== "zh") return;
    lang = l;
    try { localStorage.setItem(STORE, l); } catch {}
    applyLang(false);
  }

  const _alert = window.alert.bind(window), _confirm = window.confirm.bind(window);
  window.alert = m => _alert(lang === "en" ? tr(String(m)) : m);
  window.confirm = m => _confirm(lang === "en" ? tr(String(m)) : m);

  window.I18N = {
    get lang() { return lang; },
    tr, setLang,
    /* 战斗日志：整句（含 <strong>）翻译 */
    trLog: html => lang === "en" ? tr(html) : html
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-switch [data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
    applyLang(true);
  });
})();
