import { cn } from '@/libs/utils'
import { FC } from 'react'

interface Props {
  className?: string
  children?: React.ReactNode
}

export const FormBox: FC<Props> = ({ className, children }) => {
  return <div className={cn('', className)}>{children}</div>
}
