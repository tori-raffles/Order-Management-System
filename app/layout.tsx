import type React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import SideMenu from "@/components/side-menu"
import { Toaster } from "@/components/ui/toaster"
import "@/app/globals.css"

export const metadata = {
  title: "Order Management System",
  description: "End-to-End Order Management System for warehouses and shipping",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <div className="flex min-h-screen flex-col">
            <Header />
            <div className="flex flex-1">
              <SideMenu />
              <main className="flex-1 p-6 pt-4">{children}</main>
            </div>
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
