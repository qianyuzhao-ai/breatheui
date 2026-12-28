import { Sparkles, Terminal } from "lucide-react";
import { BreathingSurface } from "@/registry/ui/breathing-surface";
import { readRegistryCatalog } from "@/lib/registry-catalog";
import { ComposerDemo, ThemeToggle } from "@/components/composer-demo";

export default async function HomePage() {
  const catalog = await readRegistryCatalog();
  const items = catalog?.items ?? [];

  const sampleComponentsJson = JSON.stringify(
    {
      registries: {
        "@breatheui": "http://localhost:3000/r/{name}.json",
      },
    },
    null,
    2
  );

  return (
    <main className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <header className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            <span>MIT Open Source · shadcn Registry · Tailwind v4 + Base UI</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            BreatheUI
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            开源呼吸感 React 19 + Tailwind CSS v4 + Base UI 组件与 AI 交互区块库。支持
            <strong className="font-medium text-foreground"> 静态 CDN 命名空间</strong> 与
            <strong className="font-medium text-foreground"> GitHub 仓库直装</strong> 双通道分发。
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section className="mb-14 grid gap-6 lg:grid-cols-12">
        <BreathingSurface
          elevation="floating"
          padding="spacious"
          className="space-y-5 lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Live Block Preview
              </span>
              <h2 className="mt-0.5 text-lg font-medium">
                @breatheui/ai-composer-01
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
              <Sparkles className="size-3" />
              MIT
            </span>
          </div>
          <ComposerDemo />
        </BreathingSurface>

        <BreathingSurface
          elevation="soft"
          padding="relaxed"
          className="flex flex-col justify-between space-y-4 lg:col-span-5"
        >
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Zero-Auth Quick Start
            </span>
            <h2 className="text-lg font-medium">两种免配置/一行安装方式</h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              推送到公开 GitHub 后无需域名即可直装，或在 <code className="text-foreground">components.json</code> 绑定静态源：
            </p>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-border/70 bg-muted/60 p-3.5 text-xs leading-relaxed text-foreground">
            <code>{sampleComponentsJson}</code>
          </pre>
          <div className="rounded-xl border border-border/60 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 font-mono text-foreground">
              <Terminal className="size-3.5 shrink-0 text-primary" />
              <span className="truncate">npx shadcn@latest add @breatheui/ai-composer-01</span>
            </div>
          </div>
        </BreathingSurface>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">
            开源组件清单 ({items.length})
          </h2>
          <a
            href="/llms.txt"
            className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            查看 /llms.txt (Agent 索引)
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <BreathingSurface
              key={item.name}
              padding="compact"
              interactive
              className="flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <code className="text-sm font-medium text-foreground">
                    @breatheui/{item.name}
                  </code>
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                    {item.type.replace("registry:", "")}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border/50 pt-2.5 text-[11px] text-muted-foreground">
                <span>MIT</span>
                <code>npx shadcn@latest add @breatheui/{item.name}</code>
              </div>
            </BreathingSurface>
          ))}
        </div>
      </section>
    </main>
  );
}
