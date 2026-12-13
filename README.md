# jianbing-legend · 煎饼摊传奇

煎饼摊传奇 — 第一视角中文街头煎饼摊经营游戏 / TypeScript + Canvas

Jianbing Legend — a first-person Chinese street-food stall game built with TypeScript and Canvas.

**在线试玩 / Play online:** https://fchen6343.github.io/jianbing-legend/

在首页或暂停菜单的「设置」切换中英文与音效。手机竖屏有独立灶台布局。首次游玩可先点「新手练习」，或点「开始营业」直接接单。

Choose Settings from the title or pause menu to switch language and sound. Play in portrait or landscape. Practice is optional and has no time limit.

下载项目后打开 `play.html`，也可离线游玩。在线页面由 `docs/index.html` 提供，游戏代码和压缩美术一起加载；运行构建会同步更新。
For offline play, download the project and open `play.html`. GitHub Pages serves `docs/index.html`, refreshed by the build.

```sh
npm ci
npm test
npm run dev
```

开发服务器 / Development server: http://localhost:5173 (requires Python 3).

- [玩法与技术说明 / Gameplay and technical guide](docs/PROJECT_GUIDE.md)
- [开发日志 / Development log](DEVLOG.md)
- [路线图与已知限制 / Roadmap and known limitations](docs/ROADMAP.md)

## v0.19.0 · 即时翻面和自动苍蝇拍 / Instant flip and auto swatter

在摊位经营的设备商店点选厨具。自动翻面铲（¥145）会在面糊和订单所需的鸡蛋都摊好时立即翻面。双蛋单要等两颗都摊匀。翻面后还能撒葱花、香菜和芝麻。自动苍蝇拍（¥58）会拍回偷吃的夹子，食材不会减少。两件设备都能在营业前关闭。新手练习保持手动。

Select equipment in stall management. The auto flipper (¥145) turns the pancake as soon as the batter and every required egg are spread. Herbs and sesame can go on after the flip. The auto swatter (¥58) knocks back sneaky tongs before they take any stock. Both can be switched off between shifts. Practice stays manual.

## v0.18.0 · 点选摊位升级 / Upgrade the stall

从「摊位经营」或收摊结算进入「设备商店」和「装饰与经营」。点灰色物件先看价格和效果，确认后扣款，物件在原位亮起。二号锅解锁后才能添三号锅。带暂停标记的物件已经买过，可以免费重新启用。试用自动摊糊和预览装饰都不花钱。

Open Equipment or Decor from Manage stall or the daily summary. Select any gray object to inspect its effect and price. Confirm to install it in color. Buy the second griddle before the third. You can reactivate items marked with a pause symbol for free. Test the spreader or preview decor before buying.

首日先做一张单蛋薄脆，再练葱花和香菜。第三单不要香菜，第四单双蛋。开局留出四分钟学做单，之后每天两分半。暂停菜单可以提前收摊。出餐结算后可选择设备、装饰和下一天的玩法。

Start with a simple egg pancake. The first four orders introduce herbs, no cilantro, then a second egg. The first shift lasts four minutes, later shifts two and a half. Close early from Pause. Shop and switch modes between days.

- 普通网页与离线版无广告。运行 `npm run build:gamepix` 生成独立的 [GamePix 测试包](docs/GAMEPIX.md)。
- The public and offline games are ad-free. The separate GamePix archive is for testing. Platform review and live ads remain pending.
- [验收记录与限制 / Acceptance and limitations](docs/QUALITY_GATES.md) · [存档恢复 / Save recovery](docs/SAVE_FORMAT.md)

---

以下为历史版本记录，当前操作以[玩法说明](docs/PROJECT_GUIDE.md)为准。

The entries below describe older releases. See the gameplay guide for current controls.

## v0.13.1 · 第一单 / A shorter first order

不限时练习先做单蛋果篦儿煎饼。完成练习后，首日头两位顾客先加甜面酱，再加葱花；之后恢复随机订单。新手卡片显示当前步骤，铁板下方提示实际操作。

Start with an untimed one-egg guobier pancake. After practice, the first two customers of day one add sweet sauce, then scallions. Regular orders follow. The tutorial card shows the current step, with the action prompt below the griddle.

## v0.4.0 · 暖色手作摊位 / Warm illustrated stall

- 统一绘制的街坊顾客、13 种食材与工具；直接点击实物，悬停或触摸时显示名称。
  Illustrated neighborhood characters, 13 ingredients and physical tools; names appear on hover or touch.
- 图标订单支持双蛋数量、完成勾选、额外配料警告和不要香菜；缺少的食材会发光提示。
  Icon orders show double eggs, completion checks, extra ingredients and no cilantro. Needed ingredients glow.
- 加料落下、翻面、折叠、收钱、入场和离场反馈；首次制作指导，之后保留简短下一步提示。
  Ingredient drops, flipping, folding, coin collection and customer transitions, with first-run coaching and compact next-action hints afterward.
- 顶部可暂停、切换声音与语言；Escape 暂停，切到其他页面自动暂停。
  Pause, sound and language controls are at the top. Escape pauses; switching away pauses automatically.

