import {CarbonCreditsPlanViewType} from '../../../../types/interfaces';

export interface CarbonCreditsPlanViewStoreState {
  carbonCreditsPlan: CarbonCreditsPlanViewType[];
  isLoading: boolean;
  validateNameLoading: boolean;
  error: string | null;
  hasFetchedCarbonCreditsPlanViews: boolean;
  fetchCarbonCreditsPlanView: (
    companyId: string
  ) => Promise<CarbonCreditsPlanViewType[] | null>;
  deleteCarbonCreditPlan: (id: string) => Promise<any>;
}
