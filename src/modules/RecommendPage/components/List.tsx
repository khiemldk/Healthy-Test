import { BoxRecommend } from './BoxRecommend'
import { IGetRecommendItemResponse } from '@/apis/orders/types'
import { Button } from '@/components/common'
import { HStack } from '@/components/common/h-stack'
import { IGetRecommendParams } from '@/apis/orders/types'

export const List = ({
  data,
  params,
  handleClickRecommend,
}: {
  data: IGetRecommendItemResponse[]
  params: IGetRecommendParams
  handleClickRecommend: (value: Partial<IGetRecommendParams>) => void
}) => {
  return (
    <div>
      <div className="mt-14 grid w-full grid-cols-1 gap-x-2 gap-y-4.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {data.map((item, index) => (
          <BoxRecommend key={index} data={item} />
        ))}
      </div>
      <HStack className="w-full" align="center">
        {params.limit === 8 && (
          <Button
            variant="linear"
            className="mx-auto mt-6 w-74 max-w-full"
            onClick={() => handleClickRecommend({ limit: 16 })}
          >
            コラムをもっと見る
          </Button>
        )}
      </HStack>
    </div>
  )
}
