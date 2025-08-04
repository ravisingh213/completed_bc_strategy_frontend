import {useMemo} from 'react';

const useIsAdminFind = (user: any): boolean => {
  return useMemo(() => {
    return user?.email?.includes('@bharatcarbon.earth') ?? false;
  }, [user]);
};

export default useIsAdminFind;