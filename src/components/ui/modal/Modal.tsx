import { useEffect, useId, useRef } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";
  useBackgroundImage?: boolean;
  className?: string;
  /** Accessible name when the modal has no visible title or heading. */
  ariaLabel?: string;
  /** When false there is no close button, and Escape / backdrop clicks do nothing. */
  dismissible?: boolean;
}

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  maxWidth = "lg",
  useBackgroundImage = true,
  className,
  ariaLabel,
  dismissible = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const dismissibleRef = useRef(dismissible);
  useEffect(() => {
    dismissibleRef.current = dismissible;
  }, [dismissible]);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const titleId = useId();

  // Escape to close, Tab trapped inside the dialog, body scroll locked,
  // and focus returned to whatever opened the dialog when it closes.
  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const opener = document.activeElement as HTMLElement | null;

    // Name the dialog from its title, or from the first heading inside it.
    if (dialog && !title && !ariaLabel) {
      const heading = dialog.querySelector<HTMLElement>("h1, h2, h3, h4");
      if (heading) {
        if (!heading.id) heading.id = `${titleId}-heading`;
        dialog.setAttribute("aria-labelledby", heading.id);
      }
    }

    const focusables = () =>
      dialog
        ? Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
            (el) => el.offsetParent !== null || el === document.activeElement
          )
        : [];

    // Move focus into the dialog: first field if there is one, else the dialog itself.
    const firstField = dialog?.querySelector<HTMLElement>(
      "input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled])"
    );
    (firstField ?? dialog)?.focus({ preventScroll: true });

    // Content that loads after opening (lazy forms): move focus to its first
    // field once it appears, unless the user has already moved focus.
    let observer: MutationObserver | undefined;
    if (!firstField && dialog) {
      observer = new MutationObserver(() => {
        const field = dialog.querySelector<HTMLElement>(
          "input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled])"
        );
        if (field && document.activeElement === dialog) {
          field.focus({ preventScroll: true });
          observer?.disconnect();
        }
      });
      observer.observe(dialog, { childList: true, subtree: true });
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && dismissibleRef.current) {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) {
        e.preventDefault();
        dialog?.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      observer?.disconnect();
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [isOpen, title, ariaLabel, titleId]);

  if (!isOpen) return null;

  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    "2xl": "max-w-6xl",
    "3xl": "max-w-7xl",
    "4xl": "max-w-8xl",
    "5xl": "max-w-9xl",
  };

  return (
    <div className="overflow-hidden fixed inset-0 z-100 flex items-center justify-center h-screen w-full overflow-y-auto py-8">
      {/* backdrop with blur */}
      <div
        className="fixed inset-0 transition-opacity duration-300 bg-black/50 backdrop-blur-md "
        onClick={dismissible ? onClose : undefined}
        aria-hidden="true"
        style={{
          minHeight: "100vh",
          minWidth: "100vw",
        }}
      />

      {/* modal content*/}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={!title ? ariaLabel : undefined}
        tabIndex={-1}
        className={`relative outline-none ${!className?.includes('bg-') ? 'bg-white' : ''} rounded-2xl shadow-2xl ${maxWidthClasses[maxWidth]} w-full mx-4 my-auto max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-100 ${className || ''}`}
        onClick={(e) => e.stopPropagation()}
        style={
          useBackgroundImage
            ? {
                backgroundImage: "url('/images/landing/onboarding.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        {dismissible && (
          <>
        {/* close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-black/5 hover:text-gray-900"
          aria-label="Close"
        >
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
          </>
        )}

        {/* title */}
        {title && (
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 id={titleId} className="text-2xl font-bold text-gray-900">{title}</h2>
          </div>
        )}

        {/* modal body */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
