# BreatheUI (MIT Open Source)

基于 `shadcn` CLI v4 开源 Registry 规范构建的呼吸感 React 19 + Tailwind CSS v4 + `@base-ui/react` 基础原语与**复杂 AI 功能组件库**。

## 零成本双通道开源分发

1. **GitHub 仓库直装（无需部署网站即可用）**
   仓库根目录内置 `registry.json`（通过 `include` 聚合 `packages/registry` 各子清单），推送到公开 GitHub 仓库后，任何人都能直接拉取：
   ```bash
   npx shadcn@latest add <your-github-username>/breatheui/ai-composer-01
   ```
2. **静态 CDN 命名空间（零后端成本）**
   `shadcn build` 将所有组件编译为纯静态 JSON 输出至 `apps/www/public/r/`，可直接免费托管在 Vercel Hobby、Cloudflare Pages 或 GitHub Pages 上：
   ```json
   {
     "registries": {
       "@breatheui": "https://<your-domain>/r/{name}.json"
     }
   }
   ```
   随后一键安装：
   ```bash
   npx shadcn@latest add @breatheui/ai-composer-01
   ```

## 目录与四层组件架构

- `registry.json`：仓库根清单（供 `shadcn` GitHub Registry 直装解析）。
- `packages/registry`：
  - `src/themes/`：OKLCH 语义色彩与动效令牌（`registry:theme`）
  - `src/ui/`：呼吸感通用基础功能原语（`registry:ui`）
  - `src/hooks/`：流式滚动、高度自适应与音频采样等底层交互钩子（`registry:hook`）
  - `src/ai/`：**协议无关（Protocol-Agnostic）的复杂 AI 核心组件与统一类型契约**（`@breatheui/ai-types`）
  - `src/blocks/`：开箱即用的整页/双栏 AI 场景工作台（`registry:block`）
- `apps/www`：实时组件预览画廊、静态 `/r/*.json` CDN 托管与 `/llms.txt` AI Agent 索引。

## 本地开发命令

```bash
# 校验根清单与包内所有子清单
pnpm registry:validate

# 编译纯静态 Registry JSON 至 apps/www/public/r/
pnpm registry:build

# 全量 TypeScript 类型检查
pnpm typecheck

# 启动本地实时画廊与静态 Registry (http://localhost:3000)
pnpm dev
```

## License

[MIT](./LICENSE)
