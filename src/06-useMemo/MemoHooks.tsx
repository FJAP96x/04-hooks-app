import { MyTitle, MySubtitle } from './ui';

import { useCallback, useState } from 'react';
export const MemoHooks = () => {
  const [title, setTitle] = useState('Hola');
  const [subtitle, setSubtitle] = useState('Mundo');

  const handleMyAPI = useCallback(() => {
    console.log('Llamar a mi API', subtitle);
  }, [subtitle]);

  //? otra forma de hacerlo es con el código de ejemplo comentado
  // const handleMyAPI = (myValue:string) => {
  //   console.log('Llamar a mi API'+myValue);
  // };

  return (
    <div className='bg-gradient flex flex-col gap-4'>
      <h1 className='text-2xl font-thin text-white'>MemoApp</h1>
      <MyTitle title={title} />
      <MySubtitle
        subtitle={subtitle}
        callMyAPI={handleMyAPI}
        //callMyAPI={()=>handleMyAPI(subtitle)}
      />

      <button
        className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer
      '
        onClick={() => setTitle('hello')}
      >
        Cambiar titulo
      </button>
      <button
        className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer
      '
        onClick={() => setSubtitle('world')}
      >
        Cambiar subtitulo
      </button>
    </div>
  );
};
