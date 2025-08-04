import {CarbonOffsetSolutionPlanViewType} from '../../../../types/interfaces';

export interface CarbonOffsetSolutionPlanViewStoreState {
  carbonOffsetSolutionPlan: CarbonOffsetSolutionPlanViewType[];
  isLoading: boolean;
  validateNameLoading: boolean;
  error: string | null;
  hasFetchedCarbonOffsetSolutionPlanViews: boolean;
  fetchCarbonOffsetSolutionPlanView: (
    companyId: string
  ) => Promise<CarbonOffsetSolutionPlanViewType[] | null>;
  deleteCarbonOffsetPlan: (id: string) => Promise<any>;
}
