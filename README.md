<div align="center">

# 煎饼摊传奇 · Jianbing Legend

**从第一张薄脆，到街坊都记得的招牌饼。**

Run a Chinese breakfast stall. Crack the eggs, brush the sauce and fold every jianbing by hand.

[**立即开摊 · Play now**](https://fchen6343.github.io/jianbing-legend/)　·　[**玩家指南 · Wiki**](https://github.com/fchen6343/jianbing-legend/wiki)　·　[**68 项优化 · Review**](https://fchen6343.github.io/jianbing-legend/review.html)

[![从铺料、折饼到装袋的三步插画 · Fill, fold and bag a jianbing](docs/cooking-preview.webp)](https://fchen6343.github.io/jianbing-legend/)

[**v0.20.0**](CHANGELOG.md)　 · 　TypeScript + Canvas　 · 　简体中文 / English　 · 　Touch & mouse

</div>

## 今天卖什么？ · Your first shift

先按住面糊绕圈摊开，敲开鸡蛋，手指拉开蛋壳再划回蛋黄。翻面刷酱后看一眼小票，补齐再从饼底向上拖一次。装袋，点橙色名牌的客人交餐。想慢慢练，可以从首页进入不限时的「新手练习」。

Start with an untimed practice order or open the stall straight away. Pull the shell apart and sweep back over the yolk in one motion. Flip, brush and check the ticket. Drag up from the bottom edge, bag the pancake and tap the guest with the orange nameplate.

| 玩法 | What to try |
| --- | --- |
| [街坊五日](https://github.com/fchen6343/jianbing-legend/wiki/Five-days) | Remember Mr Li’s order, handle the morning rush and choose between double egg and double crisp. Your choice returns in the group order. |
| [手作与火候](https://github.com/fchen6343/jianbing-legend/wiki/Cooking) | Watch the batter brown. Use short brush strokes and look for the salt warning before adding more sauce. |
| [设备与装饰](https://github.com/fchen6343/jianbing-legend/wiki/Equipment) | Tap the equipment on the counter. Try the spreader, add a griddle or turn on the flipper. You still choose fillings, fold and serve. |

进度保存在当前浏览器。完成的街坊订单会保留，刷新会丢失锅里正在做的饼。横竖屏都能玩，首页和暂停菜单可切换语言与声音。

Progress stays in one browser profile. Completed neighborhood tickets persist. The current pancake does not survive a reload. For offline play, [download the standalone HTML](https://github.com/fchen6343/jianbing-legend/raw/refs/heads/main/play.html) and open it locally.

## 本地运行 · Development

Use Node.js 22, npm and Python 3. The game has no runtime framework.

```sh
npm ci
npm test
npm run dev
```

Open [localhost:5173](http://localhost:5173/). Tests compile the TypeScript and rebuild the local, offline and Pages editions. After editing, run `npm run build` and refresh the browser.

| 入口 · Link | 内容 · Contents |
| --- | --- |
| [版本记录](CHANGELOG.md) · [开发日志](DEVLOG.md) | Player-facing changes and release evidence |
| [68 项表格](docs/BACKLOG.md) · [路线图](docs/ROADMAP.md) | Six implemented improvements and 62 proposals under review |
| [操作与架构](docs/PROJECT_GUIDE.md) · [存档](docs/SAVE_FORMAT.md) | Controls, source layout and compatibility |
| [参与测试](CONTRIBUTING.md) · [验收标准](docs/QUALITY_GATES.md) | How to report issues and reproduce browser checks |
| [GamePix 测试包](docs/GAMEPIX.md) | Separate portal build and mock checks. The public game runs without an ad SDK. |

[反馈问题 · Report a bug](https://github.com/fchen6343/jianbing-legend/issues/new?template=bug_report.yml) · [查看代码 · Source](src) · [历史版本设计笔记 · Earlier design notes](docs/HISTORY.md)
