"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/publications/", label: "Publications" },
  { href: "/cv/", label: "CV" },
  { href: "/blog/", label: "Blog" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="page flex w-full flex-wrap justify-between gap-x-10 pt-6 md:pt-10">
      <Link href="/" className="no-underline">
        Ulrik Lyngs
      </Link>
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-[2.5ch]">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`no-underline ${active ? "font-semibold" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
