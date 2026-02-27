'use client'

import { Navbar, Footer } from '@/components'
import { AuthProvider } from '@/lib/AuthProvider'
import { usePathname } from 'next/navigation'
import "@/styles/globals.scss";

type RootLayoutProps = {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const pathname = usePathname();
  const hideNavbar = pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  return (
    <html lang="en" data-bs-theme="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Ubuntu+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/assets/icons/trackly-favicon.svg" />
      </head>
      <body className="bg-dark">
        <AuthProvider>
          {!hideNavbar && <Navbar />}
          <main className="fs-5">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
