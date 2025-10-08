import Image from 'next/image'
import Link from 'next/link'
import React, { FC } from 'react'

interface Props {}

export const Logo: FC<Props> = () => {
  return (
    <React.Fragment>
      <Link href="/" className="md:hidden">
        <Image src="/images/mobile-logo.svg" alt="Logo" width={48} height={48} priority />
      </Link>
      <Link href="/" className="hidden md:flex">
        <Image src="/images/logo-text.svg" alt="Logo" width={122} height={48} priority />
      </Link>
    </React.Fragment>
  )
}