仍是可迭代原型；已加入本机经营存档与升级，尚无商业游戏级的骨骼动画或专业配音。
Still an iterative prototype, with local progression and upgrades, but without production skeletal animation or professional voice acting.

## v0.5.0 · 摊位经营 / Stall progression

- 首次开摊进入不限时实操教程；右上“新手教程”可重玩。练习不赚钱，完成后正式营业。
  First-time play starts a guided, untimed practice order. Replay it from Tutorial. Practice earns no money; real service follows.
- 鸡蛋也要拖动抹匀，翻面会隐藏背面材料；可重复加料（每种最多五份），订单会标出数量。
  Spread eggs before flipping. Back-side toppings are hidden after the flip. Add up to five portions of each ingredient; quantities are shown in orders.
- 参考真实摊位的小铁桶操作台，改进折叠、独立纸袋和偷吃手的收回动作。
  Stainless steel ingredient pails, improved folding, a single filled-bag drawing and retracting sneaky hands.
- 每单收入加入持久钱包，购买装饰提升魅力；每点魅力为新顾客增加 2% 等待，上限 50%。¥180 开店后最多五位顾客。
  Every paid order adds to the persistent wallet. Equipped decorations add 2% new-customer patience per charm point, capped at 50%. Open a shop for ¥180 to serve up to five customers.
- 春节、端午、中秋主题可在两局之间切换；当前活动正确出餐六份获得限定装扮，也有活动限定购买。
  Switch between Spring Festival, Dragon Boat and Mid-Autumn themes between days. Six correct orders earn the selected event's exclusive decoration; seasonal purchases are also available.
- “装饰与经营”中切换纯血天津人模式：配料只提供果子、果篦儿、甜面酱、辣椒酱、葱花和香菜，保留面糊与鸡蛋。
  Select Tianjin Purist Mode in Decorate & grow: youtiao, guobier, sweet sauce, chili sauce, scallions and cilantro, plus batter and eggs.

进度只存于当前浏览器；不跨设备同步，不涉及真实支付。旧版没有累计钱包，此版本从 ¥0 开始。
Progress is local to this browser, without cross-device sync or real payments. Earlier versions had no cumulative wallet; this version starts at ¥0.

## v0.6.0 · 清晰食材与十二步教程 / Clear food and twelve-step practice

果子、果篦儿及其他食材使用独立实物造型、不同容器和固定名牌；悬停/触摸显示大图。订单显示已加/需要，顾客有简短订单气泡。只有葱花、香菜和酱料在铁桶中。
Foods now have distinct shapes, appropriate containers and fixed labels with enlarged hover/touch previews. Orders show added/required counts, with short customer bubbles. Only scallions, cilantro and sauces use pails.

教程逐步指引完成双蛋、葱花、甜酱、果篦儿煎饼：倒糊、摊开、双蛋、抹蛋、葱花、翻面、加酱、刷匀、脆片、折叠、装袋、交餐。每步有箭头，可跳过或重玩。经营页提供免费装饰预览与开店差额。界面继续支持中英文。
The tutorial guides a complete pancake: batter, spread, two eggs, spread egg, scallions, flip, sauce, brush, crisp, fold, bag and serve. Each step has an arrow; skip or replay anytime between days. The shop offers free decoration previews and the remaining upgrade cost. Chinese and English remain available.

## v0.7.0 · 制作与声音 / Cooking and sound

敲蛋裂壳、脆片碎裂、铲子翻面、跟手工具与可见馅料折叠；食材增加渐变、纹理和统一光影。新音效包括敲蛋、脆片、纸袋和收钱，制作时有持续铁板滋滋声。右上声音按钮可全部静音。
Cracking shells, breaking crisps, spatula flips, held tools and filling-aware folds, with textured, shaded foods. New effects include egg cracks, crisps, paper and coins, plus continuous cooking sizzle. The sound button mutes everything.

声音均由浏览器本机合成，无需下载录音；真实手机听感和性能仍待测试。
Audio is generated locally in the browser with no recording downloads. Physical-phone sound and performance remain to be tested.


## v0.8.0 · 卡通重绘与更快节奏 / Cartoon rebuild and faster pacing

重新生成并接入卡通顾客、街景、十四种食材和自然握持工具的手；替换写实人物及拼接手掌。原图保留用于历史版本，当前使用 `*-toon.png`。食材采用实际插画并保留中英文标签。
New cartoon neighbors, street, fourteen ingredients and illustrated tool-holding hands replace realistic characters and assembled palms. Original assets remain for history; the active version uses `*-toon.png`, with bilingual labels.

摊饼/抹蛋/刷酱拖动距离缩短约一半，仍须真实操作完成。连续快速正确出餐获得小费，逐单增加，最高 ¥5；错单、超时制作或顾客离开会中断连单。教学不发钱。
Spreading/egg/sauce gestures require roughly half the former distance while retaining real action gates. Consecutive correct fast orders earn increasing tips, capped at ¥5; incorrect/slow orders or departing customers reset the streak. Tutorials earn no money.

## v0.9.0 · 双模式与摊位动作 / Modes and stall actions

