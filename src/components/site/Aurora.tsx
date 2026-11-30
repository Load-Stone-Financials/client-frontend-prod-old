/**
 * Blurred brand-colour fields placed behind glass panels.
 * `tone="light"` for lilac/white sections, `tone="dark"` for night sections.
 */
export default function Aurora({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      <span
        className={dark ? "bg-brand-purple" : "bg-brand-purple-light"}
        style={{ width: "38rem", height: "38rem", left: "-10rem", top: "-8rem", opacity: dark ? 0.7 : 0.45 }}
      />
      <span
        className="bg-brand-orange"
        style={{ width: "26rem", height: "26rem", right: "-6rem", top: "30%", opacity: dark ? 0.45 : 0.35 }}
      />
      <span
        className="bg-brand-yellow"
        style={{ width: "24rem", height: "24rem", left: "35%", bottom: "-10rem", opacity: dark ? 0.35 : 0.4 }}
      />
    </div>
  );
}
