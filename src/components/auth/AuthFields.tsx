import { useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PASSWORD_RULES } from "@/lib/authFlow";

const inputBase =
  "h-12 w-full rounded-xl border bg-white px-4 text-base text-brand-ink shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-purple/15 disabled:opacity-60";

type BaseProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: ReactNode;
  autoComplete?: string;
  placeholder?: string;
  disabled?: boolean;
};

function Messages({ id, error, hint }: { id: string; error?: string; hint?: ReactNode }) {
  if (error) {
    return (
      <p id={`${id}-msg`} role="alert" className="mt-1.5 text-sm font-medium text-red-600">
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <div id={`${id}-msg`} className="mt-1.5 text-sm text-brand-body">
        {hint}
      </div>
    );
  }
  return null;
}

export function AuthInput({
  label,
  value,
  onChange,
  error,
  hint,
  type = "text",
  inputMode,
  maxLength,
  autoComplete,
  placeholder,
  disabled,
  prefix,
  autoFocus,
}: BaseProps & {
  type?: "text" | "email" | "tel";
  inputMode?: "text" | "email" | "numeric" | "tel";
  maxLength?: number;
  prefix?: string;
  autoFocus?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-ink">
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-brand-line px-3.5 text-[15px] font-medium text-brand-body">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          inputMode={inputMode}
          maxLength={maxLength}
          autoComplete={autoComplete}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? `${id}-msg` : undefined}
          className={cn(inputBase, prefix && "pl-[4.75rem]", error ? "border-red-500" : "border-brand-line")}
        />
      </div>
      <Messages id={id} error={error} hint={hint} />
    </div>
  );
}

export function PasswordInput({
  label,
  value,
  onChange,
  error,
  hint,
  autoComplete = "current-password",
  showRules = false,
  labelAction,
}: BaseProps & { showRules?: boolean; labelAction?: ReactNode }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="block text-sm font-semibold text-brand-ink">
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint || showRules ? `${id}-msg` : undefined}
          className={cn(inputBase, "pr-20", error ? "border-red-500" : "border-brand-line")}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
          className="absolute inset-y-1.5 right-1.5 rounded-lg px-3 text-sm font-semibold text-brand-purple hover:bg-brand-purple-tint"
        >
          {visible ? "Hide" : "Show"}
          <span className="sr-only"> password</span>
        </button>
      </div>
      {showRules && !error ? (
        <ul id={`${id}-msg`} className="mt-2 grid grid-cols-3 gap-2 text-xs">
          {PASSWORD_RULES.map((r) => {
            const ok = r.test(value);
            return (
              <li key={r.id} className={cn("flex items-center gap-1.5", ok ? "text-green-700" : "text-brand-body")}>
                <span aria-hidden="true" className={cn("inline-block h-1.5 w-1.5 rounded-full", ok ? "bg-green-600" : "bg-brand-line")} />
                {r.label}
                <span className="sr-only">{ok ? "(met)" : "(not met)"}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <Messages id={id} error={error} hint={hint} />
      )}
    </div>
  );
}

/** Six boxes that behave like one field (paste, backspace, arrows, SMS autofill). */
export function OtpInput({
  value,
  onChange,
  length = 6,
  error,
  label = "Verification code",
}: {
  value: string;
  onChange: (v: string) => void;
  length?: number;
  error?: string;
  label?: string;
}) {
  const id = useId();
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  const setAt = (index: number, char: string) => {
    const next = digits.slice();
    next[index] = char;
    onChange(next.join("").slice(0, length));
  };

  return (
    <fieldset>
      <legend className="mb-1.5 block text-sm font-semibold text-brand-ink">{label}</legend>
      <div className="flex gap-2 sm:gap-3">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={d}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${i + 1} of ${length}`}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-msg` : undefined}
            maxLength={length}
            onChange={(e) => {
              const raw = e.target.value.replace(/\D/g, "");
              if (raw.length > 1) {
                // Paste or SMS autofill into one box: spread it out.
                const merged = (digits.slice(0, i).join("") + raw).slice(0, length);
                onChange(merged);
                refs.current[Math.min(merged.length, length - 1)]?.focus();
                return;
              }
              setAt(i, raw);
              if (raw && i < length - 1) refs.current[i + 1]?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
              if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
              if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
            }}
            className={cn(
              "h-14 w-full min-w-0 rounded-xl border bg-white text-center text-xl font-semibold text-brand-ink shadow-sm focus:border-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-purple/15",
              error ? "border-red-500" : "border-brand-line",
            )}
          />
        ))}
      </div>
      {error && (
        <p id={`${id}-msg`} role="alert" className="mt-1.5 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function SubmitButton({ children, loading, disabled }: { children: ReactNode; loading?: boolean; disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-purple px-6 font-semibold text-white transition-colors hover:bg-brand-purple-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-purple/30 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function AuthAlert({ tone = "error", children }: { tone?: "error" | "success" | "info"; children: ReactNode }) {
  const styles = {
    error: "border-red-200 bg-red-50 text-red-800",
    success: "border-green-200 bg-green-50 text-green-800",
    info: "border-brand-purple/20 bg-brand-purple-tint text-brand-ink",
  }[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("mb-5 rounded-xl border px-4 py-3 text-sm", styles)}>
      {children}
    </div>
  );
}
