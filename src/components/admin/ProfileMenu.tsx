import { useState, useRef, useEffect } from "react";
import { ChevronDown, LogOut, User2 } from "lucide-react";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 p-2 rounded-full hover:bg-pink-100 dark:hover:bg-gray-900 transition"
      >
        <img
          src="/admin-avatar.png"
          alt="Admin"
          className="w-8 h-8 rounded-full border"
        />
        <ChevronDown size={18} />
      </button>

      {open && (
        <div
          className="
            absolute right-0 mt-2 w-44
            bg-white dark:bg-gray-900
            border border-gray-200 dark:border-gray-800
            rounded-xl shadow-lg p-2 animate-fadeIn
          "
        >
          <button
            className="w-full flex items-center gap-2 p-2 text-sm rounded-lg hover:bg-pink-100 dark:hover:bg-gray-800"
          >
            <User2 size={16} /> Profile
          </button>

          <button
            className="w-full flex items-center gap-2 p-2 text-sm rounded-lg text-red-500 hover:bg-pink-100 dark:hover:bg-gray-800"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
