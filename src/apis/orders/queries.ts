import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { getAchievement, getChart, getDiary, getOrderItem, getRecommend } from './requests'
import { KEYS } from './keys'
import {
  IAchievement,
  IGetChartParams,
  IGetChartResponse,
  IGetDiaryItemResponse,
  IGetDiaryParams,
  IGetOrderItemParams,
  IGetOrderItemResponse,
  IGetRecommendItemResponse,
  IGetRecommendParams,
} from './types'

export const useGetOrderItem = (
  params: IGetOrderItemParams,
  options?: Omit<UseQueryOptions<IGetOrderItemResponse[], Error>, 'queryKey'>,
) => {
  return useQuery<IGetOrderItemResponse[], Error>({
    queryKey: [KEYS.GET_ORDER_ITEM, params],
    queryFn: () => getOrderItem(params),
    ...(options || {}),
  })
}

export const useGetAchievement = (options?: Omit<UseQueryOptions<IAchievement, Error>, 'queryKey'>) => {
  return useQuery<IAchievement, Error>({
    queryKey: [KEYS.GET_ACHIEVEMENT],
    queryFn: () => getAchievement(),
    ...(options || {}),
  })
}

export const useGetChart = (
  params?: IGetChartParams,
  options?: Omit<UseQueryOptions<IGetChartResponse[], Error>, 'queryKey'>,
) => {
  return useQuery<IGetChartResponse[], Error>({
    queryKey: [KEYS.GET_CHART, params],
    queryFn: () => getChart(params),
    ...(options || {}),
  })
}

export const useGetDiary = (
  params?: IGetDiaryParams,
  options?: Omit<UseQueryOptions<IGetDiaryItemResponse[], Error>, 'queryKey'>,
) => {
  return useQuery<IGetDiaryItemResponse[], Error>({
    queryKey: [KEYS.GET_DIARY, params],
    queryFn: () => getDiary(params),
    ...(options || {}),
  })
}

export const useGetRecommend = (
  params?: IGetRecommendParams,
  options?: Omit<UseQueryOptions<IGetRecommendItemResponse[], Error>, 'queryKey'>,
) => {
  return useQuery<IGetRecommendItemResponse[], Error>({
    queryKey: [KEYS.GET_RECOMMEND, params],
    queryFn: () => getRecommend(params),
    ...(options || {}),
  })
}
