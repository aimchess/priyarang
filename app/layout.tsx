import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Header from "@/components/header"
import { Footer } from "@/components/footer"

// Providers
import { DemoProvider } from "@/context/DemoContext"
import { JoinProvider } from "@/src/context/JoinContext" // Added JoinProvider

// Modals
import BookDemoModal from "@/components/BookDemoModal"
import JoinNowModal from "@/components/joinnow" // Added JoinNowModal

import "./globals.css"

export const metadata: Metadata = {
  title: "PriyaRang Chess Academy | Professional Chess Coaching for Kids",
  description: "Online Chess Coaching for Kids (4–16) by International Rated Coach Anish PV. 1:1 & group classes to improve strategy, concentration, and problem-solving skills.",
  keywords: ["Chess Academy Indirapuram", "Online Chess Classes", "Anish PV Chess", "PriyaRang", "FIDE Rated Coaches"],
  openGraph: {
    title: "PriyaRang Chess Academy",
    description: "Transform your child into a strategic thinker. Book a free demo class today.",
    url: "https://priyarang.com",
    siteName: "PriyaRang Chess Academy",
    locale: "en_IN",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Favicon */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SportsOrganization",
              name: "PriyaRang Chess Academy",
              url: "https://priyarang.com",
              logo: "https://priyarang.com/logo.png",
              founder: {
                "@type": "Person",
                name: "Anish PV",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "915A, Niti Khand I, Indirapuram",
                addressLocality: "Ghaziabad",
                addressRegion: "UP",
                postalCode: "201014",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-8130627389",
                contactType: "customer service",
                email: "contact@priyarang.com",
              },
              sameAs: [
                "https://www.facebook.com/PriyaRangChessAcademy",
                "https://www.instagram.com/priyarangchessacademy?igsh=MW9tOWZvZ2xucm94cg%3D%3D%22",
              ],
            }),
          }}
        />
      </head>

      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <JoinProvider> {/* Added JoinProvider wrap */}
          <DemoProvider>
            <Header />
            <Suspense fallback={null}>
              <main>{children}</main>
            </Suspense>
            <Footer />
            <Analytics />
            
            {/* Global Modals */}
            <BookDemoModal />
            <JoinNowModal /> {/* Added JoinNowModal component */}
          </DemoProvider>
        </JoinProvider>
      </body>
    </html>
  )
}