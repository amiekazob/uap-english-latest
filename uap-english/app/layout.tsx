import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { SiteChrome } from "@/components/layout/site-chrome"
import { PerformanceMonitor } from '@/components/ui/performance-monitor'
import { LoadingProvider } from '@/components/ui/loading-provider'
import { NavigationWrapper } from '@/components/ui/navigation-wrapper'
import Script from 'next/script'
import { generateOrganizationSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Dept. of English | UAP',
  description: 'Department of English at University of Asia Pacific (UAP).',
  keywords: 'UAP English, Department of English, University of Asia Pacific, English literature, linguistics, ELT, Bangladesh',
  authors: [{ name: 'Department of English, UAP' }],
  creator: 'Department of English, UAP',
  publisher: 'University of Asia Pacific',
  metadataBase: new URL('https://uap-bd.edu'),
  alternates: {
    canonical: '/'
  },
  icons: {
    icon: [{ url: '/images/logo.png', type: 'image/png' }],
    apple: [{ url: '/images/logo.png', type: 'image/png' }]
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://uap-bd.edu',
    siteName: 'Dept. of English | UAP',
    title: 'Dept. of English | UAP',
    description: 'Department of English at University of Asia Pacific (UAP).',
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
        alt: 'Dept. of English | UAP'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dept. of English | UAP',
    description: 'Department of English at University of Asia Pacific (UAP).',
    images: ['/images/logo.png']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code'
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const organizationSchema = generateOrganizationSchema()

  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }}
        />
        <SiteChrome />
        <LoadingProvider>
          <NavigationWrapper>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </NavigationWrapper>
          <PerformanceMonitor />
        </LoadingProvider>
      </body>
    </html>
  )
}
