import { FC } from 'react'

interface Props {}

export const Divider: FC<Props> = () => {
  return <div className="border-table-border h-[1px] w-full border-b" />
}
