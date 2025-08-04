import {create} from 'zustand';

import TemplateBuilderService from '../../../helper/services/templateBuilder.service';
import {
    TemplateType,
    GetTemplatesResponse,
    AddTemplatePayload,
    AddTemplateResponse,
    UpdateTemplatePayload,
    UpdateTemplateResponse,
    DeleteTemplateResponse,
    ErrorResponse,
    validateTemplatesNameResponse
} from '../../../types/interfaces';

import {TemplateStoreState} from './interfaces/interfaces';


const useTemplateStore = create<TemplateStoreState>((set, get) => ({
  templates: [],
  isLoading: false,
  validateNameLoading: false,
  error: null,
  hasFetchedTemplates: false,
  fetchTemplates: async (companyId: string): Promise<TemplateType[] | any> => {
    set({isLoading: true, error: null});
    const state = get();
    if (state.hasFetchedTemplates) {
      set({isLoading: false, error: null, hasFetchedTemplates: true});

      return null;
    } 
    try {
      const response: GetTemplatesResponse = await TemplateBuilderService.getTemplates(companyId); 
      set({templates: response?.data, isLoading: false, hasFetchedTemplates: true});

      return response?.data;
    } catch (error: any) {
      set({error: 'Failed to fetch templates', isLoading: false});

      throw new Error(error?.message || 'Failed to fetch templates');    
    }
  },

  addTemplate: async (payload: AddTemplatePayload): Promise<AddTemplateResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: AddTemplateResponse = await TemplateBuilderService.addTemplates(payload); 
      const newTemplate: TemplateType = response.data;
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to add template', isLoading: false}); 
       
        return response;
      }  
      set((state) => ({
        templates: [newTemplate, ...state.templates],
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({error: 'Failed to add template', isLoading: false});

      throw new Error(error?.message || 'Failed to add template'); 
    }
  },

  updateTemplate: async (_id: string, payload: UpdateTemplatePayload): 
  Promise<UpdateTemplateResponse | ErrorResponse> => {set({isLoading: true, error: null});
    try {
      const response: UpdateTemplateResponse = await TemplateBuilderService.updateTemplates(_id, payload); 
      const updatedTemplate: TemplateType = response.data;
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to update template', isLoading: false});  
       
        return response;
      } 
      set((state) => ({
        templates: state.templates.map((template) =>
          template._id === _id ? updatedTemplate : template
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({error: 'Failed to update template', isLoading: false});

      throw new Error(error?.message || 'Failed to update template');
    }
  },

  deleteTemplate: async (_id: string): Promise<DeleteTemplateResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteTemplateResponse = await TemplateBuilderService.deleteTemplates(_id); 
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to delete template', isLoading: false}); 
       
        return response;
      } 
      set((state) => ({
        templates: state.templates.filter((template) => template._id !== _id),
        isLoading: false
      }));
      
      return response;
    } catch (error: any) {
      set({error: 'Failed to delete template', isLoading: false});

      throw new Error(error?.message || 'Failed to delete template');
    }
  },

  validateTemplateName: async (companyId: string, name: string): Promise<validateTemplatesNameResponse> => {
    set({validateNameLoading: true, error: null});
    try {
      const response: validateTemplatesNameResponse = 
      await TemplateBuilderService.validateTemplatesName(companyId, name); 
      set({validateNameLoading: false});

      return response;
    } catch (error: any) {
      set({error: 'Failed to fetching template name', validateNameLoading: false});

      throw new Error(error?.message || 'Failed to fetching template name');    
    }
  }
}));

export default useTemplateStore;
