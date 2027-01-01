# 美术方向与生成记录 / Art direction and generation record

## v0.24.0 · 锅边的动作 / Motion at the griddle

饼皮沿弧长弯折。上拖左下或右下时对应的饼边先包住馅，厚料撑开折痕。饼皮合上时两角稍慢，撤回补料时展开。配料先落地再停稳，撒开的位置与实际下锅的份数一致。铲子托起卷饼，纸袋张开，饼落入后袋底压缩再回弹。

手指交餐时沿松开的位置递给客人，点按交餐从锅台递出。切锅、开始下一张或开启减少动态效果会让这段动作让位。街坊簿复用顾客的黏土头像，夜间用盖章、纸票和暖灯色区分经营反馈。

The grabbed edge leads the tuck. The filled pancake bends over the spatula and settles inside a paper bag. A tap sends the bag from the counter, while a drag continues from the point of release. The next order can begin immediately. Reuse the clay portraits and paper tickets in the journal.

## v0.23.0 · 黏土早市 / A miniature clay breakfast stall

[查看实玩画面](clay-stall.webp) · [试玩方法](MECHANICS_PLAYTEST.md)

这版采用玩家选定的手捏黏土方向。胡同的砖缝、屋檐和自行车在远处，柜台放着搪瓷碗，近处是手里的铲和热饼。顾客看锅时能看到脸和手，忌口与收款信息由界面单独绘制。下列新图使用内置图像生成工具创作，并针对游戏显示尺寸整理为 WebP。

| 文件 | 像素 | 作用 |
| --- | --- | --- |
| `assets/clay-alley.webp` | 1088 × 612 | 胡同背景和远景光影 |
| `assets/clay-neighbors.webp` | 768 × 960 | 顾客和摊主的表情与姿势 |
| `assets/clay-kitchen.webp` | 752 × 752 | 摊位器皿、食材和工具 |
| `assets/counter-stock.webp` | 1240 × 390 | 备料盘和食材 |
| `assets/clay-plate.webp` | 960 × 640 | 收摊时的切面摆盘，延后载入 |

饼皮的形状由 `src/render/flex.hot.ts` 计算，铲子的位置决定抬起哪一边和饼边垂在哪里。蛋、酱和馅料取自玩家在锅里的实际操作。拍摄新截图时留意铲背、卷边、酱色分界和顾客视线。竖屏还要检查名牌是否挡脸、收摊后是否看得到开摊按钮。

Canvas draws the clay artwork in layers. The hot pancake bends around the spatula and folds over the player's own toppings. The cutaway plate is reserved for the end of service. Preserve readable faces, order details and touch targets in both orientations.
