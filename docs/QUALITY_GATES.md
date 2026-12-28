# 体验优先阶段交付 / Experience-first delivery

## 最新用户原则 / Latest user priority

不得为赶完全部需求牺牲操作体验。摊面糊、打鸡蛋、折叠、设备自动化是核心乐趣。五十天内容可分阶段，但每阶段必须完整可运行、可测试。
Do not sacrifice interaction quality to finish a feature list. Batter, eggs, folding and tangible automation are the central pleasure. Fifty-day content may be phased, but each release must run and be testable end to end.

这是对原始总指令的优先级修订，不是取消其范围。参考原文：[完整版需求](MASTER_PLAN.zh-CN.md)。
This changes implementation priority without cancelling scope. The linked Chinese document preserves the user's original full specification.

## 当前差距 / Current gaps

| Area / 项目 | Actual state / 实际状态 | Gate still pending / 待验收 |
|---|---|---|
| Batter / 摊糊 | The title and empty manual griddles remember the first contact. A switchable ring shows uncovered sectors / 首次触点计入实际轨迹，空锅可绕圈起手，圆环可关闭 | Representative mouse and touch play; user enjoyment / 鼠标触屏代表性试玩、趣味性反馈 |
| Seasoning and heat / 刷酱与火候 | Both brushes reward actual coverage. Heat continues until bagging. Refused and discounted meals show actual payment. | Human review of brush control, browning pace and local voice |
| Eggs / 鸡蛋 | v0.11.0: pick, tap, pull shell, settle and spatially spread each egg / 手动拿蛋、敲壳、拉开、落液和逐蛋空间涂抹 | Double egg logic tested. Human ten-order review pending / 一张双蛋浏览器整单通过，十单/真人/触屏待验收 |
| Folding / 折叠 | Drag to tuck the gripped side first, wrap, reopen, bag and hand off / 抓住的一侧先收拢，对折包馅、展开补料、装袋与递餐 | Automated whole-order flows pass; new gesture still needs human/touch review / 自动整单通过，新手势待真人触屏验收 |
| Automation / 设备 | Independent griddles, optional rotor, instant flipper, metered brush, heavy plate, supply cart and swatter / 多锅、摊糊机、即时翻面铲、定量刷、厚底锅、备料推车和自动苍蝇拍 | Physical touch and sustained multi-pan play pending / 多锅实机体验待验收 |
| Saves / 存档 | One local profile, recovery copy and conflict checks / 一份本机档案、备份与冲突检测 | Three isolated slots and file transfers / 三槽隔离及导入导出 |
| Screens / 场景 | The title offers a playable griddle, a timed rush, practice and settings. Management offers the shop, decor, modes and a home icon. / 首页可摊饼、挑战、练习与设置，经营页可开摊、购物、装修、切换模式及返回首页 | Physical mobile layout review pending / 手机实机待验收 |
| Long-term / 长线 | Five neighborhood goals, wallet, storefront, nine decorations and three festivals / 街坊五段、钱包、开店、九件装饰与三个节日 | 50-day progression, five buildings, story/relationships/economy / 五十天、五建筑、剧情关系、经济 |
| Characters / 角色 | Three named regulars with memories, daily tickets and a stamp book, plus the owner / 三位熟客、上单记忆、每日指定单、街坊印章和老板 | Eight distinct regulars with real story/choices / 八位熟客与实际剧情选择 |
| Completion / 完整版 | Playable prototype / 可玩原型 | Full specification acceptance / 总需求全部验收 |

## Implementation sequence / 实施顺序

