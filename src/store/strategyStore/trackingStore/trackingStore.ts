import {create} from 'zustand';

import TrackingService from '../../../helper/services/tracking.service';
import {
  CompletedCampaignType,
  GetTrackingType,
  TrackingType
} from '../../../types/interfaces';

import {TrackingState} from './interfaces/interfaces';

const useTrackingStore = create<TrackingState>((set) => ({
  completedCampaigns: [],
  completedCampaignLoading: false,
  hasFetchedCompletedCampaign: false,
  trackingLoading: false,
  hasFetchedTracking: false,
  tracking: null,
  errorInTracking: null,

  fetchCompletedCampaign: async (companyId: string): Promise<CompletedCampaignType[] | any> => {
    set({completedCampaignLoading: true, hasFetchedCompletedCampaign: false});
    try {
      const response = await TrackingService.getCompletedCampaign(companyId);
      const data: CompletedCampaignType[] = response.data;
      set({
        completedCampaignLoading: false,
        hasFetchedCompletedCampaign: true,
        completedCampaigns: data
      });

      return data;
    } catch (error: any) {
      set({
        completedCampaignLoading: false,
        hasFetchedCompletedCampaign: false
      });
      throw new Error(error?.message || 'Failed to fetch campaign');
    }
  },

  fetchTracking: async (id: string): Promise<GetTrackingType | any> => {
    set({
      errorInTracking: null,
      trackingLoading: true,
      hasFetchedTracking: false,
      tracking: null
    });
    set((state: TrackingState) => {
      if (state.hasFetchedTracking) {
        return {trackingLoading: false};
      }

      return state;
    });
    try {
      const response = await TrackingService.getTracking(id);
      const data: {
        internal: TrackingType[] | [];
        external: TrackingType[] | [];
        campaignId: string;
      } = response?.data;

      set({tracking: data, trackingLoading: false, hasFetchedTracking: true});

      return response;
    } catch (error: any) {
      set({
        errorInTracking: error.message || 'Failed to fetch Tracking',
        trackingLoading: false,
        hasFetchedTracking: false,
        tracking: null
      });
      console.error('Failed to fetch Tracking', error);
      throw new Error(error?.message || 'Failed to fetch Tracking');
    }
  }
}));

export default useTrackingStore;
