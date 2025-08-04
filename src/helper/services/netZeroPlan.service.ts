import {NetZeroPlanResponseType} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const NetZeroPlanService = {
  getNetZeroPlan: async (
    companyId: string,
    userId: string,
    solutionType: string
  ): Promise<NetZeroPlanResponseType> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.netZeroPlan?.getNetZeroPlan}solutionType=${solutionType}&companyId=${companyId}&userId=${userId}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};
export default NetZeroPlanService;
