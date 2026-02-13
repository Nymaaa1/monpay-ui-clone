import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import DocsSidebar from "@/components/DocsSidebar";

export default function DocsLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 pt-16">
        <DocsSidebar />
        <main className="flex-1 p-6 md:p-10 max-w-4xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
