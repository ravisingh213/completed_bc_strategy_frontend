import {AddTemplatePayload, AddTemplateResponse, DeleteTemplateResponse, GetTemplatesResponse, UpdateTemplatePayload, UpdateTemplateResponse, validateTemplatesNameResponse} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const TemplateBuilderService = {

  getTemplates: async (companyId: string): Promise<GetTemplatesResponse> => {

    try {
      const response = await axiosInstance.get(urlConfig?.template?.getTemplates,{
      params: {companyId} 
    });

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';

    }
  },

  addTemplates: async (data: AddTemplatePayload): Promise<AddTemplateResponse> => {
    try {
      const response = await axiosInstance.post(urlConfig?.template?.addTemplate, data);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';

    }
  },

  updateTemplates: async (_id: string, data: UpdateTemplatePayload):
    Promise<UpdateTemplateResponse> => {
    try {
      const response = await axiosInstance.put(`${urlConfig?.template?.updateTemplate}${_id}`, data);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';

    }
  },

  deleteTemplates: async (_id: string): Promise<DeleteTemplateResponse> => {
    try {
      const response = await axiosInstance.delete(urlConfig?.template?.deleteTemplate + _id);

      return response?.data;
    }
    catch (error: any | null) {
      throw error || 'Oops something went wrong!';

    }
  },

  validateTemplatesName:
    async (companyId: string, name: string): Promise<validateTemplatesNameResponse> => {

      try {
        const response = await axiosInstance.get(`${urlConfig?.template?.validateTemplateName}${companyId}/${name}`);

        return response?.data;
      } catch (error: any | null) {
        throw error || 'Oops something went wrong!';

      }
    }
};

export default TemplateBuilderService;