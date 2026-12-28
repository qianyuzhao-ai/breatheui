"use client";

import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { ArrowUp, Paperclip, Sparkles, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize";

export interface AiComposerModel {
  id: string;
  label: string;
}

export interface AiComposerProps extends Omit<React.ComponentProps<"div">, "onSubmit"> {
  models?: AiComposerModel[];
  defaultModelId?: string;
  placeholder?: string;
  isStreaming?: boolean;
  onSubmitPrompt?: (payload: { prompt: string; modelId: string }) => void;
  onStopStreaming?: () => void;
}

const DEFAULT_MODELS: AiComposerModel[] = [
  { id: "pro-thinking", label: "Pro · Deep" },
  { id: "flash-fast", label: "Flash · Instant" },
];

export function AiComposer({
  className,
  models = DEFAULT_MODELS,
  defaultModelId,
  placeholder = "Ask anything, drop files, or describe a UI flow...",
  isStreaming = false,
  onSubmitPrompt,
  onStopStreaming,
  ...props
}: AiComposerProps) {
  const [prompt, setPrompt] = React.useState("");
  const [modelId, setModelId] = React.useState(
    defaultModelId ?? models[0]?.id ?? "pro-thinking"
  );
  const textareaRef = useAutoResizeTextarea(prompt, 220);

  const canSend = prompt.trim().length > 0 && !isStreaming;

  function handleSend() {
    if (!canSend) return;
    onSubmitPrompt?.({ prompt: prompt.trim(), modelId });
    setPrompt("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div
      data-slot="ai-composer"
      className={cn(
        "group relative rounded-2xl border border-border/85 bg-card p-3.5 text-card-foreground transition-all duration-300",
        "shadow-[0_2px_8px_rgba(0,0,0,0.03),0_16px_36px_-12px_rgba(0,0,0,0.06)]",
        "focus-within:border-ring/60 focus-within:ring-4 focus-within:ring-ring/10",
        className
      )}
      {...props}
    >
      <textarea
        ref={textareaRef}
        rows={2}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label="Prompt input"
        className="w-full resize-none bg-transparent px-1.5 py-1 text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
      />

      <div
        data-slot="ai-composer-toolbar"
        className="mt-3 flex items-center justify-between gap-2 border-t border-border/50 pt-2.5"
      >
        <div className="flex items-center gap-1.5">
          <ButtonPrimitive
            type="button"
            aria-label="Attach context"
            className="inline-flex size-8 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Paperclip className="size-4" />
          </ButtonPrimitive>

          <div className="inline-flex items-center gap-1.5 rounded-xl bg-muted/70 px-2.5 py-1 text-xs text-secondary-foreground">
            <Sparkles className="size-3.5 text-primary" />
            <select
              aria-label="Select AI model"
              value={modelId}
              onChange={(e) => setModelId(e.target.value)}
              className="cursor-pointer bg-transparent pr-1 font-medium focus:outline-none"
            >
              {models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden text-[11px] tracking-wide text-muted-foreground/70 sm:inline">
            ⌘↵ Send
          </span>

          {isStreaming ? (
            <ButtonPrimitive
              type="button"
              onClick={onStopStreaming}
              aria-label="Stop generation"
              className="inline-flex size-8 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-transform active:scale-95"
            >
              <Square className="size-3.5 fill-current" />
            </ButtonPrimitive>
          ) : (
            <ButtonPrimitive
              type="button"
              disabled={!canSend}
              onClick={handleSend}
              aria-label="Send prompt"
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-xl transition-all duration-200",
                canSend
                  ? "bg-primary text-primary-foreground shadow-sm hover:opacity-90 active:scale-95"
                  : "cursor-not-allowed bg-muted text-muted-foreground/50"
              )}
            >
              <ArrowUp className="size-4" />
            </ButtonPrimitive>
          )}
        </div>
      </div>
    </div>
  );
}
