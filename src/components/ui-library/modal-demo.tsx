"use client";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Modal } from "@/components/ui/modal";
import { useModalDemo } from "@/hooks/use-modal-demo";
import { patternMenuItems } from "@/lib/ui-library/component-data";

export function ModalDemo() {
  const { closeModal, isOpen, openModal } = useModalDemo();

  return (
    <>
      <div className="sticky top-28 rounded-2xl border border-border-soft bg-surface-lowest shadow-[var(--shadow-card)] lg:col-span-4">
        <div className="p-8">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft font-semibold text-accent">
              JD
            </div>
            <div>
              <h4 className="font-headline text-lg font-bold text-foreground">
                John Developer
              </h4>
              <p className="text-sm text-foreground-muted">john@elevatedui.com</p>
            </div>
          </div>
          <div className="space-y-1">
            {patternMenuItems.map((item) => (
              <button
                className={[
                  "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-medium transition-all",
                  item.active
                    ? "bg-accent/5 text-accent"
                    : "text-foreground-muted hover:bg-surface-low",
                ].join(" ")}
                key={item.title}
                onClick={item.active ? openModal : undefined}
                type="button"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-5 w-5 items-center justify-center text-xs">
                    {item.icon}
                  </span>
                  {item.title}
                </span>
                <span>{">"}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-border-soft bg-surface-low px-6 py-5">
          <button
            className="rounded-lg px-4 py-2 text-sm font-semibold text-danger transition-colors hover:bg-danger/5"
            type="button"
          >
            Sign Out
          </button>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-subtle">
            Admin Access
          </span>
        </div>
      </div>

      <Modal
        description="This interaction stays local to a small hook and shared modal primitive, which keeps the demo aligned with the approved layout without introducing extra app complexity."
        isOpen={isOpen}
        onClose={closeModal}
        title="Profile settings"
      >
        <div className="space-y-5">
          <p className="text-sm leading-6 text-foreground-muted">
            The settings drawer is represented here as a focused modal so the page can
            demonstrate overlays, action hierarchy, and reusable surface treatments.
          </p>
          <EmptyState
            actionLabel="Close panel"
            description="No persistence is needed for the demo. The goal is to show how an elevated surface feels inside the current design system."
            icon="[]"
            onAction={closeModal}
            title="Preview-only interaction"
          />
          <div className="flex flex-wrap gap-3">
            <Button onClick={closeModal}>Save changes</Button>
            <Button onClick={closeModal} variant="ghost">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
