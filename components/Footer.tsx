const links = [
  {
    label: "Email",
    href: "mailto:ulrik@digitalhabits.org",
    icon: "M2 4h20v16H2V4zm2 3.3V18h16V7.3l-8 5.6-8-5.6zM18.6 6H5.4L12 10.6 18.6 6z",
  },
  {
    label: "GitHub",
    href: "https://github.com/ulyngs",
    icon: "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3",
  },
  {
    label: "Scholar",
    href: "https://scholar.google.co.uk/citations?user=e8XDAzcAAAAJ&hl=en",
    icon: "M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18V17c0 1.66 3.13 3 7 3s7-1.34 7-3v-3.82l-7 3.82-7-3.82z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ulrik-lyngs",
    icon: "M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V23h-4v-6.55c0-1.56-.03-3.57-2.17-3.57-2.18 0-2.51 1.7-2.51 3.46V23h-3.8V8.5z",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="page mt-auto w-full">
      <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-ink py-8">
        <span>© Ulrik Lyngs {year}</span>
        <ul className="flex flex-wrap gap-x-[2.5ch] gap-y-1">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noreferrer" })}
                className="inline-flex items-center gap-[1ch]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="currentColor"
                  fillRule="evenodd"
                  aria-hidden
                >
                  <path d={link.icon} />
                </svg>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
