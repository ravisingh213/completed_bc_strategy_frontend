import {GetCOSolutionResponse} from '../../../types/interfaces';
import urlConfig from '../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../api/axiosInstance';

const CarbonOffsetService = {
  getCOSolutions: async (
    companyId: any,
    userId: any,
    category?: string,
    solutionId?: string,
    search?: string
  ): Promise<GetCOSolutionResponse> => {
    try {
      let url = urlConfig?.carbonOffset?.carbonOffsetList;
      const params = new URLSearchParams();

      if (category) params.append('category', category);
      if (solutionId?.trim())
      params.append('carbonOffsetSolutionId', solutionId.trim());
    if (search?.trim()) params.append('search', search.trim());
      if (companyId) params.append('companyId', companyId);
      if (userId) params.append('userId', userId);

      const queryString = params.toString();
      if (queryString) url += `?${queryString}`;

      const response = await axiosInstance.get(url);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getCarbonOffsetsCategories: async (): Promise<any> => {
    try {
      const response = await axiosInstance.get(
        urlConfig?.carbonOffset?.carbonOffsetCategories
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addCarbonOffsetSolutionPlan: async (values: any): Promise<any> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.carbonOffset?.addCarbonOffsetPlan,
        values
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default CarbonOffsetService;
