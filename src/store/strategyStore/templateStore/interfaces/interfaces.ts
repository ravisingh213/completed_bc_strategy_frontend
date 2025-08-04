import {
    TemplateType,
    AddTemplatePayload,
    UpdateTemplatePayload,
    AddTemplateResponse,
    UpdateTemplateResponse,
    ErrorResponse,
    DeleteTemplateResponse,
    validateTemplatesNameResponse
  } from '../../../../types/interfaces';

export interface TemplateStoreState {
    templates: TemplateType[];
    isLoading: boolean;
    validateNameLoading: boolean;
    error: string | null;
    hasFetchedTemplates: boolean;
    fetchTemplates: (companyId: string) => Promise<TemplateType[] | null>;
    addTemplate: (payload: AddTemplatePayload) => Promise<AddTemplateResponse | ErrorResponse>;
    updateTemplate: (_id: string, payload: UpdateTemplatePayload) => Promise<UpdateTemplateResponse | ErrorResponse>;
    deleteTemplate: (_id: string) => Promise<DeleteTemplateResponse | ErrorResponse>;
    validateTemplateName: (companyId: string, name: string) => Promise<validateTemplatesNameResponse>;
  }