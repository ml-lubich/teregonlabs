import { ViewTransition } from "react";

export default function SitePageTransition({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ViewTransition enter="nav-enter" exit="nav-exit" default="none">
      {children}
    </ViewTransition>
  );
}
