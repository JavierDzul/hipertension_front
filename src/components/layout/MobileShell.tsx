import type { ReactNode } from "react";

interface MobileShellProps {
  children: ReactNode;
}

export default function MobileShell({ children }: MobileShellProps) {
  return (
    <main className="phone-page">
      <div className="phone-shell">{children}</div>
    </main>
  );
}