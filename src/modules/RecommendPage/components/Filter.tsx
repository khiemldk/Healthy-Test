'use client'

import { VStack } from '@/components/common/v-stack'
import { Button } from '@/components/common'
import { IGetRecommendParams } from '@/apis/orders/types'

export const Filter = ({
  handleClickRecommend,
}: {
  handleClickRecommend: (value: Partial<IGetRecommendParams>) => void
}) => {
  return (
    <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {TABS.map((tab) => (
        <Button
          variant="none"
          asChild
          onClick={() => handleClickRecommend({ type: tab.type, limit: 8 })}
          rounded="none"
          key={tab.value}
        >
          <VStack className="bg-dark-600 h-36" align="center" justify="center" spacing={8}>
            <h1 className="text-primary-300 font-inter text-center text-[22px] leading-[27px]">{tab.label}</h1>
            <div className="mx-auto h-[1px] w-14 bg-white"></div>
            <p className="font-hiragino-kaku-gothic-pro text-center text-lg leading-6.5 text-white">{tab.value}</p>
          </VStack>
        </Button>
      ))}
    </div>
  )
}

const TABS = [
  {
    label: (
      <>
        RECOMMENDED <br /> COLUMN
      </>
    ),
    value: 'オススメ',
    type: '',
  },
  {
    label: (
      <>
        RECOMMENDED <br /> DIET
      </>
    ),
    value: 'ダイエット',
    type: 'diet',
  },
  {
    label: (
      <>
        RECOMMENDED <br /> BEAUTY
      </>
    ),
    value: '美容',
    type: 'beauty',
  },
  {
    label: (
      <>
        RECOMMENDED <br /> HEALTH
      </>
    ),
    value: '健康',
    type: 'health',
  },
]
