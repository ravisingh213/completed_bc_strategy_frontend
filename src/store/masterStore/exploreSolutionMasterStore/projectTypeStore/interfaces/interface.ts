import {
  ESGProjectTypeType,
  ESGProjectTypePayload,
  AddESGProjectTypeResponse,
  UpdateESGProjectTypePayload,
  UpdateESGProjectTypeResponse,
  DeleteESGProjectTypeResponse
} from '../../../../../types/interfaces';

export interface ESGProjectTypeState {
  esgProjectType: ESGProjectTypeType[];
  isLoading: boolean;
  error: string | null;
  hasFetchedEsgProjectType: boolean;
  hasFetchedEsgProjectTypeDropdown: boolean;
  isLoadingProjectDropDown: boolean;
  esgProjectTypeDropdown: ESGProjectTypeType[];
  errorProjectDropDown: string | null;
  fetchEsgProjectType: () => Promise<ESGProjectTypeType[] | null>;
  addEsgProjectType: (
    payload: ESGProjectTypePayload
  ) => Promise<AddESGProjectTypeResponse | null>;
  updateEsgProjectType: (
    _id: string,
    payload: UpdateESGProjectTypePayload
  ) => Promise<UpdateESGProjectTypeResponse | null>;
  deleteEsgProjectType: (
    id: string
  ) => Promise<DeleteESGProjectTypeResponse | null>;
  fetchEsgProjectTypeDropdown: () => Promise<ESGProjectTypeType[] | null>;
}
