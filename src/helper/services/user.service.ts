/* eslint-disable no-console */
import axios from 'axios';

import {
  GetCategoryResponse,
  GetTimezoneType,
  GetUserResponse
} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const processEnv = process.env;

const UserService = {
  getUser: async (token: string): Promise<GetUserResponse> => {
    try {
      const response = await axios.get(
        `${processEnv.REACT_APP_ME_API_URL}${urlConfig?.user?.getUser}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getCompanyDetails: async (id: string): Promise<GetUserResponse> => {
    try {
      const response = await axiosInstance.get(
        `${processEnv.REACT_APP_ME_API_URL}${urlConfig?.user?.getCompany}` + id
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getTimezone: async (): Promise<GetTimezoneType> => {
    try {
      const response = await axiosInstance.get(urlConfig?.user?.getTimeZones);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getCompanyCategory: async (token: string): Promise<GetCategoryResponse> => {
    try {
      const response = await axios.get(
        `${processEnv.REACT_APP_ME_API_URL}${urlConfig?.dropdownCategory?.category}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default UserService;
