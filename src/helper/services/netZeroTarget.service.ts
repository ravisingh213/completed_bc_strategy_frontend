import {
  AddNetZeroTargetTypePayload,
  NetZeroTargetEmissionByPeriodResponse,
  NetZeroTargetEmissionReductionTimelineResponse,
  NetZeroTargetResponse,
  updateNetZeroTargetTypePayload
} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const NetZeroTargetService = {
  getNetZeroTarget: async (
    _id: string
  ): Promise<NetZeroTargetResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.netZeroTarget?.getNetZeroTarget}companyId=${_id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addNetZeroTarget: async (
    data: AddNetZeroTargetTypePayload
  ): Promise<NetZeroTargetResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.netZeroTarget?.addNetZeroTarget, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  updateNetZeroTarget: async (
    _id: string,
    data: updateNetZeroTargetTypePayload
  ): Promise<NetZeroTargetResponse> => {
    try {
      const response = await axiosInstance.put(`${urlConfig?.netZeroTarget?.updateNetZeroTarget}${_id}`, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getNetZeroTargetEmissionReductionTimeline: async (
    _id: string
  ): Promise<NetZeroTargetEmissionReductionTimelineResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.netZeroTarget?.getEmissionReductionTimeline}companyId=${_id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getNetZeroTargetEmissionByPeriod: async (
    _id: string
  ): Promise<NetZeroTargetEmissionByPeriodResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.netZeroTarget?.getEmissionByPeriod}${_id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};
export default NetZeroTargetService;
