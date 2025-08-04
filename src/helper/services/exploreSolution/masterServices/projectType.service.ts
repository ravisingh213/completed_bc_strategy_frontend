import {
  AddESGProjectTypeResponse,
  DeleteESGProjectTypeResponse,
  ESGProjectTypePayload,
  GetESGProjectTypeResponse,
  UpdateESGProjectTypePayload,
  UpdateESGProjectTypeResponse
} from '../../../../types/interfaces';
import urlConfig from '../../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../../api/axiosInstance';

const ESGProjectTypeService = {
   getESGProjectType:
    async (): Promise<GetESGProjectTypeResponse> => {
      try {
        const response = await axiosInstance.get(urlConfig?.esgProjectType?.getEsgProjectTypes);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    },

   addESGProjectType: async (
    payload: ESGProjectTypePayload
  ): Promise<AddESGProjectTypeResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.esgProjectType?.addEsgProjectType, payload);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateESGProjectType: async (
    _id: string,
    payload: UpdateESGProjectTypePayload
  ): Promise<UpdateESGProjectTypeResponse> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.esgProjectType?.updateEsgProjectType}${_id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   deleteESGProjectType: async (
    _id: string
  ): Promise<DeleteESGProjectTypeResponse> => {
    try {
      const response = await axiosInstance.delete(`${urlConfig?.esgProjectType?.deleteEsgProjectType}${_id}`);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   getESGProjectTypeDropdown:
    async (): Promise<GetESGProjectTypeResponse> => {
      try {
        const response = await axiosInstance.get(urlConfig?.esgProjectType?.getActiveEsgProjectTypes);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    }
};

export default ESGProjectTypeService;
