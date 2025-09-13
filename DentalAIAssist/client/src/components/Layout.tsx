import { cn } from "@/lib/utils";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export default function Layout({ children, className }: LayoutProps) {
  return (
    <div className="flex h-screen bg-background" data-testid="dashboard-layout">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Header />
        <div className={cn("p-6 overflow-y-auto h-full", className)}>
          {children}
        </div>
      </main>
    </div>
  );
}
