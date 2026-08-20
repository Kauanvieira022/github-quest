import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Laboratório Git | GitHub Quest",
  description: "Pratique comandos Git em um terminal simulado e seguro.",
};

export default function LaboratoryLayout({ children }: { children: ReactNode }) {
  return children;
}
