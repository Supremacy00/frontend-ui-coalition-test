import TopNav from "@/components/navigation/topnav/TopNav";
import SideBar from "@/components/navigation/sidebar/SideBar";
import RightBar from "@/components/navigation/rightbar/RightBar";

export default function PatientsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-screen px-5 font-manrope">
      <TopNav />
      <div className="flex flex-1 overflow-hidden space-x-8 mt-2.5">
        <div className="w-[320px] bg-white rounded-2xl overflow-auto">
          <SideBar />
        </div>
        <main className="flex-1 overflow-auto"> {children}</main>
        <div className="w-[320px] pb-5 overflow-auto">
          <RightBar />
        </div>
      </div>
    </div>
  );
}
