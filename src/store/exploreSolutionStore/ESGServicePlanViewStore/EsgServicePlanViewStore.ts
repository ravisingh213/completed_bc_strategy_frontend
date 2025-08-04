import {create} from 'zustand';

import ESGServicePlanViewService from '../../../helper/services/exploreSolution/ESGSevicePlanView.service';
import {ESGServicePlanViewType} from '../../../types/interfaces';

import {ESGServicePlanViewStoreState} from './interfaces/interfaces';

const useESGServicePlanViewStore = create<ESGServicePlanViewStoreState>(
  (set) => ({
    ESGServicePlan: [],
    isLoading: false,
    validateNameLoading: false,
    error: null,
    hasFetchedESGServicePlanViews: false,
    fetchESGServicePlanView: async (
      companyId: string
    ): Promise<ESGServicePlanViewType[] | any> => {
      set({isLoading: true, error: null});
      try {
        const response: any =
          await ESGServicePlanViewService.getEsgServicePlan(companyId);
        set({ESGServicePlan: response?.data, isLoading: false});

        return response?.data;
      } catch (error: any) {
        set({error: 'Failed to fetch ESGServicePlan', isLoading: false});

        throw new Error(error?.message);
      }
    },
    deleteESGServicePlan: async (id: string): Promise<any> => {
      set({isLoading: true, error: null});
      try {
        const response =
          await ESGServicePlanViewService.deleteesgServicePlan(id);

        set((state: any) => ({
          ESGServicePlan: state.ESGServicePlan.filter(
            (EsgServicePlan: any) => EsgServicePlan._id !== id
          ),
          isLoading: false,
          error: null
        }));

        return response;
      } catch (error: any) {
        set({
          isLoading: false,
          error: error?.message || 'Failed to delete plan'
        });

        throw new Error(error?.message || 'Failed to delete plan');
      }
    }
  })
);

export default useESGServicePlanViewStore;
