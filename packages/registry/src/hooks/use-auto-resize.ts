"use client";

import * as React from "react";

export function useAutoResizeTextarea(
  value: string,
  maxHeight = 220
): React.RefObject<HTMLTextAreaElement | null> {
  const ref = React.useRef<HTMLTextAreaElement | null>(null);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    const nextHeight = Math.min(el.scrollHeight, maxHeight);
    el.style.height = `${nextHeight}px`;
  }, [value, maxHeight]);

  return ref;
}
