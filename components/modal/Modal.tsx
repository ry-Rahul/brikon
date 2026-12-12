"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export type ModalProps = {
  /** Whether the modal is shown. */
  open: boolean;
  /** Called when the user asks to close (Esc, backdrop click, close button). */
  onClose: () => void;
  children: React.ReactNode;
  /** Accessible name: pass `labelledBy` (id of a heading inside) or a plain `label`. */
  labelledBy?: string;
  label?: string;
  /** Max width of the panel, as a Tailwind class. Default: max-w-[540px]. */
  size?: string;
  /** Extra classes for the white panel. */
  className?: string;
  /** Close when clicking the dark backdrop. Default: true. */
  closeOnBackdrop?: boolean;
  /** Show the built-in ✕ in the top-right corner. Turn off to place your own (use <ModalClose />). Default: true. */
  showClose?: boolean;
};

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/**
 * Reusable modal. Wrap any content:
 *
 *   <Modal open={open} onClose={() => setOpen(false)} label="Newsletter">
 *     ...content...
 *   </Modal>
 *
 * Handles: rendering on top of the page (portal), dark backdrop, Esc to close,
 * keeping keyboard focus inside, returning focus afterwards, and locking page scroll.
 */
export default function Modal({
  open,
  onClose,
  children,
  labelledBy,
  label,
  size = "max-w-[540px]",
  className = "",
  closeOnBackdrop = true,
  showClose = true,
}: ModalProps) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus the first field (or the panel itself)
    const first = panel.current?.querySelector<HTMLElement>("input,select,textarea") ?? panel.current;
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
      if (e.key !== "Tab" || !panel.current) return;
      // Keep Tab / Shift+Tab inside the modal
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) return;
      const a = items[0], z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = scroll;
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 grid place-items-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[rgb(15_20_28/.55)] animate-fade-in"
        onClick={closeOnBackdrop ? onClose : undefined}
      />
      {/* Panel */}
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : label}
        tabIndex={-1}
        className={`relative w-full ${size} max-h-[calc(100dvh-24px)] overflow-y-auto overscroll-contain bg-white text-ink rounded-lg shadow-[0_30px_80px_rgb(0_0_0/.3)] outline-none animate-modal-in ${className}`}
      >
        {showClose && <ModalClose onClick={onClose} className="absolute right-3 top-3 z-10" />}
        {children}
      </div>
    </div>,
    document.body
  );
}

/** The ✕ button, for modals that place it themselves (e.g. beside a title). */
export function ModalClose({ onClick, className = "" }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClick}
      className={`grid place-items-center size-10 rounded-full text-ink cursor-pointer transition hover:bg-black/5 ${className}`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}
