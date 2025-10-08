import { Button } from '@/components/common'
import { HStack } from '@/components/common/h-stack'
import { VStack } from '@/components/common/v-stack'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { TAB, useChart } from '../hooks/useChart'
import { Label } from './Label'

export const Chart = () => {
  const { data, tab, handleClickTab } = useChart()

  return (
    <section id="chart-section" className="w-full">
      <VStack className="mt-14 h-76 w-full">
        <div className="bg-dark-500 flex-1 px-6 py-4 outline-0 [&_*]:outline-none [&_*]:focus:outline-none [&_svg]:outline-none">
          <Label
            label={
              <>
                BODY <br /> RECORD
              </>
            }
            date="2021.05.21"
          />
          <ResponsiveContainer width="100%" height={211}>
            <LineChart data={data} margin={{ right: 30, left: 20, bottom: 12 }} tabIndex={-1}>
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
          <HStack spacing={16}>
            {TAB.map((item) => (
              <Button
                variant={tab === item.value ? 'secondary' : 'default'}
                size="xs"
                rounded="full"
                className="w-14"
                key={item.value}
                onClick={() => handleClickTab(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </HStack>
        </div>
      </VStack>
    </section>
  )
}
