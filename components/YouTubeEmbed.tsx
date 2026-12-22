"use client";

import { useState } from "react";

function parseEmbed(embed: string): { videoId: string | null; start: number | null } {
  try {
    const url = new URL(embed);
    const parts = url.pathname.split("/").filter(Boolean);
    const embedIndex = parts.indexOf("embed");
    const videoId =
      embedIndex >= 0 && parts[embedIndex + 1]
        ? parts[embedIndex + 1]
        : url.searchParams.get("v");
    const startParam =
      url.searchParams.get("start") ?? url.searchParams.get("t");
    const start = startParam ? Number.parseInt(startParam, 10) : null;
    return {
      videoId,
      start: Number.isFinite(start) ? start : null,
    };
  } catch {
    return { videoId: null, start: null };
  }
}

export default function YouTubeEmbed({
  embed,
  title,
  poster,
}: {
  embed: string;
  title: string;
  poster?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const { videoId, start } = parseEmbed(embed);
  const posterSrc =
    poster ??
    (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null);

  if (!videoId) {
    return (
      <div className="frame aspect-video bg-panel leading-none">
        <iframe
          src={embed}
          title={title}
          className="block h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (playing) {
    const params = new URLSearchParams({ autoplay: "1", rel: "0" });
    if (start != null) params.set("start", String(start));

    return (
      <div className="frame aspect-video bg-panel leading-none">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?${params.toString()}`}
          title={title}
          className="block h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group frame relative block aspect-video w-full bg-panel p-0 leading-none"
      aria-label={`Play video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={posterSrc ?? undefined}
        alt=""
        width={poster ? 1600 : 480}
        height={poster ? 897 : 360}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute bottom-0 left-0 bg-ink px-[1ch] leading-[1.65] text-paper">
        Play
      </span>
    </button>
  );
}
