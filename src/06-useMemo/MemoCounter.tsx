import { UseCounter } from '@/hooks/UseCounter';
import { useMemo } from 'react';

const heavyStuff = (iterationNumber: number) => {
  console.time('heavyStuff started');

  for (let i = 0; i < iterationNumber; i++) {
    console.log('Ahi vamos...');
  }
  console.timeEnd('heavyStuff finished');

  return `${iterationNumber} iterations done`;
};

export const MemoCounter = () => {
  const { counter, increment } = UseCounter(40_000);
  const myheavyValue = useMemo(() => heavyStuff(counter), [counter]);
  return (
    <div className='bg-gradient flex flex-col gap-4'>
      <h1 className='text-2xl font-bold'>Memo - useMemo - </h1>
      <hr />

      <h4>Counter:{counter}</h4>
      <h4>counter2:{myheavyValue}</h4>
      <button
        className='bg-blue-500 text-white px-4 rounded-md py-2 cursor-pointer'
        onClick={increment}
      >
        +1
      </button>
    </div>
  );
};
