"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Monitor } from "lucide-react"

const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
]

const chartConfig = {
    desktop: {
        label: "Desktop",
        color: "#2563eb",
        icon: Monitor,
    },
    mobile: {
        label: "Mobile",
        color: "#60a5fa",
    },
} satisfies ChartConfig

export function MyChart({ dataTypes }: MyChartProps) {
    return (
        <ChartContainer config={chartConfig} className="h-[300px] w-[400px]">
            <LineChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="month"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis
                    dataKey="desktop"
                    //tickLine={false}
                    tickMargin={10}
                // axisLine={false}
                //tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <ChartTooltip content={<ChartTooltipContent />} />
                {
                    dataTypes?.map((dataType) => (
                        <>
                        <Line key={dataType} dataKey={dataType} fill="var(--color-desktop)" dot={false} activeDot={{ stroke: "var(--color-desktop)" }} strokeWidth={2} />
                        <Line key={dataType} dataKey={dataType} fill="var(--color-desktop)" dot={false} activeDot={{ stroke: "var(--color-desktop)" }} strokeWidth={2} />
                        </>

                    ))
                }
            </LineChart>
        </ChartContainer>
    )
}


interface MyChartProps {
    dataTypes: string[]
}