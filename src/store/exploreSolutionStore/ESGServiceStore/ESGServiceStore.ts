import {create} from 'zustand';

import ESGServicesService from '../../../helper/services/exploreSolution/ESGService.service';

import {ESGServiceState} from './interfaces/Interfaces';

const useESGServiceStore = create<ESGServiceState>((set) => ({
  ESGServices: [],
  ESGServicesPlans: [],
  isLoading: false,
  ESGServicesPlanLoading: false,
  error: null,
  hasFetchedESGSCategories: false,

  fetchESGServices: async (
    companyId: string,
    userId: string,
    esgPillarId?: string,
    actionItemId?: string,
    projectTypeId?: string,
    esgServiceId?: string,
    search?: string
  ) => {
    set({isLoading: true, error: null});

    try {
      const response = await ESGServicesService.getESGServices(
        companyId,
        userId,
        esgPillarId,
        actionItemId,
        projectTypeId,
        esgServiceId,
        search
      );
      const data: any[] = response?.data;

      set({
        ESGServices: data,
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

  addESGServicePlan: async (values: any): Promise<any> => {
    set({ESGServicesPlanLoading: true, error: null});
    try {
      const response = await ESGServicesService.addESGServicePlan(values);

      const newPlan = response.data;
      set((state: any) => ({
        ESGServicesPlans: [newPlan, ...state.ESGServicesPlans],
        ESGServicesPlanLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add solution plan',
        ESGServicesPlanLoading: false
      });

      throw new Error(error?.message || 'Failed to add solution plan');
    }
  }
}));

export default useESGServiceStore;
