import { IGetDiaryItemResponse } from '@/apis/orders'

interface IBoxDiaryProps {
  data: IGetDiaryItemResponse
}

export const BoxDiary = ({ data }: IBoxDiaryProps) => {
  return (
    <div className="relative col-span-1 aspect-square border-2 border-gray-500 bg-cover bg-center bg-no-repeat p-4">
      <p className="text-dark-500 font-inter text-lg">{data.date}</p>
      <p className="text-dark-500 font-inter text-lg">{data.time}</p>
      <p className="text-dark-500 text-xxs font-hiragino-kaku-gothic-pro mt-2">{data.title}</p>
      <p className="text-dark-500 text-xxs font-hiragino-kaku-gothic-pro">{data.description}</p>
    </div>
  )
}
