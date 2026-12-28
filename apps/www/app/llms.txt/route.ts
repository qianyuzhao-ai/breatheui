import { NextRequest, NextResponse } from "next/server";
import { readRegistryCatalog } from "@/lib/registry-catalog";

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;
  const catalog = await readRegistryCatalog();
  const items = catalog?.items ?? [];

  const lines: string[] = [
    "# BreatheUI (Open Source · MIT)",
    "",
    "> Airy, editorial React 19 + Tailwind CSS v4 + Base UI components and AI/SaaS blocks distributed via a public shadcn registry.",
    "",
    "## Stack Compatibility",
    "- React 19, Tailwind CSS v4 (OKLCH CSS variables via `@theme inline`), `@base-ui/react`",
    "- Install via `npx shadcn@latest add @breatheui/<item>` or directly from GitHub (`npx shadcn@latest add <owner>/breatheui/<item>`)",
    "- Do NOT use in Vue, Svelte, or non-Tailwind projects.",
    "",
    "## Setup (`components.json`)",
    "```json",
    JSON.stringify(
      {
        registries: {
          "@breatheui": `${origin}/r/{name}.json`,
        },
      },
      null,
      2
    ),
    "```",
    "",
    "## Available Registry Items",
  ];

  for (const item of items) {
    const title = item.title ?? item.name;
    const desc = item.description ?? "";
    lines.push(`- \`@breatheui/${item.name}\` (${item.type}) — ${title}: ${desc}`);
  }

  return new NextResponse(lines.join("\n") + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
