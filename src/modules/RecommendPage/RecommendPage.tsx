'use client'

import { Filter } from './components/Filter'
import { List } from './components/List'
import { useRecommend } from './hooks/useRecommend'

const RecommendPage = () => {
  const { params, handleClickRecommend, data } = useRecommend()
  return (
    <section className="mx-auto mt-14 flex w-[var(--container-width)] max-w-full flex-col items-center justify-center gap-6 px-4 xl:px-0">
      <Filter handleClickRecommend={handleClickRecommend} />
      <List data={data} params={params} handleClickRecommend={handleClickRecommend} />
    </section>
  )
}

export default RecommendPage
