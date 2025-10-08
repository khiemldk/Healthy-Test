'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

import { useGetChart } from '@/apis/orders/queries'
export const Chart = () => {
  const { data } = useGetChart()

  if (!data) return null
  return (
    <div className="bg-dark-600 aspect-740/316 flex-1 pr-4 pl-4 outline-0 lg:pr-24.5 lg:pl-13 [&_*]:outline-none [&_*]:focus:outline-none [&_svg]:outline-none">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 12 }} tabIndex={-1}>
          <CartesianGrid stroke="#777777" vertical={true} horizontal={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#fff', fontSize: 12 }} />
          <YAxis hide domain={[0, 100]} />
          <Line
            type="monotone"
            dataKey="blue"
            stroke="#8FE9D0"
            strokeWidth={3}
            dot={{ fill: '#8FE9D0', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#8FE9D0', strokeWidth: 3 }}
          />
          <Line
            type="monotone"
            dataKey="orange"
            stroke="#FFCC21"
            strokeWidth={3}
            dot={{ fill: '#FFCC21', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#FFCC21', strokeWidth: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
