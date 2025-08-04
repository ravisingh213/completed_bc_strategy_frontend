import {create} from 'zustand';

import CarbonCreditsPlanViewService from '../../../helper/services/exploreSolution/carbonCreditsPlanView.service';
import {CarbonCreditsPlanViewType} from '../../../types/interfaces';

import {CarbonCreditsPlanViewStoreState} from './interfaces/interfaces';

const useCarbonCreditsPlanViewStore = create<CarbonCreditsPlanViewStoreState>(
  (set) => ({
    carbonCreditsPlan: [],
    isLoading: false,
    validateNameLoading: false,
    error: null,
    hasFetchedCarbonCreditsPlanViews: false,
    fetchCarbonCreditsPlanView: async (
      companyId: string
    ): Promise<CarbonCreditsPlanViewType[] | any> => {
      set({isLoading: true, error: null});
      try {
        const response: any =
          await CarbonCreditsPlanViewService.getCarbonCreditsPlan(companyId);
        set({carbonCreditsPlan: response?.data, isLoading: false});

        return response?.data;
      } catch (error: any) {
        set({error: 'Failed to fetch carbonCreditsPlan', isLoading: false});

        throw new Error(error?.message);
      }
    },

    deleteCarbonCreditPlan: async (id: string): Promise<any> => {
      set({isLoading: true, error: null});
      try {
        const response =
          await CarbonCreditsPlanViewService.deleteCarbonCreditPlan(id);

        set((state: any) => ({
          carbonCreditsPlan: state.carbonCreditsPlan.filter(
            (carbonCredit: any) => carbonCredit._id !== id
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

export default useCarbonCreditsPlanViewStore;
