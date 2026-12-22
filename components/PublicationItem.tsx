"use client";

import { useState } from "react";
import type { Publication } from "@/lib/publications";
import { InlineMarkdown } from "@/lib/inline-markdown";

function highlightAuthor(authors: string) {
  return authors.replace(
    /Ulrik Lyngs/g,
    "<strong class='font-normal text-ink'>Ulrik Lyngs</strong>",
  );
}

export default function PublicationItem({ pub }: { pub: Publication }) {
  const [open, setOpen] = useState(false);

  return (
    <article
      id={pub.anchor}
      className="man-row scroll-mt-6"
    >
        <div className="man-text">
          <p className="text-dim">{pub.type}</p>
          <h3 className="font-normal">
            {pub.url ? (
              <a
                href={pub.url}
                target="_blank"
                rel="noreferrer"
              >
                {pub.title}
              </a>
            ) : (
              pub.title
            )}
          </h3>
          <p
            className="mt-1 text-dim"
            dangerouslySetInnerHTML={{ __html: highlightAuthor(pub.authors) }}
          />
          <p className="mt-1 text-ink">
            {pub.venueAbbrev && (
              <span>
                <InlineMarkdown text={pub.venueAbbrev} />:{" "}
              </span>
            )}
            {pub.venue && <InlineMarkdown text={pub.venue} />}
          </p>

          {pub.award && (
            <p className="mt-2 flex items-center gap-2 text-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/ribbon_xs.png"
                alt=""
                width={50}
                height={79}
                className="h-4 w-auto"
              />
              <span>{pub.award}</span>
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-x-[2.5ch]">
            {pub.pdf && (
              <a href={pub.pdf}>
                pdf
              </a>
            )}
            {pub.ebook && (
              <a href={pub.ebook}>
                e-book
              </a>
            )}
            {pub.materials && (
              <a
                href={pub.materials}
                target="_blank"
                rel="noreferrer"
              >
                materials
              </a>
            )}
            {pub.blog && (
              <a href={pub.blog}>
                blog
              </a>
            )}
            {pub.fullTalk && (
              <a
                href={pub.fullTalk}
                target="_blank"
                rel="noreferrer"
              >
                full talk
              </a>
            )}
            {pub.bibtex && (
              <a href={pub.bibtex}>
                bibtex
              </a>
            )}
            {pub.abstract && (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="underline decoration-1 underline-offset-[0.25em] hover:bg-ink hover:text-paper"
                aria-expanded={open}
              >
                {open ? "hide abstract" : "abstract"}
              </button>
            )}
          </div>

          {open && pub.abstract && (
            <p className="mt-4 border-l border-ink pl-[2ch]">
              {pub.abstract}
            </p>
          )}
        </div>

        {pub.teaserVideoEmbed && (
          <div className="self-start overflow-hidden">
            <div className="aspect-video">
              <iframe
                src={pub.teaserVideoEmbed}
                title={pub.title}
                className="h-full w-full"
                allowFullScreen
              />
            </div>
          </div>
        )}
    </article>
  );
}
