import {
  CalendarDays,
  LayoutGrid,
  Salad,
  Settings,
  TrendingUp,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  Icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { href: "/dashboard", label: "Overview", Icon: LayoutGrid },
  { href: "/dashboard/activity", label: "Activity", Icon: TrendingUp },
  { href: "/dashboard/schedule", label: "Schedule", Icon: CalendarDays },
  { href: "/dashboard/nutrition", label: "Nutrition", Icon: Salad },
  { href: "/dashboard/profile", label: "Profile", Icon: UserRound },
  { href: "/dashboard/settings", label: "Settings", Icon: Settings },
];

export function isActive(pathname: string, href: string) {
  return href === "/dashboard" ? pathname === href : pathname.startsWith(href);
}
