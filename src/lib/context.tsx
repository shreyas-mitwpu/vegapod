import { createContext, useState, ReactNode, Dispatch, SetStateAction, useEffect } from "react";
import { BatteryWarning, Thermometer, Wind, Zap } from "lucide-react";


// Define the types for the context values
interface AppState {
  setupOpen: boolean;
  runOpen: boolean;
  logPage: boolean;
}

// Define possible statuses for the header errors
export type ErrorStatus = "warning" | "error" | "normal";

// Define the structure of each header error detail
interface ErrorDetail {
  name: string;
  status: ErrorStatus;
  icon: JSX.Element;
}

// Define the structure of headerErrors, which is an object with keys as strings and values as ErrorDetail
type HeaderErrors = Record<string, ErrorDetail>;

interface DataContextType {
  rawData: any[];
  setRawData: Dispatch<SetStateAction<any[]>>;
  //Braking
  rawBraking: any[];
  setRawBraking: Dispatch<SetStateAction<any[]>>;
  currBraking: any;
  setCurrBraking: Dispatch<SetStateAction<any>>;
  //Cooling
  rawCooling: any[];
  setRawCooling: Dispatch<SetStateAction<any[]>>;
  currCooling: any;
  setCurrCooling: Dispatch<SetStateAction<any>>;

  currentData: any;
  setCurrentData: Dispatch<SetStateAction<any>>;
  isConnected: boolean;
  setIsConnected: Dispatch<SetStateAction<boolean>>;
  ws: any;
  setWs: Dispatch<SetStateAction<any>>;
  // wsRef: any;
  // setWsRef: Dispatch<SetStateAction<any>>;
  appState: AppState;
  setAppState: Dispatch<SetStateAction<AppState>>;
  headerErrors: HeaderErrors;
  setHeaderErrors: Dispatch<SetStateAction<HeaderErrors>>;
  profile: string;
  setProfile: Dispatch<SetStateAction<string>>;
  appSetting: AppSettingProps;
  setAppSetting: Dispatch<SetStateAction<AppSettingProps>>;
  latency: number,
  setLatency: Dispatch<SetStateAction<number>>,
  podContData: any,
  setPodContData: Dispatch<SetStateAction<any>>,
  dlPaused: boolean,
  setDLPused: Dispatch<SetStateAction<boolean>>,
  instancePaused: boolean,
  setInstancePaused: Dispatch<SetStateAction<boolean>>

}

interface DataProviderProps {
  children: ReactNode;
}

interface AppSettingProps{
  podIP: string;
  dataLogFreq: number
}

// Create the context with default values
const DataContext = createContext<DataContextType>({} as DataContextType);

export const DataProvider = ({ children }: DataProviderProps) => {
  const [rawData, setRawData] = useState<any[]>([]);
  const [rawBraking, setRawBraking] = useState<any[]>([]);
  const [currBraking, setCurrBraking] = useState<any>({});
  const [rawCooling, setRawCooling] = useState<any[]>([]);
  const [currCooling, setCurrCooling] = useState<any>({});
  const [currentData, setCurrentData] = useState<any>({});
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [dlPaused, setDLPused] = useState<boolean>(false);
  const [instancePaused, setInstancePaused] = useState<boolean>(false);

  // useEffect(() => {
  //   // const myWs
  //   setWs(new WebSocket("ws://172.20.10.2/ws"));
  //   // const MyRef = useRef<WebSocket | null>(null);
  //   // MyRef.current = myWs;
  //   // setWsRef(MyRef);
  // }, [])
  const [profile, setProfile] = useState<string>(localStorage.getItem('profile') || 'General');
  const [appState, setAppState] = useState<AppState>({
    setupOpen: false,
    runOpen: false,
    logPage: false,
  });

  const [headerErrors, setHeaderErrors] = useState<HeaderErrors>({
    temprature: {
      name: "Temprature",
      status: "warning",
      icon: <Thermometer size={22} />,
    },
    voltage: {
      name: "Voltage",
      status: "error",
      icon: <BatteryWarning size={22} />,
    },
    bms: {
      name: "BMS",
      status: "normal",
      icon: <Wind size={22} />,
    },
    pressure: {
      name: "Pressure",
      status: "normal",
      icon: <Zap size={22} />,
    },
  });

  const [appSetting, setAppSetting] = useState<AppSettingProps>({
    podIP: "localhost:8765",
    dataLogFreq: 1000,
  });

  const [latency, setLatency] = useState(0)
  const [podContData, setPodContData] = useState<any>({
    breakAnalysis: false,
    breakAnalysisData: [],
    limAnalysis: false,
    breaking: 0,
    lim: 0,
    levitation: 0,
    levitationMode: {
      lateral: true,
      longitudnal: true,
    },
    levitationAnalysis: false,
    cooling: 0,
  })

  useEffect(()=>{
    localStorage.setItem('profile', profile);
  }, [profile])

  useEffect(()=>{
    // console.log(instancePaused);
  }, [instancePaused])

  useEffect(()=>{
    if(!localStorage.getItem('controlData')){
      localStorage.setItem('controlData', JSON.stringify({
        break: 0,
        lim: 0,
        levitation: 0,
        cooling: 0
      }))
    }
  }, [])

  // useEffect(()=>{
  //     console.log(currBraking);
  // }, [currBraking])
  return (
    <DataContext.Provider
      value={{
        rawData,
        setRawData,
        //Braking
        rawBraking,
        setRawBraking,
        currBraking,
        setCurrBraking,
        //Cooling
        rawCooling,
        setRawCooling,
        currCooling,
        setCurrCooling,
        
        currentData,
        setCurrentData,
        isConnected,
        setIsConnected,
        ws,
        setWs,
        appState,
        setAppState,
        headerErrors,
        setHeaderErrors,
        profile,
        setProfile,
        appSetting, 
        setAppSetting,
        latency,
        setLatency,
        podContData,
        setPodContData,
        dlPaused,
        setDLPused,
        instancePaused,
        setInstancePaused
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;
