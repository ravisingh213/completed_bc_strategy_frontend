import {
  StakeholderType,
  StakeholderPayload,
  UpdateStakeholderPayload,
  StakeholderGroupsType,
  ErrorResponse,
  AddStakeholderResponse,
  UpdateStakeholderResponse
} from '../../../../types/interfaces';

export interface StakeholderState {
  stakeholders: StakeholderType[];
  stakeholdersGroups: StakeholderGroupsType[];
  isLoading: boolean;
  error: string | null;
  hasStakeholdersGroups: boolean;
  fetchStakeholders: () => Promise<StakeholderType[] | ErrorResponse>;
  addStakeholder: (
    payload: StakeholderPayload
  ) => Promise<AddStakeholderResponse | ErrorResponse>;
  updateStakeholders: (
    _id: string,
    payload: UpdateStakeholderPayload
  ) => Promise<UpdateStakeholderResponse | ErrorResponse>;
  fetchStakeholdersGroups: (
    _id: string,
    token: string
  ) => Promise<StakeholderGroupsType[] | ErrorResponse>;
  deleteTemplate: (_id: string) => Promise<any>;
  isTemplateLoading: boolean;
}
