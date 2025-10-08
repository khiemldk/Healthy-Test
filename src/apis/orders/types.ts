export interface IGetOrderItemResponse {
  image: string
  type: string
  date: string
}
export interface IGetOrderItemParams {
  type?: string
  limit?: number
}

export interface IAchievement {
  date: string
  percentage: number
  image: string
}

export interface IGetChartResponse {
  month: string
  blue: number
  orange: number
}

export interface IGetChartParams {
  type?: string
}

export interface IGetDiaryItemResponse {
  date: string
  time: string
  title: string
  description: string
}

export interface IGetDiaryParams {
  limit?: number
}

export interface IGetRecommendItemResponse {
  image: string
  type: string
  date: string
  time: string
  tags: string
  description: string
}

export interface IGetRecommendParams {
  type?: string
  limit?: number
}
