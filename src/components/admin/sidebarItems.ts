import { LayoutDashboard, ShoppingBag, Users, LineChart, Settings } from "lucide-react";

export const sidebarItems = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", path: "/admin/products", icon: ShoppingBag },
  { label: "Orders", path: "/admin/orders", icon: ShoppingBag },
  { label: "Users", path: "/admin/users", icon: Users },
  { label: "Analytics", path: "/admin/analytics", icon: LineChart },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];
