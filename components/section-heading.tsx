export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2 className="heading mt-4 text-3xl font-semibold leading-tight sm:text-5xl">{title}</h2>
      {subtitle && <p className="muted mt-4 text-base sm:text-lg">{subtitle}</p>}
    </div>
  );
}
