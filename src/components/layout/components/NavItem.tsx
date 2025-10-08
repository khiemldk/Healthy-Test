import { HStack } from '@/components/common/h-stack'
import Link from 'next/link'
import { FC } from 'react'

interface Props {
  icon: React.ReactNode
  label: string
  href: string
}

export const NavItem: FC<Props> = ({ icon, label, href }) => {
  return (
    <Link href={href}>
      <HStack spacing={8} align="center" pos="left" className="hidden h-12 w-40 cursor-pointer px-2 md:flex">
        {icon}
        <p className="font-hiragino-kaku-gothic-pro text-base leading-[23px] text-white">{label}</p>
      </HStack>
    </Link>
  )
}
