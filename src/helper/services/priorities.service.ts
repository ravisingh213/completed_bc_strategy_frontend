import {
  ErrorResponse,
  GetESGActionItemResponse,
  HighImpactAreaResponseType,
  SuccessResponse
} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance, bcvAxiosInstance} from '../api/axiosInstance';

const PriorityService = {
  getFinancialYears: async (): Promise<any> => {
    try {
      const response = await axiosInstance.get(urlConfig?.priorities?.getFinancialYears);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getActionItems: async (): Promise<any> => {
    try {
      const response = await axiosInstance.get(
        urlConfig?.priorities?.getActionItems
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getSDGGoals: async (): Promise<any> => {
    try {
      const response = await axiosInstance.get(urlConfig?.priorities?.getSdgGoals);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getUpdatedActionItems: async (): Promise<any | any> => {
    try {
      const response = await axiosInstance.get(urlConfig?.priorities?.getUpdatedActionItems);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addSDGInActionItem: async (data: any): Promise<any | any> => {
    try {
      const response = await axiosInstance.post(urlConfig?.priorities?.addSdgInActionItem, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  updateSDGInActionItem: async (
    _id: string,
    data: any
  ): Promise<any | any> => {
    try {
      const response = await axiosInstance.put(`${urlConfig?.priorities?.updateSdgInActionItem}${_id}`, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  deleteSDGInActionItem: async (_id: string): Promise<any> => {
    try {
      const response = await axiosInstance.delete(urlConfig?.priorities?.deleteSdgInActionItem + _id);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  GetActivePillars: async (): Promise<any> => {
    try {
      const response = await axiosInstance.get(urlConfig?.priorities?.getActivePillars);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addPriority: async (
    data: any
  ): Promise<SuccessResponse | any | ErrorResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.priorities?.addPriority, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  GetPriorities: async (year: string, companyId: string): Promise<any> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.priorities?.getPriorities}${year}/${companyId}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  GetEmissions: async (
    year: string,
    companyId: string
  ): Promise<HighImpactAreaResponseType> => {
    try {
      const response = await bcvAxiosInstance.get(
        `${urlConfig?.priorities?.getEmissions}${companyId}/${year}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  GetIntensities: async (
    year: string,
    companyId: string
  ): Promise<HighImpactAreaResponseType> => {
    try {
      const response = await bcvAxiosInstance.get(
        `${urlConfig?.priorities?.getIntensities}${companyId}/${year}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  GetConsumptions: async (
    year: string,
    companyId: string
  ): Promise<HighImpactAreaResponseType> => {
    try {
      const response = await bcvAxiosInstance.get(
        `${urlConfig?.priorities?.getConsumptions}${companyId}/${year}`
      );

      return response?.data;
    } catch (error: any | null) {
      
      throw error || 'Oops something went wrong!';
    }
  },

  getEsgActionItemsByPillar: async (
    _id: string
  ): Promise<GetESGActionItemResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.priorities?.getActionItemsByPillar}/${_id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default PriorityService;
