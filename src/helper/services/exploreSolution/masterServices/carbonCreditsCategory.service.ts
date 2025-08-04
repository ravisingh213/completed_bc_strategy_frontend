import {
  GetCarbonCreditsCategoryTypeResponse
} from '../../../../types/interfaces';
import urlConfig from '../../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../../api/axiosInstance';

const CarbonCreditsCategoryService = {
  getCarbonCreditsCategories:
    async (): Promise<GetCarbonCreditsCategoryTypeResponse> => {
      try {
        const response = await axiosInstance.get(
          urlConfig?.carbonCredit?.getCreditCategories
        );

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    }
};

export default CarbonCreditsCategoryService;
