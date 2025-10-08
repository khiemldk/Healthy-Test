'use client'
import { motion } from 'framer-motion'
import { FC } from 'react'
const bars = ['#41d04f', '#50d551', '#67dc55', '#7de358', '#99eb5c', '#b1f35f', '#c7f962', '#d6fe65']

interface Props {}

export const LoadingAll: FC<Props> = () => {
  return (
    <section className="bg-dark-400 fixed top-0 left-0 z-[99999] flex h-screen w-full flex-col items-center justify-center">
      <div className="mt-10 flex h-10 items-center justify-center gap-1">
        <Loading />
      </div>
    </section>
  )
}

export const Loading = () => {
  return (
    <div className="mt-10 flex h-10 items-center justify-center gap-1">
      {bars.map((bar, i) => (
        <motion.div
          key={i}
          className="w-1 rounded"
          style={{ backgroundColor: bar }}
          initial={{ height: '30%' }}
          animate={{ height: ['30%', '100%', '30%'] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: 'easeIn',
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  )
}
