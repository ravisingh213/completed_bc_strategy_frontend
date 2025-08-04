import {create} from 'zustand';

import CarbonOffsetSolutionPlanViewService from '../../../helper/services/exploreSolution/carbonOffsetSolutionPlanView.service';
import {CarbonOffsetSolutionPlanViewType} from '../../../types/interfaces';

import {CarbonOffsetSolutionPlanViewStoreState} from './interfaces/interfaces';

const useCarbonOffsetSolutionPlanViewStore =
  create<CarbonOffsetSolutionPlanViewStoreState>((set) => ({
    carbonOffsetSolutionPlan: [],
    isLoading: false,
    validateNameLoading: false,
    error: null,
    hasFetchedCarbonOffsetSolutionPlanViews: false,
    fetchCarbonOffsetSolutionPlanView: async (
      companyId: string
    ): Promise<CarbonOffsetSolutionPlanViewType[] | any> => {
      set({isLoading: true, error: null});
      try {
        const response: any =
          await CarbonOffsetSolutionPlanViewService.getCarbonOffsetSolutionPlan(
            companyId
          );
        set({carbonOffsetSolutionPlan: response?.data, isLoading: false});

        return response?.data;
      } catch (error: any) {
        set({
          error: 'Failed to fetch carbonOffsetSolutionPlan',
          isLoading: false
        });

        throw new Error(error?.message);
      }
    },
    deleteCarbonOffsetPlan: async (id: string): Promise<any> => {
      set({isLoading: true, error: null});
      try {
        const response =
          await CarbonOffsetSolutionPlanViewService.deleteCarbonOffsetPlan(id);

        set((state: any) => ({
          carbonOffsetSolutionPlan: state.carbonOffsetSolutionPlan.filter(
            (carbonOffsetSolution: any) => carbonOffsetSolution._id !== id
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
  }));

export default useCarbonOffsetSolutionPlanViewStore;
