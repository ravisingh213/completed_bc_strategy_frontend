/* eslint-disable no-console */
import {message} from 'antd';
import {create} from 'zustand';

import FrameworkService from '../../../helper/services/framework.service';
import {
  FrameworkType,
  FrameworkPayload,
  UpdateFrameworkPayload,
  AddFrameworksResponse,
  UpdateFrameworkResponse,
  DeleteFrameworksResponse,
  ErrorResponse,
  FrameworkStatusPayload
} from '../../../types/interfaces';

import {FrameworkState} from './interfaces/interfaces';

const useFrameworkStore = create<FrameworkState>((set) => ({
  frameworks: [],
  activeFrameworks: [],
  isLoading: false,
  error: null,
  hasFetchedFrameworks: false,

  fetchFrameworks: async (): Promise<FrameworkType[] | null> => {
    set({isLoading: true, error: null});
    set((state) => {
      if (state.hasFetchedFrameworks) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await FrameworkService.getFramework();

      const data: FrameworkType[] = response.data;
      set({frameworks: data, isLoading: false, hasFetchedFrameworks: true});

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch frameworks',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch frameworks');
    }
  },

  addFramework: async (
    payload: FrameworkPayload
  ): Promise<AddFrameworksResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: AddFrameworksResponse =
        await FrameworkService.addFramework(payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add frameworks',
          isLoading: false
        });

        return response;
      }

      const newFramework: FrameworkType = response.data;
      set((state) => ({
        frameworks: [newFramework, ...state.frameworks],
        activeFrameworks: [newFramework, ...state.activeFrameworks],
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add framework',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add framework');
    }
  },

  updateFramework: async (
    _id: string,
    payload: UpdateFrameworkPayload
  ): Promise<UpdateFrameworkResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateFrameworkResponse =
        await FrameworkService.updateFramework(_id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to fetch frameworks',
          isLoading: false
        });

        return response;
      }
      const updatedFramework: FrameworkType = response.data;
      set((state) => ({
        frameworks: state.frameworks.map((framework) =>
          framework._id === _id ? updatedFramework : framework
        ),
        activeFrameworks: state.activeFrameworks.map((framework) =>
          framework._id === _id ? updatedFramework : framework
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update framework',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add framework');
    }
  },

  deleteFramework: async (
    id: string
  ): Promise<DeleteFrameworksResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteFrameworksResponse =
        await FrameworkService.deleteFramework(id);
      if (response.status === 'error') {
        set({
          error: response.message || 'Failed to fetch frameworks',
          isLoading: false
        });
        void message.error(response.message);

        return response;
      }
      set((state) => ({
        frameworks: state.frameworks.filter(
          (framework) => framework._id !== id
        ),
        activeFrameworks: state.activeFrameworks.filter(
          (framework) => framework._id !== id
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to delete framework',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to delete framework');
    }
  },
  fetchActiveFrameworks: async (): Promise<FrameworkType[] | null> => {
    set({isLoading: true, error: null});

    try {
      const response = await FrameworkService.GetActiveFrameworks();
      const data: FrameworkType[] = response.data;
      set({activeFrameworks: data, isLoading: false});

      return response.data;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to fetch frameworks',
        isLoading: false
      });
      throw new Error(error.message || 'Failed to fetch frameworks');
    }
  },

  updateStatusFramework: async (
    _id: string,
    payload: FrameworkStatusPayload
  ): Promise<UpdateFrameworkResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateFrameworkResponse =
        await FrameworkService.updateStatusFramework(_id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to fetch frameworks',
          isLoading: false
        });

        return response;
      }
      const updatedFramework: FrameworkType = response.data;
      set((state) => ({
        frameworks: state.frameworks.map((framework) =>
          framework._id === _id ? updatedFramework : framework
        ),
        activeFrameworks: state.activeFrameworks.map((framework) =>
          framework._id === _id ? updatedFramework : framework
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update framework',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update framework');
    }
  }
}));

export default useFrameworkStore;
