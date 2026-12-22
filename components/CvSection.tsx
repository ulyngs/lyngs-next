"use client";

import { InlineMarkdown } from "@/lib/inline-markdown";
import type { CvEntry } from "@/lib/cv";
import type { ReactNode } from "react";

function YearCell({
  label,
  hideRepeat,
}: {
  label: string | null;
  hideRepeat?: boolean;
}) {
  if (!label) return <span />;
  return (
    <span
      className={`whitespace-nowrap   text-dim ${
        hideRepeat ? "max-sm:hidden sm:text-transparent sm:select-none" : ""
      }`}
    >
      {label}
    </span>
  );
}

function Md({ text }: { text: string }) {
  return <InlineMarkdown text={text} />;
}

export function CvEntryList({
  entries,
  yearKey = "yearLabel",
}: {
  entries: CvEntry[];
  yearKey?: "yearLabel" | "yearBegin";
}) {
  let prevYear: string | null = null;

  return (
    <ul>
      {entries.map((entry, i) => {
        const year =
          yearKey === "yearBegin" ? entry.yearBegin : entry.yearLabel;
        const hideRepeat = Boolean(year && year === prevYear);
        prevYear = year;

        return (
          <li
            key={`${entry.type}-${entry.what}-${entry.date}-${i}`}
            className="grid gap-x-10 py-1.5 sm:grid-cols-[13ch_1fr]"
          >
            <YearCell label={year} hideRepeat={hideRepeat} />
            <div className="min-w-0 max-w-[44rem]">
              <EntryBody entry={entry} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function EntryBody({ entry }: { entry: CvEntry }) {
  const title = entry.what ?? "";

  if (entry.type.includes("talk") || entry.type === "poster") {
    const venueLine = [
      entry.institution,
      entry.where,
      entry.department,
      entry.additionalInfo,
    ]
      .filter(Boolean)
      .join(", ");

    return (
      <div>
        {venueLine && (
          <p className="text-ink">
            <Md text={venueLine} />
          </p>
        )}
        <p className="mt-0.5 text-ink">
          <Md text={title} />
          {entry.whatTranslation && (
            <span className="text-dim"> ({entry.whatTranslation})</span>
          )}
        </p>
        <div className="mt-1 flex gap-3 text-ink">
          {entry.slides && (
            <a href={entry.slides} className="">
              Slides
            </a>
          )}
          {entry.video && (
            <a href={entry.video} className="">
              Video
            </a>
          )}
        </div>
      </div>
    );
  }

  if (entry.type === "media") {
    return (
      <p>
        {entry.where && (
          <span className="text-ink">
            <Md text={entry.where} />
          </span>
        )}
        {entry.what ? (
          <>
            , <Md text={entry.what} />
          </>
        ) : null}
      </p>
    );
  }

  if (
    entry.type === "teaching" ||
    entry.type === "service" ||
    entry.type === "work" ||
    entry.type === "volunteering"
  ) {
    return (
      <div>
        <p className="text-ink">
          <Md text={title} />
        </p>
        {entry.where && (
          <p className="mt-0.5 text-dim">
            {entry.url ? (
              <a href={entry.url} className="text-ink">
                <Md text={entry.where} />
              </a>
            ) : (
              <Md text={entry.where} />
            )}
          </p>
        )}
        {entry.additionalInfo && (
          <p className="mt-0.5 text-dim">
            <Md text={entry.additionalInfo} />
          </p>
        )}
      </div>
    );
  }

  if (entry.type === "research_positions") {
    return (
      <div>
        <p>
          <span className="text-ink">{title}</span>
          {entry.institution ? `, ${entry.institution}` : ""}
        </p>
        {entry.where && (
          <p className="mt-0.5 text-dim">
            <Md text={entry.where} />
          </p>
        )}
      </div>
    );
  }

  if (entry.type === "education") {
    return (
      <div>
        <p>
          <span className="text-ink">{title}</span>
          {entry.where ? (
            <>
              , <Md text={entry.where} />
            </>
          ) : null}
        </p>
        {entry.additionalInfo && (
          <p className="mt-0.5 text-dim">
            <Md text={entry.additionalInfo} />
          </p>
        )}
        {entry.additionalInfo2 && (
          <p className="mt-0.5 text-dim">
            <Md text={entry.additionalInfo2} />
          </p>
        )}
      </div>
    );
  }

  if (entry.type === "technical") {
    return (
      <p>
        <span className="text-ink">{title}</span>{" "}
        {entry.additionalInfo && <Md text={entry.additionalInfo} />}
      </p>
    );
  }

  // awards, grants, software, prof-dev, default
  return (
    <div>
      <p>
        <span className="text-ink">
          <Md text={title} />
        </span>
        {entry.where && (
          <>
            , <Md text={entry.where} />
          </>
        )}
      </p>
      {entry.additionalInfo && (
        <p className="mt-0.5 text-dim">
          <Md text={entry.additionalInfo} />
        </p>
      )}
    </div>
  );
}

export function CvDomain({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className="mt-20 scroll-mt-6 border-t border-ink pt-3 first:mt-0"
    >
      {children}
    </h2>
  );
}

export function CvHeading({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <h3
      id={id}
      className="mt-8 mb-2 scroll-mt-6"
    >
      {children}
    </h3>
  );
}
