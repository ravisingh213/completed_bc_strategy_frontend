import {message} from 'antd';
import {create} from 'zustand';

import ESGProjectTypeService from '../../../../helper/services/exploreSolution/masterServices/projectType.service';
import {
  AddESGProjectTypeResponse,
  DeleteESGProjectTypeResponse,
  ESGProjectTypePayload,
  ESGProjectTypeType,
  UpdateESGProjectTypePayload,
  UpdateESGProjectTypeResponse
} from '../../../../types/interfaces';

import {ESGProjectTypeState} from './interfaces/interface';

const useESGProjectTypeStore = create<ESGProjectTypeState>((set) => ({
  esgProjectType: [],
  isLoading: false,
  error: null,
  hasFetchedEsgProjectType: false,
  esgProjectTypeDropdown: [],
  hasFetchedEsgProjectTypeDropdown: false,
  isLoadingProjectDropDown: false,
  errorProjectDropDown: null,
  fetchEsgProjectType: async (): Promise<ESGProjectTypeType[] | null> => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasFetchedEsgProjectType) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await ESGProjectTypeService.getESGProjectType();

      const data = response.data;
      set({
        esgProjectType: data,
        isLoading: false,
        hasFetchedEsgProjectType: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch project type',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch project type');
    }
  },

  addEsgProjectType: async (
    payload: ESGProjectTypePayload
  ): Promise<AddESGProjectTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: AddESGProjectTypeResponse =
        await ESGProjectTypeService.addESGProjectType(payload);
      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add project type',
          isLoading: false
        });

        return response;
      }

      const newESGProjectType = response.data;
      set((state: any) => ({
        esgProjectType: [newESGProjectType, ...state.esgProjectType],
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add project type',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add project type');
    }
  },

  updateEsgProjectType: async (
    _id: string,
    payload: UpdateESGProjectTypePayload
  ): Promise<UpdateESGProjectTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateESGProjectTypeResponse =
        await ESGProjectTypeService.updateESGProjectType(_id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update project type',
          isLoading: false
        });

        return response;
      }
      const updatedESGProjectType = response.data;
      set((state: any) => ({
        esgProjectType: state.esgProjectType.map(
          (esgProject: ESGProjectTypeType) =>
            esgProject?._id === _id ? updatedESGProjectType : esgProject
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update project type',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update project type');
    }
  },

  deleteEsgProjectType: async (
    _id: string
  ): Promise<DeleteESGProjectTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteESGProjectTypeResponse =
        await ESGProjectTypeService.deleteESGProjectType(_id);
      if (response.status === 'error') {
        set({
          error: response.message || 'Failed to delete project type',
          isLoading: false
        });
        void message.error(response.message);

        return response;
      }
      set((state: any) => ({
        esgProjectType: state.esgProjectType.filter(
          (esgProject: ESGProjectTypeType) => esgProject._id !== _id
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to delete project type',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to delete project type');
    }
  },

  fetchEsgProjectTypeDropdown: async (): Promise<
    ESGProjectTypeType[] | null
  > => {
    set({isLoadingProjectDropDown: true, errorProjectDropDown: null});
    set((state: any) => {
      if (state.hasFetchedEsgProjectTypeDropdown) {
        return {isLoadingProjectDropDown: false};
      }

      return state;
    });
    try {
      const response = await ESGProjectTypeService.getESGProjectTypeDropdown();

      const data = response.data;
      set({
        esgProjectTypeDropdown: data,
        isLoadingProjectDropDown: false,
        hasFetchedEsgProjectTypeDropdown: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        errorProjectDropDown: error?.message || 'Failed to fetch project type',
        isLoadingProjectDropDown: false
      });

      throw new Error(error?.message || 'Failed to fetch project type');
    }
  }
}));

export default useESGProjectTypeStore;
