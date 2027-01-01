# 当前存档格式 / Current save format

v0.26.0 沿用一份本机档案。多槽、存档文件导入导出及恢复锅内食物仍待开发。
v0.26.0 uses one local profile. Multiple slots, file transfer and recovery of an in-progress pancake remain pending.

本次沿用旧档。查看厨具、试用摊糊和预览装饰均不写入购买记录。若旧档中某个节日的正确出餐次数已达六份，但缺少对应奖励，进入该节日点击「摆上装饰」即可免费补领。

Existing saves remain valid. A preview or trial never creates a purchase. If an older profile reached six correct orders for a festival but lacks the reward item, select Display in that festival to restore it for free.

浏览器键 / Browser key: `jianbing-legend:progress`. JSON `version:1`.

```json
{
  "version": 1,
  "wallet": 0,
  "shop": false,
  "owned": [],
  "equipped": [],
  "festival": "spring",
  "events": {"spring": 0, "dragon": 0, "autumn": 0},
  "mode": "classic",
  "days": 1,
  "story": { "step": 1, "served": 0, "signature": "crisp" },
  "firstTraceSeen": false,
  "regulars": {"stamps": 0, "lastStampDay": 0, "last": {}},
  "tutorial": false,
  "rotorOwned": false,
  "rotorOn": false,
  "recordStreak": 0,
  "panCount": 1,
  "warmerOwned": false,
  "warmerOn": false,
  "flipperOwned": false,
  "flipperOn": false,
  "kitchenOwned": [],
  "kitchenEnabled": [],
  "brushSetting": 2
}
```

| 字段 / Field | 含义 / Meaning |
|---|---|
| wallet | 累积可花游戏币，非真实货币 / Spendable game coins, not real currency |
| shop | 旧版简单开店 / Existing simple shop unlock |
| owned / equipped | 已购买/已装上的装饰 ID，不包括厨具 / Owned/equipped decoration IDs, separate from equipment |
| festival / events | 当前节日与正确订单累计 / Current festival and correct-order counts |
| mode | classic / tianjin，在营业前后切换 / Switchable between shifts |
| story.step | 街坊任务 1 至 5，第 6 段为自由经营 / Goals 1–5, then 6 for free play |
| story.served | 已正确交付的任务单，每一位对应一单 / Bit mask of accepted chapter tickets |
| story.signature | 双脆 `crisp` 或双蛋 `egg` / Double crisp or double egg |
| days / tutorial | 游戏日与教程完成标记 / Game day and tutorial completion |
| recordStreak | 正式营业最高连对 / Best clean service streak |
| panCount | 可用锅数 1–3 / Griddle count |
| rotorOwned / rotorOn | 自动刮板购买与启用 / Spreader purchase and switch |
| warmerOwned / warmerOn | 保温台购买与启用 / Warmer purchase and switch |
| flipperOwned / flipperOn | 自动翻面器购买与启用 / Flipper purchase and switch |
| kitchenOwned / kitchenEnabled | 定量刷、厚底锅、推车与苍蝇拍（`swatter`）的购买与启用 / Metered brush, heavy plate, cart and swatter purchases and switches |
| brushSetting | 1 短、2 标准、3 长，控制刷痕长度 / Short, regular or long wet trail |

旧档若无 `story`，街坊任务从 1 开始。营业天数、钱包、厨具和装饰保持原样。五段分别需要 4、1、3、2、3 张任务单。第一段按顺序记录，其余可以乱序交餐。任务单在配方正确、顾客愿意付款时记入，收摊时仅完整的一组才会推进。未完成目标时会保留已交的单。第 4 段第一张试吃单交出前可以更换招牌。

Existing profiles start at the first neighborhood goal while keeping calendar days, purchases and wallet. Completed tickets persist by slot. Only a full set advances at settlement. Practice, incorrect and refused orders never count. The review page uses a separate key `jianbing-legend:review:20` and never changes the game profile.

旧版 v1 档案缺失的字段使用默认值。成功保存后，同一浏览器在 `jianbing-legend:progress:backup` 留一份副本。主档缺失或无法解析时尝试读取副本。下一次成功保存会修复主档。两份都无法读取、主档版本较新、另一窗口已修改主档时，停止写入并显示提示。清除网站数据会同时删除两份记录。

The swatter starts unowned on older profiles. Enabled IDs are restricted to owned tools. The previous flipper switch is retained. Missing v1 fields use defaults. A successful write also copies the latest transaction to the local backup. A missing or unreadable primary can recover from that copy. The next save repairs the primary. Bad data without a usable copy, a newer primary version or changes in another tab block writes and show a notice. Clearing site data removes both copies.

其他键 / Other keys: `jianbing-legend:language`, `jianbing-legend:muted`, `jianbing-legend:last-day`. 最近一天成绩不是完整经营档案。数据只存本浏览器，不跨设备同步。
The last-day record is not a full game save. Data stays in this browser without cross-device synchronization.


## v0.26.0 · 六路早班车 / The No. 6

可选字段 `album` 存在 v1 主档内。旧档无需转换，也不会补发照片奖金。`jianbing-legend:tray-pins` 独立保存料盘提示偏好，未设置时显示。

| 字段 | 用途 / Purpose |
| --- | --- |
| `picks` | 第 2、4、6 站的三格预约，未选为 null / Three optional bookings |
| `shots` | 已获得的照片，按动作去重，每张首次奖励 ¥3 / Unique paid prints |
| `firstPrints` | 正篇拍到的照片，补拍不改旧台词 / Original story outcomes |
| `debut` | 第一次交出的招牌 / Original special for chapter three |
| `encore` | 自由经营的预约，带开摊批次和动作 / Free-play booking with origin and shot |

