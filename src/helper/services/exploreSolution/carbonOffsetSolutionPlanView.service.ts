import urlConfig from '../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../api/axiosInstance';

const CarbonOffsetSolutionService = {
  getCarbonOffsetSolutionPlan: async (companyId: string): Promise<any> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.carbonOffset?.carbonOffsetPlans}/${companyId}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  deleteCarbonOffsetPlan: async (id: string): Promise<any> => {
    try {
      const response = await axiosInstance.delete(
        urlConfig?.carbonOffset?.deleteCreditPlan + id
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};
export default CarbonOffsetSolutionService;
