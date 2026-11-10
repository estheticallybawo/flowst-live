import type { ReactNode } from "react";
import { NotifyProvider } from "@/components/NotifyProvider";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <NotifyProvider>
      <div id="top" className="flowst-canvas marketing-site">
        <ScrollReveal />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </div>
    </NotifyProvider>
  );
}

