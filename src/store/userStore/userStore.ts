import {create} from 'zustand';

import UserService from '../../helper/services/user.service';
import {
  GetTimezoneType,
  GetUserType,
  TimezoneType
} from '../../types/interfaces';

import {UserState} from './Interfaces/interfaces';

const useUserStore = create<UserState>((set, get) => ({
  user: {
    _id: '',
    firstName: '',
    lastName: '',
    designation: 0,
    mobile: '',
    email: '',
    company: '',
    isActive: false,
    isDeleted: false,
    isCompanyAdmin: false,
    auth0UserId: '',
    permissions: []
  },
  company: {},
  token: '',
  isLoading: false,
  isTimezoneLoading: false,
  error: null,
  hasFetchedUser: false,
  hasFetchedTimezone: false,
  hasFetchedCompany: false,
  timezone: [],
  errorInTimezone: null,

  fetchUser: async (token: string): Promise<GetUserType | any> => {
    set({isLoading: true, error: null});

    try {
      const response = await UserService.getUser(token);

      const data: GetUserType = response?.data;
      set({user: data, hasFetchedUser: true});

      return response;
    } catch (error: any) {
      set({error: error.message || 'Failed to fetch User'});
      console.error('Error fetching User:', error);
      throw new Error(error?.message || 'Failed to fetch User');
    } finally {
      if (get().hasFetchedCompany) {
        set({isLoading: false});
      }
    }
  },

  fetchCompanyDetails: async (id: string): Promise<any> => {
    set({isLoading: true, error: null});
    set((state) => {
      if (state.hasFetchedCompany) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await UserService.getCompanyDetails(id);
      const data: any = response.data;
      set({company: data, isLoading: false, hasFetchedCompany: true});

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to fetch User',
        isLoading: false
      });
      console.error('Error fetching User:', error);
      throw new Error(error?.message || 'Failed to fetch User');
    } finally {
      if (get().hasFetchedUser) {
        set({isLoading: false});
      }
    }
  },

  fetchTimezone: async (): Promise<GetTimezoneType | any> => {
    set({isTimezoneLoading: true, hasFetchedTimezone: false});
    set((state) => {
      if (state.hasFetchedTimezone) {
        return {isTimezoneLoading: false};
      }

      return state;
    });
    try {
      const response = await UserService.getTimezone();
      const data: TimezoneType[] = response?.data;

      set({timezone: data, isTimezoneLoading: false, hasFetchedTimezone: true});

      return response;
    } catch (error: any) {
      set({errorInTimezone: error.message || 'Failed to fetch Timezone'});
      console.error('Failed to fetch Timezone', error);
      throw new Error(error?.message || 'Failed to fetch Timezone');
    }
  },

  setToken: (token: string) => {
    set({token});
  }
}));

export const getUserState = (): UserState => {
  return useUserStore.getState();
};

export default useUserStore;
