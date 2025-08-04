import {create} from 'zustand';

import PriorityService from '../../helper/services/priorities.service';
import {
  ErrorResponse,
  ESGActionItemType,
  HighImpactAreaType,
  SuccessResponse
} from '../../types/interfaces';

import {getUserState} from './../userStore/userStore';
import {PriorityState} from './interfaces/Interfaces';


const usePriorityStore = create<PriorityState>((set, get) => ({
  esgActionItemsByPillar: [],
  actionItems: [],
  sDGGoals: [],
  updatedActionItems: [],
  pillars: [],
  priorities: [],
  financialYears: [],
  priorityLoading: false,
  error: null,
  hasFetchedActionItems: false,
  hasFetchedSDGGoals: false,
  hasFetchedPillars: false,
  hasFetchedUpdatedActionItems: false,

  fetchFinancialYears: async (): Promise<SuccessResponse | null> => {
    set({error: null});
    set((state) => {
      return state;
    });
    try {
      const response = await PriorityService.getFinancialYears();

      const data: any[] = response.data;
      set({financialYears: data});

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch financial years'});

      throw new Error(error?.message || 'Failed to fetch financial years');
    }
  },
  fetchActionItems: async (): Promise<SuccessResponse | null> => {
    set({error: null});
    set((state) => {
      return state;
    });
    try {
      const response = await PriorityService.getActionItems();

      const data: any[] = response.data;
      set({actionItems: data, hasFetchedActionItems: true});

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch Action Items'});

      throw new Error(error?.message || 'Failed to fetch Action Items');
    }
  },

  fetchSDGGoals: async (): Promise<SuccessResponse | null> => {
    set({error: null});
    set((state) => {
      return state;
    });
    try {
      const response = await PriorityService.getSDGGoals();

      const data: any[] = response.data;
      set({sDGGoals: data, hasFetchedSDGGoals: true});

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch SDG Goals'});

      throw new Error(error?.message || 'Failed to fetch SDG Goals');
    }
  },

  fetchUpdatedActionItems: async (): Promise<SuccessResponse | null> => {
    set({error: null});
    set((state) => {
      return state;
    });
    try {
      const response = await PriorityService.getUpdatedActionItems();

      const data: any[] = response.data;
      set({updatedActionItems: data, hasFetchedUpdatedActionItems: true});

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch Action Items'});

      throw new Error(error?.message || 'Failed to fetch Action Items');
    }
  },

  addSDGInActionItem: async (payload: any): Promise<SuccessResponse | null> => {
    set({error: null});
    try {
      const response: any = await PriorityService.addSDGInActionItem(payload);

      if (response.status === 'error') {
        set({error: response?.message || 'Failed to add SDGs in Action Items'});

        return response;
      }

      await get().fetchUpdatedActionItems();
      await get().fetchActionItems();

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to add SDGs in Action Items'});

      throw new Error(error?.message || 'Failed to add SDGs in Action Items');
    }
  },

  updateSDGInActionItem: async (
    _id: string,
    payload: any
  ): Promise<any | null> => {
    set({error: null});
    try {
      const response: any = await PriorityService.updateSDGInActionItem(
        _id,
        payload
      );

      if (response.status === 'error') {
        set({error: response?.message || 'Failed to Update Action Items'});

        return response;
      }

      await get().fetchUpdatedActionItems();

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to update Action Item'});

      throw new Error(error?.message || 'Failed to add Action Item');
    }
  },

  deleteSDGInActionItem: async (id: string): Promise<any | ErrorResponse> => {
    set({error: null});
    try {
      const response: any = await PriorityService.deleteSDGInActionItem(id);
      if (response.status === 'error') {
        set({error: response.message || 'Failed to delete Action Item'});

        return response;
      }
      await get().fetchUpdatedActionItems();

      return response;
    } catch (error: any) {
      set({error: error.message || 'Failed to delete Action Item'});

      throw new Error(error.message || 'Failed to delete Action Item');
    }
  },

  fetchActivePillars: async (): Promise<SuccessResponse | null> => {
    set({error: null});

    try {
      const response = await PriorityService.GetActivePillars();
      const data: any[] = response.data;
      set({pillars: data, hasFetchedPillars: true});

      return null;
    } catch (error: any) {
      set({error: error.message || 'Failed to fetch pillars'});
      throw new Error(error.message || 'Failed to fetch pillars');
    }
  },
  addPriority: async (payload: any): Promise<SuccessResponse | any> => {
    const user = getUserState().user;
    set({error: null});
    try {
      const response = await PriorityService.addPriority(payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add priority to Action Items'
        });

        return response;
      }

      await get().fetchPriorities(response?.data.year, user?.company);

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to add priority to Action Items'});

      throw new Error(
        error?.message || 'Failed to add priority to Action Items'
      );
    }
  },

  fetchPriorities: async (year: string, companyId: string): Promise<SuccessResponse | null> => {
    set({priorityLoading: true, error: null});
    set((state) => {
      return state;
    });
    try {
      const response = await PriorityService.GetPriorities(year, companyId);

      const data: any[] = response.data;
      set({priorities: data, priorityLoading: false});

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch Priorities',
        priorityLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch Priorities');
    }
  },

  fetchEmissionsData: async (
    year: string,
    companyId: string
  ): Promise<HighImpactAreaType[] | null> => {
    try {
      const response = await PriorityService.GetEmissions(year, companyId);

      const data = response.data;

      return data;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to fetch Emission Data');
    }
  },

  fetchIntensityData: async (
    year: string,
    companyId: string
  ): Promise<HighImpactAreaType[] | null> => {
    try {
      const response = await PriorityService.GetIntensities(year, companyId);

      const data = response.data;

      return data;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to fetch Intensity Data');
    }
  },

  fetchConsumptionData: async (
    year: string,
    companyId: string
  ): Promise<HighImpactAreaType[] | null> => {
    try {
      const response = await PriorityService.GetConsumptions(year, companyId);

      const data = response.data;

      return data;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to fetch Consumption Data');
    }
  },

  fetchEsgActionItemsByPillar: async (
    _id: string
  ): Promise<ESGActionItemType[] | null> => {
    set({error: null});
    set((state: any) => {
      if (state.hasFetchedEsgActionItemsByPillar) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await PriorityService?.getEsgActionItemsByPillar(_id);

      set({esgActionItemsByPillar: response?.data});

      return response?.data;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to fetch ESG Action Items');
    }
  }
}));

export default usePriorityStore;
