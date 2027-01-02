# 煎饼摊传奇 · v0.27.0

[在线版](https://fchen6343.github.io/jianbing-legend/?v=0.27.0) · [主分支源码 ZIP](https://github.com/fchen6343/jianbing-legend/archive/refs/heads/main.zip) · [验收](DEVLOG.md) · [待办](docs/BACKLOG.md)

离线试玩直接打开 `play.html`。在新电脑解压源码后，打开含 `package.json` 的目录，用 Node.js 22 或 24、npm 和 Python 3 运行以下命令。

```sh
npm ci
npm test
npm run dev
```

[本机预览](http://localhost:5173/)。ZIP 没有 Git 历史，存档在原浏览器，换机不会随源码迁移。已有工作副本时保留本地未提交修改。

| 入口 | 内容 |
| --- | --- |
| `src/main.hot.ts` · `src/systems/game.hot.ts` | 手势、帧循环、烹饪、结算 |
| `src/render/scene.hot.ts` · `flex.hot.ts` · `plating.hot.ts` | 翻折、装袋、取料与摆放 |
| `src/systems/route.ts` · `src/render/line-six.ts` · `postcard.ts` | 六路抓拍、剧情分支、合影 |
| `src/ui/` · `src/render/closing-stage.ts` · `journal.ts` | 选项、收摊成绩单、账本与车票簿 |
| [存档](docs/SAVE_FORMAT.md) · [验证命令](CONTRIBUTING.md) | v1 兼容与浏览器复测 |

下一步是真机试玩。观察新玩家交出第一张后会不会自己开始第二张。看收摊后能否发现相册、选定抓拍并看懂第二天的奖励。真机复测横屏暂停、慢拖回铲和快划折袋。配音与原生移植暂缓。
