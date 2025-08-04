import {GetCOSolutionResponse} from '../../../../types/interfaces';

export interface CarbonOffsetState {
  cOSolutions: any[];
  cOSolutionPlans: any[];
  isLoading: boolean;
  cOSolutionPlansLoading: boolean;
  error: string | null;
  hasFetchedCOSolutions: boolean;
  hasFetchedCOSolutionPlans: boolean;

  fetchCOSolutions: (
    companyId: string,
    userId: string,
    category?: string,
    solutionId?: string,
    search?: string
  ) => Promise<GetCOSolutionResponse | null>;
  addCarbonOffsetSolutionplan: (values: any) => Promise<any>;
}
