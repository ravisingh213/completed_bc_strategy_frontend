import urlConfig from '../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../api/axiosInstance';

const CarbonCreditService = {
  getCarbonCredits: async (
    companyId: any,
    userId: any,
    category?: any,
    location?: any,
    creditId?: any,
    search?: any,
    projectType?: any
  ): Promise<any> => {
    try {
      let url = urlConfig?.carbonCredit?.carbonCreditList;
      const params = new URLSearchParams();
      if (companyId) params.append('companyId', companyId);
      if (userId) params.append('userId', userId);
      if (category) params.append('category', category);
      if (location) params.append('location', location);
      if (creditId) params.append('carbonCreditsId ', creditId);
      if (search) params.append('search', search);
      if (projectType) params.append('projectType', projectType);

      const queryString = params.toString();
      if (queryString) url += `?${queryString}`;

      const response = await axiosInstance.get(url);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addCarbonCreditPlan: async (values: any): Promise<any> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.carbonCredit?.addCreditPlan,
        values
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default CarbonCreditService;