Old profiles may omit `album`. Switching on-screen tray counts changes only the local preference. Photos are drawn on demand. Downloaded images are separate from the browser save.

## v0.25.0 · 固定客数和自动收摊 / Guest lists

存档仍为 v1。换电脑拉取项目只会带走程序和资源。浏览器档案仍保存在原设备，开发者不能从仓库恢复个人钱包。

- `story.served` 继续记原有故事位。第一段的前两位归首日，后两位加白饼归第二日。旧档已交的订单不需要重做。
- 可选字段 `counter` 记录当前营业日 `day`、阶段 `phase`、额外客位位图 `extra` 与生成当天菜单的 `origin`。读档时丢弃越界位和不属于本日的位图。未送完就提前收摊会保留已完成的位置。送完自动清除。
- `carryStreak` 保存跨日连对数，用于小费和贴纸，最高不超过 `recordStreak`。缺少这个字段默认从零开始。当晚账本和明日挑战只算本次营业。
- 最后一单和次日进度在显示收摊横幅前一起写入，横幅结束再打开账本。练习和 90 秒挑战不会改变这些字段。

Older version 1 saves keep their ticket masks. Optional `counter` data tracks extra places and the menu seed. A completed list clears it. `carryStreak` preserves the chain for tips and stickers, while nightly challenges use only the current shift. The browser save stays on the original device.

## v0.24.0 · 首张引导、熟客和目标 / First circle, regulars and goals

继续使用 v1。旧档没有以下字段时，保留钱包、设备、节日、模式和街坊任务。缺少新字段的老玩家不会看到首张虚线。

| 字段 | 行为 |
| --- | --- |
| `firstTraceSeen` | 新档第一次显示虚线时写入本机一次性标记。第一笔正式保存再写入档案，避免只看首页就生成钱包。老档缺省为已看过。 |
| `regulars.last` | 按 `wang`、`li`、`mei` 保存最近的营业日和结果。只记真正的熟客，其他同造型顾客互不影响。 |
| `regulars.today` | 可选的指定单记录，包含游戏日、熟客和加料偏好。预览不改变存档。 |
| `regulars.stamps`、`regulars.lastStampDay` | 累计印章和上次领取日。按游戏内营业日去重，纪念章从总数推算。 |
| `tomorrow` | 主动记下的一个目标，只保存原因代号和计数。价格、差额、拥有状态与语言即时计算，完成或取消后清除。 |

`jianbing-legend:first-trace-seen` 和 `jianbing-legend:ghost-guide` 分别保存是否显示过和是否允许显示。常驻圆环设置仍使用 `jianbing-legend:ring-guide`。临时锅、短票预览、逐笔试算明细和未完成的当班连对只在当前营业中存在。刷新不恢复正在制作的饼。

Version 1 is unchanged. Older profiles retain their progress and skip the new trail. A one-time browser flag covers visits before the first transaction. Regulars remember the last result per named guest. The claim day prevents a second stamp that business day. Badges derive from the total. A saved goal stores its reason and count. Pan assignments, an unfinished order, the running streak and the detailed cost estimate are local to the current shift.

## v0.23.0 · 招牌与手势 / House specials and gestures

继续使用 `story.signature` 的 `egg` 或 `crisp`，存档版本仍为 1。第一段收摊后和第四段试吃前可以改选。若招牌字段损坏，且备份中同一段的选择有效，仅读回招牌，保留主档新收入。访客、锅中的饼、未入账的回铲与双脆动作都不跨刷新。每张已完成订单仍单独保存。

The version 1 profile keeps the same signature choices. If a damaged signature can be recovered from a backup for the same chapter, the primary wallet and completed tickets stay intact. Unpaid gestures and the active queue do not persist.

## v0.22.0 · 摊饼圆环 / Spreading guide

`jianbing-legend:ring-guide` 默认开启，值为 `false` 时隐藏首页和手动营业的圆环，仍提示最后一两处饼边缺口。该选项与进度分开存储。首日新招取决于已交街坊订单，收入按原有方式写入钱包。刷新会保留已交订单、钱包和最高连单，本轮连单及未交的饼不保留。

The optional ring setting is separate from the version 1 profile. Completed orders, money and the best streak survive a reload. The active streak and unfinished food belong to the current session.

## v0.21.0 · 声音与挑战 / Sound and rush records

| 本机键 | 内容 |
| --- | --- |
| `jianbing-legend:music` · `jianbing-legend:calls` | 背景音乐和叫卖独立开关。默认开启，受总静音开关控制。 |
| `jianbing-legend:rush:classic` · `jianbing-legend:rush:tianjin` | 各自菜单正常跑满 90 秒的本机最高分。提前退出不写入。 |
| `jianbing-legend:pace:classic` · `jianbing-legend:pace:tianjin` | 版本 1 的分段成绩。每行存从首份面糊起经过的十分之一秒数和累计分数。分段损坏、菜单错误或总分不符时忽略分段。 |

浏览器写入受限时，新纪录在本次页面打开期间有效，下一次跑满时间会重试。练习和早市挑战不会改动经营收入、厨具、营业天数或街坊任务。贴纸按经营存档里的 `recordStreak` 恢复。

The action log stays in memory for the current round. It stores up to 300 cooking cues. A WAV export uses up to 24 of these cues to create an instrumental arrangement, without recording microphone input, speech or personal data. Rush records are separate from the campaign. Failed score writes are shown as session-only records and retried on the next timed finish.
