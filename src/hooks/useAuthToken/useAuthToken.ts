import {useAuth0} from '@auth0/auth0-react';
import {jwtDecode} from 'jwt-decode';
import {useEffect, useState} from 'react';

import useUserStore from '../../store/userStore/userStore';

import {useAuthTokenType} from './interfaces';

export const useAuthToken = (): useAuthTokenType => {
  const [userToken, setUserToken] = useState<string | undefined>(undefined);
  const [userData, setUserData] = useState<any>({});
  const [isTokenValid, setIsTokenValid] = useState<boolean>(false);
  const  {isLoading, isAuthenticated, getIdTokenClaims, loginWithRedirect} = useAuth0();
  const {setToken} = useUserStore();

  useEffect(() => {
    const processAuthToken = async () => {
      try {
        if (!isAuthenticated) {
          await loginWithRedirect({appState: {returnTo: window.location.pathname}});

          return;
        }
        const sessionToken = await getIdTokenClaims();
        const fallbackToken = sessionToken?.__raw;
        if (!fallbackToken) throw new Error('Token is missing');
        
        setUserToken(fallbackToken);
        setToken(fallbackToken);
        setUserData(jwtDecode(fallbackToken));
        setIsTokenValid(true);
        localStorage.setItem('token', fallbackToken);
        localStorage.setItem('isLogged', 'true');
      } catch(error) {
        console.error('Error during token processing:', error);
        await loginWithRedirect({appState: {returnTo: window.location.pathname}});
      }
    };
    if(!isLoading){
        void processAuthToken();
    }
  }, [getIdTokenClaims, loginWithRedirect, isLoading, isAuthenticated, userToken]);

  return {userToken, userData, isTokenValid};
};
