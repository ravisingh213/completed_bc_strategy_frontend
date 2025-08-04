import urlConfig from '../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../api/axiosInstance';

const CarbonCreditsPlanViewService = {
  getCarbonCreditsPlan: async (companyId: string): Promise<any> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.carbonCredit?.carbonCreditPlans}/${companyId}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  deleteCarbonCreditPlan: async (id: string): Promise<any> => {
    try {
      const response = await axiosInstance.delete(
        urlConfig?.carbonCredit?.deleteCreditPlan + id
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default CarbonCreditsPlanViewService;
