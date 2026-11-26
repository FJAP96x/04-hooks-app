import {
  type PropsWithChildren,
  createContext,
  useEffect,
  useState,
} from 'react';
import { users, type User } from '../data/user-mock.data';

// interface UserContextProps { //?? otra forma
//children:React.ReactNode
// }

type AuthStatus = 'authenticated' | 'not-authenticated' | 'checking';

interface UserContextProps {
  authStatus: AuthStatus;
  user: User | null;
  isAuthenticated: boolean;

  //methods
  login: (userId: number) => void;
  logout: () => void;
}

export const UserContext = createContext({} as UserContextProps);

export const UserContextProvider = ({ children }: PropsWithChildren) => {
  const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');
  const [user, setUser] = useState<User | null>(null);

  const HandleLogin = (UserId: number) => {
    const user = users.find((user) => user.id === UserId);
    if (!user) {
      console.log(`User not found ${UserId}`);
      setUser(null);
      setAuthStatus('not-authenticated');
      return false;
    }
    setUser(user);
    setAuthStatus('authenticated');
    localStorage.setItem('userId', UserId.toString());
    return true;
  };

  const HandleLogout = () => {
    console.log('logout');
    setAuthStatus('not-authenticated');
    setUser(null);
    localStorage.removeItem('userId');
  };

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    if (storedUserId) {
      HandleLogin(+storedUserId);
      return;
    }
    HandleLogout();
  }, []);
  return (
    <UserContext
      value={{
        authStatus: authStatus,
        isAuthenticated: authStatus === 'authenticated',
        user: user,
        login: HandleLogin,
        logout: HandleLogout,
      }}
    >
      {children}
    </UserContext>
  );
};
