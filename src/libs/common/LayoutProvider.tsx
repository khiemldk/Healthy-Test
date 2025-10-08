// disable eslint:jsx-a11y/no-static-element-interactions

'use client'

import { Footer, Header } from '@/components/layout'
import { FCC } from '@/types'
import { memo } from 'react'
import ArrowUpIcon from '@/assets/icons/arrow-up'
import { usePathname } from 'next/navigation'

const LayoutProvider: FCC = ({ children }) => {
  const pathname = usePathname()
  const isLoginPage = pathname?.startsWith('/login')

  const onScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  // We can use authenticated and non-authenticated layout and next js layout to update layout for page
  // But now just simple check if the page is login page
  if (isLoginPage) {
    return (
      <div className="h-screen w-full">
        <main className="min-h-150">{children}</main>
      </div>
    )
  }

  return (
    <>
      <div className="h-screen w-full">
        <Header />
        <main className="min-h-150">{children}</main>
        <Footer />
        <div
          className="fixed right-24 bottom-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-1 border-gray-400"
          onClick={onScrollToTop}
        >
          <ArrowUpIcon />
        </div>
      </div>
    </>
  )
}

export default memo(LayoutProvider)
