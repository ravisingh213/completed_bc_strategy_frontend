import {message} from 'antd';
import {create} from 'zustand';

import ESGPillarMasterService from '../../../../helper/services/exploreSolution/masterServices/pillarMaster.service';
import {
  AddESGPillarResponse,
  DeleteESGPillarResponse,
  ESGPillarPayload,
  ESGPillarType,
  UpdateESGPillarPayload,
  UpdateESGPillarResponse
} from '../../../../types/interfaces';

import {PillarMasterState} from './interfaces/interfaces';

const usePillarMasterStore = create<PillarMasterState>((set) => ({
  exploreSolutionPillars: [],
  isLoading: false,
  error: null,
  hasFetchedExploreSolutionPillars: false,

  fetchExploreSolutionPillars: async (): Promise<ESGPillarType[] | null> => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasFetchedExploreSolutionPillars) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await ESGPillarMasterService.getESGPillarMaster();

      const data = response.data;
      set({
        exploreSolutionPillars: data,
        isLoading: false,
        hasFetchedExploreSolutionPillars: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch Explore Solution Pillars',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch Explore Solution Pillars' );
    }
  },

  addExploreSolutionPillars: async (
    payload: ESGPillarPayload
  ): Promise<AddESGPillarResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: AddESGPillarResponse =
        await ESGPillarMasterService.addESGPillarMaster(payload);
      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add Explore Solution Pillars',
          isLoading: false
        });

        return response;
      }

      const newESGPillar = response.data;
      set((state: any) => ({
        exploreSolutionPillars: [newESGPillar, ...state.exploreSolutionPillars],
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add Explore Solution Pillar',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add Explore Solution Pillar');
    }
  },

  updateExploreSolutionPillars: async (
    _id: string,
    payload: UpdateESGPillarPayload
  ): Promise<UpdateESGPillarResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateESGPillarResponse =
        await ESGPillarMasterService.updateESGPillarMaster(_id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update Explore Solution Pillar',
          isLoading: false
        });

        return response;
      }
      const updatedESGPillar = response.data;
      set((state: any) => ({
        exploreSolutionPillars: state.exploreSolutionPillars.map(
          (esgPillar: ESGPillarType) =>
            esgPillar?._id === _id ? updatedESGPillar : esgPillar
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update Explore Solution Pillar',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add ESGPillars');
    }
  },

  deleteExploreSolutionPillars: async (
    _id: string
  ): Promise<DeleteESGPillarResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteESGPillarResponse =
        await ESGPillarMasterService.deleteESGPillarMaster(_id);
      if (response.status === 'error') {
        set({
          error: response.message || 'Failed to delete Explore Solution Pillar',
          isLoading: false
        });
        void message.error(response.message);

        return response;
      }
      set((state: any) => ({
        exploreSolutionPillars: state.exploreSolutionPillars.filter(
          (esgPillar: ESGPillarType) => esgPillar._id !== _id
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to delete Explore Solution Pillar',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to delete Explore Solution Pillar');
    }
  }
}));

export default usePillarMasterStore;
