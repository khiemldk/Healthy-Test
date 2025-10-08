'use client'

import { cn } from '@/libs'
import { IAchievement } from '@/modules/LandingPage/components/Achievement'
import React from 'react'

const SIZE_VARIANTS = {
  sm: { size: 80, strokeWidth: 2, fontSize: 'text-sm' },
  md: { size: 120, strokeWidth: 3, fontSize: 'text-lg' },
  lg: { size: 181, strokeWidth: 3, fontSize: 'text-2xl' },
  xl: { size: 240, strokeWidth: 4, fontSize: 'text-4xl' },
} as const

type SizeVariant = keyof typeof SIZE_VARIANTS

interface CircularProgressProps {
  data: IAchievement
  size?: SizeVariant | number
  strokeWidth?: number
  className?: string
  color?: string
  shadowColor?: string
  shadowBlur?: number
  animationDuration?: number
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  data,
  size = 'lg',
  strokeWidth: customStrokeWidth,
  className,
  color = '#ffffff',
  shadowColor = '#FC7400',
  shadowBlur = 6,
  animationDuration = 300,
}) => {
  const normalizedValue = Math.min(Math.max(data.percentage, 0), 100)

  const sizeConfig = typeof size === 'string' ? SIZE_VARIANTS[size] : null
  const actualSize = sizeConfig?.size ?? (size as number)
  const actualStrokeWidth = customStrokeWidth ?? sizeConfig?.strokeWidth ?? 3

  const center = actualSize / 2
  const radius = (actualSize - actualStrokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (normalizedValue / 100) * circumference

  const dropShadow = shadowColor !== 'none' ? `drop-shadow(0px 0px ${shadowBlur}px ${shadowColor})` : undefined

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: actualSize, height: actualSize }}
    >
      <svg
        width={actualSize}
        height={actualSize}
        viewBox={`0 0 ${actualSize} ${actualSize}`}
        className="-rotate-90 transform"
        style={{ filter: dropShadow }}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={color}
          strokeWidth={actualStrokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: `stroke-dashoffset ${animationDuration}ms ease-in-out` }}
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <p className="font-inter">
          <span className="text-glow-orange-1 text-sm leading-5.5 text-white xl:text-lg">{data.date}</span>{' '}
          <span className="text-glow-orange-2 text-lg font-semibold text-white xl:text-xl">{data.percentage}%</span>
        </p>
      </div>
    </div>
  )
}
