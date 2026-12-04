"use client"

import { usePathname } from "next/navigation"

import type { NavItem } from "@/models"

const NAV_ITEMS: readonly NavItem[] = [
   { href: "/", label: "Home", isHome: true },
   { href: "/coins", label: "All Coins" },
]

/**
 * ViewModel state returned for the global navigation header.
 */
export interface HeaderViewModel {
   navItems: Array<NavItem & { isActive: boolean }>
}

/**
 * Provides navigation items and active-route state for the Header view.
 */
export function useHeaderViewModel(): HeaderViewModel {
   const pathname = usePathname()

   return {
      navItems: NAV_ITEMS.map((item) => ({
         ...item,
         isActive: pathname === item.href,
      })),
   }
}
