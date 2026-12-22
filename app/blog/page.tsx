import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ManSection from "@/components/ManSection";
import PageHeader from "@/components/PageHeader";
import {
  formatPostDate,
  getAllCategories,
  getAllPosts,
  plainText,
  postPath,
} from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing by Ulrik Lyngs on research, tools, and digital self-control.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <div className="page pt-14 pb-24 md:pt-24">
      <PageHeader
        title="Blog"
        description="Notes on digital self-control, reproducible research, and practical tooling."
      />

      {posts.map((post) => (
        <article key={post.slug} className="man mt-12">
          <p className="man-label text-dim">{formatPostDate(post.date)}</p>
          <div className="man-body man-row">
            <div className="man-text">
              <h2>
                <Link href={postPath(post)}>{post.title}</Link>
              </h2>
              {post.description && <p>{plainText(post.description)}</p>}
              {post.categories.length > 0 && (
                <p className="mt-2 text-dim">{post.categories.join(", ")}</p>
              )}
            </div>
            {post.teaser && (
              <Link
                href={postPath(post)}
                tabIndex={-1}
                aria-hidden
                className="relative block aspect-[3/2]"
              >
                <Image
                  src={post.teaser}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 288px, 100vw"
                  className="object-cover"
                />
              </Link>
            )}
          </div>
        </article>
      ))}

      <ManSection label="Categories">
        <ul>
          {categories.map((cat) => (
            <li key={cat.name}>
              {cat.name} <span className="text-dim">({cat.count})</span>
            </li>
          ))}
        </ul>
      </ManSection>
    </div>
  );
}
