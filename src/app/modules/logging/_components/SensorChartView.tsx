import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { ChartConfig, ChartContainer, ChartLegend, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useEffect, useState } from "react"
const colors = ["#3357FF", "#8E44AD", "#16A085", "#F1C40F", "#33FF57", "#E74C3C", "#E74C3C", "#3498DB"];

const chartConfig = {
    tt: {
        label: "Time",
        color: "#8226eb",
    }
} satisfies ChartConfig
const SensorChartView = ({ rawData, dataTypes, title, className }: { rawData: any, dataTypes: string[], title?: string, className?: string }) => {
    const [runData, setRunData] = useState([]);

    useEffect(() => {
        const processedData = rawData.map((item: any, index: number) => ({
            ...item,
            tt: index + 1
        }))
        console.log(processedData);
        setRunData(processedData);
    }, [rawData])

    return (
        <div className={`hover:bg-muted/50 rounded-md p-2 bg-muted/30 ${className}`}>
            {
                title && (
                    <div className='border-b pb-2'>
                        {title}
                    </div>
                )
            }
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <LineChart accessibilityLayer data={runData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="tt"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                    />
                    <YAxis tickMargin={10}  />
                    <ChartLegend />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    {
                        dataTypes?.map((dataType, index) => (
                            <Line
                                type="monotoneX"
                                key={dataType}
                                dataKey={dataType}
                                stroke={colors[index % colors.length]} // Cycle through colors
                                dot={false}
                                activeDot={{ stroke: "var(--color-desktop)" }}
                                strokeWidth={2}
                            />
                        ))
                    }
                </LineChart>
            </ChartContainer>
        </div>
    )
}

export default SensorChartView