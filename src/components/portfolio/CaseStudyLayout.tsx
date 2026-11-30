import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";

type CaseStudyLayoutProps = {
  children: ReactNode;
};

export function CaseStudyLayout({ children }: CaseStudyLayoutProps) {
  return <PageShell headerTheme="dark">{children}</PageShell>;
}