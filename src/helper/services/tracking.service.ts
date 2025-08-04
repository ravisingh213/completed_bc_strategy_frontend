import {
  GetCompletedCampaignResponse,
  GetTrackingType
} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const TrackingService = {
  getCompletedCampaign:
    async (companyId: string): Promise<GetCompletedCampaignResponse> => {
      try {
        const response = await axiosInstance.get(`${urlConfig?.tracking?.getCompledetCampaigns}${companyId}`);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    },

  getTracking: async (id: string): Promise<GetTrackingType> => {
    try {
      const response = await axiosInstance.get(`${urlConfig?.tracking?.getTracking}${id}`);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default TrackingService;
