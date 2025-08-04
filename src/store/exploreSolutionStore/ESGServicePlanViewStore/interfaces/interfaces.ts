import {ESGServicePlanViewType} from '../../../../types/interfaces';

export interface ESGServicePlanViewStoreState {
  ESGServicePlan: ESGServicePlanViewType[];
  isLoading: boolean;
  validateNameLoading: boolean;
  error: string | null;
  hasFetchedESGServicePlanViews: boolean;
  fetchESGServicePlanView: (
    companyId: string
  ) => Promise<ESGServicePlanViewType[] | null>;
  deleteESGServicePlan: (id: string) => Promise<any>;
}
