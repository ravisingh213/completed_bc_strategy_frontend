import {create} from 'zustand';

import {Categories} from '../../../enums/Enums';
import CarbonCreditService from '../../../helper/services/exploreSolution/carbonCredit.service';
import CarbonCreditsCategoryService from '../../../helper/services/exploreSolution/masterServices/carbonCreditsCategory.service';

import {CarbonCreditState} from './interfaces/Interfaces';

const useCarbonCreditStore = create<CarbonCreditState>((set) => ({
  categories: {
    [Categories.ENVIRONMENT]: '',
    [Categories.SOCIAL]: '',
    [Categories.GOVERNANCE]: ''
  },
  carbonCredits: [],
  carbonCreditPlans: [],
  isLoading: false,
  carbonCreditPlanLoading: false,
  error: null,
  hasFetchedCategories: false,

  fetchCategories: async () => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasFetchedCategories) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response =
        await CarbonCreditsCategoryService.getCarbonCreditsCategories();
      set({
        categories: response.data,
        isLoading: false,
        hasFetchedCategories: true
      });
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch categories',
        isLoading: false
      });
      throw new Error(error?.message || 'Failed to fetch categories');
    }
  },

  fetchCarbonCredits: async (
    companyId: any,
    userId: any,
    category: any,
    location?: any,
    creditId?: any,
    search?: any,
    projectType?: any
  ) => {
    set({isLoading: true, error: null});
    try {
      const response = await CarbonCreditService.getCarbonCredits(
        companyId,
        userId,
        category,
        location,
        creditId,
        search,
        projectType
      );
      const data: any[] = response?.data;

      set({
        carbonCredits: data,
        isLoading: false
      });

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch carbon credits',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch carbon credits');
    }
  },

  addCarbonCreditPlan: async (values: any): Promise<any> => {
    set({carbonCreditPlanLoading: true, error: null});
    try {
      const response = await CarbonCreditService.addCarbonCreditPlan(values);

      const newPlan = response.data;
      set((state: any) => ({
        carbonCreditPlans: [newPlan, ...state.carbonCreditPlans],
        carbonCreditPlanLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add solution plan',
        carbonCreditPlanLoading: false
      });

      throw new Error(error?.message || 'Failed to add solution plan');
    }
  }
}));

export default useCarbonCreditStore;
