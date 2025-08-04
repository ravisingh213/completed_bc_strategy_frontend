/* eslint-disable no-console */
import {create} from 'zustand';

import NetZeroTargetService from '../../helper/services/netZeroTarget.service';
import {
  AddNetZeroTargetTypePayload,
  NetZeroTargetEmissionByPeriodType,
  NetZeroTargetEmissionReductionTimelineType,
  NetZeroTargetResponse,
  NetZeroTargetType,
  updateNetZeroTargetTypePayload
} from '../../types/interfaces';

import {NetZeroTargetState} from './interfaces/interfaces';

const useNetZeroTargetStore = create<NetZeroTargetState>((set) => ({
  netZeroTarget: null,
  isLoading: false,
  error: null,
  hasNetZeroTarget: false,
  netZeroTargetEmissionReductionTimeline: null,
  isLoadingNetZeroTargetEmissionReductionTimeline: false,
  errorEmissionReductionTimeline: null,
  hasNetZeroTargetEmissionReductionTimeline: false,
  NetZeroTargetEmissionByPeriod: null,
  isLoadingNetZeroTargetEmissionByPeriod: false,
  errorNetZeroTargetEmissionByPeriod: null,
  hasNetZeroTargetEmissionByPeriod: false,
  fetchNetZeroTarget: async (
    _id: string
  ): Promise<NetZeroTargetType | null> => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasNetZeroTarget) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await NetZeroTargetService.getNetZeroTarget(_id);

      const data = response.data;


      set({
        netZeroTarget: {...data},
        isLoading: false,
        hasNetZeroTarget: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch net zero target',
        isLoading: false,
        hasNetZeroTarget: false
      });

      throw new Error(error?.message || 'Failed to fetch net zero target');
    }
  },

  addNetZeroTarget: async (
    payload: AddNetZeroTargetTypePayload
  ): Promise<NetZeroTargetResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: NetZeroTargetResponse =
        await NetZeroTargetService.addNetZeroTarget(payload);
      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add net zero target',
          isLoading: false
        });

        return response;
      }

      const data = response.data;
      set({
        netZeroTarget: {...data},
        isLoading: false,
        hasNetZeroTarget: true
      });

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add net zero target',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add net zero target');
    }
  },

  updateNetZeroTarget: async (
    _id: string,
    payload: updateNetZeroTargetTypePayload
  ): Promise<NetZeroTargetResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: NetZeroTargetResponse =
        await NetZeroTargetService.updateNetZeroTarget(_id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update net zero target',
          isLoading: false
        });

        return response;
      }
      const data = response.data;
      set({
        netZeroTarget: {...data},
        isLoading: false,
        hasNetZeroTarget: true
      });

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update net zero target',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update net zero target');
    }
  },

  fetchEmissionReductionTimeLineData: async (
    _id: string
  ): Promise<NetZeroTargetEmissionReductionTimelineType | null> => {
    set({
      isLoadingNetZeroTargetEmissionReductionTimeline: true,
      errorEmissionReductionTimeline: null
    });
    set((state: any) => {
      if (state.hasNetZeroTargetEmissionReductionTimeline) {
        return {isLoadingNetZeroTargetEmissionReductionTimeline: false};
      }

      return state;
    });
    try {
      const response =
        await NetZeroTargetService.getNetZeroTargetEmissionReductionTimeline(
          _id
        );

      const data = response.data;


      set({
        netZeroTargetEmissionReductionTimeline: {...data},
        isLoadingNetZeroTargetEmissionReductionTimeline: false,
        hasNetZeroTargetEmissionReductionTimeline: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        errorEmissionReductionTimeline:
          error?.message ||
          'Failed to fetch net zero target emission reduction timeline',
        isLoadingNetZeroTargetEmissionReductionTimeline: false,
        hasNetZeroTargetEmissionReductionTimeline: false
      });

      throw new Error(error?.message || 'Failed to fetch net zero target emission reduction timeline');
    }
  },

  fetchNetZeroTargetEmissionByPeriodData: async (
    _id: string
  ): Promise<NetZeroTargetEmissionByPeriodType[] | null> => {
    set({
      isLoadingNetZeroTargetEmissionByPeriod: true,
      errorNetZeroTargetEmissionByPeriod: null
    });
    set((state: any) => {
      if (state.hasNetZeroTargetEmissionByPeriod) {
        return {isLoadingNetZeroTargetEmissionByPeriod: false};
      }

      return state;
    });
    try {
      const response =
        await NetZeroTargetService.getNetZeroTargetEmissionByPeriod(_id);

      const data = response.data;


      set({
        NetZeroTargetEmissionByPeriod: data,
        isLoadingNetZeroTargetEmissionByPeriod: false,
        hasNetZeroTargetEmissionByPeriod: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        errorNetZeroTargetEmissionByPeriod:
          error?.message ||
          'Failed to fetch net zero target emission by period',
        isLoadingNetZeroTargetEmissionByPeriod: false,
        hasNetZeroTargetEmissionByPeriod: false
      });

      throw new Error(error?.message || 'Failed to fetch net zero target emission by period');
    }
  }
}));

export default useNetZeroTargetStore;
