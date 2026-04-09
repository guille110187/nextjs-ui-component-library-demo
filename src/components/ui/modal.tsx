"use client";

import type { ReactNode } from "react";

type ModalProps = {
  children: ReactNode;
  description?: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
};

export function Modal({ children, description, isOpen, onClose, title }: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      aria-labelledby="modal-title"
      aria-describedby={description ? "modal-description" : undefined}
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 px-4 py-8 backdrop-blur-xl"
      role="dialog"
    >
      <button
        aria-label="Close modal"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />
      <div className="relative z-10 w-full max-w-lg rounded-[1.75rem] border border-border-soft bg-surface-lowest p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h3 className="font-headline text-2xl font-bold tracking-tight text-foreground" id="modal-title">
              {title}
            </h3>
            {description ? (
              <p
                className="max-w-md text-sm leading-6 text-foreground-muted"
                id="modal-description"
              >
                {description}
              </p>
            ) : null}
          </div>
          <button
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-soft bg-surface-low text-foreground-muted transition-colors hover:bg-surface-high hover:text-accent"
            onClick={onClose}
            type="button"
          >
            x
          </button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
