import {KpiType, KpiPayload, UpdateKpiPayload, AddKpiResponse, UpdateKpiResponse, DeleteKpiResponse, ErrorResponse, UpdateKpiStatusPayload, ActiveKpiType} from '../../../../types/interfaces';


export interface KpiState {
  kpis: KpiType[];
  ActiveKpis: ActiveKpiType[];
  isLoading: boolean;
  error: string | null;
  hasFetchedKpis: boolean;
  fetchKpis: () => Promise<KpiType[] | null>;
  fetchActiveKpis: () => Promise<void>;
  addKpi: (payload: KpiPayload) => Promise<AddKpiResponse | ErrorResponse>;
  updateKpi: (_id: string, payload: UpdateKpiPayload) => Promise<UpdateKpiResponse | ErrorResponse>;
  deleteKpi: (_id: string) => Promise<DeleteKpiResponse |ErrorResponse>;
  updateStatusKpi: (
    _id: string,
    payload: UpdateKpiStatusPayload
  ) => Promise<UpdateKpiResponse | ErrorResponse>;

}