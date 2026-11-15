"use client";

import { ReactNode } from "react";

type ScrollLinkProps = {
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  targetId: string;
};

export function ScrollLink({ children, className, onNavigate, targetId }: ScrollLinkProps) {
  function scrollToSection() {
    onNavigate?.();

    if (window.location.pathname !== "/") {
      window.location.assign(targetId === "home" ? "/" : `/#${targetId}`);
      return;
    }

    if (targetId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <button type="button" onClick={scrollToSection} className={className}>
      {children}
    </button>
  );
}
