import { useGetChart } from '@/apis/orders/queries'
import { useState } from 'react'

export const useChart = () => {
  const [tab, setTab] = useState<string>('日')
  const { data } = useGetChart({ type: tab })

  const handleClickTab = (value: string) => {
    setTab(value)
  }

  return { data, tab, handleClickTab }
}

export const TAB = [
  {
    label: '日',
    value: '日',
  },
  {
    label: '週',
    value: '週',
  },
  {
    label: '月',
    value: '月',
  },
  {
    label: '年',
    value: '年',
  },
]
