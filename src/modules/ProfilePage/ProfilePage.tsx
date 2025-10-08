'use client'
import { Records } from './components/Records'
import { Chart } from './components/Chart'
import { Exercise } from './components/Exercise'
import { Diary } from './components/Diary'

const ProfilePage = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="mx-auto flex w-[var(--container-width)] max-w-full flex-col items-center justify-center gap-6 px-4 xl:px-0">
      <Records onScrollToSection={scrollToSection} />
      <Chart />
      <Exercise />
      <Diary />
    </section>
  )
}

export default ProfilePage
