import {FrameworkPayload, GetFrameworksResponse, AddFrameworksResponse, UpdateFrameworkPayload, DeleteFrameworksResponse, UpdateFrameworkResponse, FrameworkStatusPayload} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const FrameworkService = {
  getFramework: async (): Promise<GetFrameworksResponse> => {
    try {
      const response = await axiosInstance.get(urlConfig?.framework?.getFrameworks);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addFramework: async (data: FrameworkPayload): Promise<AddFrameworksResponse | any> => {
    try {
      const response = await axiosInstance.post(urlConfig?.framework?.addFramework, data);
      
      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  updateFramework: 
  async (_id: string, data: UpdateFrameworkPayload): Promise<UpdateFrameworkResponse | any> => {
    try {
      const response = await axiosInstance.put(`${urlConfig?.framework?.updateFramework}${_id}`, data);

      return response?.data;
    }
    catch (error: any | null) {
        throw error || 'Oops something went wrong!';
    }
  },

  deleteFramework: async (_id: string): Promise<DeleteFrameworksResponse> => {
    try {
      const response = await axiosInstance.delete(urlConfig?.framework?.deleteFramework + _id);

      return response?.data;
    }
    catch (error: any | null) {
       throw error || 'Oops something went wrong!';
    }
  },

  GetActiveFrameworks: async (): Promise<GetFrameworksResponse> => {
    try {
      const response = await axiosInstance.get(urlConfig?.framework?.getActiveFrameworks);

      return response?.data;
    }
    catch (error: any | null) {
     throw error || 'Oops something went wrong!';
    }
  },

  updateStatusFramework: async (
    _id: string,
    data: FrameworkStatusPayload
  ): Promise<UpdateFrameworkResponse | any> => {
    try {
      const response = await axiosInstance.put(`${urlConfig?.framework?.updateFrameworkStatus}${_id}`, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default FrameworkService;