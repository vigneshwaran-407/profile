import type { Metadata } from "next";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Academic work, community service and creative projects from medical school.",
};

export default function WorkPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Projects"
        title={
          <>
            Work beyond <em className="text-subtle">the lecture hall.</em>
          </>
        }
        description="Community service, academic work and creative projects from medical school."
      />
      <ProjectGrid projects={projects} filters />
    </Page>
  );
}
