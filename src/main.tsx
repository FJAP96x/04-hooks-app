import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Toaster } from '@pheralb/toast';

// import { MemoCounter } from './06-useMemo/MemoCounter';
// import { MemoHooks } from "./06-useMemo/MemoHooks";
// import { ScrambleWords } from './05-useReducer/reducer/ScrambleWords';
//import { FocusScreen } from './04-useRef/FocusScreen';
//import { HooksApp } from './HooksApp'
//import { PokemonPage } from "./03-examples/PokemonPage";
//import { TasksApp } from './05-useReducer/TaskApp';
//import { TrafficLight } from "./01-useState/TrafficLight";
//import { TrafficLightWithEffect } from "./02-useEffect/TrafficLightWithEffect";
//import { TrafficLightWithHook } from './02-useEffect/TrafficLightWithHook';
// import { InstagromApp } from './07-useOptimistic/InstagromApp';
// import { ClientInformation } from './08-use-suspense/ClientInformation';
// import { getUserAction } from './08-use-suspense/api/get-user.action';
import { ProfessionalApp } from './09-useContext/ProfessionalApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster position='top-right' />
    {/* <HooksApp/> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    {/* <TasksApp /> */}
    {/* /<ScrambleWords /> */}
    {/* <MemoHooks/> */}
    {/* <MemoCounter /> */}
    {/* <InstagromApp /> */}
    {/* <Suspense
      fallback={
        <div className='bg-gradient flex flex-col'>
          <h1 className='text-2xl'>Loading...</h1>
        </div>
      }
    >
      <ClientInformation getUser={getUserAction(1001)} />
    </Suspense> */}

    <ProfessionalApp />
  </StrictMode>,
);
