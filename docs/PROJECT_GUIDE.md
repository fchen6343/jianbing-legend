# 操作与技术说明 / Gameplay and technical guide

当前版本 / Current version: **v0.19.0 · 即时翻面与自动苍蝇拍 / Instant flip and auto swatter**.

在线 / Online: https://fchen6343.github.io/jianbing-legend/ . 离线 / Offline: 下载项目后打开 / Download and open `play.html`.

## 操作 / Controls

| 步骤 / Step | 中文 | English |
|---|---|---|
| 接单 / Order | 点击顾客，看铁板上方的完整图标与已加/需要数量。 | Select a customer; check the full icon order and added/required counts. |
| 摊糊 / Batter | 点击面糊，在铁板内按住绕圈，铺开各个方向；原地刷距离无效。 | Tap batter and circle the griddle to spread every direction; stationary distance cannot finish it. |
| 打蛋 / Egg | 点蛋盘拿蛋，点饼面中央敲壳，再按住向左或右拉开。没打开前再点蛋盘可放回，不扣库存。 | Pick an egg, tap the pancake to crack, then hold and pull left or right. Return an unopened egg via the tray at no cost. |
| 摊蛋 / Spread egg | 从落稳的蛋黄开始拖动，将蛋液涂到整张饼；双蛋都要抹匀。松手可接着做。 | Start at a settled yolk and spread it over the pancake; coat both eggs when ordered. Lift and resume as needed. |
| 翻面 / Flip | 按订单加葱花等，蛋液摊好后点铲子；背面材料不再显示。 | Add ordered herbs, then flip when the eggs are spread. Underside ingredients become hidden. |
| 刷酱 / Sauce | 加入订单酱料和馅料，按住饼面刷匀。果子和果篦儿使用不同图标。 | Add ordered sauces/fillings and brush the pancake. Youtiao and guobier use distinct art. |
| 折饼 / Folds | 从发光的饼底边向上连续拖一次。左右两翼和下缘随拖动合拢；半途松手会回落，点折叠工具可以展开。 | Drag the highlighted lower edge up once. The sides and bottom follow the drag; short releases roll back. Tap Fold to unwrap. |
| 交餐 / Serve | 折好后点击纸袋，再点目标顾客。装袋后显示温度。 | Bag the folded pancake, then tap its customer. The bag shows serving temperature. |
| 补货 / Restock | 点击右侧老板，五秒搬货补齐；库存不够时可在教程中补货。 | Ask the boss to fetch and refill stock in five seconds; practice also supports restocking. |
| 偷吃 / Theft | 横屏点夹头或握柄，竖屏点红色提醒，避免丢失最多两份库存。 | Tap the claw in landscape or the red warning in portrait to stop theft of up to two portions. |
| 重做 / Retry | 两秒内连点两次丢弃可清理当前饼，已用食材不退；拿起但未打开的蛋不扣库存。 | Tap Discard twice within two seconds to clear the pancake without refunding used ingredients; unopened eggs use no stock. |
| 暂停 / Pause | 顶部暂停、Escape 或切到其他页面；回到游戏后手动继续。 | Use Pause, Escape or switch away. Resume manually on return. |
| 双语 / Language | 从首页或暂停菜单打开设置，可切换语言与音效。 | Open Settings from the title or pause menu to change language and sound. |

新手教程为不限时的单蛋、甜面酱、单片果篦儿订单，不减少耐心、不产生收入或活动奖励。可跳过、重玩、丢弃、补货、放回未开鸡蛋、退回上一折。
The untimed tutorial completes a one-egg, sweet-sauce, one-guobier order without patience loss, income or festival rewards. Skip, replay, discard, restock, return unopened eggs and undo folds are supported.

开摊前或收摊后可切换普通或天津模式，也可选择节日。装饰魅力延长新顾客耐心；当前简单开店仍为 ¥180。
Switch Classic or Tianjin mode and choose a festival between shifts. Charm increases new-customer patience; the current simple shop unlock still costs ¥180.

## 火候与奖励 / Heat and rewards

普通锅从倒糊开始计时。约 4 秒熟，48 秒焦边，78 秒糊透。生饼和糊透的饼不能收钱。焦边按程度扣款。练习中可以停下来读提示，饼不会糊。普通刷子反复刷会累积咸度。定量刷能选择薄、标准、浓三档。配方正确、熟度合适、不过咸的订单能连续获得小费和连单分。

Heat starts at the pour. A regular griddle cooks in four seconds, scorches at 48 and burns at 78. Guests refuse raw and burnt food and pay less for scorched or salty meals. Practice prevents scorching. A metered brush limits seasoning. Get consecutive recipes, heat and seasoning right to earn tips and combo points.

## 开发 / Development

```sh
npm ci
npm test
npm run dev
```

`npm run dev` 使用 Python 3 在 http://localhost:5173 提供 `dist`。`npm test` 先严格编译再运行规则回归。`npm run build` 同步生成 `dist`、离线 `play.html`、Pages `docs/index.html`；源码和发布产物一起提交。
The dev command uses Python 3 to serve `dist` at localhost:5173. Tests compile first. Build synchronizes dist, offline HTML and Pages; commit outputs with source.