1. **A1: Batter interaction release / 摊糊增量** — rotating coverage drives real geometry; tap/spam/linear scrubbing cannot substitute. Existing entire recipe-to-service loop remains playable. First release of this sequence is v0.10.0.
2. **A2: Egg interaction release / 打蛋增量** — consistent pick/crack/settle/spread controls, per-egg layers, correct underside; complete orders with single/double eggs and recovery.
3. **A3: Folding interaction release / 折叠增量** — interactively fold left/right/bottom with readable targets, actual occlusion and recovery. Packing and service still work.
4. **A4: First real automation release / 首个真实自动化增量** — one working rotating spreader with a visible working mechanism and off/on switch; it may assist spreading but must not choose fillings, fold everything or serve for the player. Verify cost, saved ownership, pause and manual fallback.
5. **B: Durable progression foundation / 持久经营基础** — menu/hub/three save slots, manual/auto saves, validated import/export and old-save migration. No loss of existing money/decor.
6. **C: First five complete days / 五日完整经营** — real preparation, service, costs/profit/results and meaningful device progression; 3–5 minute sessions. Fully playable before further days are added.
7. **D: Expand to 50 days / 扩展五十天** — add regulars, chapters, events, recipes, buildings and real rewards in coherent playable chapters, following the original scope.
8. **E: Full validation / 全量验收** — 50-day economic simulation, story unlocks/endgame, decor/franchises, three-slot recovery and device performance checks. Simulation does not replace player interaction review.

Every increment retains a complete cooking-to-service loop. Future screens/features stay out of the released UI until they have real behavior; no placeholder buttons.
每个增量保留完整制作交餐闭环；未实现的后续界面不放空按钮凑数量。

## Release gates / 每阶段门槛

- Build and relevant regressions pass; preserve language/modes/restock/claw and existing saves.
  编译及相关回归通过；保留双语、模式、补货、夹子和旧存档。
- Finish representative whole orders, including mistakes/discard/retry, pause and refresh behavior.
  完成代表性整单，检查错误、丢弃、重做、暂停与刷新。
- For the core-feel milestone, manually complete at least ten varied orders and record observations: clarity, control response, repetition, recovery, satisfaction. Only a real play record counts; do not infer fun from test count.
  核心手感里程碑须实际完成至少十个不同订单并记录理解、响应、重复、纠错和满足感；不能用测试数代替。
- Equipment must change the actual action, include animation and be switchable. Test manual, automated, disabled, unavailable funds, pause, reload and repeated input.
  设备要真实改变操作，有过程、可关闭；验证手动/自动/关闭、钱不足、暂停、刷新及重复输入。
- Update status/gaps, version, log, source/outputs and verify deployment. State untested parts plainly.
  更新差距、版本、日志、源码和构建产物，核实部署；明确未测试部分。

## v0.25.0 · 送完就收摊 / One last customer

| 范围 | 自动回归 | 真机状态 |
| --- | --- | --- |
| 末单与换日 | 普通与天津订单、末单拒绝和重试、暂停提前收摊、老档客位、末单过场前存档、重复结算保护 | 待验收。首次接触是否知道还有几位，交完是否清楚明天做什么 |
| 翻面 | 顺手翻、回铲、长按和自动翻面，动作起落与投影连续性 | 待验收。iPhone 首次翻面及连续快划时是否还有卡顿 |
| 夹子与补货 | 横竖屏拍回、自动拍和关闭、最后一份、迟到的缺料、3 秒与 5 秒到账 | 待验收。是否容易拍中，补货是否遮住操作 |

## v0.24.0 · 街坊早市 / The regulars are back

| 项目 | 可复现检查 | 真机待验收 |
| --- | --- | --- |
| 首张虚线 | 新档顺逆时针、断笔续摊、淡出、开关、老档和刷新 | 新玩家能否无提示绕过第一圈并主动开始第二张 |
| 折饼与装袋 | 两翼长度、厚馅、回退补料、快划、接袋、抛撒轨迹、点交和拖交 | 小屏上是否能辨认受力方向，急操作会不会遮手 |
| C02 | 独立点单、离开改派、缺料和焦边优先，三锅英文五种尺寸 | iPhone 同时盯三锅、窄屏误触 |
| F01 与每日单 | 三位熟客记住结果，普通与天津各模拟 12 日，跨档案重开、同日去重和三枚纪念章规则 | 玩家是否能认出回访，是否愿意为下一枚章再开摊 |
| E04 / E06 / E07 | 对账，分别验证零星和三星，跳过动画，下一班查看目标、完成和撤销 | 用户能否解释实收和试算净利的差额，明日目标是否合适 |

