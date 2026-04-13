import { ReactNode } from "react";
import { AppSidebar } from "./app-sidebar";
import { Topbar } from "./topbar";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-4 lg:px-6">
      <AppSidebar />
      <main className="flex-1">
        <div className="surface-panel min-h-[calc(100vh-2rem)] rounded-[2rem] border border-border p-6 md:p-8">
          <Topbar />
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
