import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import DocsSidebar from "@/components/DocsSidebar";
import MiniFooter from "./MiniFooter";

export default function DocsLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex flex-1 pt-16">
        <DocsSidebar />
        <main className="flex-1 px-8 py-10 md:px-10">
          <Outlet />
        </main>
      </div>
      <MiniFooter />
    </div>
  );
}