WebKit and Chrome checks are automated. Physical iPhone play, perceived responsiveness and voluntary return play remain pending.

## v0.23.0 · 黏土早市 / The clay breakfast stall

[七单玩法](MECHANICS_PLAYTEST.md) · [复现方法](../CONTRIBUTING.md) · [开发日志](../DEVLOG.md)

| 项目 | 可重复检查 | 真机与玩家待验收 |
| --- | --- | --- |
| 黏土摊位和软饼 | 横竖屏观察顾客、饼边下垂、翻面与卷馅，检查涂层和配料跟随饼皮。小屏收摊仍能点到设备、装饰和模式 | iPhone 上翻面是否掉帧，饼有没有软和热的感觉 |
| 回铲与快烙 | 前四单保护，左右起手、拉回超时、自动铲、错误订单、单锅加热和正常交付。无额外操作仍可完成 | 玩家能否自己发现回铲，失手后是否愿意再试 |
| 跨日招牌 | 两种布局分别完成双脆和双蛋，再对调布局复测。四单 66 元，第五单回铲到 81 元，第二天老李和同事到 111 元。核对库存、切锅、换客和旧档恢复 | 不讲解时是否明白今天的选择改变明天的订单 |
| 首屏加载 | 七张图合计 393,840 字节，开摊前不请求摆盘图。摆盘图缺失仍能结算，离线单页含全部八张图 | iPhone 首次打开、切后台后回来、低速网络与网页缓存 |
| 游玩意愿 | 在独立浏览器档案中模拟从开局直接接第二单、第五单回铲和第二天开张 | 不提供攻略，记录是否主动再做一张、首次停手在哪一步、第二天还想不想来 |

The browser checks use real pointer events in isolated profiles. Physical phone feel, player enjoyment and return rates still require observation.

## v0.22.0 · 再来一张 / One more pancake

[首日四单](MECHANICS_PLAYTEST.md) · [复现方法](../CONTRIBUTING.md) · [开发日志](../DEVLOG.md)

| 项目 | 自动检查内容 | 真机与真人待验收 |
| --- | --- | --- |
| 第一张到第二张 | 横屏鼠标和竖屏模拟触控完成四单。第一次收款后可在小票消失前直接起锅。英文天津菜单在 320 × 568 刷新后可续第二单 | 不给攻略，观察玩家卖出第一张后会先做什么，是否自发开始第二张 |
| A01 摊糊 | 双向快圈、小圈、轻点、直划、斜划、补最后一个缺口、关闭圆环与减少动态效果 | 单手拇指是否挡住缺口，拐弯处是否感到延迟 |
| 纠错 | 提早折叠后点薄脆展开，保留原涂层。交给老李前手指落在票头不会送出，重抓后可交付 | 误折后能否发现补救方式，拖到顾客时的命中感 |
| 新招与收益 | 双料连撒、从饼底一笔出餐、双蛋同摊。四单连续正确、火候合适且满涂，按分步做共 63 元，三招都用共 66 元。练习和早市不发经营奖励 | 玩家能否理解忌口、发现新招、说清为什么多赚了钱 |
| 旧档与声音 | 经营存档沿用原格式，圆环单独保存。保留现有音乐、叫卖与各自开关 | 叫卖音色已按反馈暂缓，继续记录实际设备表现 |

The controls were exercised in a browser with a mouse and emulated touch. The fresh-profile test should start without coaching. Observe the next action after the first sale and record any requests for help. The ten-order hands-on review, physical touch and replay interest remain open.

## v0.21.0 · 验收范围 / Acceptance

[本版玩法与真机试单](MECHANICS_PLAYTEST.md) · [复现方法](../CONTRIBUTING.md) · [开发日志](../DEVLOG.md)

