import urlConfig from '../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../api/axiosInstance';

const EsgServicePlanViewService = {
  getEsgServicePlan: async (companyId: string): Promise<any> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.esgService?.esgServicePlans}/${companyId}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },
  deleteesgServicePlan: async (id: string): Promise<any> => {
    try {
      const response = await axiosInstance.delete(
        urlConfig?.esgService?.deleteesgServicePlan + id
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default EsgServicePlanViewService;
