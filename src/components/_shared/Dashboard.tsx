import Spinner from "../ui/Spinner";
import Header from "../dashboard/Header";
import Sidebar from "../dashboard/Sidebar";
import MobileSidebar from "../dashboard/MobileSidebar";
import { Outlet } from "react-router-dom";
import ConsentGate from "../dashboard/ConsentGate";
import { MotionConfig } from "framer-motion";
import { useSidebar } from "@/lib/hooks/useSidebar";


const Dashboard = () => {
  const { isOpen, toggle, close } = useSidebar();
  const loading = false;

  return (
    // Honour the OS "reduce motion" setting for every framer-motion animation.
    <MotionConfig reducedMotion="user">
      {loading && <Spinner />}

      <div className="flex h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 border-r">
          <Sidebar />
        </aside>

        {/* Mobile Sidebar */}
        <MobileSidebar isOpen={isOpen} onClose={close} />

        {/* Main content */}
        <div className="flex-1 flex flex-col bg-brand-mist overflow-hidden">
          <Header isOpen={isOpen} onClick={toggle} />

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
          <ConsentGate />
        </div>
      </div>
    </MotionConfig>
  );
};

export default Dashboard;