| 项目 | 已自动验证 | 仍需玩家试玩 |
| --- | --- | --- |
| 首张饼 | 横竖屏开场手势可接续，分段请求语音，首单实收 13 元，已完成进度重载后保留 | 玩家是否能自己发现首页的锅可以操作 |
| 涂匀 | 对同一区域反复刷、双酱切换、蛋液与酱料的饼边覆盖、刷满加钱、部分涂抹 | 拇指遮挡、补最后一处的难度、双蛋手感 |
| 引导 | 轨迹能实际开壳、涂满和折起，示范本身不修改进度。首日四单后可结算 | 提示时机是否足够清楚 |
| 交餐 | 纸袋划过饼心、松手回退、重抓、夹走多余大料、正确交付 | 手快时是否容易误折或误送 |
| 挑战 | 13 张横屏订单、竖屏 4 单、英文天津单、重试与计分隔离、5 和 60 帧下的计时 | 首局难度、连续重玩的动机 |
| 音乐 | 浏览器音频输出、静音、暂停、恢复、回放、导出。用模拟语音服务核对调用 | 真机音色、外放平衡、设备是否有本地语音 |
| 经营 | 明细、贴纸、首购确认、旧档、补货、夹子、换锅、切换菜单与刷新 | 第一次升级能否改变后续选择 |

Automated browser checks use mouse input and emulated touch. Local speech requests were observed through a test voice. No claim of physical-device acceptance or player enjoyment is implied. The historical records below describe the behavior of older releases.

## v0.20.0 · 验收范围 / Acceptance

[交付清单](BACKLOG.md) · [自动测试记录](https://github.com/fchen6343/jianbing-legend/actions/runs/49258776130)

| 功能 | 自动检查 | 真机待验收 |
| --- | --- | --- |
| A02 · 摊蛋 | 同一指针开壳后回划、提前拖动、取消和切锅 | 手快时是否接得住，慢拉是否会误摊 |
| A05 · 刷酱 | 自由刷与定量刷、提示早于扣款、从饼侧起刷 | 看着刷柄能否及时停手 |
| A07 · 折饼 | 不同馅料轮廓、回退、袋口遮挡顺序 | 慢拖和装袋时厚度、边缘是否自然 |
| B02 · 食材 | 取料、补满、空盒、液体回落和阴影 | 真机帧率和最后一份的可辨性 |
| C01 · 小票 | 双蛋、三脆、忌口、缺料、多放和中英文文本 | 横竖屏能否在不悬停时读清特殊请求 |
| E01 · 街坊五日 | 两种模式和两种招牌的完整交餐、读档、乱序、提前收摊 | 连玩五段的节奏、升级价值与复玩意愿 |

The automated suite covers real cooking rules, browser input, recovery and UI layout. Physical touch devices, ten-order play sessions and subjective pacing remain open.

## v0.19.0 · 验收范围 / Acceptance

113 项规则测试通过。新增单蛋与双蛋即时翻面、未完成面糊、暂停、关店、练习、旧档以及两种模式的夹子拦截测试。Chrome 购买三件设备后整单交付，不点翻面铲。横竖屏均检查了自动拍回、库存保持及关闭后手动点击区恢复。[运行记录](https://github.com/fchen6343/jianbing-legend/actions/runs/49161165663)

Physical checks still pending. Try two eggs on separate griddles, scatter herbs after the flip, and keep spreading while the swatter blocks a reach. Repeat with the switches off. The portal check uses a mock SDK.

## v0.18.0 · 验收范围 / Acceptance

105 项回归测试通过。六种窗口尺寸覆盖中英文设备与装修交互。Chrome 的模拟触屏完成了试用台摊糊和竖屏偏咸订单。鼠标完成练习单，以及安装自动摊糊后由玩家完成的整单。另验证了扣款、开关、刷新、旧档补领、存档冲突、三锅与五个接待位、提前收摊和平台模拟回调。详情见[开发日志](../DEVLOG.md)。

Rules and browser automation cover representative orders and recovery. The ten-order simulations in each mode do not establish player enjoyment. Physical touch, ten varied human-played orders, sustained multi-pan balance, three save slots and the fifty-day campaign remain pending. The [portal test build](GAMEPIX.md) has no platform approval or live ad validation.

[早期逐项差距记录 / Earlier itemized audit](REQUIREMENTS_STATUS.md)
