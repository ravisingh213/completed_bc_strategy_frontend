import {
  GetCampaignResponse,
  CampaignPayload,
  AddCampaignResponse,
  GetStakeholderGroupsTemplatesResponse,
  GetCampaignResponses,
  GetPillarAndKpiResponses,
  getQualitativeQuestionRecordsResponse
} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const CampaignManagerService = {
  getCampaign: async (companyId: string): Promise<GetCampaignResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.campaignManager?.getCampaigns}/${companyId}`
      );

      return response?.data;
    } catch (error: any) {
      throw error || 'Oops something went wrong!';
    }
  },

  addCampaign: async (data: CampaignPayload): Promise<AddCampaignResponse> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.campaignManager?.addCampaign,
        data
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getStakeholderGroupsTemplates:
    async (): Promise<GetStakeholderGroupsTemplatesResponse> => {
      try {
        const response = await axiosInstance.get(
          urlConfig?.campaignManager?.getTemplatesWithStackholderGroup
        );

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    },

  getCampaignResponse: async (id: string): Promise<GetCampaignResponses> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.campaignManager?.getCampaignReportings}${id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getPillarAndKpiResponse: async (
    campaignId: string,
    pillarId: string
  ): Promise<GetPillarAndKpiResponses> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.campaignManager?.getPillarAndKpiReportings}${campaignId}/${pillarId}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getQualitativeQuestionRecords: async (payload: {
    campaignId: string;
    pillarId: string;
    kpiId: string;
    stakeHolderId: string;
  }): Promise<getQualitativeQuestionRecordsResponse> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.campaignManager?.getQualitativeQuestionReportings,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getScatterPlotChartResponse: async (
    id: string,
    companyId: string
  ): Promise<any> => {
    try {
      let url = urlConfig?.campaignManager?.getScatterPlotReportings;
      const url2 = urlConfig?.campaignManager?.getScatterPlotReportingsTwo;
      const params = new URLSearchParams();

      if (id) params.append('id', id);
      if (companyId) params.append('companyId', companyId);

      const queryString = params.toString();
      if (queryString) url += `${id}${url2}/${companyId}`;

      const response = await axiosInstance.get(url);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  getMaterialityCampaignsResponse: async (id: string): Promise<any> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.campaignManager?.getMaterialityCampaignsReportings}${id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  downloadStrategyReport: async (
    selectedYear: string,
    companyId: string
  ): Promise<any> => {
    try {
      const url = `${urlConfig?.campaignManager?.downloadStrategyReport}${companyId}/${selectedYear}`;

      const response = await axiosInstance.get(url);

      return response;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default CampaignManagerService;
