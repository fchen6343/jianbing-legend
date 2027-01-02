# 参与测试与开发 · Contributing

## 反馈一次操作 · Report a problem

[提交问题 / Open a bug report](https://github.com/fchen6343/jianbing-legend/issues/new?template=bug_report.yml)

请注明浏览器、设备、横竖屏、语言、普通或天津模式，以及触发问题的最短步骤。若和某台厨具有关，请说明当时是否开启。截图可以只截游戏区域，记得隐藏账号和通知。

A short reproduction beats a long session recording. Include the version, platform, recipe, enabled equipment, exact gesture and expected result. Crop account details and notifications from screenshots. Keep your save private.

## 本地验证 · Local checks

`npm run lint` 快速检查热路径、屏幕边界和打包清单，`npm run typecheck` 仅检查类型。`npm test` 包含 lint、构建和回归测试。

Use Node.js 22, npm and Python 3 from the repository root.

```sh
npm ci
npm test
npm run dev
```

`npm test` rebuilds the game before running Node tests. `npm run dev` serves the compiled game at [localhost:5173](http://localhost:5173/). Run `npm run build` again after an edit.

### 浏览器回归 · Browser suite

For the optional Chrome checks, install Chrome and run the following from the repository root. The server must serve the repository so the suite can test both the bundled and modular builds.

```sh
npm install --no-save --package-lock=false playwright-core@1.55.0
python3 -m http.server 8123 --bind 127.0.0.1
```

Run `node tools/check-dialogs.cjs` to exercise the first visit, returning players, pause, settings, recipe choices, goals and rush retry in Chinese and English at five sizes. Prefix it with `GAMEPLAY_BROWSER=webkit` for the WebKit build installed for Playwright.

In a second terminal, run `node tools/check-service.cjs`. The suite uses isolated browser profiles. The portal test builds a ZIP and uses a mock SDK.

Run `node tools/check-flip.cjs` after building to exercise manual taps, held gestures, catches and automatic flips. Chrome simulates 6× CPU slowdown, logs rendering time and animation frame gaps in milliseconds and checks the actual outcome. Keep other browser tests idle when comparing timings. These results do not measure iPhone performance.

Run `node tools/check-loading.cjs` for the optional cold-start comparison. It starts a temporary loopback server, throttles Chrome to 5 Mb/s with 70 ms latency, and writes five samples per variant to `output/load-audit.json`. The comparison adds the plate bytes to the first download and measures the time until the loading overlay disappears. It also checks that a missing plate cannot block settlement. Do not treat local timings as phone benchmarks.

Run `node tools/check-gameplay.cjs all` for a complete offline round with real browser input and isolated storage. The suite checks the playable title, recipe and completion feedback, time limits, early exits, English and Chinese menus, music, and WAV export. Screenshots go to `output/playwright/`. Select `basics`, `first`, `wide`, `phone`, `opening` or `tianjin` for a shorter check. The complete round takes several minutes.

| 单项检查 | What to run and inspect |
| --- | --- |
| 六路抓拍 | `node tools/check-route.cjs` covers all six bookings, proof of payment, tray settings and five screen sizes. |
| 新档六天 | `node tools/check-six-days.cjs` serves 27 orders per layout, saves the group portrait and books a retake. Pass `phone` or `wide` to narrow it. |
| 夹子 | `node tools/check-tongs.cjs` checks tray hits, rescue and the automatic swatter with a controlled clock. |
| 首张与三锅 | `node tools/check-gameplay.cjs basics` checks the trail switch and a legacy v1 profile in an isolated browser, enters three real orders, changes pans, exercises English and Chinese label lengths, and checks a zero-star ledger and a saved goal after reload. |
| 账本与熟客 | `node tools/check-gameplay.cjs opening` uses two real deliveries to verify three earned stars, the transaction list, a single stamp, saving and dismissing a goal, and an optional equipment purchase. |
| 首单到收摊 | `node tools/check-gameplay.cjs second` plays five orders on both layouts. Check the missed crisp, both herb directions, a missed drop, double egg, wallet and the separate daily technique totals of ¥1 and ¥2. |
| 三日连做 | `node tools/check-gameplay.cjs after` plays nine orders per layout over three days. Expect ¥160 with double crisp and ¥158 with double egg. Check the catch, press, direct handoff, next-shift chain goal and paused progress, Mr Li’s missing crisp and the chosen special. |
| 互换招牌 | `node tools/check-gameplay.cjs swap` tries the other signature on each layout. |
| 补齐饼边 | `node tools/check-gameplay.cjs guide` checks the last open sector, reduced motion and the saved guide setting. |
| 刷新接单 | `node tools/check-gameplay.cjs resume` finishes order two after a reload on the 320 × 568 English Tianjin menu. The first sale survives and the chain continues through the reload. |

Report device play separately. With a fresh browser profile, let the player try the first two tickets without instructions. Record which action they tried after the first sale and whether they chose to continue before giving a hint.

## 提交前 · Before a change

- 将规则放在 `src/systems`，把绘制放在 `src/render`。横竖屏共用订单、手势和存档规则。
- Keep touch and mouse paths working. Check both languages and include a regression for any changed rule.
- Rebuild `dist`, `play.html` and the current Pages bundle. Keep earlier fingerprinted assets available for cached entry pages. Exclude local logs and test output.
- For save changes, load an old profile and verify wallet, purchases and order progress after reload. Document migrations in the [save guide](docs/SAVE_FORMAT.md).
- Link an applicable [review ID](docs/BACKLOG.md). Record automated results and hands-on observations separately in the [development log](DEVLOG.md). Mark untested devices explicitly.

### WebKit and mobile acceptance

With the matching Playwright WebKit browser installed, run the commands from the table with `GAMEPLAY_BROWSER=webkit`. WebKit uses mouse paths for drags and touch taps in portrait. Chrome uses CDP for portrait touch drags. Both use isolated contexts. Record device, OS, browser and hands-on feedback separately in DEVLOG when available.

The Pages build uses the pinned Terser dev dependency on the public runtime. It hashes the final bytes. Checked-in modules, the offline export and player save formats remain readable. No runtime CDN or new service is required.
