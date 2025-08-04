import {
  AddESGPillarResponse,
  DeleteESGPillarResponse,
  ESGPillarPayload,
  GetESGPillarResponse,
  UpdateESGPillarPayload,
  UpdateESGPillarResponse
} from '../../../../types/interfaces';
import urlConfig from '../../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../../api/axiosInstance';

const ESGPillarMasterService = {
   getESGPillarMaster:
    async (): Promise<GetESGPillarResponse> => {
      try {
        const response = await axiosInstance.get(urlConfig?.esgServicePillars?.getEsgServicePillars);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    },

   addESGPillarMaster: async (
    payload: ESGPillarPayload
  ): Promise<AddESGPillarResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.esgServicePillars?.addEsgServicePillar, payload);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateESGPillarMaster: async (
    _id: string,
    payload: UpdateESGPillarPayload
  ): Promise<UpdateESGPillarResponse> => {
    try {
      const response = 
      await axiosInstance.put(`${urlConfig?.esgServicePillars?.updateEsgServicePillar}${_id}`, payload);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   deleteESGPillarMaster: async (
    _id: string
  ): Promise<DeleteESGPillarResponse> => {
    try {
      const response = await axiosInstance.delete(`${urlConfig?.esgServicePillars?.deleteEsgServicePillar}${_id}`);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default ESGPillarMasterService;
