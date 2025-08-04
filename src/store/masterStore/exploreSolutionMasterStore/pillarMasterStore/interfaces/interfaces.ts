import {
  ESGPillarType,
  ESGPillarPayload,
  AddESGPillarResponse,
  UpdateESGPillarPayload,
  UpdateESGPillarResponse,
  DeleteESGPillarResponse
} from '../../../../../types/interfaces';

export interface PillarMasterState {
  exploreSolutionPillars: ESGPillarType[];
  isLoading: boolean;
  error: string | null;
  hasFetchedExploreSolutionPillars: boolean;
  fetchExploreSolutionPillars: () => Promise<ESGPillarType[] | null>;
  addExploreSolutionPillars: (
    payload: ESGPillarPayload
  ) => Promise<AddESGPillarResponse | null>;
  updateExploreSolutionPillars: (
    _id: string,
    payload: UpdateESGPillarPayload
  ) => Promise<UpdateESGPillarResponse | null>;
  deleteExploreSolutionPillars: (
    id: string
  ) => Promise<DeleteESGPillarResponse | null>;
}
