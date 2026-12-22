import type { ReactNode } from "react";

/** A manual-page section: the label hangs in the left margin, the content sits beside it. */
export default function ManSection({
  id,
  label,
  children,
  className = "mt-16",
}: {
  id?: string;
  label: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`man ${className}`}>
      <h2 className="man-label">{label}</h2>
      <div className="man-body">{children}</div>
    </section>
  );
}
