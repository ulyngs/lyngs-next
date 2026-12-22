"use client";

import { useEffect, useState } from "react";

export type TocItem = {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
};

export default function CvToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const ids = items.flatMap((item) => [
      item.id,
      ...(item.children?.map((c) => c.id) ?? []),
    ]);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    // The current section is the last heading above the upper third of the window.
    const update = () => {
      const line = window.innerHeight / 3;
      const passed = elements.filter(
        (el) => el.getBoundingClientRect().top <= line,
      );
      setActiveId((passed.at(-1) ?? elements[0]).id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  const activeParentId =
    items.find(
      (item) =>
        item.id === activeId ||
        item.children?.some((c) => c.id === activeId),
    )?.id ?? items[0]?.id;

  return (
    <nav aria-label="On this page">
      <ul className="flex flex-wrap gap-x-[2.5ch] md:block">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`no-underline ${item.id === activeParentId ? "font-semibold" : ""}`}
            >
              {item.label}
            </a>
            {item.children && item.id === activeParentId && (
              <ul className="hidden pl-[3ch] md:block">
                {item.children.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`#${child.id}`}
                      className={
                        child.id === activeId ? "" : "text-dim no-underline"
                      }
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
