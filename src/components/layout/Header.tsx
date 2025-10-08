'use client'
import ChallengeIcon from '@/assets/icons/challenge'
import NoteIcon from '@/assets/icons/note'
import ProfileIcon from '@/assets/icons/profile'
import { RouteEnum } from '@/types/route'
import { FC } from 'react'
import { HStack } from '../common/h-stack'
import { Logo } from './components/Logo'
import { Menu } from './components/Menu'
import { NavItem } from './components/NavItem'

interface Props {}

const NAV_ITEMS = [
  {
    icon: <ProfileIcon />,
    label: '自分の記録',
    href: RouteEnum.PROFILE,
  },
  {
    icon: <ChallengeIcon />,
    label: 'チャレンジ',
    href: RouteEnum.CHALLENGE,
  },

  {
    icon: (
      <div className="relative">
        <div className="bg-primary-500 absolute top-0 -right-2 flex h-4 w-4 items-center justify-center rounded-full">
          <span className="text-xs text-white">1</span>
        </div>
        <NoteIcon />
      </div>
    ),
    label: 'お知らせ',
    href: RouteEnum.NOTE,
  },
]

export const Header: FC<Props> = () => {
  return (
    <header className="bg-dark-500 z-50 flex h-[var(--header-height)] w-full items-center pr-4 lg:pr-0">
      <HStack spacing={0} className="mx-auto w-[var(--container-width)]" align="center" pos="apart">
        <Logo />
        <HStack spacing={0} align="center" pos="left">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.href} icon={item.icon} label={item.label} href={item.href} />
          ))}
          <Menu />
        </HStack>
      </HStack>
    </header>
  )
}
