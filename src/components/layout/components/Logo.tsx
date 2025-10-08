import Image from 'next/image'
import Link from 'next/link'

export const Logo = () => {
  return (
    <Link href="/" className="cursor-pointer outline-0">
      <Image src="/images/logo.svg" alt="Logo" width={144} height={64} priority />
    </Link>
  )
}

export default Logo
