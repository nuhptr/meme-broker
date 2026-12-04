"use client"

import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { useHeaderViewModel } from "@/viewmodels/header.viewmodel"

/**
 * Global top navigation header view bound to `useHeaderViewModel`.
 */
const Header = () => {
   const { navItems } = useHeaderViewModel()
   const [homeItem, ...otherItems] = navItems

   return (
      <header className="site-header">
         <div className="main-container inner">
            <Link href="/">
               <Image src="/logo.svg" alt="Meme Broker logo" width={40} height={40} />
            </Link>

            <nav>
               {homeItem && (
                  <Link
                     href={homeItem.href}
                     className={cn("nav-link", {
                        "is-active": homeItem.isActive,
                        "is-home": homeItem.isHome,
                     })}
                  >
                     {homeItem.label}
                  </Link>
               )}

               <p>Search Modal</p>

               {otherItems.map((item) => (
                  <Link
                     key={item.href}
                     href={item.href}
                     className={cn("nav-link", {
                        "is-active": item.isActive,
                     })}
                  >
                     {item.label}
                  </Link>
               ))}
            </nav>
         </div>
      </header>
   )
}

export default Header
