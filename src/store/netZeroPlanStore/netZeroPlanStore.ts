import {create} from 'zustand';

import NetZeroPlanService from '../../helper/services/netZeroPlan.service';
import {NetZeroPlanProjectType} from '../../types/interfaces';

import {NetZeroPlanState} from './interfaces/interfaces';

const useNetZeroPlanStore = create<NetZeroPlanState | any>((set) => ({
  netZeroPlan: [],
  esgCategoryCount: {
    social: {
      Count: 0,
      Completed: 0,
      Ongoing: 0
    },
    governance: {
      Count: 0,
      Completed: 0,
      Ongoing: 0
    },
    environment: {
      Count: 0,
      Completed: 0,
      Ongoing: 0
    }
  },
  isLoading: false,
  error: null,
  hasNetZeroPlan: false,
  fetchNetZeroPlan: async (
    companyId: string,
    userId: string,
    solutionType: string
  ): Promise<NetZeroPlanProjectType[] | null> => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasNetZeroPlan) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await NetZeroPlanService.getNetZeroPlan(
        companyId,
        userId,
        solutionType
      );

      const data = response?.data?.list;

      set({
        netZeroPlan: data,
        esgCategoryCount: response?.data?.esgCategoryCount,
        isLoading: false,
        hasNetZeroPlan: true
      });

      return response?.data?.list;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch net zero plan',
        isLoading: false,
        hasNetZeroPlan: false
      });

      throw new Error(error?.message || 'Failed to fetch net zero plan');
    }
  }
}));

export default useNetZeroPlanStore;
