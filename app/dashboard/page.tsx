import type { Metadata } from "next";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "A personal study dashboard: hours, revision, goals and current focus.",
};

export default function DashboardPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Dashboard"
        title={
          <>
            The study desk, <em className="text-subtle">at a glance.</em>
          </>
        }
        description="Study hours, revision and goals. Figures shown are illustrative."
      />
      <DashboardGrid />
    </Page>
  );
}
