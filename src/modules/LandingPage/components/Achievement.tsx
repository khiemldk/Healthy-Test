import { useGetAchievement } from '@/apis/orders/queries'
import { HStack } from '@/components/common/h-stack'
import { CircularProgress } from '@/components/ui/CircularProgress'
import { useWindowSize } from '@/hooks/useWindowSize'

export interface IAchievement {
  date: string
  percentage: number
  image: string
}

export const Achievement = () => {
  const { width } = useWindowSize()
  const { data } = useGetAchievement()

  if (!data) return null
  return (
    <div className="w-full flex-shrink-0 lg:w-540/1280">
      <HStack spacing={0} align="center" pos="apart">
        <HStack
          align="center"
          pos="center"
          className="aspect-540/316 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${data?.image})` }}
        >
          <CircularProgress data={data} size={width < 768 ? 'md' : 'lg'} />
        </HStack>
      </HStack>
    </div>
  )
}
