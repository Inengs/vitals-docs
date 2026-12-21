"use client";

import { useEffect, useRef, useState } from "react";

const issues = "https://github.com/Inengs/vitals/issues";

export default function FeedbackWidget() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function closePanel() {
    setOpen(false);
    trigger.current?.focus();
  }

  return <div ref={root} className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
    {open && <section aria-label="Feedback options" className="mb-3 w-[min(21rem,calc(100vw-2rem))] rounded-xl border border-border-strong bg-surface p-5 text-text-secondary shadow-theme">
      <div className="flex items-start justify-between gap-3"><div><h2 className="text-lg font-semibold text-text-primary">Help improve Vitals</h2><p className="mt-1 text-sm leading-6">Found a bug? Have a suggestion? I&apos;d love to hear from you.</p></div><button ref={close} type="button" onClick={closePanel} aria-label="Close feedback panel" className="rounded-md px-2 py-1 text-lg leading-5 text-text-muted hover:bg-surface-hover hover:text-text-primary">×</button></div>
      <ul className="mt-4 space-y-2 text-sm">
        <li><a href={issues} target="_blank" rel="noopener noreferrer" className="block rounded-md border border-border px-3 py-2 font-medium text-text-primary hover:bg-surface-hover">Report a bug <span aria-hidden="true">↗</span></a></li>
        <li><a href={issues} target="_blank" rel="noopener noreferrer" className="block rounded-md border border-border px-3 py-2 font-medium text-text-primary hover:bg-surface-hover">Suggest a feature <span aria-hidden="true">↗</span></a></li>
        <li><a href="https://github.com/Inengs/vitals/discussions/17" target="_blank" rel="noopener noreferrer" className="block rounded-md border border-border px-3 py-2 font-medium text-text-primary hover:bg-surface-hover">Share general feedback <span aria-hidden="true">↗</span></a></li>
      </ul>
    </section>}
    <button ref={trigger} type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((value) => !value)} className="flex items-center gap-2 rounded-full border border-border-strong bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-theme transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-2">
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.7"><path strokeLinecap="round" strokeLinejoin="round" d="M3.5 4.5h13v9h-7l-4.5 3v-3h-1.5z"/><path strokeLinecap="round" d="M6.5 8h7m-7 3h4"/></svg>Feedback
    </button>
  </div>;
}