主界面“普通模式 / 天津模式”入口直接打开两个选择按钮。空锅时可双向切换，顾客重新点单，保留收入、库存、营业时间与队列耐心；有煎饼或偷吃夹子时先完成处理。收摊后也可切换。
The main mode shortcut opens explicit Classic/Tianjin choices. Switch both ways on an empty griddle: customers reorder while income, stock, time and queue patience remain. Finish the pancake or retract a sneaky claw first; switching also works after closing.

老板补货有取货、搬箱、倒料、食材飞入及补满闪光，实际库存仍在五秒结束时补齐。每颗蛋分别绘制蛋白、蛋黄、落下与拖动摊开的笔触；新加蛋不会让旧蛋液重新收回。偷吃使用伸缩金属夹，点击夹头或握柄阻止，顾客离开时工具一起消失。
Restocking animates fetching, a crate, pouring, ingredient deliveries and full-stock flashes; inventory still refills after five seconds. Each egg has independent whites/yolk, settling and spreading paths; a new egg does not shrink the previous coat. Sneaky customers use telescoping metal claws: tap the tip or grip to stop them, and departing customers take the tool away.

## v0.10.0 · 体验优先 A1 / Experience-first A1

按住鏊子沿环形引导绕圈，逐步铺开面糊；来回刷距离不再直接完成。完整制作交付流程仍可玩。
Hold and circle the griddle guide to spread batter locally. Distance scrubbing no longer completes spreading. The full cooking-to-service loop remains playable.

[阶段质量门槛与真实差距 / Quality gates and actual gaps](docs/QUALITY_GATES.md)。五十天内容分阶段，核心手感优先；互动折叠、设备自动化与三存档尚未完成。
Fifty-day content is phased behind core interaction quality. Interactive folding, equipment automation and three-slot saves are not yet complete.

## v0.11.0 · A2 手动打蛋 / Manual eggs

点蛋盘拿蛋，在饼面敲一下，按住向左或右拉开蛋壳；再点蛋盘可放回，未打开不消耗库存。蛋液落稳后，从蛋黄开始涂抹到整张饼，双蛋各自保留蛋液和覆盖区域。抬手、暂停后可接着做；原地刷距离不能抹匀。
Tap the egg tray, tap the pancake to crack, then hold and pull left or right to open. Tap the tray again to return an unopened egg without using stock. Once the liquid lands, start at its yolk and spread it over the pancake. Each egg retains its own coating. Lift or pause and continue; stationary distance spam cannot finish spreading.

[全文需求核对 / Full specification audit](docs/REQUIREMENTS_STATUS.md)明确列出已有、部分完成和未完成内容。分步手动折叠、真实设备、三存档及五十天成长仍未完成。鼠标实际操作与实体触屏、真人趣味性评价分别记录，不用自动测试代替。
The audit distinguishes working, partial and missing functionality. Interactive folding, actual equipment, three saves and fifty-day progression remain unfinished. Browser play, physical touch and human enjoyment are separate acceptance gates.

## v0.12.0 · A3 三步拖折 / Three manual folds

刷好酱并加齐料后，点折叠工具进入包饼：从发光边沿箭头依次拖左、右、下边。不到位松手会回落，已完成的边保留；再点折叠工具可退回上一折。三折完成才可装袋。成品沿用本张饼的实际馅料，并在纸袋中正确遮挡。
After filling and brushing, tap Fold. Drag the glowing left, right and bottom edges along their arrows. A short release rolls the current edge back while keeping finished folds. Tap the fold tool again to undo one completed edge. Bagging requires all three folds. The finished pancake retains the actual filling and is occluded by one paper bag.

42 项自动测试通过，涵盖实际制作交餐、折错重试、暂停和中英提示；十单手感、实体触屏和真人反馈仍待验收。设备、三存档与五十天内容仍未完成。
42 automated tests pass, including whole orders, folding recovery, pause and bilingual guidance. Ten varied orders, physical touch and human feedback remain separate gates. Equipment, three saves and fifty-day content remain unfinished.

## v0.13.0 · A4 首台设备 / First working machine

营业前后进入“厨具屋”，可免费比较手动/自动摊糊，暂停观察或倒糊重试；试用不影响钱和库存。¥550 购买旋转刮板后，开启则约四秒自动绕圈铺开面糊并收回，关闭则手动；开关和所有权自动保存。打蛋、配料、折叠与交餐继续由你操作，教程始终手动。
Enter Workshop between services to compare manual/automatic batter spreading for free, pause or pour again. Trial does not change wallet/stock. Purchase the rotating spreader for ¥550: enabled, it circles and spreads in about four seconds before retracting; disabled, play manually. Ownership/switch save automatically. Eggs, fillings, folds and serving stay yours; tutorial stays manual.

51 项测试通过；这是首台设备增量，另七类厨具和完整 50 天经营仍待开发。详见[当前差距](docs/REQUIREMENTS_STATUS.md)、[存档格式](docs/SAVE_FORMAT.md)。
51 tests pass. This is the first device increment; seven other devices and the full fifty-day game remain outstanding. See the audit and save format.
