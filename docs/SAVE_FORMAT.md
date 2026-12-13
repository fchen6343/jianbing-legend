# 当前存档格式 / Current save format

v0.19.0 仍是一个本机档案，**没有三槽、导出/导入或当前铁板恢复**。这些是后续 B 阶段内容，不能视为已完成。
v0.19.0 still has one local profile, **not three slots, import/export or in-progress griddle recovery**. Those remain stage B work.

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
| days / tutorial | 游戏日与教程完成标记 / Game day and tutorial completion |
| recordStreak | 正式营业最高连对 / Best clean service streak |
| panCount | 可用锅数 1–3 / Griddle count |
| rotorOwned / rotorOn | 自动刮板购买与启用 / Spreader purchase and switch |
| warmerOwned / warmerOn | 保温台购买与启用 / Warmer purchase and switch |
| flipperOwned / flipperOn | 自动翻面器购买与启用 / Flipper purchase and switch |
| kitchenOwned / kitchenEnabled | 定量刷、厚底锅、推车与苍蝇拍（`swatter`）的购买与启用 / Metered brush, heavy plate, cart and swatter purchases and switches |
| brushSetting | 1 薄、2 标准、3 浓 / Light, regular or rich |

旧版 v1 档案缺失的字段使用默认值。成功保存后，同一浏览器在 `jianbing-legend:progress:backup` 留一份副本。主档缺失或无法解析时尝试读取副本。下一次成功保存会修复主档。两份都无法读取、主档版本较新、另一窗口已修改主档时，停止写入并显示提示。清除网站数据会同时删除两份记录。

The swatter starts unowned on older profiles. Enabled IDs are restricted to owned tools. The previous flipper switch is retained. Missing v1 fields use defaults. A successful write also copies the latest transaction to the local backup. A missing or unreadable primary can recover from that copy. The next save repairs the primary. Bad data without a usable copy, a newer primary version or changes in another tab block writes and show a notice. Clearing site data removes both copies.

其他键 / Other keys: `jianbing-legend:language`, `jianbing-legend:muted`, `jianbing-legend:last-day`. 最近一天成绩不是完整经营档案。数据只存本浏览器，不跨设备同步。
The last-day record is not a full game save. Data stays in this browser without cross-device synchronization.
