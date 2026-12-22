import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatPostDate,
  getAllPostParams,
  getPostByParams,
  plainText,
  postPath,
} from "@/lib/posts";
import { markdownToHtml } from "@/lib/markdown";
import { imageSize } from "@/lib/image-size";
import JsonLd from "@/components/JsonLd";

type Params = {
  year: string;
  month: string;
  day: string;
  slug: string;
};

export function generateStaticParams() {
  return getAllPostParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { year, month, day, slug } = await params;
  const post = getPostByParams(year, month, day, slug);
  if (!post) return { title: "Post not found" };
  const description = plainText(post.description) || undefined;
  return {
    title: post.title,
    description,
    alternates: { canonical: postPath(post) },
    openGraph: {
      type: "article",
      siteName: "Ulrik Lyngs",
      locale: "en_GB",
      title: post.title,
      description,
      url: postPath(post),
      publishedTime: post.date,
      // Posts with a teaser get their own card image; the rest fall back to the site image.
      images: [post.teaser ?? "/opengraph-image.png"],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { year, month, day, slug } = await params;
  const post = getPostByParams(year, month, day, slug);
  if (!post) notFound();

  const [descriptionHtml, bodyHtml] = await Promise.all([
    post.description ? markdownToHtml(post.description) : Promise.resolve(""),
    markdownToHtml(post.content, { postBody: true }),
  ]);

  const teaserSize = post.teaser ? imageSize(post.teaser) : null;
  const url = `https://ulriklyngs.com${postPath(post)}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: plainText(post.description),
    datePublished: post.date,
    author: { "@type": "Person", name: post.author || "Ulrik Lyngs", url: "https://ulriklyngs.com" },
    publisher: { "@type": "Person", name: "Ulrik Lyngs", url: "https://ulriklyngs.com" },
    mainEntityOfPage: url,
    url,
    ...(post.categories.length > 0 && { keywords: post.categories.join(", ") }),
    ...(post.teaser && { image: `https://ulriklyngs.com${post.teaser}` }),
  };

  return (
    <article className="page pt-14 pb-24 md:pt-24">
      <JsonLd data={schema} />

      <header className="man">
        <p className="text-dim">{formatPostDate(post.date)}</p>
        <div className="man-body">
          <h1>{post.title}</h1>
          {descriptionHtml && (
            <div
              className="prose prose-lyngs man-text text-dim prose-p:my-0"
              dangerouslySetInnerHTML={{ __html: descriptionHtml }}
            />
          )}
          {post.categories.length > 0 && (
            <p className="mt-2 text-dim">{post.categories.join(", ")}</p>
          )}
        </div>
      </header>

      <div className="man mt-12">
        <p className="man-label mb-8">
          <Link href="/blog/">Blog</Link>
        </p>
        <div className="man-body max-w-[44rem]">
          {post.teaser && teaserSize && (
            <Image
              src={post.teaser}
              alt=""
              width={teaserSize.width}
              height={teaserSize.height}
              sizes="(min-width: 820px) 704px, 100vw"
              loading="eager"
              className="mb-10 w-full"
            />
          )}

          <div
            className="prose prose-lyngs max-w-none"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />

          <p className="mt-14">
            <Link href="/blog/">Back to all posts</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
