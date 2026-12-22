"use client";

import { useEffect, useState } from "react";

/**
 * Short, true facts that take turns in the utility bar, one every few seconds with a soft fade. It pauses while the
 * pointer is over it, and stays on the first message for visitors who prefer reduced motion.
 */
export function TrustRotator({ messages, interval = 4000 }: { messages: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || messages.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % messages.length), interval);
    return () => window.clearInterval(id);
  }, [paused, messages.length, interval]);

  return (
    <p className="relative h-9 min-w-0 flex-1 overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {messages.map((m, i) => (
        <span
          key={m}
          aria-hidden={i !== index}
          className={`absolute inset-0 flex items-center justify-center truncate transition-[opacity,transform] duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none sm:justify-start ${
            i === index ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
          }`}
        >
          {m}
        </span>
      ))}
    </p>
  );
}
