'use client'
import { HStack } from '@/components/common/h-stack'
import { Achievement } from './components/Achievement'
import { Chart } from './components/Chart'
import { Categories } from './components/Categories'

const LandingPage = () => {
  return (
    <section className="flex w-full flex-col gap-6">
      <HStack spacing={0} className="w-full">
        <Achievement />
        <Chart />
      </HStack>
      <Categories />
    </section>
  )
}

export default LandingPage
