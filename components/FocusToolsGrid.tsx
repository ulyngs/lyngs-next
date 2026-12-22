"use client";

import Image from "next/image";
import { useState } from "react";

type FocusTool = {
  id: string;
  title: string;
  description: string;
  href?: string;
  githubHref?: string;
  logoSrc: string;
  videoSrc?: string;
  stillSrc?: string;
  stillInsetSrc?: string;
  /** Which part of a tall screenshot to show, as a CSS object-position. */
  stillPosition?: string;
};

const tools: FocusTool[] = [
  {
    id: "focus",
    title: "Focus",
    description:
      "Our browser extension and app to eliminate addictive features with one click (feeds, Shorts, Reels, …).",
    href: "https://digitalhabits.org/tools/focus",
    githubHref: "https://github.com/ulyngs/digital-habits-focus",
    logoSrc: "/images/tool-logos/logo-reddfocus.svg",
    videoSrc: "/videos/reddfocus.mp4",
  },
  {
    id: "block",
    title: "Blocker",
    description:
      "Our intuitive tool for blocking distracting apps and websites on your computer or phone when you need to focus.",
    href: "https://digitalhabits.org/tools/blocker",
    githubHref: "https://github.com/ulyngs/digital-habits-blocker",
    logoSrc: "/images/tool-logos/logo-reddblocker-shield.svg",
    videoSrc: "/videos/reddblocker.mp4",
  },
  {
    id: "todo",
    title: "To-Do",
    description:
      "Our simple to-do app that keeps your current task visible while you work. Especially helpful for those of us with ADHD.",
    href: "https://digitalhabits.org/tools/to-do",
    githubHref: "https://github.com/ulyngs/digital-habits-to-do",
    logoSrc: "/images/tool-logos/logo-enkelt-no-bg.svg",
    videoSrc: "/videos/redd-todo.mp4",
  },
  {
    id: "2fa",
    title: "Phone-Free 2FA",
    description:
      "Our simple and secure browser extension that lets you use your computer for 2FA. Keep your phone out of sight, out of mind.",
    href: "https://digitalhabits.org/tools/phone-free-2fa",
    githubHref: "https://github.com/ulyngs/phone-free-2fa",
    logoSrc: "/images/tool-logos/logo-phonefree2fa-no-bg.svg",
    videoSrc: "/videos/phone-free-2fa.mp4",
  },
  {
    id: "launcher",
    title: "Launcher",
    description:
      "Our home-screen widget for iPhone and iPad that shows your apps as a calm list of words, so opening one is a choice, not a reflex.",
    href: "https://digitalhabits.org/tools/launcher",
    githubHref: "https://github.com/digitalhabits/dh-launcher",
    logoSrc: "/images/tool-logos/logo-launcher.png",
    stillSrc: "/images/tool-screenshots/launcher-home-screen.png",
    stillPosition: "50% 25%",
  },
  {
    id: "mail",
    title: "Mail",
    description:
      "Our calm email application that lets you decide when email reaches you: like pause new messages, or have your work inbox disappear automatically after 6 p.m.",
    href: "https://digitalhabits.org/tools/mail",
    githubHref: "https://github.com/ulyngs/digital-habits-mail",
    logoSrc: "/images/tool-logos/logo-dh-mail-no-bg.svg",
    stillSrc: "/images/tool-screenshots/mail-inbox.png",
    stillInsetSrc: "/images/tool-screenshots/mail-popout.png",
  },
];

function PlayMark() {
  return (
    <span className="absolute bottom-0 left-0 bg-ink px-[1ch] text-paper">
      Play
    </span>
  );
}

function ToolRow({ tool }: { tool: FocusTool }) {
  const [playing, setPlaying] = useState(false);
  const posterSrc = tool.videoSrc?.replace(/\.mp4$/, "-poster.jpg");

  return (
    <li className="man-row">
      <div className="man-text flex gap-[2ch]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={tool.logoSrc}
          alt=""
          width={48}
          height={48}
          className="mt-1 h-12 w-12 shrink-0 object-contain"
        />
        <div className="min-w-0">
          <h4>{tool.title}</h4>
          <p>{tool.description}</p>
          <p className="mt-2 flex flex-wrap gap-x-[2.5ch]">
            {tool.href && (
              <a href={tool.href} target="_blank" rel="noreferrer">
                Open
              </a>
            )}
            {tool.githubHref && (
              <a href={tool.githubHref} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
          </p>
        </div>
      </div>

      {tool.videoSrc && posterSrc ? (
        playing ? (
          // The demo is unreadable at margin size, so it takes the full width while playing.
          <video
            className="aspect-video w-full border border-line lg:col-span-2"
            src={tool.videoSrc}
            poster={posterSrc}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="frame relative block w-full border border-line"
            aria-label={`Play demo: ${tool.title}`}
          >
            <Image
              className="aspect-video w-full object-contain"
              src={posterSrc}
              alt=""
              width={1920}
              height={1080}
              sizes="(min-width: 1024px) 288px, 100vw"
            />
            <PlayMark />
          </button>
        )
      ) : tool.stillSrc ? (
        <div className="frame relative aspect-video border border-line">
          <Image
            src={tool.stillSrc}
            alt={`Screenshot of ${tool.title}`}
            fill
            sizes="(min-width: 1024px) 288px, 100vw"
            className="object-cover object-top"
            style={{ objectPosition: tool.stillPosition }}
          />
          {tool.stillInsetSrc && (
            <Image
              src={tool.stillInsetSrc}
              alt=""
              width={433}
              height={700}
              className="absolute right-2 bottom-2 h-auto w-[22%] border border-line"
            />
          )}
        </div>
      ) : null}
    </li>
  );
}

export default function FocusToolsGrid() {
  return (
    <ul className="mt-10 space-y-10">
      {tools.map((tool) => (
        <ToolRow key={tool.id} tool={tool} />
      ))}
    </ul>
  );
}
