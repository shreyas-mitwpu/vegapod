import DataContext from "@/lib/context";
import { getValueByPath } from "@/lib/utils";
import { useContext, useEffect, useState } from "react";

type Props = {
  sensor_path: string;
  max: number;
  min: number;
  unit: string;
};

const obj = {
  test: {
    test: "atharva arbat",
  },
};

const SensorValue = ({ sensor_path, max, min, unit }: Props) => {
  const { currentData } = useContext(DataContext);
  const value = Number(getValueByPath(currentData, sensor_path));
  const [category, setCategory] = useState("normal");
  useEffect(() => {
    if (value > max || value < min) {
        setCategory("warning");
    }
  }, [value]);
  return <div>{getValueByPath(obj, sensor_path)}</div>;
};

export default SensorValue;
