import type { Metadata } from 'next'
import { Inter, Noto_Sans_JP } from 'next/font/google'
import './globals.css'
import '@/assets/fonts/fonts.css'

import { siteConfig } from '@/configs/site'
import LayoutProvider from '@/libs/common/LayoutProvider'
import { ReactQueryProvider } from '@/libs/providers'
import { LinguiProvider } from '@/libs/providers/LinguiProvider'
import { allMessages } from '@/translations/appRouterI18n'
import { cookies } from 'next/headers'
import linguiConfig from '../../lingui.config'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

const noto_sans_jp = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})
export async function generateStaticParams() {
  return linguiConfig.locales.map((lang) => ({ lang }))
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: siteConfig.title,
    description: siteConfig.description,
    keywords: siteConfig.keywords,
  }
}
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Ensure that the incoming `locale` is valid

  const cookieStore = await cookies()
  const locale = cookieStore.get('NEXT_LINGUI_LOCALE')?.value || 'en'

  return (
    <html lang={locale}>
      <body className={`antialiased ${inter.variable} ${noto_sans_jp.variable}`}>
        <LinguiProvider initialLocale={locale} initialMessages={allMessages[locale]!}>
          <ReactQueryProvider>
            <LayoutProvider>{children}</LayoutProvider>
          </ReactQueryProvider>
        </LinguiProvider>
      </body>
    </html>
  )
}
