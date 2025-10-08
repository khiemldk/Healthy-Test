import {
  IAchievement,
  IGetChartResponse,
  IGetDiaryItemResponse,
  IGetOrderItemResponse,
  IGetRecommendItemResponse,
} from './types'

export const MOCK_ORDER_ITEM: IGetOrderItemResponse[] = [
  {
    image: '/images/landing/item-1.png',
    type: 'Morning',
    date: '05.21.Morning',
  },
  {
    image: '/images/landing/item-2.png',
    type: 'Lunch',
    date: '05.21.Lunch',
  },
  {
    image: '/images/landing/item-3.png',
    type: 'Dinner',
    date: '05.21.Dinner',
  },
  {
    image: '/images/landing/item-4.png',
    type: 'Snack',
    date: '05.21.Snack',
  },
  {
    image: '/images/landing/item-5.png',
    type: 'Morning',
    date: '05.20.Morning',
  },
  {
    image: '/images/landing/item-6.png',
    type: 'Lunch',
    date: '05.20.Lunch',
  },
  {
    image: '/images/landing/item-7.png',
    type: 'Dinner',
    date: '05.20.Dinner',
  },
  {
    image: '/images/landing/item-8.png',
    type: 'Snack',
    date: '05.20.Snack',
  },
  {
    image: '/images/landing/item-1.png',
    type: 'Morning',
    date: '05.19.Morning',
  },
  {
    image: '/images/landing/item-2.png',
    type: 'Lunch',
    date: '05.19.Lunch',
  },
  {
    image: '/images/landing/item-3.png',
    type: 'Dinner',
    date: '05.19.Dinner',
  },
  {
    image: '/images/landing/item-4.png',
    type: 'Snack',
    date: '05.19.Snack',
  },
  {
    image: '/images/landing/item-5.png',
    type: 'Morning',
    date: '05.18.Morning',
  },
  {
    image: '/images/landing/item-6.png',
    type: 'Lunch',
    date: '05.18.Lunch',
  },
  {
    image: '/images/landing/item-7.png',
    type: 'Dinner',
    date: '05.18.Dinner',
  },
  {
    image: '/images/landing/item-8.png',
    type: 'Snack',
    date: '05.18.Snack',
  },
  {
    image: '/images/landing/item-1.png',
    type: 'Morning',
    date: '05.17.Morning',
  },
  {
    image: '/images/landing/item-2.png',
    type: 'Lunch',
    date: '05.17.Lunch',
  },
  {
    image: '/images/landing/item-3.png',
    type: 'Dinner',
    date: '05.17.Dinner',
  },
  {
    image: '/images/landing/item-4.png',
    type: 'Snack',
    date: '05.17.Snack',
  },
  {
    image: '/images/landing/item-5.png',
    type: 'Morning',
    date: '05.16.Morning',
  },
  {
    image: '/images/landing/item-6.png',
    type: 'Lunch',
    date: '05.16.Lunch',
  },
  {
    image: '/images/landing/item-7.png',
    type: 'Dinner',
    date: '05.16.Dinner',
  },
  {
    image: '/images/landing/item-8.png',
    type: 'Snack',
    date: '05.16.Snack',
  },
]

export const MOCK_ACHIEVEMENT: IAchievement = {
  date: '05/21',
  percentage: Math.floor(Math.random() * 100),
  image: '/images/landing/image-1.svg',
}

const getRandomNumber = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const generateMockChart = (): IGetChartResponse[] => [
  { month: '6月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '7月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '8月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '9月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '10月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '11月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '12月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '1月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '2月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '3月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '4月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
  { month: '5月', blue: getRandomNumber(0, 100), orange: getRandomNumber(0, 100) },
]

export const MOCK_CHART: IGetChartResponse[] = [
  { month: '6月', blue: 88, orange: 92 },
  { month: '7月', blue: 80, orange: 85 },
  { month: '8月', blue: 65, orange: 55 },
  { month: '9月', blue: 60, orange: 70 },
  { month: '10月', blue: 50, orange: 60 },
  { month: '11月', blue: 48, orange: 45 },
  { month: '12月', blue: 40, orange: 55 },
  { month: '1月', blue: 35, orange: 45 },
  { month: '2月', blue: 30, orange: 40 },
  { month: '3月', blue: 25, orange: 35 },
  { month: '4月', blue: 22, orange: 30 },
  { month: '5月', blue: 20, orange: 38 },
]

export const MOCK_DIARY_ITEM: IGetDiaryItemResponse[] = [
  {
    date: '2021.05.21',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.20',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.19',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.18',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.17',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.16',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.15',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.14',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.13',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.12',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.11',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
  {
    date: '2021.05.10',
    time: '10:00',
    title: '私の日記の記録が一部表示されます。',
    description:
      'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…',
  },
]

export const MOCK_RECOMMEND_ITEM: IGetRecommendItemResponse[] = [
  {
    image: '/images/recommend/diet-1.svg',
    type: 'diet',
    date: '2021.05.21',
    time: '10:00',
    tags: '#魚料理  #和食  #DHA',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/diet-2.svg',
    type: 'diet',
    date: '2021.05.21',
    time: '10:00',
    tags: '#魚料理  #和食  #DHA',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/diet-3.svg',
    type: 'diet',
    date: '2021.05.21',
    time: '10:00',
    tags: '#魚料理  #和食  #DHA',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/diet-4.svg',
    type: 'diet',
    date: '2021.05.21',
    time: '10:00',
    tags: '#魚料理  #和食  #DHA',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/beauty-1.svg',
    type: 'beauty',
    date: '2021.05.21',
    time: '10:00',
    tags: '#ダイエット  #サプリメント',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/beauty-2.svg',
    type: 'beauty',
    date: '2021.05.21',
    time: '10:00',
    tags: '#ダイエット  #サプリメント',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/health-1.svg',
    type: 'health',
    date: '2021.05.21',
    time: '10:00',
    tags: '#健康  #サプリメント',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/health-2.svg',
    type: 'health',
    date: '2021.05.21',
    time: '10:00',
    tags: '#健康  #サプリメント',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/health-1.svg',
    type: 'health',
    date: '2021.05.21',
    time: '10:00',
    tags: '#健康  #サプリメント',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
  {
    image: '/images/recommend/health-2.svg',
    type: 'health',
    date: '2021.05.21',
    time: '10:00',
    tags: '#健康  #サプリメント',
    description: '魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…',
  },
]
