'use client'

import type { ComponentProps } from 'react'
import { Area, AreaChart, CartesianGrid, Text, XAxis, type XAxisTickContentProps } from 'recharts'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@Forma/ui/components/chart'

export type ChartAreaLinearProps<T extends object> = {
  data: T[] | readonly T[]
  config: ChartConfig
  dataKey: Extract<keyof T, string>
  xAxisKey: Extract<keyof T, string>
  className?: string
  /** Custom formatters must be passed from a Client Component. */
  tickFormatter?: ComponentProps<typeof XAxis>['tickFormatter']
  margin?: ComponentProps<typeof AreaChart>['margin']
  /** Opacity of the area under the line. Defaults to 0.4. */
  fillOpacity?: number
  /** Show background grid lines. Defaults to false. */
  showGrid?: boolean
  /** Set to false to hide the bottom axis and its labels. */
  showXAxis?: boolean
  /** Hide the last visible label and move remaining labels inside the chart to reclaim axis space. */
  hideLastTick?: boolean
  showTooltip?: boolean
  showKey?: boolean
}

function renderTickWithoutLast({
  index,
  visibleTicksCount,
  payload,
  tickFormatter,
  x,
  y,
  textAnchor,
  verticalAnchor,
  fill,
}: XAxisTickContentProps) {
  if (index === visibleTicksCount - 1) {
    return null
  }

  return (
    <Text
      x={x}
      y={y}
      textAnchor={textAnchor}
      verticalAnchor={verticalAnchor}
      fill={fill}
      className="recharts-cartesian-axis-tick-value"
    >
      {tickFormatter ? tickFormatter(payload.value, index) : String(payload.value)}
    </Text>
  )
}

export function ChartAreaLinear<T extends object>({
  data,
  config,
  dataKey,
  xAxisKey,
  className,
  tickFormatter,
  margin = { left: 12, right: 12 },
  fillOpacity = 0.4,
  showGrid = false,
  showXAxis = true,
  hideLastTick = false,
  showTooltip = true,
}: ChartAreaLinearProps<T>) {
  const color = `var(--color-${dataKey}, var(--chart-1))`

  return (
    <ChartContainer config={config} className={className}>
      <AreaChart accessibilityLayer data={data} margin={margin}>
        {showGrid && <CartesianGrid vertical={false} />}
        <XAxis
          dataKey={xAxisKey}
          hide={!showXAxis}
          mirror={hideLastTick}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={hideLastTick ? renderTickWithoutLast : true}
          tickFormatter={tickFormatter}
        />
        {showTooltip && (
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" hideLabel />}
          />
        )}
        <Area
          dataKey={dataKey}
          type="linear"
          fill={color}
          fillOpacity={fillOpacity}
          stroke={color}
        />
      </AreaChart>
    </ChartContainer>
  )
}
