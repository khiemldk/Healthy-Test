import { IGetOrderItemResponse } from '@/apis/orders'

interface IOrderItemProps {
  data: IGetOrderItemResponse
}

export const OrderItem = ({ data }: IOrderItemProps) => {
  return (
    <div
      className="relative col-span-1 aspect-234/241 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${data.image})` }}
    >
      <p className="bg-primary-300 font-inter absolute bottom-0 left-0 flex h-8 items-center justify-center pr-2.5 pl-2 text-sm text-white">
        {data.date}
      </p>
    </div>
  )
}
