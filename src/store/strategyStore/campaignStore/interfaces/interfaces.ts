import {
  AddCampaignResponse,
  CampaignPayload,
  CampaignType,
  GetCampaignResponses,
  stakeholderGroupsTemplatesType,
  PillarAndKpiResponses,
  campaignResponseType
} from '../../../../types/interfaces';

export interface CampaignState {
  campaigns: CampaignType[];
  stakeholderGroupsTemplates: stakeholderGroupsTemplatesType[];
  campaignResponses:Record<string, campaignResponseType>;
  pillarAndKpiResponses: PillarAndKpiResponses[];
  materialityCampaigns: Record<string, any>;
  scatterPlotChartResponses: Record<string, any>;
  isLoading: boolean;
  campaignResponsesLoading: boolean;
  pillarAndKpiResponsesLoading: boolean;
  materialityCampaignsResponseLoading: boolean;
  scatterPlotChartResponseLoading: boolean;
  error: string | null;
  hasFetchedCampaign: boolean;
  hasFetchedStakeholderGroupsTemplates: boolean;
  fetchCampaign: (companyId: string) => Promise<CampaignType[]>;
  fetchStakeholderGroupsTemplates: () => Promise<void>;
  addCampaign: (payload: CampaignPayload) => Promise<AddCampaignResponse>;
  fetchCampaignResponses: (campaignId: string) => Promise<GetCampaignResponses>;
  fetchPillarAndKpiResponses: (campaignId: string, pillarId: string) => Promise<PillarAndKpiResponses[]>;
  fetchScatterPlotChartResponse: (campaignId: string, companyId: string) => Promise<any[]>;
  fetchMaterialityCampaignResponses: (campaignId: string) => Promise<any[]>;
  fetchStrategyReportResponses: (selectedYear: string, companyId: string) => Promise<any>;
}

