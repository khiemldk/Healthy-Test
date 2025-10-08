'use client'

import CloseIcon from '@/assets/icons/close'
import MenuIcon from '@/assets/icons/menu'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/common/popover'
import { useAuthStore } from '@/stores'
import { RouteEnum } from '@/types/route'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface MenuItemType {
  label: string
  href: string
  isAuthenticated: boolean
}

export const Menu = () => {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const { isAuthenticated } = useAuthStore()

  const handleMenuItemClick = (item: MenuItemType) => {
    if (!item.isAuthenticated) {
      router.push(item.href)
      setIsOpen(false)
    } else {
      if (!isAuthenticated) {
        router.push(RouteEnum.LOGIN)
      } else {
        router.push(item.href)
      }
      setIsOpen(false)
    }
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div>
          {isOpen ? (
            <CloseIcon className="ml-0 cursor-pointer md:ml-2" />
          ) : (
            <MenuIcon className="ml-0 cursor-pointer md:ml-2" />
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent align="end">
        <div className="flex flex-col gap-2">
          {DRAWER_ITEMS.map((item) => (
            <div
              key={item.label}
              onClick={() => handleMenuItemClick(item)}
              className="border-t-b cursor-pointer border-t border-[#ffffff26] border-b-[#2E2E2E40]"
            >
              <p className="font-hiragino-kaku-gothic-pro h-18 px-8 py-6 text-lg text-white">{item.label}</p>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

const DRAWER_ITEMS: MenuItemType[] = [
  {
    label: '自分の記録',
    href: RouteEnum.HOME,
    isAuthenticated: false,
  },
  {
    label: '体重グラフ',
    href: RouteEnum.PROFILE,
    isAuthenticated: false,
  },
  {
    label: '目標',
    href: RouteEnum.NOTE,
    isAuthenticated: false,
  },
  {
    label: '選択中のコース',
    href: RouteEnum.NOTE,
    isAuthenticated: false,
  },
  {
    label: 'コラム一覧',
    href: RouteEnum.RECOMMEND,
    isAuthenticated: true,
  },
  {
    label: '設定',
    href: RouteEnum.HOME,
    isAuthenticated: false,
  },
]
