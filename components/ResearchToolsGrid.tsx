import Image from "next/image";

type ResearchTool = {
  id: string;
  title: string;
  description: string;
  href: string;
  githubHref?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  imageSrc: string;
};

const tools: ResearchTool[] = [
  {
    id: "oxforddown",
    title: "oxforddown",
    description:
      "I wrote my PhD thesis as a reproducible R Markdown document with a traditional Oxford LaTeX template, then open-sourced the materials. Hundreds of students have used it since.",
    href: "https://github.com/ulyngs/oxforddown",
    githubHref: "https://github.com/ulyngs/oxforddown",
    secondaryHref:
      "https://www.youtube.com/playlist?list=PLkIUogDmN_nA6f3UJ0tWHlxGITUjbuldE",
    secondaryLabel: "Tutorials",
    imageSrc: "/images/oxforddown_compiled_pdf_small.jpg",
  },
  {
    id: "pagedownCV",
    title: "pagedownCV",
    description:
      "Before AI, keeping an academic CV updated was tedious. I made a bunch of R Markdown templates for generating CVs from entries kept in a spreadsheet.",
    href: "https://github.com/ulyngs/pagedownCV",
    githubHref: "https://github.com/ulyngs/pagedownCV",
    imageSrc: "/images/cv-formats.jpg",
  },
  {
    id: "chi-templates",
    title: "ACM CHI R Markdown templates",
    description:
      "Templates for writing reproducible ACM CHI papers and extended abstracts in R Markdown.",
    href: "/post/2018/10/29/r-packages-for-chi-papers-with-r-markdown/",
    githubHref: "https://github.com/ulyngs/chi-2021-rmd-template",
    secondaryHref:
      "/post/2018/10/29/r-packages-for-chi-papers-with-r-markdown/",
    secondaryLabel: "Blog post",
    imageSrc: "/post/2018-10-29-r-packages-for-chi-papers-with-r-markdown/compiled.jpg",
  },
];

export default function ResearchToolsGrid() {
  return (
    <ul className="mt-6 space-y-10">
      {tools.map((tool) => (
        <li key={tool.id} className="man-row">
          <div className="man-text">
            <h4>{tool.title}</h4>
            <p>{tool.description}</p>
            <p className="mt-2 flex flex-wrap gap-x-[2.5ch]">
              {tool.githubHref && (
                <a href={tool.githubHref} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {tool.secondaryHref && (
                <a href={tool.secondaryHref} target="_blank" rel="noreferrer">
                  {tool.secondaryLabel}
                </a>
              )}
              {!tool.githubHref && !tool.secondaryHref && (
                <a href={tool.href} target="_blank" rel="noreferrer">
                  Open
                </a>
              )}
            </p>
          </div>

          <a
            href={tool.href}
            target="_blank"
            rel="noreferrer"
            className="frame relative block aspect-[16/10] border border-line"
          >
            <Image
              src={tool.imageSrc}
              alt={`Screenshot of ${tool.title}`}
              fill
              sizes="(min-width: 1024px) 288px, 100vw"
              className="object-cover object-top"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
