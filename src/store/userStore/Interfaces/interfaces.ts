import {
  GetTimezoneType,
  GetUserType,
  TimezoneType
} from '../../../types/interfaces';

export interface UserState {
  user: GetUserType;
  company: any;
  token: string;
  isLoading: boolean;
  error: string | null;
  hasFetchedUser: boolean;
  hasFetchedCompany: boolean;
  fetchUser: (token: string) => Promise<GetUserType>;
  fetchCompanyDetails: (token: string) => Promise<any>;
  setToken: (token: string) => void;
  fetchTimezone: () => Promise<GetTimezoneType>;
  isTimezoneLoading: boolean;
  hasFetchedTimezone: boolean;
  timezone: TimezoneType[] | [];
  errorInTimezone: string | null;
}
