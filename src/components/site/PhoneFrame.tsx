import type { ReactNode } from "react";

/** A device frame for product UI. The screen content is real, interactive DOM. */
export default function PhoneFrame({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-[300px] rounded-[2.75rem] bg-brand-night p-2.5 shadow-[0_40px_80px_-30px_rgb(23_11_54/0.55),inset_0_0_0_1.5px_rgb(255_255_255/0.08)] sm:w-[320px] ${className}`}
      role={label ? "group" : undefined}
      aria-label={label}
    >
      <div className="relative overflow-hidden rounded-[2.2rem] bg-white">
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold text-brand-ink" aria-hidden="true">
          <span className="tabular-nums">9:41</span>
          <span className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-brand-night" />
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 18 12" className="h-2.5 w-4" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" opacity=".35" /></svg>
            <svg viewBox="0 0 24 12" className="h-2.5 w-5" fill="none" stroke="currentColor"><rect x="0.5" y="0.5" width="20" height="11" rx="3" /><rect x="2.5" y="2.5" width="13" height="7" rx="1.5" fill="currentColor" /></svg>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
