import BottomNav from "@/components/BottomNav";
import Header from "@/components/Header";
import FilterSheet from "@/components/FilterSheet";
import SideNav from "@/components/SideNav";
import { TranslationProvider } from "@/hooks/use-translation";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TranslationProvider>
      <div className="min-h-screen bg-background">
        <div className="md:grid md:grid-cols-[240px_1fr]">
          <aside className="hidden md:block border-r">
              <SideNav />
          </aside>
          <div className="flex flex-col">
              <Header />
              <main className="pb-16 md:pb-0">{children}</main>
          </div>
        </div>
        <BottomNav />
        <FilterSheet />
      </div>
    </TranslationProvider>
  );
}
