import {  CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts"
import { ChartConfig, ChartContainer, ChartLegend, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useContext, useEffect, useState } from "react"
import { CurveType } from "recharts/types/shape/Curve";
import DataContext from "@/lib/context";
// import { set } from "date-fns";
const colors = ["#3357FF", "#8E44AD", "#16A085", "#F1C40F", "#33FF57", "#E74C3C", "#E74C3C", "#3498DB"];

const chartConfig = {
    tt: {
        label: "Time",
        color: "#8226eb",
    }
} satisfies ChartConfig
const BrakingChart = ({ dataTypes, title, animationDuration, chartType, lineColor, unit }: { dataTypes: string[], title?: string, animationDuration?: number, chartType?: CurveType, lineColor?: string, unit?: string }) => {
    const [runData, setRunData] = useState<any[]>([]);
    const { rawBraking, podContData } = useContext(DataContext);
    useEffect(() => {
        const processedData = rawBraking.map((item: any, index: number) => ({
            ...item,
            tt: index + 1
        }))
        // console.log(processedData);
        if(processedData.length > 100){
            setRunData(processedData.slice(-100));
            return
        }
        setRunData(processedData);
    }, [rawBraking])

    return (
        <div className='border rounded-md p-2 bg-background'>
            {
                title && (
                    <div className='border-b pb-2'>
                        {title}
                    </div>
                )
            }
            <ChartContainer config={chartConfig} className="h-[300px] w-full">

                <ComposedChart accessibilityLayer data={runData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                        dataKey="tt"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                    />
                    <YAxis tickMargin={10} unit={unit || ''} axisLine={false} />
                    <ChartLegend  />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    {
                        dataTypes?.map((dataType, index) => (
                            <Line
                                type={chartType || "linear"}
                                animationDuration={animationDuration || 0}
                                key={dataType}
                                dataKey={dataType}
                                stroke={lineColor || colors[index % colors.length]} // Cycle through colors
                                dot={false}
                                activeDot={{ stroke: "var(--color-desktop)" }}
                                strokeWidth={2}
                                alignmentBaseline="middle"
                            />
                        ))
                    }
                    {
                        podContData.breakAnalysis &&
                        <Line type="monotone" dataKey="Braking"   strokeWidth={2} dot={false} stroke="red" />
                    }
                    {
                        podContData.limAnalysis &&
                        <Line type="monotone" dataKey="LIM_Powered" strokeDasharray='3 3' strokeDashoffset={1}   strokeWidth={4} dot={false} stroke="orange" />
                    }
                    {
                        podContData.levitationAnalysis && 
                        <Line type="monotone" dataKey="Levi_Powered"  strokeDasharray='3 3' strokeDashoffset={1}  strokeWidth={4} strokeOpacity={10} dot={false} stroke="green" />
                    }


                </ComposedChart>

            </ChartContainer>
        </div>
    )
}

export default BrakingChart