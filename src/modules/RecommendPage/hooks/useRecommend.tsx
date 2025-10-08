import { useGetRecommend } from '@/apis/orders/queries'
import { IGetRecommendParams } from '@/apis/orders/types'
import { useState } from 'react'

export const useRecommend = () => {
  const [params, setParams] = useState<IGetRecommendParams>({
    type: '',
    limit: 8,
  })
  const { data = [] } = useGetRecommend(params)
  const handleClickRecommend = (value: Partial<IGetRecommendParams>) => {
    setParams((prev) => ({ ...prev, ...value }))
  }
  return {
    data,
    params,
    handleClickRecommend,
  }
}
