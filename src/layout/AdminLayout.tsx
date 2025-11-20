import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import Topbar from "../components/admin/Topbar";

export default function AdminLayout() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-white dark:bg-black text-black dark:text-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <div className="flex-1 flex flex-col">
        
        {/* Top Navigation */}
        <Topbar />

        {/* Page Content Background */}
        <main
          className="
            flex-1 overflow-y-auto p-6
            bg-gradient-to-br from-pink-50 via-white to-purple-50
            dark:bg-gradient-to-br dark:from-black dark:via-[#0f0f0f] dark:to-gray-900
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
