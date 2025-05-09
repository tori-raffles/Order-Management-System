"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Package, Warehouse, MapPin, BarChart, Settings, Archive } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  {
    title: "Active Orders",
    href: "/active-orders",
    icon: Package,
  },
  {
    title: "Archived Orders",
    href: "/archived-orders",
    icon: Archive,
  },
  {
    title: "Warehouses",
    href: "/warehouses",
    icon: Warehouse,
  },
  {
    title: "Pick-up Points",
    href: "/pickup-points",
    icon: MapPin,
  },
  {
    title: "Statistics",
    href: "/statistics",
    icon: BarChart,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

export default function SideMenu() {
  const pathname = usePathname()

  return (
    <div className="hidden border-r bg-background lg:block w-64">
      <div className="flex flex-col gap-2 py-4">
        <nav className="grid gap-1 px-2">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent",
                pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
