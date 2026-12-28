# 煎饼摊传奇 · 换机交接

**当前交接版 v0.25.0，日常开发从 [main](https://github.com/fchen6343/jianbing-legend/tree/main) 开始。** 项目是 TypeScript + Canvas 的网页游戏。仓库名是 `jianbing-legend`，本机文件夹名或旧压缩包名里的 `v21` 不代表当前版本。先看 `package.json` 和最近的提交。

[在线试玩](https://fchen6343.github.io/jianbing-legend/?v=0.25.0) · [下载主分支 ZIP](https://github.com/fchen6343/jianbing-legend/archive/refs/heads/main.zip) · [操作手册](docs/MECHANICS_PLAYTEST.md) · [本次验证](DEVLOG.md) · [待办](docs/BACKLOG.md)

## 新电脑从这里开始

只试玩可以直接打开仓库根目录的 `play.html`，无需安装开发工具。要接着改代码，推荐装 Git、Node.js 22 或 24、npm 和 Python 3。在新电脑的空目录运行下列命令。

```sh
git clone https://github.com/fchen6343/jianbing-legend.git
cd jianbing-legend
git status -sb
git log -1 --oneline
npm ci
npm test
npm run dev
```

在 Codex 里打开刚才的 `jianbing-legend` 文件夹，访问 [本机试玩](http://localhost:5173/)。按 Ctrl+C 停止预览。如果 Windows 上没有 `python3` 命令，可以改用 `py -3 -m http.server 5173 --bind 127.0.0.1 --directory dist`。若下载的是 ZIP，解压后在包含 `package.json` 的文件夹执行 `npm ci` 及其后面的命令。ZIP 没有 Git 历史。

已经有开发副本时，先用 `git status -sb` 检查未提交的文件。确认分支、远端和本地工作均已妥善保留后，再在干净的 `main` 执行 `git pull --ff-only`。不要用旧压缩包覆盖当前目录。

## 复制到新电脑的 Codex 对话

> 继续开发《煎饼摊传奇》。先读根目录 CODEX_HANDOFF.md、AGENTS.md、docs/QUALITY_GATES.md、docs/BACKLOG.md 和 DEVLOG.md 最新一节。检查 git status、当前版本和本地修改，保留尚未提交的成果。继续 HTML 版，优先 iPhone 触摸与电脑鼠标，维持中英双语、普通和天津模式、v1 存档兼容、零新增预算。先核对前三天自动收摊、回铲、夹子和补货的实机反馈。暂缓原生移植和配音，保持黏土早市画风。每次改动补回归、跑 npm test 和 npm run build，并核对浏览器实际画面。手机真机由玩家验收，未验收要如实记录。先根据我接下来的要求确定本轮范围。

## 本次留在仓库的进度

- 普通经营按名单自动收摊。新档前六个完整营业日是 2、3、4、5、6、7 位，之后每天 6 到 8 位。错单可重试，暂停可提前结束。早市快手仍限 90 秒，练习单独运行。
- 第一天单蛋薄脆、葱花香菜。第二天老李、双蛋、白饼回铲。第三天老李带同事点招牌。跨天保留贴纸和小费连对数，明日目标按本次营业算。
- 夹子会伸向料盘、夹取、撤退，拍中能追回。补货落盘与库存到账同步。翻面时铲背随手势移动，饼面分片按曲率合并。末单过场显示实收与次日客数。
- 保留首张虚线引导、分步摊糊打蛋刷酱、折饼装袋、三锅短票、熟客记忆、每日印章、设备开关、三星与净利试算。完整记录见 [版本记录](CHANGELOG.md) 和 [验收标准](docs/QUALITY_GATES.md)。

## 从哪里改

| 位置 | 职责 |
| --- | --- |
| `index.html`、`src/main.ts`、`src/ui.ts` | 页面、手势、提示、末单自动结算和存档时机 |
| `src/systems/game.ts`、`roster.ts`、`neighborhood.ts` | 烹饪、客位、跨日进度和故事订单 |
| `src/systems/progress.ts`、`regulars.ts`、`closing.ts` | v1 档案、熟客、账本和目标 |
| `src/render/scene.ts`、`portrait.ts`、`flex.ts`、`errands.ts` | 横竖屏、饼面变形、翻铲、夹子和补货 |
| `assets/`、`tests/`、`tools/` | 游戏图集、回归用例、构建与浏览器工具 |
| `dist/`、`docs/index.html`、`play.html` | 本地开发、GitHub Pages 和离线单页，由构建生成 |

`npm test` 会先重新构建。单独构建用 `npm run build`，独立平台测试包用 `npm run build:gamepix`。浏览器测试依赖和命令见 [CONTRIBUTING.md](CONTRIBUTING.md)。用 `node tools/check-gameplay.cjs after` 复现前三天九单，用 `node tools/check-flip.cjs` 对比翻面耗时。生成物勿手改。`codex/market-counter-art` 是既有构建验证分支，有独立工作流，日常开发用主分支。前一份可回退的代码是 [v0.24.0](https://github.com/fchen6343/jianbing-legend/commit/493e5c5a28441ce6fba7ddfe22b3b5364d70c6d4)。

## 还需要在真机确认

1. 在 iPhone 第一次玩时，能否自己学会第二张的连撒，是否看懂最后一位和自动结账。
2. 连续快速回铲、折饼、装袋时有无卡顿或吞手势。夹子拍回是否好点，补货会不会挡住料盘。
3. 三锅切换、英文窄屏和明日目标是否好读。自动测试不能判断好不好玩。

语音方案待重新选型，不发布旧试音。长线五十天、多槽和跨设备存档、原生版尚未完成。浏览器钱包、锅内半成品和本地对话不会随代码同步。此文件概括接手所需的决定。仓库不包含聊天记录、个人存档、私有试音、临时录像、缓存和 `node_modules`。
