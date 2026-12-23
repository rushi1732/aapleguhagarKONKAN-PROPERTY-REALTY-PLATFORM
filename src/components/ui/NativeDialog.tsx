"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
  dark?: boolean;
  lightDismiss?: boolean;
}

/** Accessible native <dialog> wrapper following Modern Web Guidance. */
export function NativeDialog({
  open,
  onClose,
  titleId,
  title,
  children,
  maxWidthClass = "max-w-lg",
  dark = false,
  lightDismiss = true,
}: NativeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light dismiss where closedby="any" is unsupported (e.g. Safari)
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!lightDismiss) return;
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!lightDismiss) return;
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    const needsFallback =
      typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype);
    if (needsFallback && lightDismiss) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (needsFallback && lightDismiss) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, [onClose, lightDismiss]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...({ closedby: lightDismiss ? "any" : "closerequest" } as Record<string, string>)}
      className={`m-auto w-[calc(100%-2rem)] ${maxWidthClass} p-0 shadow-2xl ${
        dark ? "bg-forest-deep text-ivory border border-rule-dark" : "bg-ivory text-charcoal border border-rule"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-6 py-4 ${
          dark ? "border-rule-dark" : "border-rule"
        }`}
      >
        <h2
          id={titleId}
          className={`font-display text-xl tracking-tight ${dark ? "text-ivory" : "text-forest"}`}
        >
          {title}
        </h2>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close dialog"
          className={`inline-flex h-9 w-9 items-center justify-center transition-colors ${
            dark
              ? "text-ivory/80 hover:bg-white/10 hover:text-ivory"
              : "text-charcoal/70 hover:bg-parchment hover:text-forest"
          }`}
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="p-6">{children}</div>
    </dialog>
  );
}
