'use client'

import { VStack } from '@/components/common/v-stack'
import { Label } from './Label'
import { HStack } from '@/components/common/h-stack'

export const Exercise = () => {
  return (
    <section id="exercise-section" className="w-full">
      <VStack className="mt-14 h-66 w-full">
        <div className="bg-dark-500 flex-1 px-6 py-4 outline-0 [&_*]:outline-none [&_*]:focus:outline-none [&_svg]:outline-none">
          <Label
            label={
              <>
                MY <br /> EXERCISE
              </>
            }
            date="2021.05.21"
          />
          <div className="grid h-48 grid-cols-1 gap-x-10 gap-y-2 overflow-y-scroll lg:grid-cols-2">
            {Array.from({ length: 20 }).map((_, index) => (
              <ExerciseItem key={index} />
            ))}
          </div>
        </div>
      </VStack>
    </section>
  )
}

const ExerciseItem = () => {
  return (
    <HStack pos="apart" align="start" className="h-10 border-b border-gray-400">
      <HStack spacing={12} align="start">
        <div className="mt-2 h-1.5 w-1.5 rounded-full bg-white"></div>
        <VStack spacing={0}>
          <p className="font-hiragino-kaku-gothic-pro text-[15px] leading-5.5 text-white">家事全般（立位・軽い）</p>
          <p className="text-primary-300 font-inter -mt-0.5 text-[15px] leading-4.5">26kcal</p>
        </VStack>
      </HStack>
      <p className="text-primary-300 font-inter text-[15px] leading-4.5">10 min</p>
    </HStack>
  )
}
