import { FC } from 'react'
import { HStack } from '../common/h-stack'
import Link from 'next/link'

interface Props {}

export const Footer: FC<Props> = () => {
  return (
    <footer className="bg-dark-500 mt-16 h-[var(--footer-height)]">
      <HStack
        className="mx-auto h-full w-[var(--container-width)] max-w-full flex-wrap gap-6 px-4 md:gap-11.25 md:px-0"
        align="center"
        pos="left"
      >
        {ITEMS.map((item) => (
          <Link href={item.href} key={item.label}>
            <p className="font-hiragino-kaku-gothic-pro text-base text-white">{item.label}</p>
          </Link>
        ))}
      </HStack>
    </footer>
  )
}

const ITEMS = [
  {
    label: '会員登録',
    href: '/',
  },
  {
    label: '運営会社',
    href: '/',
  },
  {
    label: '利用規約',
    href: '/',
  },
  {
    label: '個人情報の取扱について',
    href: '/',
  },
  {
    label: '特定商取引法に基づく表記',
    href: '/',
  },
  {
    label: 'お問い合わせ',
    href: '/',
  },
]
