/* eslint-disable no-console */
import {create} from 'zustand';

import CarbonOffsetService from '../../../helper/services/exploreSolution/carbonOffset.service';
import {
  CarbonOffsetSolutionType,
  GetCOSolutionResponse
} from '../../../types/interfaces';

import {CarbonOffsetState} from './interfaces/Interfaces';

const useCarbonOffsetStore = create<CarbonOffsetState>((set) => ({
  cOSolutions: [],
  cOSolutionPlans: [],
  isLoading: false,
  cOSolutionPlansLoading: false,
  error: null,
  hasFetchedCOSolutions: false,
  hasFetchedCOSolutionPlans: false,

  fetchCOSolutions: async (
    companyId: string,
    userId: string,
    category?: string,
    solutionId?: string,
    search?: string
  ): Promise<GetCOSolutionResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response = await CarbonOffsetService.getCOSolutions(
        companyId,
        userId,
        category,
        solutionId,
        search
      );
      const data: CarbonOffsetSolutionType[] = response?.data;
      set({
        cOSolutions: data,
        isLoading: false
      });

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch Carbon Offset Solutions',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch solutions');
    }
  },

  addCarbonOffsetSolutionplan: async (values: any): Promise<any> => {
    set({cOSolutionPlansLoading: true, error: null});
    try {
      const response =
        await CarbonOffsetService.addCarbonOffsetSolutionPlan(values);

      const newPlan = response.data;
      set((state: any) => ({
        cOSolutionPlans: [newPlan, ...state.cOSolutionPlans],
        cOSolutionPlansLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add solution plan',
        cOSolutionPlansLoading: false
      });

      throw new Error(error?.message || 'Failed to add solution plan');
    }
  }
}));

export default useCarbonOffsetStore;
