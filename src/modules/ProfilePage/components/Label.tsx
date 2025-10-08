import { HStack } from '@/components/common/h-stack'

interface LabelProps {
  label: React.ReactNode
  date: string
}

export const Label = ({ label, date }: LabelProps) => {
  return (
    <HStack>
      <p className="font-inter w-24 text-[15px] text-white">{label}</p>
      <p className="font-inter text-[22px] text-white">{date}</p>
    </HStack>
  )
}
