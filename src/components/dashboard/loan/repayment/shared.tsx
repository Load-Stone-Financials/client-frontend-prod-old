import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A selectable card used for radio-style choices (amount, payment method). */
export function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  title,
  detail,
  aside,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  title: string;
  detail?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border transition-colors",
        checked
          ? "border-brand-purple bg-brand-purple-tint/60 ring-1 ring-brand-purple"
          : "border-gray-200 bg-white hover:border-gray-300"
      )}
    >
      <label className="flex cursor-pointer items-start gap-3 p-4">
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={() => onChange(value)}
          className="mt-1 h-4 w-4 shrink-0 accent-brand-purple"
        />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <span className="font-semibold text-gray-900">{title}</span>
            {aside && (
              <span className="font-semibold tabular-nums text-gray-900">
                {aside}
              </span>
            )}
          </span>
          {detail && (
            <span className="mt-0.5 block text-sm text-gray-600">{detail}</span>
          )}
        </span>
      </label>
      {checked && children && (
        <div className="-mt-1 px-4 pb-4 pl-11">{children}</div>
      )}
    </div>
  );
}

/** Copies text and briefly confirms it, announcing the change to screen readers. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked; the number is visible to copy by hand */
        }
      }}
      className="rounded-full border border-brand-purple/30 px-3 py-1 text-xs font-semibold text-brand-purple hover:bg-brand-purple-tint focus-visible:outline-2 focus-visible:outline-brand-purple"
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

export function PrimaryAction({
  children,
  onClick,
  disabled,
  busy,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  busy?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || busy}
      aria-busy={busy}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-purple px-6 font-semibold text-white transition-colors hover:bg-brand-purple/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple disabled:cursor-not-allowed disabled:opacity-60"
    >
      {busy && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}
