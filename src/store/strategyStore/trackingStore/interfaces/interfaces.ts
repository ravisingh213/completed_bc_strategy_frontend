import {
  CompletedCampaignType,
  GetTrackingType,
  TrackingType
} from '../../../../types/interfaces';

export interface TrackingState {
  completedCampaigns: CompletedCampaignType[];
  completedCampaignLoading: boolean;
  hasFetchedCompletedCampaign: boolean;
  trackingLoading: boolean;
  hasFetchedTracking: boolean;
  tracking: {
    internal: TrackingType[] | [];
    external: TrackingType[] | [];
    campaignId: string;
  } | null;
  errorInTracking: string | null;
  fetchTracking: (id: string) => Promise<GetTrackingType | any>;
  fetchCompletedCampaign: (companyId: string) => Promise<CompletedCampaignType[]>;
}
