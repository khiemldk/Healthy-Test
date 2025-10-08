import { IGetDiaryParams } from '@/apis/orders'
import { useGetDiary } from '@/apis/orders/queries'
import { useState } from 'react'

export const useDiary = () => {
  const [params, setParams] = useState<IGetDiaryParams>({
    limit: 8,
  })
  const { data } = useGetDiary(params)

  const handleClickDiary = (value: Partial<IGetDiaryParams>) => {
    setParams((prev) => ({ ...prev, ...value }))
  }

  return { data, params, handleClickDiary }
}
