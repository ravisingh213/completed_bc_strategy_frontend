import {
  ESGProjectMasterType,
  ESGProjectMasterTypePayload,
  AddESGProjectMasterTypeResponse,
  UpdateESGProjectMasterTypePayload,
  UpdateESGProjectMasterTypeResponse,
  DeleteESGProjectMasterTypeResponse,
  CarbonOffsetProjectMasterType,
  CarbonOffsetProjectMasterTypePayload,
  AddCarbonOffsetProjectMasterTypeResponse,
  CarbonCreditProjectMasterType,
  CarbonCreditProjectMasterTypePayload,
  AddCarbonCreditProjectMasterTypeResponse,
  UpdateCarbonOffsetProjectMasterTypePayload,
  UpdateCarbonOffsetProjectMasterTypeResponse,
  UpdateCarbonCreditProjectMasterTypePayload,
  UpdateCarbonCreditProjectMasterTypeResponse,
  DeleteCarbonOffsetProjectMasterTypeResponse,
  DeleteCarbonCreditProjectMasterTypeResponse,
  UpdateStatusESGProjectMasterPayload,
  UpdateStatusCarbonOffsetProjectMasterPayload,
  UpdateStatusCarbonCreditsProjectMasterPayload
} from '../../../../../types/interfaces';

export interface ProjectMasterState {
  exploreSolutionProjectMaster: ESGProjectMasterType[];
  isLoading: boolean;
  error: string | null;
  hasFetchedExploreSolutionProjectMaster: boolean;

  carbonOffsetProjectMaster: CarbonOffsetProjectMasterType[];
  hasFetchedCarbonOffsetProjectMaster: boolean;

  carbonCreditProjectMaster: CarbonCreditProjectMasterType[];
  hasFetchedCarbonCreditProjectMaster: boolean;

  fetchExploreSolutionProjectMaster: () => Promise<
    ESGProjectMasterType[] | null
  >;
  addExploreSolutionProjectMaster: (
    payload: ESGProjectMasterTypePayload
  ) => Promise<AddESGProjectMasterTypeResponse | null>;
  updateExploreSolutionProjectMaster: (
    _id: string,
    payload: UpdateESGProjectMasterTypePayload
  ) => Promise<UpdateESGProjectMasterTypeResponse | null>;
  deleteExploreSolutionProjectMaster: (
    id: string
  ) => Promise<DeleteESGProjectMasterTypeResponse | null>;
  updateStatusExploreSolutionProjectMaster: (
    _id: string,
    payload: UpdateStatusESGProjectMasterPayload
  ) => Promise<UpdateESGProjectMasterTypeResponse | null>;

  fetchCarbonOffsetProjectMaster: () => Promise<
    CarbonOffsetProjectMasterType[] | null
  >;
  addCarbonOffsetProjectMaster: (
    payload: CarbonOffsetProjectMasterTypePayload
  ) => Promise<AddCarbonOffsetProjectMasterTypeResponse | null>;
  updateCarbonOffsetProjectMaster: (
    _id: string,
    payload: UpdateCarbonOffsetProjectMasterTypePayload
  ) => Promise<UpdateCarbonOffsetProjectMasterTypeResponse | null>;
  updateStatusCarbonOffsetProjectMaster: (
    _id: string,
    payload: UpdateStatusCarbonOffsetProjectMasterPayload
  ) => Promise<UpdateCarbonOffsetProjectMasterTypeResponse | null>;
  deleteCarbonOffsetProjectMaster: (
    id: string
  ) => Promise<DeleteCarbonOffsetProjectMasterTypeResponse | null>;

  fetchCarbonCreditProjectMaster: () => Promise<
    CarbonCreditProjectMasterType[] | null
  >;
  addCarbonCreditProjectMaster: (
    payload: CarbonCreditProjectMasterTypePayload
  ) => Promise<AddCarbonCreditProjectMasterTypeResponse | null>;

  updateCarbonCreditProjectMaster: (
    _id: string,
    payload: UpdateCarbonCreditProjectMasterTypePayload
  ) => Promise<UpdateCarbonCreditProjectMasterTypeResponse | null>;
  updateStatusCarbonCreditProjectMaster: (
    _id: string,
    payload: UpdateStatusCarbonCreditsProjectMasterPayload
  ) => Promise<UpdateCarbonCreditProjectMasterTypeResponse | null>;
  deleteCarbonCreditProjectMaster: (
    id: string
  ) => Promise<DeleteCarbonCreditProjectMasterTypeResponse | null>;
}
