import { Search, Bell, Menu } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";
import { useSidebarStore } from "../../store/useSidebarStore";

export default function Topbar() {
  const { toggleSidebar } = useSidebarStore();

  return (
    <header
      className="
        w-full
        bg-white text-black
        dark:bg-black dark:text-white
        border-b border-gray-200 dark:border-gray-800
        px-6 py-3
        flex items-center justify-between
        sticky top-0 z-50
      "
    >
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-md hover:bg-pink-100 dark:hover:bg-gray-900 transition"
        >
          <Menu size={22} />
        </button>

        <div
          className="
            hidden md:flex items-center gap-2
            bg-gray-100 dark:bg-gray-900
            px-3 py-2 rounded-xl
            border border-gray-300 dark:border-gray-700
          "
        >
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-48 md:w-72 dark:text-white"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-pink-100 dark:hover:bg-gray-900 transition">
          <Bell size={20} />
          <span
            className="
              absolute top-1 right-1
              bg-pink-500 text-white 
              rounded-full text-[10px] px-1.5 py-0.5
            "
          >
            3
          </span>
        </button>

        <ThemeToggle />
        <ProfileMenu />
      </div>
    </header>
  );
}