| 路径 / Path | 职责 / Responsibility |
|---|---|
| `src/systems/game.ts` | 库存、烹饪状态与手势、订单、耐心、夹子、收入 / Stock, cooking/gestures, orders, patience, claw and revenue |
| `src/systems/progress.ts` | 一个本机档案的钱包、装饰、活动、模式 / Single local profile: wallet, decor, events and mode |
| `src/systems/audio.ts` | 有生命周期上限的本机 Web Audio 声音 / Local Web Audio with bounded lifetimes |
| `src/systems/upgrades.ts` | 价格、解锁条件、购买和启用检查 / Pricing, prerequisites, purchase and activation rules |
| `src/render/workshop.ts` | 摊位布景、物件绘图、标签、试摆和营业共用素材 / Upgrade scenes and reusable object art |
| `src/render/scene.ts` | 卡通 Canvas、实物命中、局部涂抹、折叠与遮挡 / Cartoon Canvas, physical hits, spatial coating, folds and occlusion |
| `src/render/portrait.ts` | 竖屏灶台布局与触控映射 / Portrait layout and touch mapping |
| `src/ui.ts` | 可测试的引导、状态和几何 / Testable guidance, readiness and geometry |
| `src/main.ts` | 单指输入、捕获/释放、暂停、帧循环、存储 / Single-pointer input, capture/release, pause, loop and storage |
| `src/i18n.ts` | 中英文文字和动态消息 / Bilingual UI and dynamic messages |
| `assets/*.webp` | 原创卡通街景、四人、食材与短手工具图集 / Original street, four-character, food and short-hand atlases |
| `tools/build.mjs` | 具名导入 TS 产物的离线打包 / Offline packaging of compiled named-import modules |

Pages 从 main 分支的 `docs` 提供游戏。脚本与美术并行下载，下载完毕后统一解码开场。离线版内嵌资源。只有 [GamePix 测试版](GAMEPIX.md) 加载平台 SDK。

Pages downloads the program and art in parallel and waits for all artwork before showing the title. The offline build embeds both. Only the separate portal archive loads the GamePix SDK.

## 存档与限制 / Saves and limits

存档键 `jianbing-legend:progress`，版本 1，自动保存钱包、装饰装备、活动、模式、天数和教程标记。语言和静音单独保存。当前只有一个本机档案，不是三存档；刷新保留已保存经营进度，但不恢复正在制作的铁板。A2/A3/A4 不更换存储键、不重置旧钱包。
Key `jianbing-legend:progress`, version 1, saves wallet, equipped decorations, festivals, mode, days and tutorial completion. Language/mute are separate. There is only one local profile; reload retains saved progression, not the current pancake. A2/A3/A4 do not change the key or reset old wallets.

[全文差距 / Full audit](REQUIREMENTS_STATUS.md) · [体验门槛 / Quality gates](QUALITY_GATES.md) · [开发日志 / Development log](../DEVLOG.md).

## 点选摊位 / Interactive upgrades

经营页和每日结算页都可以进入。点击工作台上的厨具或店面的装饰，检查售价、能带来的变化和购买后的余额。灰色加号表示可查看，锁头表示还要先装二号锅。确认购买后，对应物件原地变彩色并打勾。已有的可选设备能关掉，装饰可以收起。重新启用不收费。账本只在本机保存，遇到其他窗口的存档冲突会在详情内提示。

装饰可临时试摆，选择其他物件即可取消。春节、端午、中秋分别记录正确出餐次数，满六份获得对应节日奖励。更换节日不会收起已安装的装饰。魅力给新顾客增加的耐心最多为 50%。花 ¥180 开店后，普通营业的接待上限从三人变成五人，来客间隔从九秒降为五秒。首日教学阶段保留逐单练习。

Tap the object or its nameplate to see the price and effect. The lock on Pan 3 means Pan 2 is required. Only confirmation spends money. A check means installed, while a pause mark means you can switch the item back on for free. A preview lasts until you select another item or close the shop. Six correct orders in each festival earn a decoration. Previously displayed items stay up when you change festivals. Charm gives new guests up to 50% more patience. Expansion raises capacity to five and shortens normal arrivals to five seconds. The opening lessons still bring in one customer at a time.

## 厨具 / Equipment

在两天之间升级。保温台 ¥12，定量刷 ¥32，备料推车 ¥48，厚底锅 ¥68。第二、三口锅分别 ¥65 和 ¥185。自动摊糊 ¥90，可试用、开关或手动操作。自动翻面铲 ¥145，按每口锅对应的订单，在面糊和全部鸡蛋摊匀后立即翻面。翻面后可以补撒葱花、香菜和芝麻。自动苍蝇拍 ¥58，伸缩夹刚探出就会被拍回，不损失库存。两件设备均可关闭。练习中手工制作。

Between shifts you can buy a warmer, metered brush, supply cart, heavy plate or two extra griddles. Try the rotating spreader for free before buying. The ¥145 flipper checks each griddle separately and flips immediately once the batter and all required eggs are spread. The ¥58 swatter intercepts tongs before stock is lost. Either device can be switched off. Eggs, fillings, sauce, folding and delivery remain hands-on.
