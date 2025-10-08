import { Button } from '@/components/common'
import { HStack } from '@/components/common/h-stack'
import { VStack } from '@/components/common/v-stack'

interface IBoxRecordProps {
  image: string
  title: string
  label: string
  onClick?: () => void
}

export const BoxRecord = ({ image, title, label, onClick }: IBoxRecordProps) => {
  return (
    <HStack className="h-72 w-72 cursor-pointer" pos="center" align="center" onClick={onClick}>
      <VStack
        className="relative h-full w-full bg-cover bg-center bg-no-repeat p-0 transition-transform hover:scale-105"
        align="center"
        justify="center"
        style={{ backgroundImage: `url(${image})` }}
      >
        <p className="text-primary-300 font-inter relative z-10 mb-2 text-xl">{label}</p>
        <Button variant="linear" size="xs" className="font-hiragino-kaku-gothic-pro relative z-10 w-40">
          {title}
        </Button>
      </VStack>
    </HStack>
  )
}
