import type { Metadata } from "next"

import { fontVariables } from "@/lib/fonts"
import "./globals.css"

import Header from "@/views/components/header"

export const metadata: Metadata = {
   title: {
      default: "Meme Broker",
      template: "%s | Meme Broker",
   },
   description: "Crypto screener app with a built-in High-Frequency Terminal and Dashboard",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
   return (
      <html lang="en" className={`${fontVariables} h-full antialiased dark`}>
         <body className="min-h-full flex flex-col">
            <Header />
            {children}
         </body>
      </html>
   )
}
