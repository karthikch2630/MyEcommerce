import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { sidebarItems } from "./sidebarItems";
import { useSidebarStore } from "../../store/useSidebarStore";

export default function Sidebar() {
  const { isOpen, closeSidebar } = useSidebarStore();

  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm lg:hidden z-40"
        />
      )}

      <div
        className={`
          fixed lg:static top-0 left-0 z-50
          h-full w-64 
          bg-white dark:bg-black 
          text-black dark:text-white 
          border-r border-gray-200 dark:border-gray-800
          flex flex-col p-4
          shadow-lg lg:shadow-none
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <h1 className="text-3xl font-extrabold italic bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent text-center mb-8 tracking-tight">
          Ribbon to Laces
        </h1>

        <nav className="flex flex-col gap-2 flex-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `
                    flex items-center gap-3 p-3 rounded-xl 
                    font-medium transition
                    ${isActive
                      ? "bg-pink-500 text-white"
                      : "hover:bg-pink-100 hover:text-pink-600 dark:hover:bg-gray-900"}
                  `
                }
              >
                <Icon size={20} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-4 flex justify-center">
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}
