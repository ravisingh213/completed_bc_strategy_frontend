import {
  AddCarbonCreditProjectMasterTypeResponse,
  AddCarbonOffsetProjectMasterTypeResponse,
  AddESGProjectMasterTypeResponse,
  CarbonCreditProjectMasterTypePayload,
  CarbonOffsetProjectMasterTypePayload,
  DeleteCarbonCreditProjectMasterTypeResponse,
  DeleteCarbonOffsetProjectMasterTypeResponse,
  DeleteESGProjectMasterTypeResponse,
  ESGProjectMasterTypePayload,
  GetCarbonCreditProjectMasterTypeResponse,
  GetCarbonOffsetProjectMasterTypeResponse,
  GetESGProjectMasterTypeResponse,
  UpdateCarbonCreditProjectMasterTypePayload,
  UpdateCarbonCreditProjectMasterTypeResponse,
  UpdateCarbonOffsetProjectMasterTypePayload,
  UpdateCarbonOffsetProjectMasterTypeResponse,
  UpdateESGProjectMasterTypePayload,
  UpdateESGProjectMasterTypeResponse,
  UpdateStatusCarbonCreditsProjectMasterPayload,
  UpdateStatusCarbonOffsetProjectMasterPayload,
  UpdateStatusESGProjectMasterPayload
} from '../../../../types/interfaces';
import urlConfig from '../../../../urlConfig/UrlConfig';
import {axiosInstance} from '../../../api/axiosInstance';

const ESGProjectMasterService = {
   getESGProjectMaster:
    async (): Promise<GetESGProjectMasterTypeResponse> => {
      try {
        const response = await axiosInstance.get(urlConfig?.project?.getEsgProjects);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    },

   addESGProjectMaster: async (
    payload: ESGProjectMasterTypePayload
  ): Promise<AddESGProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.project?.addEsgProject, payload);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateESGProjectMaster: async (
    _id: string,
    payload: UpdateESGProjectMasterTypePayload
  ): Promise<UpdateESGProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.project?.updateEsgProject}${_id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   deleteESGProjectMaster: async (
    _id: string
  ): Promise<DeleteESGProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.delete(`${urlConfig?.project?.deleteEsgProject}${_id}`);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateStatusESGProjectMaster: async (
    id: string,
    payload: UpdateStatusESGProjectMasterPayload
  ): Promise<any> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.project?.updateEsgProjectStatus}${id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateStatusCarbonOffsetProjectMaster: async (
    id: string,
    payload: UpdateStatusCarbonOffsetProjectMasterPayload
  ): Promise<any> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.project?.updateCarbonOffsetProjectStatus}${id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateStatusCarbonCreditProjectMaster: async (
    id: string,
    payload: UpdateStatusCarbonCreditsProjectMasterPayload
  ): Promise<any> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.project?.updateCarbonCreditProjectStatus}${id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   getCarbonOffsetProjectMaster:
    async (): Promise<GetCarbonOffsetProjectMasterTypeResponse> => {
      try {
        const response = await axiosInstance.get(urlConfig?.project?.getCarbonOffsetProjects);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    },

   addCarbonOffsetProjectMaster: async (
    payload: CarbonOffsetProjectMasterTypePayload
  ): Promise<AddCarbonOffsetProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.project?.addCarbonOffsetProject,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateCarbonOffsetProjectMaster: async (
    _id: string,
    payload: UpdateCarbonOffsetProjectMasterTypePayload
  ): Promise<UpdateCarbonOffsetProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.project?.updateCarbonOffsetProject}${_id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },
   deleteCarbonOffsetProjectMaster: async (
    _id: string
  ): Promise<DeleteCarbonOffsetProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.delete(
        `${urlConfig?.project?.deleteCarbonOffsetProject}${_id}`
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   getCarbonCreditProjectMaster:
    async (): Promise<GetCarbonCreditProjectMasterTypeResponse> => {
      try {
        const response = await axiosInstance.get(urlConfig?.project?.getCarbonCreditProjects);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';
      }
    },

   addCarbonCreditProjectMaster: async (
    payload: CarbonCreditProjectMasterTypePayload
  ): Promise<AddCarbonCreditProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.project?.addCarbonCreditProject, payload);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   updateCarbonCreditProjectMaster: async (
    _id: string,
    payload: UpdateCarbonCreditProjectMasterTypePayload
  ): Promise<UpdateCarbonCreditProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.put(
        `${urlConfig?.project?.updateCarbonCreditProject}${_id}`,
        payload
      );

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  },

   deleteCarbonCreditProjectMaster: async (
    _id: string
  ): Promise<DeleteCarbonCreditProjectMasterTypeResponse> => {
    try {
      const response = await axiosInstance.delete(`${urlConfig?.project?.deleteCarbonCreditProject}${_id}`);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default ESGProjectMasterService;
