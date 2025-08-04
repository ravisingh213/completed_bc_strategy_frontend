import {message} from 'antd';
import {create} from 'zustand';

import ESGActionItemService from '../../../../helper/services/exploreSolution/masterServices/actionItem.service';
import {
  AddESGActionItemResponse,
  DeleteESGActionItemResponse,
  ESGActionItemPayload,
  ESGActionItemType,
  ESGPillarType,
  UpdateESGActionItemPayload,
  UpdateESGActionItemResponse
} from '../../../../types/interfaces';

import {ESGActionItemState} from './interfaces/interfaces';

const useESGActionMasterStore = create<ESGActionItemState>((set) => ({
  esgActionItems: [],
  esgPillarDropDown: [],
  esgActionItemsByPillar: [],
  isLoading: false,
  error: null,
  hasFetchedEsgActionItems: false,
  hasFetchedEsgPillarDropDown: false,
  hasFetchedEsgActionItemsByPillar: false,
  fetchEsgActionItems: async (): Promise<ESGActionItemType[] | null> => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasFetchedEsgActionItems) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await ESGActionItemService.getEsgActionItems();
      const data = response?.data;
      set({
        esgActionItems: data,
        isLoading: false,
        hasFetchedEsgActionItems: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch ESGAction items',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch ESGAction items');
    }
  },

  addEsgActionItem: async (
    payload: ESGActionItemPayload
  ): Promise<AddESGActionItemResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: AddESGActionItemResponse =
        await ESGActionItemService.addEsgActionItem(payload);
      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add ESGAction items',
          isLoading: false
        });

        return response;
      }

      const newESGPillar = response.data;
      set((state: any) => ({
        esgActionItems: [newESGPillar, ...state.esgActionItems],
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add ESGAction items',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add ESGAction items');
    }
  },

  updateEsgActionItem: async (
    _id: string,
    payload: UpdateESGActionItemPayload
  ): Promise<UpdateESGActionItemResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateESGActionItemResponse =
        await ESGActionItemService.updateEsgActionItem(_id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update ESGAction items',
          isLoading: false
        });

        return response;
      }
      const updatedESGPillar = response.data;
      set((state: any) => ({
        esgActionItems: state.esgActionItems.map(
          (esgAction: ESGActionItemType) =>
            esgAction?._id === _id ? updatedESGPillar : esgAction
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update ESGAction items',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update ESGAction items');
    }
  },

  deleteEsgActionItem: async (
    _id: string
  ): Promise<DeleteESGActionItemResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteESGActionItemResponse =
        await ESGActionItemService.deleteEsgActionItem(_id);
      if (response.status === 'error') {
        set({
          error: response.message || 'Failed to delete ESGAction items',
          isLoading: false
        });
        void message.error(response.message);

        return response;
      }
      set((state: any) => ({
        esgActionItems: state?.esgActionItems?.filter(
          (esgAction: ESGActionItemType) => esgAction?._id !== _id
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to delete ESGAction items',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to delete ESGAction items');
    }
  },

  fetchEsgActionItemsByPillar: async (
    _id: string
  ): Promise<ESGActionItemType[] | null> => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasFetchedEsgActionItemsByPillar) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response =
        await ESGActionItemService.getEsgActionItemsByPillar(_id);
      const data = response?.data;
      set({
        esgActionItemsByPillar: data,
        isLoading: false,
        hasFetchedEsgActionItemsByPillar: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch ESG Action Items',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch ESG Action Items');
    }
  },
  fetchEsgPillarDropDown: async (): Promise<ESGPillarType[] | null> => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasFetchedEsgPillarDropDown) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await ESGActionItemService.getEsgPillarDropDown();

      const data = response.data;
      set({
        esgPillarDropDown: data,
        isLoading: false,
        hasFetchedEsgPillarDropDown: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch ESGPillars',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch ESGPillars');
    }
  }
}));

export default useESGActionMasterStore;
