/** Lightweight markdown for short CSV/CV snippets — safe for client components. */
export function InlineMarkdown({ text }: { text: string }) {
  const html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" class="text-ink underline   ">$1</a>',
    )
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(
      /`([^`]+)`/g,
      '<code class=" bg-panel px-1 py-0.5 ">$1</code>',
    )
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n/g, "<br />");

  return (
    <span
      className="[&_a]:text-ink"
      dangerouslySetInnerHTML={{ __html: `<span>${html}</span>` }}
    />
  );
}
