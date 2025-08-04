import {
  ESGActionItemType,
  ESGActionItemPayload,
  AddESGActionItemResponse,
  UpdateESGActionItemPayload,
  UpdateESGActionItemResponse,
  DeleteESGActionItemResponse,
  ESGPillarType
} from '../../../../../types/interfaces';

export interface ESGActionItemState {
  esgActionItems: ESGActionItemType[];
  esgPillarDropDown: ESGPillarType[];
  esgActionItemsByPillar: ESGActionItemType[];
  isLoading: boolean;
  error: string | null;
  hasFetchedEsgActionItems: boolean;
  hasFetchedEsgPillarDropDown: boolean;
  hasFetchedEsgActionItemsByPillar: boolean;
  fetchEsgActionItems: () => Promise<ESGActionItemType[] | null>;
  fetchEsgPillarDropDown: () => Promise<ESGPillarType[] | null>;
  fetchEsgActionItemsByPillar: (
    _id: string
  ) => Promise<ESGActionItemType[] | null>;
  addEsgActionItem: (
    payload: ESGActionItemPayload
  ) => Promise<AddESGActionItemResponse | null>;
  updateEsgActionItem: (
    _id: string,
    payload: UpdateESGActionItemPayload
  ) => Promise<UpdateESGActionItemResponse | null>;
  deleteEsgActionItem: (
    id: string
  ) => Promise<DeleteESGActionItemResponse | null>;
}
