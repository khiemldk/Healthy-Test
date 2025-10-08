'use client'
import { useState } from 'react'
import { useGetOrderItem } from '@/apis/orders/queries'
import { IGetOrderItemParams } from '@/apis/orders'

export const useCategories = () => {
  const [params, setParams] = useState<IGetOrderItemParams>({
    type: '',
    limit: 8,
  })
  const { data = [] } = useGetOrderItem(params)

  const handleClickCategory = (value: Partial<IGetOrderItemParams>) => {
    setParams((prev) => ({ ...prev, ...value }))
  }

  return { params, data, handleClickCategory }
}
