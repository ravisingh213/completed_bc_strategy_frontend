import {
  ESGCategoryCount,
  NetZeroPlanProjectType
} from '../../../types/interfaces';

export interface NetZeroPlanState {
  netZeroPlan: NetZeroPlanProjectType[];
  esgCategoryCount: {
    social: ESGCategoryCount;
    governance: ESGCategoryCount;
    environment: ESGCategoryCount;
  };
  isLoading: boolean;
  error: string | null;
  hasNetZeroPlan: boolean;
  fetchNetZeroPlan: (
    companyId: string,
    userId: string,
    solutionType: string
  ) => Promise<NetZeroPlanProjectType[] | null>;
}
