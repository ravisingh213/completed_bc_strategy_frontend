import {
  GetStakeholdersResponse,
  AddStakeholderResponse,
  StakeholderPayload,
  UpdateStakeholderPayload,
  UpdateStakeholderResponse,
  getStakeholdersGroupsAndTemplatesResponse
} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const StakeholderService = {
  getStakeholders: async (): Promise<GetStakeholdersResponse> => {
    try {
      const response = await axiosInstance.get(
        urlConfig?.stakeholder?.getStakeholders
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addStakeholder: async (
    data: StakeholderPayload
  ): Promise<AddStakeholderResponse> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.stakeholder?.addStakeholder,
        data
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  updateStakeholder: async (
    _id: string,
    data: UpdateStakeholderPayload
  ): Promise<UpdateStakeholderResponse> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.stakeholder?.updateStakeholder}${_id}`,
        data
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getStakeholdersGroupsAndTemplates: async (
    _id: string,
    token: string
  ): Promise<getStakeholdersGroupsAndTemplatesResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.stakeholder?.getStakeholderGroupAndTemplate}${_id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },
  templateDelete: async (id: string): Promise<any> => {
    try {
      const response = await axiosInstance.delete(
        urlConfig?.stakeholder?.teplateDelete + id
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default StakeholderService;
