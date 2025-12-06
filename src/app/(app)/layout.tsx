import BottomNav from "@/components/BottomNav";
import DiscoverHeader from "@/components/DiscoverHeader";
import FilterSheet from "@/components/FilterSheet";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <DiscoverHeader />
      <main className="pb-20 md:pb-0">{children}</main>
      <BottomNav />
      <FilterSheet />
    </div>
  );
}
