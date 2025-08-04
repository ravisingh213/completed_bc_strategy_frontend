import {
  AddESGActionItemResponse,
  DeleteESGActionItemResponse,
  ESGActionItemPayload,
  GetESGActionItemResponse,
  GetESGPillarResponse,
  UpdateESGActionItemPayload,
  UpdateESGActionItemResponse
} from '../../../../types/interfaces';
import urlConfig from '../../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../../api/axiosInstance';

const ESGActionItemService = {
  getEsgActionItems: async (): Promise<GetESGActionItemResponse> => {
    try {
      const response = await axiosInstance.get(
        urlConfig?.esgServiceActionItems?.esgServiceActionItems
      );

        return response?.data;
      } catch (error: any | null) {
        throw error || 'An unknown error occurred';
      }
    },

  addEsgActionItem: async (
    payload: ESGActionItemPayload
  ): Promise<AddESGActionItemResponse> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.esgServiceActionItems?.addEsgServiceActionItem,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'An unknown error occurred';
    }
  },

  updateEsgActionItem: async (
    _id: string,
    payload: UpdateESGActionItemPayload
  ): Promise<UpdateESGActionItemResponse> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.esgServiceActionItems?.updateEsgServiceActionItem}${_id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'An unknown error occurred';
    }
  },

  deleteEsgActionItem: async (
    _id: string
  ): Promise<DeleteESGActionItemResponse> => {
    try {
      const response = await axiosInstance.delete(
        `${urlConfig?.esgServiceActionItems?.deleteEsgServiceActionItem}${_id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'An unknown error occurred';
    }
  },

  getEsgPillarDropDown: async (): Promise<GetESGPillarResponse> => {
    try {
      const response = await axiosInstance.get(
        urlConfig?.esgServiceActionItems?.getActiveEsgPillars
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'An unknown error occurred';
    }
  },

  getEsgActionItemsByPillar: async (
    _id: string
  ): Promise<GetESGActionItemResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.esgServiceActionItems?.getActionItemsByPillar}/${_id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default ESGActionItemService;
