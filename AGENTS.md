# AGENTS.md — Komari Theme Lumina Stable 工作规则

本仓库是 `stqfdyr/komari-theme-Lumina` 的稳定维护分支，适配 Komari Stable 主题市场与插件生态；默认保持上游视觉与业务行为稳定。

## 按需查阅

- 上游基线与差异：`UPSTREAM.md`、`komari-theme.json`、`README.md`。
- 打包与工作流：`scripts/package-zip.mjs`、`.github/workflows/`。

## 核心红线

- **元数据与署名**：保持 `short = Lumina`、`url = https://github.com/xinian5216/komari-theme-lumina-stable` 与原作者署名 `shark & codex`；上游未带 `LICENSE` 文件，禁止自行伪造 `LICENSE`。
- **认证与插件兼容**：跳转后台登录（如 `NodeGrid.tsx` / `FloatingControls.tsx`）必须使用原生 `<a href="/admin">`，确保服务端内核正常注入 `komari-passkey-stable`。
- **包布局与不可变**：默认产出 `dist-release.zip`，根目录包含 `komari-theme.json`、`preview.png` 与 `dist/index.html`；禁止覆盖已发布的 tag 或 Release 资产。

## 分级验证

- **纯文档改动**：运行 `git diff --check`。
- **源码 / 构建 / 打包改动**：运行 `npm run lint`、`npm run build`、`npm run package`，并检查 `dist-release.zip` 目录布局。
- **全历史密钥扫描**：由 GitHub Actions `secret-scan.yml`（`secret-gate`）执行。

## 合并与发布

- 所有版本 tag 严格匹配 `v<komari-theme.json version>`（`-stable.N` 格式）；发布或升级目录版本后同步更新 `xinian5216/komari-stable/theme-market/v1.json`。
