import {PillarType, PillarPayload, UpdatePillarPayload, pillarAndQuestion, AddPillarResponse, ErrorResponse, UpdatePillarResponse, DeletePillarResponse, UpdateStatusPillarPayload, ActivePillarType} from '../../../../types/interfaces';


export interface PillarState {
  pillars: PillarType[];
  activePillars: PillarType[];
  pillarsQuestion: pillarAndQuestion[];
  isLoading: boolean;
  error: string | null;
  hasFetchedPillars: boolean,
  hasFetchedPillarsQuestion: boolean,
  fetchPillars: () => Promise<PillarType[] | null>;
  fetchActivePillars: () => Promise<ActivePillarType[] | null>;
  addPillar: (payload: PillarPayload) => Promise<AddPillarResponse | ErrorResponse>;
  updatePillar: (_id: string, payload: UpdatePillarPayload) => Promise<UpdatePillarResponse | ErrorResponse>;
  deletePillar: (_id: string) => Promise<DeletePillarResponse | ErrorResponse>;
  updatePillarStatus: (_id: string,Payload: UpdateStatusPillarPayload) => Promise<UpdatePillarResponse | ErrorResponse>;
  fetchPillarsQuestion: () => Promise<pillarAndQuestion[] | null>;
  resetPillarsQuestion: () => void;
}