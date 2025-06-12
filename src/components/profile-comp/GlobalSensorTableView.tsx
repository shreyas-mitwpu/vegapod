import { Table, TableBody, TableCell,  TableHead, TableHeader, TableRow, } from "@/components/ui/table"
import DataContext from "@/lib/context";
import { useContext } from "react";
import SensorTableRow from "../TableRow";
import SensorValue from "../TableRow";


const GlobalSensorTableView = ({ dataTypes, title, unit }: { dataTypes: string[], title?: string, unit?: string }) => {
    const { currentData } = useContext(DataContext);

    return (
        <div className='border rounded-md p-2 bg-background'>
            {
                title && (
                    <div className='border-b pb-2'>
                        {title}
                    </div>
                )
            }
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="">Sensor</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Unit</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {dataTypes.map((datatype, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{datatype.replace(/_/g, " ")}</TableCell>
                            <TableCell>{currentData[datatype]}</TableCell>
                            <TableCell>{unit}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            {/* <SensorValue sensor_path="test.test" /> */}
        </div>
    )
}

export default GlobalSensorTableView