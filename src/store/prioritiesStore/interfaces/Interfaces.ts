import {
  PrioritiesType,
  EsgPillarType,
  SuccessResponse,
  HighImpactAreaType,
  ESGActionItemType
} from '../../../types/interfaces';

export interface PriorityState {
  esgActionItemsByPillar: ESGActionItemType[];
  actionItems: any[];
  sDGGoals: any[];
  updatedActionItems: any[];
  pillars: EsgPillarType[];
  priorities: any | PrioritiesType;
  financialYears: string[];
  error: string | null;
  priorityLoading: boolean;
  hasFetchedActionItems: boolean;
  hasFetchedSDGGoals: boolean;
  hasFetchedPillars: boolean;
  hasFetchedUpdatedActionItems: boolean;
  fetchFinancialYears: () => Promise<SuccessResponse | null>;
  fetchActionItems: () => Promise<SuccessResponse | null>;
  fetchSDGGoals: () => Promise<SuccessResponse | null>;
  addSDGInActionItem: (payload: any) => Promise<SuccessResponse | null>;
  fetchUpdatedActionItems: () => Promise<SuccessResponse | null>;
  updateSDGInActionItem: (
    _id: string,
    data: any
  ) => Promise<SuccessResponse | null>;
  deleteSDGInActionItem: (_id: string) => Promise<SuccessResponse | null>;
  fetchActivePillars: () => Promise<SuccessResponse | null>;
  addPriority: (data: any) => Promise<SuccessResponse | any>;
  fetchPriorities: (id: string, companyId: string) => Promise<SuccessResponse | null>;
  fetchEmissionsData: (
    year: string,
    companyId: string
  ) => Promise<HighImpactAreaType[] | null>;
  fetchIntensityData: (
    year: string,
    companyId: string
  ) => Promise<HighImpactAreaType[] | null>;
  fetchConsumptionData: (
    year: string,
    companyId: string
  ) => Promise<HighImpactAreaType[] | null>;
   fetchEsgActionItemsByPillar: (
        _id: string
      ) => Promise<ESGActionItemType[] | null>
}
