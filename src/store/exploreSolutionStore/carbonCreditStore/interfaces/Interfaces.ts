import {carbonCreditsCategoryType} from '../../../../types/interfaces';

export interface CarbonCreditState {
  categories: carbonCreditsCategoryType;
  carbonCredits: any[];
  carbonCreditPlans: any[];
  isLoading: boolean;
  carbonCreditPlanLoading: boolean;
  error: string | null;
  hasFetchedCategories: boolean;
  fetchCategories: () => Promise<void>;
  fetchCarbonCredits: (
    companyId: string,
    userId: string,
    category?: string,
    address?: string,
    creditId?: string,
    search?: string,
    projectType?: string
  ) => Promise<any | null>;
  addCarbonCreditPlan: (values: any) => Promise<any>;
}
