import type { Metadata } from "next";
import ManSection from "@/components/ManSection";
import PageHeader from "@/components/PageHeader";
import PublicationItem from "@/components/PublicationItem";
import { getPublicationsByYear } from "@/lib/publications";

export const metadata: Metadata = {
  title: "Publications",
  description: "Academic publications by Ulrik Lyngs.",
  alternates: { canonical: "/publications/" },
};

export default function PublicationsPage() {
  const byYear = getPublicationsByYear();

  return (
    <div className="page pt-14 pb-24 md:pt-24">
      <PageHeader
        title="Publications"
        description="Papers, extended abstracts, chapters, and other writing."
      />

      {byYear.map(({ year, items }) => (
        <ManSection key={year} label={year}>
          <div className="space-y-10">
            {items.map((pub) => (
              <PublicationItem key={pub.anchor + pub.date} pub={pub} />
            ))}
          </div>
        </ManSection>
      ))}
    </div>
  );
}
