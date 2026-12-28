"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { AiComposer } from "@/registry/blocks/ai-composer-01/ai-composer";

export function ComposerDemo() {
  const [lastSubmission, setLastSubmission] = React.useState<{
    prompt: string;
    modelId: string;
  } | null>(null);
  const [streaming, setStreaming] = React.useState(false);

  function handleSubmit(payload: { prompt: string; modelId: string }) {
    setLastSubmission(payload);
    setStreaming(true);
    window.setTimeout(() => {
      setStreaming(false);
    }, 1200);
  }

  return (
    <div className="space-y-3">
      <AiComposer
        isStreaming={streaming}
        onSubmitPrompt={handleSubmit}
        onStopStreaming={() => setStreaming(false)}
      />
      {lastSubmission && (
        <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3.5 py-2 text-xs text-muted-foreground">
          <span className="truncate">
            Sent with <strong className="text-foreground">{lastSubmission.modelId}</strong>:{" "}
            {lastSubmission.prompt}
          </span>
          <span>{streaming ? "Streaming..." : "Done"}</span>
        </div>
      )}
    </div>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = React.useState(false);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
    >
      {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
      <span>{dark ? "Light" : "Dark"}</span>
    </button>
  );
}
