import { VStack } from '@/components/common/v-stack'
import { BoxDiary } from './BoxDiary'
import { Button } from '@/components/common'
import { useDiary } from '../hooks/useDiary'

export const Diary = () => {
  const { data, params = { limit: 8 }, handleClickDiary } = useDiary()

  return (
    <section id="diary-section">
      <p className="h-8 text-[22px]">MY DIARY</p>
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {data?.map((item) => <BoxDiary data={item} key={item.date} />)}
      </div>
      {params?.limit === 8 && (
        <VStack>
          <Button
            variant="linear"
            className="mx-auto mt-6 w-74 max-w-full"
            onClick={() => handleClickDiary({ limit: 12 })}
          >
            自分の日記をもっと見る
          </Button>
        </VStack>
      )}
    </section>
  )
}
