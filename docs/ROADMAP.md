# 开发路线 · Roadmap

[试玩 v0.24.0](https://fchen6343.github.io/jianbing-legend/) · [玩家 Wiki](https://github.com/fchen6343/jianbing-legend/wiki) · [审核 68 项](https://fchen6343.github.io/jianbing-legend/review.html) · [验收记录](QUALITY_GATES.md)

## 当前可玩 · Playable now

| 方向 | 已实现 | 待验证 |
| --- | --- | --- |
| 首单 | 首页绕圈、交单续摊、漏料展开补上、四单后收摊选招牌或继续第五单 | 首单后会不会主动划下一圈，是否愿意再试双料连撒 |
| 早市快手 | 90 秒固定菜单、下一单预告、同单用时差和分菜单纪录 | 连玩两局后是否会主动改变手法 |
| 节拍 | 动作音效、背景音乐、收摊回放与器乐 WAV | 手机外放和耳机听感、语音可用性 |
| 手作 | 补齐发亮的饼边、回划摊蛋、双料连撒、双蛋同摊、刷酱、回铲接饼、按压快烙、双脆横划和一笔出餐 | 连做十单的触屏手感，慢速折叠和装袋的视觉衔接 |
| 订单 | 双蛋、脆片数量与忌口，缺料与多放，火候评价和连单奖励 | 小屏英文长单和多锅高峰的可读性 |
| 经营 | 五段街坊订单、三位熟客的记忆与指定单、三星收摊、试算净利与目标，开店、装饰和厨具升级 | 两种招牌在连续营业时的节奏与价值 |
| 画面 | 黏土街坊、胡同、搪瓷碗、受力弯折的饼皮、延后加载的成品图 | 小屏提示、低性能手机帧率、减少动态效果 |
| 设备 | 保温台、摊糊机、翻面铲、最多三锅、定量刷、厚底锅、补货车和苍蝇拍 | 满客多锅时的帧率、音画反馈和开关手感 |
| 进度 | 本机档案、备份恢复、冲突提示、已交订单与招牌选择 | 持续跨版本验证旧档兼容性 |

The current build covers a playable opening, Morning Rush, a gesture-based soundtrack, five neighborhood goals, optional equipment, one local save and free play. Mouse and emulated touch runs are recorded in the [development log](../DEVLOG.md). Physical-device playtesting remains open.

## 候选方向 · Under review

[68 项表格](BACKLOG.md)保留编号、改动范围和验收方式。截至 v0.24.0 有 25 项已实现，43 项待评审。

- 对照十单试玩记录调整提示、刷酱反馈、折饼与多锅操作。
- 评估本机导出、三份独立存档、跨版本恢复与弱网加载。
- 用逐笔账本核对成本与利润，观察三位熟客和目标能否吸引玩家回访，再评估采购、其他街坊、事件和分店。
- 继续核对素材来源、真实设备性能与平台测试环境。

The remaining proposals have no committed release date. The [original design](MASTER_PLAN.zh-CN.md) and [historical audit](REQUIREMENTS_STATUS.md) preserve the earlier scope. [Release checks](QUALITY_GATES.md) track what still needs testing.
