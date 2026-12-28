# 开发日志 / Development log

## 2026-12-29 · v0.25.0 · 送完就收摊

[换机接手](CODEX_HANDOFF.md) · [本版操作](docs/MECHANICS_PLAYTEST.md) · [自动构建](https://github.com/fchen6343/jianbing-legend/actions/runs/52346464669)

- 普通营业改用固定客位。前六次完整营业依次服务 2、3、4、5、6、7 位，之后每天 6 至 8 位。顾客耐心和锅温照常变化。最后一位明确提示「送完收摊」，接受末单时先保存，再播递餐和收摊过场。修复竖屏过场误提示继续倒糊，改为显示收入和明天的客数。旧 v1 故事位沿用，新增字段见 [存档说明](docs/SAVE_FORMAT.md)。
- 夹子可见伸出、合拢、提起和退回。只有成功逃走才扣库存。玩家拍回、自动拍和补货同时发生时，按实际份数记账。老板补货或推车到达后，盘上显示实际补了几份。
- 翻面调整铲背支点、转腕和回铲轨迹。合并较平缓的饼面分片，减少每帧绘图和坐标变换。复测方法见 [贡献指南](CONTRIBUTING.md)。
- 361 项 Node 回归通过，另做独立构建和 GamePix 测试包。Chrome 和 WebKit 使用隔离存档，在横屏、竖屏各连续交付前三天九单。示例路线首晚 ¥30，第二晚 ¥81，第三晚双脆 ¥160 或双蛋 ¥158。英文天津窄屏可刷新接第二单。核对过横竖屏夹子自动拦截和手动开关。浏览器模拟与真实设备分开记录。
- **真机待验收**。iPhone 的回铲帧感、夹子命中、补货遮挡、首日两单节奏、切后台与窄屏布局，以及玩家是否主动开始第二天，均等待实机反馈。配音继续搁置。当前交接不涉及原生版或商业上架。

## 2026-12-28 · v0.24.0 · 街坊早市

[开摊试玩](https://fchen6343.github.io/jianbing-legend/?v=0.24.0) · [操作与账本](docs/MECHANICS_PLAYTEST.md) · [复现方法](CONTRIBUTING.md) · [GitHub 构建检查](https://github.com/fchen6343/jianbing-legend/actions/runs/52244671019)

首张先让玩家顺着虚线自己摊。交餐之后，下一张空锅立刻能接手。第二天有认得你的街坊和自己选的招牌。正式营业才会写入熟客印章和经营成果。

| 范围 | 本次实现与回归检查 | 真机验收 |
| --- | --- | --- |
| 首单虚线 | 新档只提示一次，16 段跟随实际覆盖。顺逆时针、半圈松手、跨首页接锅、淡出、设置、减少动态效果及旧档都已自动检查。首次浏览只记引导标志，不创建钱包。 | **待验收**。新玩家能否不看说明摊完并主动起第二张。 |
| 折饼、装袋、递餐与小料 | 抓取侧先收边，厚馅撑起折痕，回退保留原料。葱花等按份落下。铲托饼，袋口撑开，落袋后回弹，手指松开继续递餐。快划、点交、拖交、分步补料和下一锅抢先接管均有回归。 | **待验收**。真机高速上划时是否跟手，能否感到软度和重量。 |
| C02 | 三口锅分开显示顾客、锅号、食材与火候。选中已分锅的顾客直接回原锅。离开后保留饼和改派提示。自动检查六次切锅，以及英文长名、双份、忌口、快焦与改派组合。 | **待验收**。iPhone 窄横屏快速切锅时的辨认和误触。 |
| F01 与指定单 | 小王、老李和小美记得上次的做法或等走结果。开摊前可看当天实际配方。每个营业日最多一枚印章，每三枚解锁纪念章。普通与天津各模拟 12 个营业日，覆盖重开、错单、备份恢复和旧标签页写冲突。 | **待验收**。玩家是否听懂回访台词，是否想为下一枚章继续。 |
| E04 | 账本从实际用量核算出餐、报废、拆料、未完锅、失窃、赠品和免费补货。实收含小费。逐笔试算不从钱包扣。 | **待验收**。检查小屏逐笔明细与实收、净利的区分。 |
| E06 | 做对、准时、今日目标三项独立计星。首章正确率门槛 75%，以后 80%。零星可继续，三星能打开原因，跳过收摊动画不重复发钱。 | **待验收**。检查跳过入口、星星反馈和读账节奏。 |
| E07 | 只给一个目标，可以查看对应设备、记下或略过。连对挑战从正式营业开始，在暂停页看进度。完成自动清除，未完成保留原值。 | **待验收**。检查是否理解明天该做什么，目标是否适合下一天。 |

### 回放发现与修复

- 第五张白饼没有涂层。旧算法拿所有正确订单减满涂单数，错误地推荐补涂。改成只统计配方实际需要的层。
- 首日连对五张并记下目标，第二日只交两张时，原先会把新建议三张标为已保存。现在保留原来的五张，第二晚及刷新后继续核对。
- 英文改派标识与较长姓名会挤出锅票。字号改为按票宽计算。成品图未到或缺失时，回访顾客仍站在柜台后。

### 可复现记录

- `npm test` 通过 354 项，单独运行 `npm run build` 和 `npm run build:gamepix` 成功。保留 v1 存档。网页压缩步骤只作用于 Pages 脚本，离线文件内嵌图像。
- Chrome 使用鼠标和模拟触控。WebKit 使用鼠标拖动与竖屏触控点按。跨两天七单、不买设备的路线依次收到累计 ¥13、¥30、¥47、¥66、¥81、¥95、¥111，第二晚共两枚印章。四单后分步交付的新手路线也可直接收摊。另测 320 × 568、568 × 320、390 × 844、844 × 390、1280 × 720 布局，早市挑战、练习、设备和英文天津模式。
- 最终 Pages 启动脚本 358,583 字节，本地 gzip 133,159 字节。首批图集 393,840 字节，摆盘图 125,050 字节延后。Chrome 本地模拟 5 Mb/s、70 ms，每组各五次冷加载，合并摆盘数据的对照组中位 1,288 ms，延后组 1,090 ms。缺图仍可开摊结算。数据只反映此处模拟条件。

All device checks and player observations remain pending. Browser automation verified the two-day route, layout bounds, saved goals, stamp limits and accounting. It cannot measure physical touch comfort or whether new players want another round.

## 2026-12-27 · v0.23.0 · 黏土早市

第五张只有面糊，给玩家腾出一张饼来练回铲。原先的翻面照常生效。拉回原侧才算接住，做对且火候合适才加两元。折叠后可以补漏、按住加热，也可以直接拖给顾客。按住快烙只影响手下这口锅。

第一天就能挑明天的招牌。老李的忌口不变，同事按玩家选的口味点单。双脆要实际消耗两份库存，双蛋要划过两颗蛋黄。分别点两次也能做对。动作和客人、锅、实际用料绑定，换客、撤掉多放的料或切锅都不能重复领钱。旧档沿用原来的故事进度。

顾客有点单、看锅、闻香和收饼等表情。饼皮用等长小段在三维空间里弯折，再把当前的蛋、酱和配料画回去。折痕厚度会随馅量变化。窄屏结算压缩了标题和空白，保留招牌和三个管理按钮的触摸面积。

首屏图集为 393,840 字节。125,050 字节的摆盘图在新玩家开摊后再取，老玩家进菜单后低优先级加载。断网单文件仍内嵌全部八张图。本地 Chrome 在 5 Mb/s、70 毫秒延迟下，每组冷启五次。额外字节放入首屏时，加载层消失的中位数为 1,312 毫秒，分开后为 1,115 毫秒。对照组只增加传输量，不测额外解码。摆盘图返回 404 也能开摊和结账。运行 `node tools/check-loading.cjs` 可复测。

横屏鼠标和竖屏模拟触控均完成跨日七单，不买设备的示例路线从 13 元到 111 元。另用 320 × 568 和 844 × 390 交换两种招牌。自动化能核对操作、收支和画面，真机手感与玩家留存仍待实测。

## 2026-12-26 · v0.22.0 · 再来一张

让第一笔收款直接接上下一次操作。第一张做对且满涂能卖 13 元，热饼小票上可看到第二张最高 17 元。空锅上的第一段弧线会跟手转，确认绕圈才扣面糊，并把已经划过的部分摊进饼里。A01 用同一组 16 段覆盖记录标出实际缺口。关闭圆环仍能看到要补的位置。

第二到第四张分别试双料连撒、从饼底一笔送到老李手里、两颗蛋一起摊。每招只在对应的引导单配方正确、火候合适时多给 1 元。锅、顾客或手势变了就清除待确认的动作。前四单折早了可以展开补上漏料。误递到小票时饼还留在锅上，重抓后可继续。

[GitHub 自动验证](https://github.com/fchen6343/jianbing-legend/actions/runs/51897344224)通过编译、260 项 Node 测试、Chrome 检查和构建产物记录。对比本地与远端构建的 Git 目录树，确认源码、离线包、模块版和 Pages 入口一致。原有浏览器存档继续使用。叫卖试音留在待优化清单，未替换游戏语音。

- 横屏鼠标和竖屏模拟触控从首页做完四张，连续完成新招后总收入依次为 13、30、47、66 元。相同火候、满涂和连单条件下，分步路线在规则测试中合计 63 元。
- 320 × 568 英文天津模式用八段绕圈起手。第一单后重载，钱包保留 13 元，新一轮没有之前的连单小费，完成第二张后共 29 元。
- 本地合成轨迹用于检查判定边界。5,600 条含不同方向、大小和采样间隔的完整绕圈都摊完，另测 10,500 条水平、斜向和纵向擦过锅面的轨迹，均未在空锅扣料。固定样本不能估算玩家误触率。
- 横屏早市跑满 90 秒，13 单得 2,762 分。竖屏在第 4 单后提前结束，没有写入最高分。另检查过三锅切换、补货、旧档恢复、弱网重试、68 项审核页和平台模拟回调。

The same four opening orders work with separate taps or the new gestures. Browser input and synthetic paths cover regressions. Physical touch, ten varied orders by a real player and the decision to start a second pancake without a prompt remain open.

## 2026-12-19 · v0.21.0

首张饼从首页直接带进第一单。开壳后划回蛋黄，摊匀、翻面和出餐依次触发叫卖。开场按钮与首页绕圈共用同一套反馈。玩家停手时演示手势，轨迹用实际锅面坐标绘制，不写入订单。第二至第四单让顾客说出小料和蛋数的变化。首日可在第四张后结算或继续。

蛋液与酱料共用 217 个饼面采样点。双蛋独立记录，刷过的两色酱迹按实际先后保留。反复涂同一处不增加份数，也不再产生咸度扣款。剩余五个及以内的小缺口由边缘流动补齐。热饼正确且涂满所需的蛋和酱，经营额外加 1 元。手快时从纸袋穿过饼底即可连折带递，未熟的引导单会等到熟再交给正确的顾客。

早市快手采用单锅固定菜单，可比较自己最好一局同一单的时间。低帧率按实际可见时间推进挑战，暂停和切后台冻结时间。最高分写入失败会保留本次页面记录，下一次正常结束再试。动作记录在内存中，结算可重编节拍或导出器乐 WAV。音乐、叫卖和总音量开关独立。

[GitHub 自动验证](https://github.com/fchen6343/jianbing-legend/actions/runs/50350801126)通过编译、237 项 Node 测试、Chrome 验证和构建产物记录。首次验证中发现触屏快速划动后暂停按钮可能漏触，改用主触点按下事件后复测通过。浏览器检查覆盖两种入口、首购和次日、三锅、菜单切换、旧档恢复、弱网重试、68 项审核页和模拟平台回调。

本地离线对局用浏览器鼠标做完 13 张挑战单，跑满 90 秒得 2762 分。竖屏模拟触控做完 4 单得 756 分，主动结束未写入最高分。另检查英文天津菜单、重做、刷酱不满的部分得分和四单收摊。语音用测试接口核对文本与触发时机。实际音色、真机触屏、不同玩家的完成率和复玩意愿仍需真人试玩。

The title pan, cooking gestures, split-time challenge, optional handoff, action soundtrack and shareable instrumental beat are covered by automated checks. The browser suite uses emulated touch. Physical touch, voice quality and player enjoyment remain open.

## 2026-12-14 · v0.20.0

保留四张入门单，把每组任务的订单号和已交付记录分开。三锅同时做也能按实际交餐顺序推进。招牌在首份试吃被接受后锁定，第五段三位顾客继承同一配方偏好。营业天数不会直接推进任务。

并行复查发现三份薄脆可能被显示成双脆，开壳后回划需要重新按下，饼边刷酱也可能触发折叠。已修复并补充回归。竖屏交餐评语下移，避免盖住下一位顾客的名牌。

[GitHub 自动验证](https://github.com/fchen6343/jianbing-legend/actions/runs/49258776130)通过 135 项规则与渲染测试。Chrome 流程包含鼠标和模拟触控整单、五种视口的招牌切换、提前收摊与刷新、弱网重试、设备购买、多锅切换、自动翻面与拦截。审核页检查了 68 项计数、窄屏、选择保存和导出。GamePix 仅使用模拟接口。真机触屏和五段连续体验待验收。

All 135 Node tests passed. The Chrome job also exercised mouse and emulated touch, the stall and portal mock, saved choices, settlement and the separate review page. No physical-device or live portal testing was performed.

## 2026-12-14 · v0.19.0

自动翻面和手动铲共用翻面条件。每口锅独立检查面糊、手中未打开的蛋、订单蛋数及每层蛋液。条件满足后第一个更新帧就翻面。葱花、香菜和芝麻可以留到翻面后再撒。练习不自动翻面。

设备台第一排新增 ¥58 的自动苍蝇拍，购买后启用。它在夹子伸出约 0.42 秒时拍回夹子，不抢走摊饼手势。暂停时夹子也暂停。开关写入原有厨具列表，旧档无需重买翻面铲，不会自动购买苍蝇拍。

[Chrome 与规则测试](https://github.com/fchen6343/jianbing-legend/actions/runs/49161165663)通过 113 项规则测试。浏览器验证横竖屏拦截和关闭后的手动点击区。自动化订单以 ¥323 开始，在设备台买自动摊糊、苍蝇拍和翻面铲，暂停并恢复摊糊，手动摊好蛋后直接刷酱，不点翻面铲，完成折饼、装袋与交餐，最终余额 ¥42。另完成鼠标练习单、模拟触摸偏咸单和 GamePix 模拟环境检查。手机实机手感、持续多锅经营和真实平台广告仍待验收。

## 2026-12-13 · v0.18.0

经营中心保留设备商店和装饰与经营两个入口。设备台有八个可点选的实物，店面有开店、三种常规装饰、当前节日装饰和奖励。节日切换会换掉最后两处展示。试摆不扣费，购买与关闭分别检查物品、余额和前置条件。旧档保留原有的锅位和开关。

在本地隔离存档中，钱包 ¥500，点击厚底锅的升级按钮后剩 ¥432，锅身由灰转彩。切到中秋店面，预览月兔灯仍为 ¥432。最初 568 像素宽时第三个锅位挡住首位顾客，英文绿植标签也被盖住，新增的小横屏检查还发现手写招牌的按钮超出底边。调整分栏和名称，移开切锅按钮，放大试用铁板。复看 568 × 320 和 320 × 568 的完整装修场景，锅位已避开顾客和操作区。营业场景用同一套装饰图，备料车和木箱互斥。

[Chrome verification](https://github.com/fchen6343/jianbing-legend/actions/runs/49115320362) passed 105 automated tests. It checked the kitchen and storefront at 390 × 844, 640 × 480, 844 × 390 and 1280 × 720, then tapped each English target at 320 × 568 and 568 × 320. A touch drag completed the free trial without a deduction. Checks also covered double taps, stale saves and five-seat layout boundaries. Three complete orders exercised mouse practice, simulated portrait touch with a salty result, and automatic spreading followed by manual finishing. The separate GamePix test archive ran inside a mock SDK frame. Live advertising and platform review remain pending.

以上使用浏览器与模拟触屏。实体手机的手感、真人连续十单体验和长期经济平衡仍需验收。

## 2026-12-12 · v0.17.1

A live connection check transferred the art but needed three attempts for the script. The online loader now retains the successful file, retries a transient failure up to twice and keeps the progress bar monotone. An idle stream times out after 15 seconds without data.

92 automated tests passed. The [Chrome check](https://github.com/fchen6343/jianbing-legend/actions/runs/48954264881) interrupted the script download twice and observed one art request. The third attempt started a playable portrait shift. The same run passed mouse and touch orders, equipment and local backup recovery, settlement and the GamePix mock frame. An unavailable host can still prevent the initial HTML from loading. The standalone offline build requires no further downloads.

## 2026-12-12 · v0.17.0

Checked the phone layout at 390 × 844. Early builds copied strips of wood along with the food. The final renderer draws each tray and tool separately. A browser walkthrough verified practice, skipping to service, pouring, pausing, switching to 640 × 480, closing early with no sales and reaching the equipment shop. No rating appears before the first rating exists.

90 automated tests passed. Two ten-order rule simulations cover both modes, replenishment and festival rewards. Chrome ran three pointer-driven orders. A mouse practice order earned no money. A portrait touch simulation oversalted an order, earned ¥11 and kept the balance across closing and refresh. A test wallet of ¥120 bought the ¥90 rotor. Switching it off and back on, pausing, resuming and finishing the meal by hand yielded ¥42. A deliberately damaged test profile recovered the same wallet and rotor from backup.

The [verification job](https://github.com/fchen6343/jianbing-legend/actions/runs/48953703474) also checked the fourteen stock stations, sauce pixels, localization, purchases, griddle selection, settlement and the next day. A 640 × 480 iframe with a mock GamePix SDK checked readiness, English fallback, host pause/resume and early close without an ad. Physical devices, ten varied human-played orders, platform testing, advertising approval and long-term progression remain open.

## 2026-12-07 · v0.16.0

Tracked brush travel independently from surface coverage. Added a permanent coat for the ordinary brush and a movable wet edge for the metered brush. Settlement reads the actual sauce dose and time on the griddle, including the second and third pans. Customer remarks appear with the amount paid. If sound is on and the device has a matching local voice, it reads taste complaints aloud. Reworked the right-hand trays using cutouts from the original stall painting. All seven image sheets share a single 340,218-byte art download.

The regression suite covers limited and unlimited seasoning, cooking and holding on independent pans, refusal and partial prices, streaks and equipment in older saves. Chrome pixel checks brushed a second area eight times: the first regular patch kept its opacity and the metered patch lost its wet layer. A pointer-driven practice order went from pouring to handoff with one short sauce stroke. Physical touch feel and the taste voice on the player's device still need player review.

## 2026-12-05 · v0.15.0

Added between-day management, title and settings screens, a second and third griddle, timed flipping and visible ingredient quantities. Exercised automation with two simultaneous double-egg orders, save migration, pause, stock consumption and the pan limit. Touch acceptance remains pending.

## 2026-12-04 · v0.14.6

Checked canvas-rendered ingredient cutouts, side folds, closing face and the lift/insert motion with a fully loaded pancake. Reused the shipped atlas for portions and both sides of the paper bag. Physical touch review remains pending.

## 2026-12-04 · v0.14.5

Reviewed rendered frames at open, half rolled and fully rolled with lettuce, ham and crisp. Tested staggered leaf placement, parallel transfer, incomplete downloads, decode gating and complete recipe flows. Physical touch review remains pending. Compressed program plus WebP payload measured locally at 253,708 bytes versus 423,103 bytes in v0.14.4.

## 2026-10-27 · v0.4.0 · 全 A 界面改造 / All-A UI redesign

### 实现 / Implementation

- 根据用户选定的 8 项 A 方案，保留第一视角、左右配料、下方工具，统一暖色手绘摊位风格。
  Followed the eight selected A options: first-person view, side ingredients and lower tools in a warm illustrated stall.
- 用内置图片生成制作原创四人顾客 / 老板图集和 20 格食材 / 工具图集，实际接入渲染、订单与制作动画；原背景沿用。运行时按透明间隔裁切，修复生成图集并非严格等高网格导致的相邻素材串入。
  Generated original four-character and 20-item atlases with the built-in image tool, used in rendering, orders and cooking feedback. Retained the background. Runtime sampling follows actual transparent gaps rather than assuming perfectly equal rows.
- 重做顶部 HUD、开始页、结算页、暂停页；原料与工具以实物呈现，悬停 / 触摸揭示名称。订单使用图标、双蛋数量、已完成勾选、额外配料警告和不要香菜标签。
  Redesigned HUD, start, results and pause screens. Physical ingredients/tools reveal names on hover/touch. Icon orders show double eggs, completion, extras and no cilantro.
- 加入首轮教学 / 后续简短提示、所需食材发光、拖动时贴手工具、加料抛落、翻面抛起、折叠、金币和顾客进出过渡。
  Added first-run coaching, compact later hints, needed-ingredient highlights, attached drag tools, ingredient drops, flips, folding, coins and customer transitions.
- 暂停冻结所有玩法计时，切出页面自动暂停；中英文切换和语言偏好保留。刷酱轨迹数量设上限，避免持续拖动无限增长。
  Pause freezes all gameplay timers; hiding the page pauses automatically. Language switching/preferences remain. Sauce stroke storage is bounded.
- 更新构建器，将所有图集复制到 dist 并嵌入离线版 / Pages；新增 ui.ts 分离可测试的引导与几何规则。
  Updated builds to copy atlases into dist and embed them in offline/Pages output. Added ui.ts for testable coaching and geometry.

### 验证与边界 / Validation and limits

严格编译和 8 项自动测试通过，覆盖原有玩法、双语、发布产物、暂停冻结和完整制作引导。使用真实 Canvas 渲染器预览中文 / 英文营业画面及菜单并修正图集串入；线上浏览器验收另行记录。
Strict compilation and eight automated tests passed: existing gameplay, bilingual output, publishing, pause and full cooking guidance. Rendered Chinese/English gameplay and menus with the actual Canvas renderer and corrected atlas bleed. Live browser acceptance is recorded separately.

本轮查询了设计插件，确认 Figma 已安装；现有图片生成、Canvas 和 GitHub 工具足以完成，未安装额外插件、未购买服务，也没有声称使用 Figma 生成当前画面。仍未达到《沙威玛传奇》商业成品的完整动作、音频和长期经营深度；骨骼动作、专业配音、更多姿势和升级系统仍待迭代。
Design-plugin discovery confirmed Figma is installed. Existing image generation, Canvas and GitHub tools were sufficient; no extra plugin or paid service was purchased, and Figma was not claimed as the source of this UI. Full commercial-quality animation, audio and long-term progression comparable to Shawarma Legend remain future work.


### 线上试玩验收 / Live browser acceptance

- v0.4.0 提交：410addd6979363cbc946d871a2e0ae6a76f02405；Pages 部署成功：https://github.com/fchen6343/jianbing-legend/actions/runs/40330252515 。37 个远端文件的路径、大小及 Blob SHA 均核对通过。
  Release commit: 410addd6979363cbc946d871a2e0ae6a76f02405. Successful Pages deployment: https://github.com/fchen6343/jianbing-legend/actions/runs/40330252515 . All 37 remote paths, sizes and blob SHAs matched.
- 真实 Chrome 检查了中英文开场与营业界面、语言切换、声音按钮、名称提示及暂停 / 继续；未观察到游戏自身的控制台错误。
  Checked Chinese/English start and gameplay screens, language switching, sound controls, name tooltips and pause/resume in Chrome. No game-origin console errors were observed.
- 使用真实指针操作完成一张正确订单：面糊、拖动摊匀、加蛋、翻面、香菜、甜面酱、辣椒酱、薄脆、火腿、拖动刷酱、折叠、装袋、交餐。实际收到 ¥15，满意度 97%，完成订单数 1。由此验证了规则之外的输入、图标核对与成功交餐路径。
  Completed one correct order using real pointer input: batter, spreading, egg, flip, cilantro, sweet sauce, chili sauce, crisp, ham, sauce brushing, fold, bag and service. Actual result: ¥15, 97% rating, one served order. This verifies input, checklist updates and successful service beyond unit tests.
- 本次没有宣称完成整局三分钟结算、手机真机或音频听感验收；这些仍需后续实际测试。
  A full three-minute day, physical mobile-device testing and listening-based audio acceptance were not claimed and remain pending.

## 2026-10-26 · v0.3.1 · 双语与在线发布 / Bilingual UI and online publishing

- 新增中文 / English 切换，保存语言偏好；在营业中切换不会重置进度，已有消息和订单也会即时翻译。
  Added Chinese/English switching with a saved language preference. Switching during play preserves progress and translates active messages and orders.
- 覆盖食材、订单、库存、补货、偷吃提示、工具、步骤、统计、开场、结算、页面标题和辅助说明。背景图片中的中文招牌保留为装饰。
  Covers ingredients, orders, inventory, restocking, theft hints, tools, steps, statistics, start/results screens, page title and accessible instructions. Chinese signs in the background remain decorative artwork.
- 订单按当前语言换行，完整订单栏加高，长英文标签限定宽度。README、项目说明、路线图和开发日志提供中英文。
  Orders wrap by language, the full-order panel is taller and English labels have width limits. README, guide, roadmap and development log provide both languages.
- 构建会同时生成 docs/index.html 和 docs/.nojekyll，使用 GitHub Pages 的 main /docs 发布源；保留根目录与 dist 的开发方式。
  Builds generate docs/index.html and docs/.nojekyll for GitHub Pages from main /docs, retaining the root and dist development layout.
- 自动测试：严格编译、4 项原有玩法测试及 2 项双语 / 发布文件测试通过。全面手机、音频和一整局操作验收仍待完成。
  Automated validation: strict compilation, four existing gameplay tests and two language/deployment-output tests pass. Full mobile, audio and complete-day manual review remains outstanding.


### 发布验收 / Deployment verification

- GitHub Pages 已启用，发布源为 main 分支 /docs，构建、部署和状态报告全部成功。在线地址：https://fchen6343.github.io/jianbing-legend/ 。
  GitHub Pages is enabled from main /docs. Build, deployment and status reporting all succeeded. Live URL: https://fchen6343.github.io/jianbing-legend/ .
- 已在真实 Chrome 打开线上页面，检查中文开场、英文开场与英文营业界面；营业中切回中文后进度继续，刷新后中文偏好保留。完整背景、食材、工具、订单、统计及双语按钮可见。
  Opened the live game in Chrome and checked Chinese/English start screens and English gameplay. Switching back to Chinese during play preserved progress; the language choice survived reload. Background, ingredients, tools, orders, statistics and the language button rendered.
- 未观察到游戏自身的控制台错误；日志中出现一条来自浏览器扩展的独立错误。未据此宣称完成全面音频或手机验收。
  No game-origin console errors were observed. One separate browser-extension error appeared. This does not establish full audio or mobile acceptance.
- 发布提交：bcd20521fc683845c3d7d34b9608ed8c3687bfbe；部署记录：https://github.com/fchen6343/jianbing-legend/actions/runs/40326147848 。远端 29 个文件的路径、大小与 Blob SHA 均匹配本地版本。
  Release commit: bcd20521fc683845c3d7d34b9608ed8c3687bfbe. Deployment: https://github.com/fchen6343/jianbing-legend/actions/runs/40326147848 . All 29 remote file paths, sizes and blob SHAs matched the local release.

## 2026-10-26 · v0.3.0 · 恢复并补齐 GitHub 上传

### 仓库核对

- 复用已有仓库 https://github.com/fchen6343/jianbing-legend ，没有新建仓库。
- 上传前 main 分支为 `6e80df2b1fe697914e8db146744ee73a793cad59`，完整递归文件树只有 README.md；游戏文件尚未进入分支。此前可能创建的孤立 Blob 不代表已提交的文件。
- 保留原有 README.md 的内容与 Blob SHA `efb2f268302852c35b90e2d38e08a6bc6c1a00bf`。
- 从 jianbing-legend-v0.3.0.zip 恢复 22 个文件。详细说明移至 docs/PROJECT_GUIDE.md 并修正相对链接、仓库状态；补齐原有 21 个其他文件，另加入 npm 安装生成的 package-lock.json 以锁定依赖。

### 验证与提交范围

- 从缓存安装 TypeScript 5.8.2，执行 `npm test`：严格编译、单文件构建及全部 4 项规则测试通过。
- 重建后的 play.html、dist 模块与背景图片逐字节匹配原压缩包。
- 本次提交只新增缺失路径，保留仓库原 README；以现有分支为父提交，并使用预期分支 SHA 防止覆盖并发更新。
- 上传后以递归树中的文件路径、Blob SHA 和大小核对完整性；无 node_modules 或压缩包进入仓库。

### 尚未完成

- GitHub Pages 未启用，仓库链接不等于在线试玩地址。
- 未完成真实浏览器视觉、触屏、音频与帧率验收；原版本路线图和功能边界仍有效。


## 2026-10-26 · v0.3.0 · 第一视角重构

### 问题与选择

旧版 jianbing-stall 将大部分操作摆成网页卡片，食材用 emoji 表示，与“真正站在摊位后制作”的目标不符。检查后保留旧目录作参考，新版本放入 jianbing-legend，不覆盖旧项目。

### 本次实现

- 建立 TypeScript 严格编译项目，分离玩法规则、渲染、声音与输入。
- 生成原创暖色中国街道背景，加入连续木台、中心鏊子、左右食材、前方工具的 16:9 场景。
- 13 种可操作原料/配料，库存余量影响容器内可见食材数。
- 三种人物造型，最多三名顾客；随机组合订单，支持双蛋、不要香菜与目标选择。
- 倒糊、拖动摊开、加蛋、翻面、配料、拖动刷酱、折叠、装袋、交餐完整规则。
- 饼面纹理、蛋与配料叠加、刷酱轨迹、蒸汽、折叠过渡。
- 老板五秒补货位移动画；顾客手臂伸向食材，限时拍手或失窃。
- 三分钟营业、配方核对、顾客耐心、收入、满意度、结算和再次营业。
- 点击激活的基础合成旋律及操作音；本地最近一次结算记录。
- 构建可直接打开的 play.html，另保留模块化 dist。

### 验证

`npm test`：严格 TypeScript 编译成功，4 项规则测试通过。未完成真实浏览器验收：本地监听端口被环境拒绝，浏览器本地文件导航不允许。不能用规则测试代替视觉和操作测试。

### 技术与发布阻塞

npm 无法解析 registry.npmjs.org，Phaser/Vite 未安装。使用已缓存的官方 TypeScript 5.8.2 编译器，实际渲染为 Canvas 2D。

用户已要求新建 GitHub 仓库。已打开 GitHub 新仓库入口，但落在登录页；尚未创建、推送或启用 Pages。仓库与在线地址必须等服务端成功后再记录，不能预填成功状态。

### 下轮重点

先完成浏览器实测并修复布局/手感，再统一人物与食材美术、补全动作和街道动态。不要将本版本描述成已达到《沙威玛传奇》成品质感。

## English record of earlier entries

### 2026-10-26 · v0.3.0 · GitHub upload recovery

Reused https://github.com/fchen6343/jianbing-legend without creating another repository. Before the upload, main was `6e80df2b1fe697914e8db146744ee73a793cad59`; its complete tree contained only README.md. Detached blobs, if previously created, were not committed files. The original README content and blob SHA `efb2f268302852c35b90e2d38e08a6bc6c1a00bf` were preserved in that upload.

Recovered 22 files from jianbing-legend-v0.3.0.zip. Moved the detailed guide to docs/PROJECT_GUIDE.md, corrected relative links and repository status, added the other 21 original files and included package-lock.json for reproducible dependencies. TypeScript 5.8.2 was installed from cache. `npm test` passed strict compilation, the standalone build and all four gameplay tests. Rebuilt play.html, dist modules and the background matched the archive byte for byte.

That commit added missing paths using the existing branch as parent, with an expected-head guard against concurrent updates. The final remote tree was verified by path, size and blob SHA: 24 files, including 23 additions, at commit `ae9ab628d557b6a154cbdc016dab362ac32deed7`. No node_modules or archive was uploaded. Pages had not yet been enabled at that stage, and browser, touch, audio and frame-rate acceptance remained outstanding.

### 2026-10-26 · v0.3.0 · First-person reconstruction

The older jianbing-stall version used page cards and emoji ingredients, missing the feeling of standing behind a real stall. It was retained as reference and the new game was placed in its own jianbing-legend directory.

The new implementation separated gameplay, rendering, audio and input in a strict TypeScript project. A generated warm-toned Chinese street background, continuous wooden worktop, central griddle, side ingredient containers and front tools formed the 16:9 first-person scene. Thirteen ingredients had visible inventory levels. Three character designs supported up to three customers, random orders, double eggs, no-cilantro requests and order selection.

The cooking loop included pouring batter, dragging to spread, adding eggs, flipping, adding ingredients, dragging to brush sauce, folding, bagging and serving. Rendering included pancake texture, egg and ingredient layers, brush strokes, steam and a folding transition. The boss restocked after a five-second movement; customers could reach for ingredients and had to be stopped in time. Three-minute days included recipe validation, patience, revenue, rating, results and replay. Click-activated synthesized audio and a locally stored latest-day result were included. Both standalone play.html and modular dist output were built.

Strict compilation and four gameplay tests passed. Real browser acceptance was not completed: local ports and local-file navigation were blocked in that environment. Rules tests were not treated as visual or interaction tests. The npm registry was unavailable at the time, so Phaser/Vite were not installed; the actual renderer used Canvas 2D and cached TypeScript 5.8.2. GitHub publishing was originally blocked at login and no repository or live URL was falsely recorded as complete.

The next priorities were browser testing, layout and input fixes, consistent character and ingredient artwork, fuller animation and a moving street. The prototype was not described as matching the finished quality of Shawarma Legend.


## 2026-10-27 · v0.5.0 · 制作修正与经营成长 / Cooking fixes and progression

- 根据用户九项反馈实现：折叠与偷吃手动作、小铁桶台面、鸡蛋抹匀门槛、翻面背面隐藏、单一装袋成品、多份配料、可重玩实操教程、天津限定菜单、持久经营与节日装饰。
  Implemented the nine requested areas: folds/hands, steel pails, egg spreading, hidden back-side toppings, single bagged output, multiple portions, replayable tutorial, Tianjin menu, persistent progression and festival decorations.
- 钱包逐单保存；装饰可装备/卸下，魅力每点 +2% 新顾客等待（最高 +50%）；¥180 开店扩展到五客、五秒来客。三节日按主题累计六份正确订单送限定装饰；教学不发钱或活动奖励。
  Wallet saves per order. Equipped charm adds 2% new-customer patience per point (max 50%). A ¥180 shop expands to five customers and five-second arrivals. Six correct themed orders grant a festival reward; tutorials cannot farm money or rewards.
- 模式及活动仅局间切换，商店打开自动暂停；损坏存档安全回退，未知装饰不会进入装备列表。
  Modes/events change between days; shopping pauses play. Corrupt saves fall back safely and unknown decorations are excluded.
- 13 项自动测试通过：原有制作、库存、偷吃、结算、翻译、暂停，加上持久购买/奖励、开店与耐心、天津菜单、重复鸡蛋抹匀、多份扣库存和完整教程；严格 TypeScript 编译通过。真实浏览器上线验收将在部署后补记。
  All 13 automated tests pass, including existing rules plus progression, purchases/rewards, shop/patience, Tianjin restrictions, repeated egg spreading, quantities and the complete tutorial. Strict TypeScript compilation passes. Live browser validation will be recorded after deployment.
- 新增造型使用原生 Canvas；未复制参考照片或商业游戏素材，未增加第三方运行库。手机实机、长时平衡性与音频体验仍待进一步测试。
  New shapes use native Canvas; no reference-photo or commercial-game assets were copied and no runtime dependency was added. Physical mobile, long-session balance and audio review remain pending.

### v0.5.0 上线验收 / Live acceptance

首次部署提交 `a3df9039934bed28b2548a9c956e888dc544c07a`，Pages 工作流 `40335329680` 成功；远端 40 个文件与本地路径、大小、Git blob 哈希一致。随后精修折叠成品和鸡蛋桶辨识度。
Initial release commit `a3df9039934bed28b2548a9c956e888dc544c07a`, successful Pages run `40335329680`; all 40 remote files matched local paths, sizes and Git blob hashes. A follow-up refines the folded shape and egg-pail readability.

Chrome 实际完成完整天津模式教程：面糊摊开、双蛋抹匀、翻面、甜面酱、双份果篦儿、刷酱、折叠、装袋及正确交餐；观察到背面鸡蛋隐藏、果篦儿库存由 8 减至 6、装袋后仅一个纸袋、教程结束且钱包仍为零。检查了中文/英文经营窗口、天津模式与中秋切换，英文界面没有遗留中文操作说明。
Completed the real Chrome tutorial in Tianjin mode: spread batter, spread two eggs, flip, add sauce and two guobier, brush, fold, bag and correctly serve. Observed hidden back-side eggs, guobier stock falling from eight to six, a single bagged output, tutorial completion and a zero wallet. Checked Chinese/English shop dialogs, Tianjin mode and Mid-Autumn selection; English controls/instructions are translated.

付费装饰、奖励阈值、魅力及五人队列通过自动规则测试验证；未通过浏览器实际攒够全部装饰费用或跑完所有节日。手机实机及完整多日平衡验收仍待后续。
Purchases, reward thresholds, charm and the five-person queue are covered by automated rules tests. Browser testing did not grind the cost of all decorations or complete every festival. Physical-mobile and full multi-day balance review remain outstanding.

## 2026-10-27 · v0.6.0 · 可辨认食材与逐步教学 / Readable ingredients and guided practice

- 按反馈重画原生 Canvas 食材：相连长油条、大张起泡果篦儿、独立鸡蛋、葱花圆环、香菜叶梗、成片生菜及肉类；仅葱花、香菜和两种酱放铁桶，其余使用托盘或面糊壶。固定双语名牌、库存和悬停/触摸大图帮助识别。
  Rebuilt native Canvas food illustrations: joined long youtiao, blistered guobier sheets, eggs, scallion rings, cilantro leaves/stems, lettuce and proteins. Only herbs and sauces use pails; other foods use trays or a batter pitcher. Bilingual labels, stock and enlarged hover/touch previews improve recognition.
- 教程改成十二步固定双蛋、葱花、甜酱、单片果篦儿订单；当前步骤箭头、操作门槛、错误提示、丢弃重试及跳过/重玩。完整操作后才完成教学，无计时压力及经济奖励。
  A twelve-step tutorial guides a two-egg, scallion, sweet-sauce and one-crisp order. Arrows and input gates enforce the current action, with recovery, skip and replay. Only a complete correctly served pancake completes practice; no time pressure or economic rewards.
- 当前订单显示已加/需要，顾客携带简短图标订单；加料动画与食材造型一致。刷酱沿独立拖动路径连续绘制并限制在饼内；折叠分阶段，装袋时成品下滑，袋口露出饼边。
  Active orders show added/required quantities, and customers carry short icon orders. Drops use matching food shapes. Sauce follows continuous independent drag paths clipped to the pancake. Folds proceed in stages; the pancake slides into the bag with an exposed edge.
- 经营界面显示距离开店还差多少，所有装饰可免费场景预览，预览不修改钱包或存档。增加触屏按钮尺寸；验证食材及工具命中区域互不重叠。
  The shop shows the remaining opening cost. Every decoration has a free scene preview that does not change money or saves. Touch controls are enlarged and ingredient/tool hit regions are checked for overlap.
- 严格编译和十五项测试通过，含完整十二步教学、份数/经济验证、刷酱断笔与命中几何；使用真实 Scene 渲染器生成并检查原生画布预览。本轮浏览器连接工具未提供，因此不声称完成新版浏览器或实体手机验收。
  Strict compilation and all fifteen tests pass, including the complete tutorial, quantities/economy, separate sauce strokes and hit geometry. Native previews use the actual Scene renderer. Browser connection tools were unavailable this round; new browser and physical-mobile acceptance is not claimed.

### v0.6.0 浏览器补验 / Browser follow-up

浏览器工具恢复后，在 Chrome 实际完成十二步教程：双蛋 2/2、葱花 1/1、翻面背面隐藏、连续刷酱、果篦儿 1/1、折叠、装袋及正确交餐，步骤未卡住。装饰预览选择月兔灯，钱包保持 ¥12；Pages 发布工作流 `40454774631` 成功。随后修复教程大图遮挡，并让点击装饰预览自动滚到画面。实体手机仍未验收。
After browser tools returned, completed all twelve tutorial actions in Chrome, including 2/2 eggs, 1/1 scallions, hidden back side, continuous sauce, 1/1 guobier, folding, bagging and correct service without blocked steps. Selected the moon-lantern preview and the wallet stayed at ¥12. Pages run `40454774631` succeeded. A follow-up removes tutorial preview overlap and scrolls decoration previews into view. Physical-mobile testing remains outstanding.

## 2026-10-27 · v0.7.0 · 制作手感、食材质感与声音 / Physical cooking, food finish and sound

- 鸡蛋带壳飞到饼面后裂开，蛋壳两侧分离、蛋液下落；果篦儿落下后碎成三片并散出碎屑。翻面增加铲子动作，摊饼/刷酱工具跟随拖动方向，增加握持的手套。折叠过程中显示馅料，逐步盖住，收口增加层叠饼边。
  Eggs travel in their shells, crack with separating halves and falling liquid. Guobier breaks into three shards with crumbs. Flips include the spatula; dragging tools tilt with movement and have a gloved grip. Folding shows the filling before the flaps close, with layered edges at the finish.
- 食材保持可辨认的原生绘制：油条焦斑和油光、果篦儿起泡阴影、蛋壳渐变与斑点、肉类高光/纹理、叶脉和葱花切口。不添加外部素材或运行时依赖。
  Readable native food art gains fried-dough dimples and highlights, guobier blisters, shaded speckled shells, meat highlights/texture and leaf/scallion detail. No external assets or runtime dependencies are added.
- 通过 Web Audio 在本机合成敲蛋、碎脆片、倾倒、撒料、铲子、折叠、纸袋、收钱及错误反馈。铁板使用持续过滤噪声，制作时轻响、拖动时变化；空锅、打包后、暂停、商店或隐藏页面停止。背景旋律调轻。静音立即停止循环及已排程的短音，短音结束后断开节点，噪声缓冲复用。
  Local Web Audio synthesizes egg cracks, crisp snaps, pouring, sprinkling, spatula, fold, paper, coins and errors. Filtered continuous sizzling changes during dragging and stops outside cooking, while paused/shopping or hidden. Music is softer. Muting stops looping and scheduled voices; finished one-shots disconnect and the noise buffer is reused.
- 十七项自动测试通过；新增声音包络、各事件可播放、循环复用、静音/暂停停止和节点释放验证。以生产渲染器检查敲蛋、碎脆片及折叠画面。声音为程序合成，尚非实物录音；浏览器视觉/交互和听感验收在部署后补记，实体手机听感与性能仍待测试。
  All seventeen tests pass, including sound envelopes, all event cues, loop reuse, mute/pause stopping and node cleanup. Production-renderer previews cover eggs, crisps and folding. Sounds are synthesized rather than recordings; live interaction/audio acceptance will be recorded after deployment. Physical-phone audio/performance review remains pending.

### v0.7.0 上线验收 / Live acceptance

部署提交 `eb0706342422ad26792e1bc7242f4074d35005fd`，Pages 工作流 `40460164097` 成功；42 个文件的路径、大小与 Git blob 哈希均与本地匹配。Chrome 实际倒糊、拖动摊开、加入双蛋，静音按钮状态切换及暂停正常，未发现游戏来源的控制台错误。动作关键帧由生产渲染器核验。声音接入与生命周期通过自动测试，本轮未完成主观听感评估及手机实机音频验收。
Release `eb0706342422ad26792e1bc7242f4074d35005fd`, successful Pages run `40460164097`; all 42 file paths, sizes and Git blob hashes matched local output. In Chrome, poured/spread batter and added two eggs; mute-state and pause controls worked, with no game-origin console errors. Production-renderer keyframes cover the motions. Audio integration/lifecycle tests pass; subjective listening and physical-phone audio testing were not completed.

## 2026-10-27 · v0.8.0 · 按反馈重做卡通美术 / Cartoon art rebuild from feedback

用户明确指出写实人物、不清楚的食材和假手仍然影响体验。本次用内置图片生成创建四套原创新素材：卡通街坊、卡通食材、连贯手腕与握持姿势、卡通街景，均实际接入当前版本；透明图保留原 alpha。素材完整提示词记录在 ART_DIRECTION。没有使用商业游戏人物或素材。
The user identified realistic portraits, unreadable foods and fake hands as ongoing problems. Four original asset sets were generated with the built-in image tool and integrated: cartoon neighbors, illustrated foods, connected hands/grips and cartoon street. Transparent files retain alpha; full prompts are recorded in ART_DIRECTION. No commercial-game characters/assets were used.

源文件为 `assets/neighbors-toon.png`、`food-toon.png`、`hands-toon.png`、`street-toon.png`。按实际图集边界采样并保持比例；油条区域额外用渲染裁切排除相邻格，背景按操作台高度对齐。旧图不覆盖。成品、纸袋也使用统一卡通图。
Sources are `assets/neighbors-toon.png`, `food-toon.png`, `hands-toon.png` and `street-toon.png`. Sampling follows actual atlas bounds and preserves aspect ratio; a rendering clip excludes the adjacent youtiao cell, and the street aligns to the counter. Old originals are retained. Finished food and bags use matching art.

制作拖动阈值从面糊 1200/鸡蛋 700/酱料 550 调为 600/360/300，减少重复动作。新增连单：40 秒内正确完成制作，第二单起每单 +¥1 递增，最高 +¥5；错误或慢单、顾客流失重置。教学不发小费。重开时清除上次瞬态动作。
Gesture thresholds change from 1200/700/550 to 600/360/300 to reduce repetition. Correct orders cooked within 40 seconds build a streak; tips rise from ¥1 on the second order to a ¥5 cap. Incorrect/slow orders and departing customers reset it. Tutorials award no tips. Restart clears transient animation state.

十九项测试通过，新增更短手势门槛和连单金额/封顶/重置检查。已用生产渲染器检查卡通人物、食材、手持刮板、馅料和折叠。趣味性仍需玩家实际反馈，不能仅以测试通过作结论。
All nineteen tests pass, including shorter gesture gates and streak payout/cap/reset. Production-renderer previews cover cartoon neighbors, foods, held spreader, fillings and folding. Enjoyment still requires player feedback; test success does not establish fun.

### v0.8.0 上线检查 / Live check

提交 `89d081473ff6ad3f05790320709a83efe0079269`；Pages 工作流 `40462936481` 成功。51 个文件与本地路径/大小/blob 哈希完全一致。Chrome 确认卡通顾客、街景和食材实际显示；倒面糊后用 16 点拖动完成摊开，进入加双蛋步骤。未声称完成新版整局平衡性或手机实机验收。
Commit `89d081473ff6ad3f05790320709a83efe0079269`; Pages run `40462936481` succeeded. All 51 paths/sizes/blob hashes matched local output. Chrome displayed the actual cartoon cast/street/food; a 16-point drag spread the batter and advanced to eggs. Full-day balance and physical-phone acceptance are not claimed.

## 2026-10-27 · v0.9.0 · 模式选择、补货、蛋液与伸缩夹 / Mode choice, restock, eggs and claw

- 普通/天津模式改为明确的两个选项，新增主界面快捷入口。空锅且没有偷吃夹子时可在营业中切换，保留收入、钱包、库存、营业时间、顾客身份/耐心；已有顾客按新菜单重新点单。制作中禁用并解释原因，收摊后可切换。
  Added explicit Classic/Tianjin options and a main-screen shortcut. Switching during service requires an empty griddle and no sneaky claw, preserving income/wallet, stock, time and customer identity/patience. Customers reorder from the new menu. Cooking disables the choice with an explanation; closing-day switching works.
- 补货记录本次缺料清单；渲染老板取货、搬箱、倒料、食材飞往正确容器及补满闪光。补货条显示阶段与倒计时，库存充足/缺料数清晰显示；实际五秒补齐规则不变，补货首尾有轻音效。
  Restocking records missing items and animates fetching, carrying a crate, pouring, targeted item flights and completion flashes. The display shows phase/time and full/low counts. Actual stock refills at five seconds, with light start/end cues.
- 每颗鸡蛋有独立位置、落下时间、摊开程度和最多八十点笔触；软边蛋白、带高光的蛋黄和渐进蛋液跟随操作，新蛋不回退已摊开的蛋层。翻面门槛仍要求全部摊匀；暂停冻结蛋的落下时间。
  Each egg tracks its position, landing age, spread and up to eighty stroke points. Soft-edged whites, highlighted yolks and gradual coating follow input without resetting older eggs. Flipping still requires all eggs spread, and pause freezes settling.
- 取消伸长手臂，改成短手握柄、三段金属伸缩杆和活动夹头。伸出、夹取、收回和被阻止均连续；夹头和握柄都可点击。顾客离开会带走夹子，避免离屏偷料。
  Replaced long arms with short grips, three telescoping metal sections and moving jaws. Extension, grabbing, retraction and interception are continuous; tip and grip are clickable. Leaving customers take their tool away to prevent off-screen theft.
- 补充上下文失败提示、补货完成反馈；二十五项测试通过，包括双向切换/资金与队列保留、制作中禁止切换、独立双蛋、五秒库存与暂停、夹子收回连续性和离场取消。生产 Scene 预览检查了蛋液、补货和夹子。真实浏览器上线检查将在发布后补记。
  Added contextual failure hints and restock feedback. All twenty-five tests pass, covering mode preservation/guards, independent eggs, five-second inventory/pause, continuous claw retraction and departure cancellation. Production Scene previews cover eggs, restocking and claws. Live browser checks will be recorded after publishing.

### v0.9.0 真实浏览器检查 / Live browser check

发布提交 `7b0351a367ceacf9507eb8a72a64908769b7486d`，Pages 工作流 `40465517434` 成功；52 个文件路径、大小及 Git blob 哈希匹配本地。Chrome 中完成普通/天津双向切换且钱包保持 ¥156；制作中选项正确禁用。实际调用老板，观察到搬箱阶段，结束后面糊库存由 7 补回 8。双蛋各自落下成形，拖动出现蛋液笔触。正式营业实际触发伸缩夹子，点击握柄阻止，葱花库存保持 8。暂停和中英文界面正常；实体手机和整局平衡仍待验收。
Release `7b0351a367ceacf9507eb8a72a64908769b7486d`, successful Pages run `40465517434`; all 52 paths/sizes/blob hashes matched. In Chrome, switched Classic/Tianjin both ways while the wallet stayed at ¥156; cooking correctly disabled switching. Observed the owner carrying the crate and batter stock returning from seven to eight. Two eggs settled separately and dragging left egg strokes. Live service triggered the telescoping claw; clicking its grip stopped it and scallion stock remained at eight. Pause and bilingual controls worked; physical-mobile and full-day balance review remain pending.

## 2026-10-27 · v0.10.0 · A1 操作体验优先 / Interaction-first A1

读取用户完整版总指令，保存在 `docs/MASTER_PLAN.zh-CN.md`，按用户最新要求增加 `AGENTS.md` 与双语 `docs/QUALITY_GATES.md`。将 50 天排在核心手感之后；明确现有打蛋仍点击添加、折叠仍点击触发，自动化与三存档尚未实现，不宣称完整版。
Preserved the user's full specification and added repository-wide instructions plus bilingual quality gates. Fifty-day expansion follows core feel; existing click-to-add eggs/click-triggered folds, absent automation and missing save slots remain explicitly incomplete.

本阶段 A1 用旋转覆盖替代摊糊距离计数；面糊只在覆盖方向铺开，环形引导显示未铺区域。顺/逆时针可用，原地重复、大距离虚报、直线来回或移出鏊子不能代替绕圈。保留完整教程、配料、刷酱、折叠、装袋、交付与旧进度。
A1 replaces a distance counter with circular coverage. Batter spreads in covered directions and a ring indicates remaining areas. Either direction works; stationary spam, inflated distance, linear scrubbing and off-griddle motion cannot replace coverage. The complete tutorial/filling/sauce/fold/bag/service loop and existing progress remain.

28 项自动测试通过，包含真实绕圈输入的整单测试和新增手势防绕过检查。测试通过并不证明好玩；十单手感评估、触屏，以及后续打蛋/折叠/设备阶段仍待验收。
All 28 tests pass, including complete orders using real circular input and gesture misuse checks. This does not establish enjoyment. The ten-order feel review, touch checks and subsequent egg/fold/equipment increments remain pending.

### A1 上线整单检查 / A1 live whole-order check

Pages 工作流 `40468309475` 成功。在 Chrome 中从倒糊开始，先铺开部分区域、再完成绕圈，随后完成双蛋、抹蛋、葱花、翻面、甜酱、刷匀、果篦儿、折叠、装袋及正确交付，教程正常结束。这里只记录一张教程整单，不冒充十单手感或完整 50 天验收。
Pages run `40468309475` succeeded. In Chrome, spread a partial region then completed circular coverage and the entire two-egg tutorial through filling, folding, bagging and correct service. The tutorial ended normally. This is one practice order, not the ten-order feel review or fifty-day acceptance.


## 2026-10-27 · v0.11.0 · A2 手动打蛋 / Manual eggs

- 对照用户完整版全文逐项检查，新增 docs/REQUIREMENTS_STATUS.md，公开标明未完成系统与验收，不宣称 50 天游戏完成。
  Audited the entire original specification. The new itemized audit explicitly identifies missing systems and acceptance gates. This is not the complete fifty-day game.
- 点蛋盘拿蛋，点饼面敲裂，再按住向任一侧拉开；蛋壳开合随指针变化，蛋液落下后才能摊。完成拉开时才同时扣一个库存并增加一个配方数量，重复输入不会再扣。
  Pick an egg, tap the pancake to crack and pull the shell to either side. Shell separation follows the pointer; the liquid must land before spreading. Stock and recipe commit together exactly once when opening completes.
- 未打开的蛋可再点蛋盘放回，不消耗食材；半开松手后可重新抓住继续。暂停/切页停止操作及落液，丢弃清理本张状态。加入单指捕获，避免第二个触点接管当前动作。
  Return an unopened egg at no cost. Re-grab a partially opened shell after lifting. Pause/hiding freezes operation and liquid motion; discard clears the current pancake. Pointer capture prevents a second contact from taking over.
- 摊蛋改为空间覆盖：先触及蛋黄或已有蛋液，再沿真实路径涂开。原地刷距离、跨越铁板跳点、抬手跨区都不能冒充抹匀。每枚蛋独立，后加蛋不会清空前一枚。绘制保留局部涂抹，不用全饼渐变遮罩伪装覆盖。
  Egg spreading uses spatial coverage, picking liquid up at the yolk or an existing coating. Stationary distance, teleports and lifted strokes cannot paint untouched areas. Every egg retains independent layers and local strokes.
- 更新十二步完整教程、双语指引和辅助操作说明；保留模式切换、老板补货、偷吃夹、配料数量和翻面遮挡。
  Updated the complete twelve-step tutorial, bilingual guidance and accessible instructions; retained modes, restock, claw, portions and underside occlusion.

验证：严格编译及 34 项自动测试通过，包含七项新打蛋回归。所有整单测试改为实际敲蛋、拉壳和空间涂抹路径。Canvas 实际渲染检查了半开蛋壳和局部摊蛋。在线浏览器操作与部署验收待记录；不将自动化输入或测试数当作趣味性通过。
Validation: strict build and 34 tests passed, including seven new egg regressions. Whole-order tests now use real shell opening and spatial strokes. Actual Canvas renders checked partial shells and local coatings. Online browser/deployment review will be recorded separately; test counts do not establish enjoyment.

仍待完成：手动分步折叠、真实自动化设备、场景/三存档、完整经济/剧情/50 天内容、十单手感和真机触屏。
Still pending: interactive folds, real automation, scenes/saves, full economy/story/fifty days, ten-order feel review and physical touch testing.


### A2 线上验收 / A2 live acceptance

- 提交 3e914618b89e65dd92bf47847d62cb1aba1dffa2；Pages 40479597206 部署成功。59 个远端文件与本地路径、大小及 Git Blob SHA 全部一致。
  Commit 3e914618b89e65dd92bf47847d62cb1aba1dffa2; Pages run 40479597206 succeeded. All 59 remote files matched local paths, sizes and Git blob SHAs.
- Chrome 实际输入完成双蛋葱花甜酱果篦儿教程整单（1 单，满意度 95%，练习收入 ¥0）；查看蛋液空间涂抹后才进入后续步骤。
  Real Chrome pointer input completed a double-egg/scallion/sweet-sauce/guobier practice order (one served, rating 95%, ¥0 practice income). Spatial egg strokes unlocked subsequent steps.
- 检查半开蛋壳松手后重抓、暂停/继续、中途切换英文、拿蛋后放回再拿：最终鸡蛋库存 8 → 6，订单 2/2，练习前后钱包 ¥30、魅力 13、已开店状态保留。未修改或重置本机档案。
  Checked partial-shell re-grabbing, pause/resume, mid-order English switching and pick/return/pick. Eggs changed 8 → 6 with 2/2 ordered; wallet ¥30, charm 13 and the existing shop remained unchanged. The local profile was not reset.
- 此记录为一张双蛋练习单的浏览器操作验收；不是十张不同订单手感验收，不代表实体触屏或真人趣味性已通过。
  This is one browser practice order, not ten varied orders, physical touch validation or human enjoyment acceptance.


## 2026-10-27 · v0.12.0 · A3 三步拖折 / Three manual folds

- 折叠工具只进入包饼状态，等待或再次点击不会完成。玩家依次抓住左/右/下边，沿箭头拖至目标；饼边围绕折痕随指针翻起，完成一边才出现下一边。
  Fold enters wrapping mode without completing it. Grab left/right/bottom edges and drag toward targets; each flap rotates around its crease with the pointer before the next edge becomes available.
- 未到位松手回落，已完成部分保留；折叠工具变为退回上一折，支持最终装袋前重折，不消耗额外食材。反向、偏移、超出目标、非有限输入不会冒充折好。
  Short releases roll back the current flap while retaining completed edges. The fold tool undoes one edge before bagging without consuming extra stock. Wrong direction, misalignment, overshoot and invalid input cannot finish a fold.
- 包饼保留实际酱料和馅料，饼皮按当前折叠阶段遮住材料。移除通用鸡柳成品图，装袋使用一组纸袋后缘/实际煎饼/纸袋前面的正确层次，不再叠两张不匹配的图片。
  Wrapping retains actual sauce/fillings with flap occlusion. Removed the generic chicken-filled result. Bagging uses a rear rim, this pancake and one bag front.
- 十二步教程中的折叠步骤持续指导三边，支持退回重做；中英提示、辅助说明与操作指南同步更新。营业结束后释放当前指针，阻止结果页底下继续拖动制作。
  Tutorial step ten guides all three edges with undo. Bilingual hints, accessible help and controls were updated. Service end releases pointer input to stop hidden cooking beneath results.

验证：严格构建和 42 项测试通过，包括八项新折叠回归，以及普通/天津、单蛋/双蛋四种实际制作交餐路径。使用真实 Canvas 渲染器检查起折、半折、三折成品和入袋层次，修正下边折起后侧边残留的问题。线上浏览器验收与部署另记；十单真人手感和实体触屏尚未完成。
Validation: strict build and 42 tests passed, including eight folding regressions and four Classic/Tianjin single/double-egg whole orders. Actual Canvas renders checked initial/partial/final folds and bag occlusion, correcting side flaps protruding below the final fold. Online browser acceptance is recorded separately; ten-order human feel and physical touch remain pending.

范围：A1/A2/A3 操作增量，不是完整版。下一项为 A4 首台真实、可关闭的旋转刮板；八设备、三存档、独立场景、完整经济/剧情/50 天仍待实现。
Scope: A1/A2/A3 interaction increments, not the full game. Next is A4, the first visible switchable rotating spreader. Eight devices, three saves, separate scenes and full economy/story/fifty days remain outstanding.


### A3 线上验收 / A3 live acceptance

- 提交 48f06cabe17164f1b03583487ea1a532ae406545；Pages 40481525564 成功，61 个远端文件与本地路径、大小、Git Blob SHA 一致；浏览器页面版本元信息为 0.12.0。
  Commit 48f06cabe17164f1b03583487ea1a532ae406545; Pages 40481525564 succeeded. All 61 remote files matched local paths, sizes and Git blob SHAs. Browser version metadata reported 0.12.0.
- Chrome 完成双蛋整单：手动拿/敲/拉开两蛋、逐蛋涂抹、翻面、甜酱、果篦儿、左/右/下三边拖折、装袋、交餐。1 单正确交付，满意度 90%，练习收入 ¥0。
  Chrome completed one real double-egg order through manual eggs, coating, flip, sauce, guobier, three directed folds, bag and service. One correct order, 90% rating, ¥0 practice income.
- 实测左边半折松手回落、错误尝试右边、提前点纸袋都不跳步；完整左折后暂停、切中文、继续、退回上一折、重折三边均走通。装袋只露出实际果篦儿，未再出现通用鸡柳图。
  Tested partial release, wrong-edge input and early bagging without skipping steps; left fold, pause, Chinese switching, resume, undo and all three folds worked. Bagging showed the actual guobier instead of generic chicken art.
- 刷新后钱包 ¥30、魅力 13、开店及语言保留；当前铁板按现有规则不恢复。没有观察到游戏来源错误，日志中仍有独立的浏览器扩展错误。
  Reload retained wallet ¥30, charm 13, shop and language. Current-griddle recovery remains unsupported. No game-origin errors were observed; unrelated extension errors were present.

## 2026-10-27 · v0.13.0 · A4 首台旋转刮板 / First real rotating spreader

- 新增独立厨具屋，展示当前等级、Lv.1 实际试用外观、¥550 价格、效果、余额、确认升级及下次营业开关。只在营业前/后显示入口，制作画面不堆升级卡。
  Added a separate workshop showing current level, working Lv.1 preview, ¥550 price, effect, wallet, confirmation and next-service switch. Its entry appears only between services; no upgrade cards crowd cooking.
- 自动刮板有机座、立柱、铰接臂、升降轴、旋转木刮板、状态灯和轻声电机。它通过手动相同的覆盖规则逐段摊糊，约四秒完成后收回，不自动加蛋、配料、折叠或交餐。关闭后保留手动玩法；教程始终手动。
  The device has a base, mast, hinged arm, shaft, rotating wooden blade, light and quiet motor. It uses the same spatial batter rule, finishes in about four seconds and retracts. It never adds eggs/fillings, folds or serves. Disabled devices leave manual play intact; tutorials stay manual.
- 免费摊糊试用台可切换手动/自动、倒糊重试、暂停观察。使用隔离游戏对象和库存，不购买、不扣真实钱/库存，也不发收入。关闭后不再更新；隐藏页面自动暂停。
  An isolated free batter trial supports manual/automatic, retry and pause. Its game/stock cannot purchase, spend real game assets or earn income. Closing stops updates; hiding the page pauses it.
- 购买一次扣 ¥550，重复/余额不足/营业中操作拒绝；旧版 profile v1 兼容新增布尔字段，保留原钱包、装饰、活动、模式与天数。新增存档格式说明，但仍只有一档，没有冒称完成三存档。
  Buying deducts ¥550 once; duplicates, insufficient funds and in-service changes are rejected. Optional booleans extend profile v1 without losing old wallet/decor/events/mode/days. The save format is documented; this is still one profile, not three slots.
- 设备安装有落位和亮灯反馈；电机声音复用单个声源，停止/暂停/静音时释放。手动敲蛋音效改为即时触发，去掉旧自动落蛋遗留的延迟。
  Installation lowers and highlights the mechanism. The quiet motor reuses one voice and releases on stop/pause/mute. Manual egg-crack sound now starts immediately, removing the old automatic-drop delay.

验证：严格编译和 51 项测试通过，新增设备价格/幂等/旧档/手动开关/分区推进/收回/暂停/教程/整单以及电机资源回归。真实 Canvas 检查了厨具屋、营业中的旋转与收回。线上验收另记。
Validation: strict build and 51 tests passed, adding equipment cost/idempotence/legacy-save/manual-switch/coverage/retraction/pause/tutorial/whole-order and motor-lifecycle regressions. Actual Canvas rendering checked workshop, working and retracted states. Live browser acceptance is recorded separately.

仍未完成：另外七类厨具、完整经营中心、三存档、采购成本、自由装修、八熟客/主线/事件/五建筑/连锁/50 天，以及十单真人手感与真机触屏。
Still pending: seven other devices, full hub, three saves, purchasing/costs, free decoration placement, eight regulars/story/events/five buildings/franchises/fifty days, ten-order human feel and physical touch.


### A4 部署与部分线上检查 / A4 deployment and partial browser review

- 提交 5c17f9f203ba014201641c5923e39de2aa2d491c；Pages 40484088459 成功。65 个远端文件的路径、大小和 Git Blob SHA 与本地一致；Chrome 页面版本元信息为 0.13.0。
  Commit 5c17f9f203ba014201641c5923e39de2aa2d491c; Pages run 40484088459 succeeded. All 65 files matched local paths, sizes and Git blob SHAs. Chrome reported page version 0.13.0.
- 实际打开独立厨具屋，看到当前 Lv.0、试用 Lv.1、钱包 ¥30、价格 ¥550、差额 ¥520；余额不足时购买和未拥有开关不可用。免费自动试用开始，暂停后出现“试用已暂停，面糊与设备保持当前位置”，继续按钮可见。未购买设备，未重置或改写已有资产。
  Opened the workshop: current Lv.0, trial Lv.1, wallet ¥30, price ¥550 and shortfall ¥520. Purchase and unowned-device switch were unavailable. Free automatic trial started; pausing showed the frozen-trial status and Resume button. No device was purchased and existing assets were not reset.
- 点击继续试用后，浏览器连接连续超时，读取排障说明也未返回，因此**自动试用最终完成、手动对比、真实购买后的浏览器持久化和后续整单尚未完成线上验收**。没有把代码测试的通过冒称为这些浏览器操作通过。
  After resuming, the browser connection repeatedly timed out, including the troubleshooting-document request. Therefore **automatic-trial completion, manual comparison, browser purchase persistence and a subsequent live whole order remain unverified**. Passing code tests is not reported as passing these browser actions.
- 代码层已通过价格/重复购买/旧档恢复/开关/暂停/收回/设备辅助整单等 51 项测试；A3 双蛋整单、回落与撤回已有上述独立线上记录。真人十单、实体触屏及完整五十天需求仍待完成。恢复浏览器连接后应先补 A4 验收再推进 B。
  The 51 passing code tests cover cost, duplicates, legacy restore, switches, pause, retraction and machine-assisted whole orders. A3 has its separate live record above. Human ten-order feel, physical touch and the full fifty-day scope remain pending. Finish A4 browser review before stage B once the connection returns.

## v0.13.1 · 第一单引导 / First-order onboarding

现有练习第一单是 12 步双蛋单。此次改为 9 步的单蛋果篦儿练习，保留摊糊、敲壳、摊蛋、三次拖折和装袋。首日前两张正式订单分别加入甜面酱和葱花。选择先减少配料与重复动作，以便保留直接制作的练习。教程卡保留当前步骤与跳过按钮，操作说明移至铁板下方单独显示。代码检查了教程、订单栏和底部提示的布局，未完成实机画面检查。

The prior practice order took 12 steps and used two eggs. The new nine-step guobier order uses one egg while preserving the manual cooking and folds. The first two paid orders add sweet sauce and then scallions. Tests cover the guided order, first-day recipes and the existing normal/commercial-day routes. Chrome stopped during verification, so browser visuals, physical touch, human play and ten-order feel are pending. In desktop Chrome, the new page loaded with original art, showed the single-egg order at step 1/9, and advanced to 2/9 on pouring batter. Real pointer drags spread most of the batter. The signpost at the center competed with the ring, so the ring now carries the tutorial guidance. Full browser service is still pending.

## v0.14.0 · 折饼与首日经营

线上 HTML、游戏代码、图集分开加载，离线版仍打包成一份文件。折饼从饼下沿向上拖一次，左右翼和底边随拖动合拢，短拖回落，可展开重折。首日四张引导单逐张开放，练习基础款、葱花香菜、不要香菜和双蛋。¥12 保温台延长装袋后的满温时间，商店可关闭，温度会影响实际评分和收入。当前食材和操作工具高亮，订单数量加大。

自动测试验证整单、折叠回落、首日点单和保温购买。实体触屏的操作手感及弱网实测待验证。

## v0.15.2 · 工作台余量与经营导航

空铁板和容器各自绘制在同一张木台上。面糊和酱随库存连续下降，补货或连续操作从正在显示的余量接续。持蛋期间蛋托空出一个位置，放回后恢复。透视和点击范围使用同一组坐标，订单栏独立放在锅后方。经营页的房屋图标支持键盘和中英无障碍名称。

在 Chromium 桌面 1280 × 720 和模拟触屏横屏 844 × 390 上，通过真实指针事件完成倒糊、摊饼、拿蛋和放回、敲蛋、摊蛋、翻面、刷酱、加脆片、折叠、装袋和交餐，另试了丢弃重做和老板补货。逐项查看了满、半满、空容器画面。自动回归覆盖库存过渡及订单和食材的点击范围。实体手机手感待玩家验收。
