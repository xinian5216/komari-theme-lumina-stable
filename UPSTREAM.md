# Upstream Tracking

- **上游仓库**：`https://github.com/stqfdyr/komari-theme-Lumina`
- **原作者署名**：`shark & codex`（`stqfdyr`）
- **当前基线**：`v1.1.6`（commit `672fae32aa3a128f8824c1291aae4bd7cabab8eb`，对应本地参考分支 `upstream-baseline`）
- **许可说明**：上游公开仓库未包含 `LICENSE` 文件，本维护分支亦不擅自伪造或补写许可证，仅保留原作者署名与上游致谢链接。

## Komari Stable 适配差异

1. **元数据与主题设置直达（`komari-theme.json` / `package.json`）**
   - 将版本号统一为 `-stable.N` 格式（`1.1.6-stable.1`），保持 `short = "Lumina"` 与原作者署名。
   - 将 `url` 指向 `https://github.com/xinian5216/komari-theme-lumina-stable`，确保后台更新检测追踪自维护仓库。
   - 补充 `configuration`（`type: "redirect"`, `data: "/?view=theme-manage"`），在后台侧边栏提供直达 Lumina 设置页的入口。
2. **私有站点登录引导（`src/components/node/NodeGrid.tsx`）**
   - 当 `config?.private_site && !me?.logged_in` 且无可见节点时，显示「当前为私有站点」引导与原生 `<a href="/admin">` 跳转，继续复用 Server 内嵌 `/admin` 登录页及 `komari-passkey-stable` 注入。
3. **后台接口路径去重定向（`src/services/api.ts`）**
   - `getAdminPingTasks()` 使用 `/api/admin/ping/`，匹配 Gin 路由表，避免不必要的 301 重定向。
4. **发布打包与工作流（`scripts/package-zip.mjs`, `.github/workflows/*`）**
   - 默认产出 `dist-release.zip`，与 Komari 主题下载及主题市场目录校验保持一致。
   - 使用 SHA-pinned GitHub Actions 执行构建打包、`gitleaks` 全历史扫描与不可变 tag 发布。
