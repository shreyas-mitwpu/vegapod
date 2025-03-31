import { MultiSelect } from "@/components/ui/multi-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table"
import { format } from "date-fns";
import { useEffect, useState } from "react";
const columnList = [
  { value: "BMS_Voltage", label: "BMS Voltage", },
  { value: "Break_Pressure", label: "Break Pressure", },
  { value: "Curr_Cont", label: "Current", },
  { value: "LIM_Gap_1", label: "LIM Gap", },
  { value: "BMS_Temp_1", label: "BMS Temp", },
  { value: "status", label: "Status", },
];

function DataLogTable({ runId }: { runId: string }) {
  const [runRawData, setRunRawData] = useState([]);
  const [selectedColumns, setSelectedColumns] = useState(columnList.map((column) => column.value));
  const fetchRawData = async () => {
    try {
      const response = await fetch(`http://localhost:3000/rawData?runId=${runId}`); // Replace with your API endpoint
      const data = await response.json();
      setRunRawData(data);
    } catch (error) {
      console.error("Error fetching raw data:", error);
    }
  }
  useEffect(() => {
    fetchRawData();
  }, [runId])
  return (
    <div>
      <div className=" w-fit">
        <MultiSelect
          options={columnList}
          onValueChange={(value) => {
            console.log(value);
            setSelectedColumns(value);}}
          defaultValue={selectedColumns}
          placeholder="Select Columns"
          variant="default"
          className="w-full"
         
        />
      </div>
      <div className="rounded-md border overflow-y-auto max-w-[calc(100vw_-_19rem)] max-h-[calc(100vh_-_18.5rem)] mx-auto overflow-x-auto mt-4">

        <Table className=" ">
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">Sr. No</TableHead>
              {
                selectedColumns.map((column) => (
                  <TableHead className="capitalize">{column}</TableHead>
                ))
              }
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {runRawData.map((instance : any, index : number) => (
              <TableRow key={index}>
                <TableCell className="font-medium ">{index + 1}</TableCell>
                {
                  selectedColumns.map((column) => (
                    <TableCell>{instance[column]}</TableCell>
                  ))
                }
                <TableCell>{format(new Date(instance.timestamp), "HH:mm:ss ")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          {/* <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">$2,500.00</TableCell>
          </TableRow>
        </TableFooter> */}
        </Table>
      </div>
    </div>


  )
}


export default DataLogTable