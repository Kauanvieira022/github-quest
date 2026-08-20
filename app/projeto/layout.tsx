import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Projeto real | GitHub Quest",
  description: "Acompanhe o fluxo real de desenvolvimento e os achievements do projeto.",
};

export default function ProjectLayout({ children }: { children: ReactNode }) {
  return children;
}
