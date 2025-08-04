
import {GetKpiResponse, KpiPayload, UpdateKpiPayload, AddKpiResponse, UpdateKpiResponse, DeleteKpiResponse, UpdateKpiStatusPayload} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const KpiService = {
  getKpis: async (): Promise<GetKpiResponse> => {
    try {
      const response = await axiosInstance.get(urlConfig?.kpi?.getKpis);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  addKpi: async (data: KpiPayload): Promise<AddKpiResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.kpi?.addKpi, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  updateKpi: async (_id: string, data: UpdateKpiPayload): Promise<UpdateKpiResponse> => {
    try {
      const response = await axiosInstance.put(`${urlConfig?.kpi?.updateKpi}${_id}`, data);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  deleteKpi: async (_id: string): Promise<DeleteKpiResponse> => {
    try {
      const response = await axiosInstance.delete(urlConfig?.kpi?.deleteKpi + _id);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  GetActiveKpis: async (): Promise<GetKpiResponse> => {
    try {
      const response = await axiosInstance.get(urlConfig?.kpi?.getActiveKpis);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

  updateKpiStatus: async (
    _id: string,
    data: UpdateKpiStatusPayload
  ): Promise<UpdateKpiResponse> => {
    try {
      const response = await axiosInstance.put(`${urlConfig?.kpi?.updateKpiStatus}${_id}`, data);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }

};

export default KpiService;