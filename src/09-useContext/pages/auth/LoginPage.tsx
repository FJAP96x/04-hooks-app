import { UserContext } from '@/09-useContext/context/UserContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@pheralb/toast';
import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';

export const LoginPage = () => {
  const { login } = useContext(UserContext);
  const [userId, setUserId] = useState('');

  const navigation = useNavigate();
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(+userId) as any;
    console.log({ result });

    if (!result) {
      toast.error({ text: `User not found ${userId}` });
      return;
    }
    navigation('/profile');
  };
  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <h1>LoginPage</h1>
      <hr />

      <form className='flex flex-col gap-2 my-10' onSubmit={handleSubmit}>
        <Input
          type='number'
          placeholder='ID del usuario'
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <Button variant='ghost' type='submit'>
          Login
        </Button>
      </form>
      <Link to='/about'>Volver a la pagina principal</Link>
    </div>
  );
};
