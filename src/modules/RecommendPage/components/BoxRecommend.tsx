import { IGetRecommendItemResponse } from '@/apis/orders/types'
import { VStack } from '@/components/common/v-stack'

export const BoxRecommend = ({ data }: { data: IGetRecommendItemResponse }) => {
  return (
    <VStack>
      <div
        className="relative h-36 w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${data.image})` }}
      >
        <p className="bg-primary-300 font-inter absolute bottom-0 left-0 flex h-8 items-center justify-center pr-2.5 pl-2 text-sm text-white">
          {data.date} {data.time}
        </p>
      </div>
      <p className="font-hiragino-kaku-gothic-pro line-clamp-2 text-[15px] leading-5.5 text-ellipsis">
        {data.description}
      </p>
      <p className="text-primary-400 text-xxs leadning-5.5 font-hiragino-kaku-gothic-pro">{data.tags}</p>
    </VStack>
  )
}
