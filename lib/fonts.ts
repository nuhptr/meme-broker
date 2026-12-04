// create separate file for fonts to avoid circular dependency issues
import { Geist, Geist_Mono } from "next/font/google"

/** make export if someday need configuration in canvas library chart like tradingview */
export const geistSans = Geist({
   variable: "--font-geist-sans",
   subsets: ["latin"],
   display: "swap",
})

/** make export if someday need configuration in canvas library chart like tradingview */
export const geistMono = Geist_Mono({
   variable: "--font-geist-mono",
   subsets: ["latin"],
   display: "swap",
   preload: false,
})

export const fontVariables = `${geistSans.variable} ${geistMono.variable}`
