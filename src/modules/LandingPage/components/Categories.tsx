import { Button } from '@/components/common'
import { HStack } from '@/components/common/h-stack'
import Image from 'next/image'
import { useCategories } from '../hooks/useCategories'
import { MOCK_DATA_CATEGORY } from './mock'
import { OrderItem } from './OrderItem'

export const Categories = () => {
  const { params, data, handleClickCategory } = useCategories()
  return (
    <section className="mx-auto flex w-[var(--container-width)] max-w-full flex-col items-center justify-center gap-6 px-4 xl:px-0">
      <HStack spacing={64} align="center" pos="center">
        {MOCK_DATA_CATEGORY.map((item) => (
          <Image
            onClick={() => handleClickCategory({ type: item.value })}
            src={item.image}
            alt={item.value}
            width={136}
            height={136}
            key={item.value}
            className="cursor-pointer transition-opacity duration-300 hover:opacity-80"
          />
        ))}
      </HStack>
      <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {data.map((item, index) => (
          <OrderItem data={item} key={index} />
        ))}
      </div>
      {params.limit === 8 && (
        <Button variant="linear" className="mt-1 w-74 max-w-full" onClick={() => handleClickCategory({ limit: 16 })}>
          記録をもっと見る
        </Button>
      )}
    </section>
  )
}
