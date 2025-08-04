import urlConfig from '../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../api/axiosInstance';

const ESGServicesService = {

  getESGServices: async (
    companyId: string,
    userId: string,
    esgPillarId?: string,
    actionItemId?: string,
    projectTypeId?: string,
    esgServiceId?: string,
    search?: string
  ): Promise<any> => {
    try {
      let url = urlConfig?.esgService?.esgServiceList;
      const params = new URLSearchParams();
  
      if (companyId) params.append('companyId', companyId);
      if (userId) params.append('userId', userId);
      if (esgPillarId) params.append('esgPillarId', esgPillarId);
      if (actionItemId) params.append('actionItemId', actionItemId);
      if (projectTypeId) params.append('projectTypeId', projectTypeId);
      if (esgServiceId) params.append('esgServiceId', esgServiceId);
      if (search) params.append('search', search);
  
      const queryString = params.toString();
      if (queryString) url += `?${queryString}`;
  
      const response = await axiosInstance.get(url);
  
      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },
  

  addESGServicePlan: async (values: any): Promise<any> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.esgService?.addEsgServicePlans,
        values
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default ESGServicesService;
