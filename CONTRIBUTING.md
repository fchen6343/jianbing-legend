# 参与测试与开发 · Contributing

## 反馈一次操作 · Report a problem

[提交问题 / Open a bug report](https://github.com/fchen6343/jianbing-legend/issues/new?template=bug_report.yml)

请注明浏览器、设备、横竖屏、语言、普通或天津模式，以及触发问题的最短步骤。若和某台厨具有关，请说明当时是否开启。截图可以只截游戏区域，记得隐藏账号和通知。

A short reproduction beats a long session recording. Include the version, platform, recipe, enabled equipment, exact gesture and expected result. Crop account details and notifications from screenshots. Keep your save private.

## 本地验证 · Local checks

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

In a second terminal, run `node tools/check-service.cjs`. The suite uses isolated browser profiles. The portal test builds a ZIP and uses a mock SDK.

Run `node tools/check-gameplay.cjs all` for a complete offline round with real browser input and isolated storage. The suite checks the playable title, recipe and completion feedback, time limits, early exits, English and Chinese menus, music, and WAV export. Screenshots go to `output/playwright/`. Select `first`, `wide`, `phone`, `opening` or `tianjin` for a shorter check. The complete round takes several minutes.

## 提交前 · Before a change

- 将规则放在 `src/systems`，把绘制放在 `src/render`。横竖屏共用订单、手势和存档规则。
- Keep touch and mouse paths working. Check both languages and include a regression for any changed rule.
- Rebuild `dist`, `play.html` and the current Pages bundle. Keep earlier fingerprinted assets available for cached entry pages. Exclude local logs and test output.
- For save changes, load an old profile and verify wallet, purchases and order progress after reload. Document migrations in the [save guide](docs/SAVE_FORMAT.md).
- Link an applicable [review ID](docs/BACKLOG.md). Record automated results and hands-on observations separately in the [development log](DEVLOG.md). Mark untested devices explicitly.
