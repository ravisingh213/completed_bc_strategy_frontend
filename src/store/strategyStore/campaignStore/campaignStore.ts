/* eslint-disable no-console */
import {create} from 'zustand';

import campaignMangerService from '../../../helper/services/campaignManger.service';
import {
  CampaignType,
  CampaignPayload,
  AddCampaignResponse,
  stakeholderGroupsTemplatesType,
  campaignResponseType,
  PillarAndKpiResponses
} from '../../../types/interfaces';

import {CampaignState} from './interfaces/interfaces';

const useCampaignStore = create<CampaignState>((set, get) => ({
  campaigns: [],
  stakeholderGroupsTemplates: [],
  campaignResponses: {},
  pillarAndKpiResponses: [],
  materialityCampaigns: {},
  scatterPlotChartResponses: {},
  isLoading: false,
  campaignResponsesLoading: false,
  pillarAndKpiResponsesLoading: false,
  materialityCampaignsResponseLoading: false,
  scatterPlotChartResponseLoading: false,
  error: null,
  hasFetchedCampaign: false,
  hasFetchedStakeholderGroupsTemplates: false,

  fetchCampaign: async (companyId: string): Promise<CampaignType[] | any> => {
    set({isLoading: true, error: null});

    set((state) => {
      if (state.hasFetchedCampaign) {
        return {isLoading: false};
      }

      return state;
    });

    try {
      const response = await campaignMangerService.getCampaign(companyId);
      const data: CampaignType[] = response.data;
      set({campaigns: data, isLoading: false, hasFetchedCampaign: true});

      return data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch campaign',
        isLoading: false
      });
      throw new Error(error?.message || 'Failed to fetch campaign');
    }
  },

  fetchStakeholderGroupsTemplates: async () => {
    set({isLoading: true, error: null});

    set((state) => {
      if (state.hasFetchedCampaign) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response =
        await campaignMangerService.getStakeholderGroupsTemplates();
      const data: stakeholderGroupsTemplatesType[] = response.data;
      set({
        stakeholderGroupsTemplates: data,
        isLoading: false,
        hasFetchedStakeholderGroupsTemplates: true
      });
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch frameworks',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch frameworks');
    }
  },

  addCampaign: async (
    payload: CampaignPayload
  ): Promise<AddCampaignResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: AddCampaignResponse =
        await campaignMangerService.addCampaign(payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add campaign',
          isLoading: false
        });

        return response;
      }

      const newCampaign: CampaignType = response.data;
      set((state) => ({
        campaigns: [newCampaign, ...state.campaigns],
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add campaign',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add campaign');
    }
  },

  fetchCampaignResponses: async (
    campaignId: string
  ): Promise<campaignResponseType | any> => {
    set({campaignResponsesLoading: true, error: null});
    const state = get();

    if (state.campaignResponses[campaignId]) {
      set({campaignResponsesLoading: false});

      return {
        status: 'success',
        message: 'Data already loaded',
        data: state.campaignResponses[campaignId]
      };
    }

    try {
      const response =
        await campaignMangerService.getCampaignResponse(campaignId);
      const data: campaignResponseType = response.data;
      set((state) => ({
        campaignResponses: {
          ...state.campaignResponses,
          [campaignId]: data
        },
        campaignResponsesLoading: false
      }));

      return data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch campaign data',
        campaignResponsesLoading: false
      });
      throw new Error(error?.message || 'Failed to fetch campaign data');
    }
  },

  fetchPillarAndKpiResponses: async (
    campaignId: string,
    pillarId: string
  ): Promise<PillarAndKpiResponses[]> => {
    set({pillarAndKpiResponsesLoading: true, error: null});
    const state = get();
    const existingData = state.pillarAndKpiResponses;

    const isDataAlreadyPresent = existingData.some(
      (record) => record.kpiId === campaignId && record.pillarId === pillarId
    );

    if (isDataAlreadyPresent) {
      const filteredData = existingData.filter(
        (record) => record.kpiId === campaignId && record.pillarId === pillarId
      );
      set({pillarAndKpiResponsesLoading: false});

      return filteredData;
    }

    try {
      const response = await campaignMangerService.getPillarAndKpiResponse(
        campaignId,
        pillarId
      );
      const data: PillarAndKpiResponses[] = response.data;
      set((state) => ({
        pillarAndKpiResponses: [...state.pillarAndKpiResponses, ...data],
        pillarAndKpiResponsesLoading: false
      }));

      return data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch campaign data',
        pillarAndKpiResponsesLoading: false
      });
      throw new Error(error?.message || 'Failed to fetch campaign data');
    }
  },

  fetchScatterPlotChartResponse: async (
    campaignId: string,
    companyId: string
  ): Promise<any> => {
    set({scatterPlotChartResponseLoading: true, error: null});
    const state = get();

    if (state.scatterPlotChartResponses[campaignId]) {
      set({scatterPlotChartResponseLoading: false});

      return {
        status: 'success',
        message: 'Data already loaded',
        data: state.scatterPlotChartResponses[campaignId]
      };
    }

    try {
      const response = await campaignMangerService.getScatterPlotChartResponse(
        campaignId,
        companyId
      );
      const data: any = response.data;
      set((state) => ({
        scatterPlotChartResponses: {
          ...state.scatterPlotChartResponses,
          [campaignId]: data
        },
        scatterPlotChartResponseLoading: false
      }));

      return data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch campaign data',
        scatterPlotChartResponseLoading: false
      });
      throw new Error(error?.message || 'Failed to fetch campaign data');
    }
  },

  fetchMaterialityCampaignResponses: async (
    campaignId: string
  ): Promise<any> => {
    set({materialityCampaignsResponseLoading: true, error: null});
    const state = get();

    if (state.materialityCampaigns[campaignId]) {
      set({materialityCampaignsResponseLoading: false});

      return {
        status: 'success',
        message: 'Data already loaded',
        data: state.materialityCampaigns[campaignId]
      };
    }

    try {
      const response =
        await campaignMangerService.getMaterialityCampaignsResponse(campaignId);
      const data: any = response.data;
      set((state) => ({
        materialityCampaigns: {
          ...state.materialityCampaigns,
          [campaignId]: data
        },
        materialityCampaignsResponseLoading: false
      }));

      return data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch campaign data',
        materialityCampaignsResponseLoading: false
      });
      throw new Error(error?.message || 'Failed to fetch campaign data');
    }
  },

  fetchStrategyReportResponses: async (
    selectedYear: string,
    companyId: string
  ): Promise<any> => {
    try {
      const response = await campaignMangerService.downloadStrategyReport(
        selectedYear,
        companyId
      );

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch strategy report data'
      });
      throw new Error(error?.message || 'Failed to fetch Strategy report data');
    }
  }
}));

export default useCampaignStore;
