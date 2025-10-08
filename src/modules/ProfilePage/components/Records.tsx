'use client'

import { BoxRecord } from './BoxRecord'

interface IRecordsProps {
  onScrollToSection: (sectionId: string) => void
}

export const Records = ({ onScrollToSection }: IRecordsProps) => {
  return (
    <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
      <BoxRecord
        image="/images/my-record/body.png"
        title="自分のカラダの記録"
        label="BODY RECORD"
        onClick={() => onScrollToSection('chart-section')}
      />
      <BoxRecord
        image="/images/my-record/exercise.png"
        title="自分の運動の記録"
        label="MY EXERCISE"
        onClick={() => onScrollToSection('exercise-section')}
      />
      <BoxRecord
        image="/images/my-record/diary.png"
        title="自分の日記"
        label="MY DIARY"
        onClick={() => onScrollToSection('diary-section')}
      />
    </div>
  )
}
