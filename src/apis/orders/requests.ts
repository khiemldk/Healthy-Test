import { handleApiError } from '../helper'
import {
  MOCK_ACHIEVEMENT,
  generateMockChart,
  MOCK_ORDER_ITEM,
  MOCK_CHART,
  MOCK_DIARY_ITEM,
  MOCK_RECOMMEND_ITEM,
} from './mocks'
import {
  IGetOrderItemParams,
  IGetOrderItemResponse,
  IAchievement,
  IGetChartResponse,
  IGetChartParams,
  IGetDiaryParams,
  IGetDiaryItemResponse,
  IGetRecommendParams,
  IGetRecommendItemResponse,
} from './types'

export async function getOrderItem(params: IGetOrderItemParams): Promise<IGetOrderItemResponse[]> {
  try {
    const data = MOCK_ORDER_ITEM
    if (params.type) {
      return data.filter((item) => item.type === params.type).slice(0, params.limit)
    }
    return data.slice(0, params.limit)
  } catch (error) {
    throw handleApiError(error)
  }
}

export async function getAchievement(): Promise<IAchievement> {
  try {
    const data = MOCK_ACHIEVEMENT
    return data
  } catch (error) {
    throw handleApiError(error)
  }
}

export async function getChart(params?: IGetChartParams): Promise<IGetChartResponse[]> {
  try {
    if (!params) {
      return MOCK_CHART
    }
    const data = generateMockChart()
    return data
  } catch (error) {
    throw handleApiError(error)
  }
}

export async function getDiary(params?: IGetDiaryParams): Promise<IGetDiaryItemResponse[]> {
  try {
    if (!params) {
      return MOCK_DIARY_ITEM.slice(0, 8)
    }
    return MOCK_DIARY_ITEM.slice(0, params?.limit ?? 8)
  } catch (error) {
    throw handleApiError(error)
  }
}

export async function getRecommend(params?: IGetRecommendParams): Promise<IGetRecommendItemResponse[]> {
  try {
    if (!params || !params.type) {
      return MOCK_RECOMMEND_ITEM.slice(0, params?.limit ?? 8)
    }
    return MOCK_RECOMMEND_ITEM.filter((item) => item.type === params.type).slice(0, params.limit ?? 8)
  } catch (error) {
    throw handleApiError(error)
  }
}
