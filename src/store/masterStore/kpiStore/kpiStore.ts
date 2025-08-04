
import {message} from 'antd';
import {create} from 'zustand';

import KpiService from '../../../helper/services/kpi.service';
import {KpiType, KpiPayload, GetKpiResponse, AddKpiResponse, UpdateKpiResponse, UpdateKpiPayload, DeleteKpiResponse, ErrorResponse, UpdateKpiStatusPayload} from '../../../types/interfaces';

import {KpiState} from './interfaces/interfaces';

 
const useKpiStore = create<KpiState>((set, get) => ({
  kpis: [],
  ActiveKpis: [],
  isLoading: false,
  error: null,
  hasFetchedKpis: false,

  // Fetch kpis
  fetchKpis: async (): Promise<KpiType[] | null> => {
    set({isLoading: true, error: null});

    const state = get();
    if (state.hasFetchedKpis) {
      set({isLoading: false, error: null});

      return null;
    } 
    try {
      const response: GetKpiResponse = await KpiService.getKpis();
      const data: KpiType[] = response.data;
      set({kpis: data, isLoading: false,  hasFetchedKpis: true});

      return response?.data;
    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch kpi', isLoading: false});

      throw new Error(error?.message || 'Failed to fetch kpi');
    }
  },
 
  // Add a new kpi
  addKpi: async (payload: KpiPayload): Promise<AddKpiResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: AddKpiResponse = await KpiService.addKpi(payload);

      if(response.status === 'error') {
        set({error: response?.message || 'Failed to create kpi', isLoading: false}); 
       
        return response;
      } 
      
      const newKpi: KpiType = response.data;
      set((state) => ({
        kpis: [newKpi, ...state.kpis ],
        ActiveKpis: [newKpi, ...state.ActiveKpis],
         isLoading: false
        }));

        return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to add kpi', isLoading: false});
      throw new Error(error?.message || 'Failed to add kpi');
    }
  },
 
  // Update an existing kpi
  updateKpi: async (_id: string , payload: UpdateKpiPayload ): Promise<UpdateKpiResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateKpiResponse = await KpiService.updateKpi(_id, payload);
      const updatedKpi: KpiType = response.data;

      if(response.status === 'error') {
        set({error: response?.message || 'Failed to update kpi', isLoading: false}); 
        void message.error(response?.message); 
       
        return response;
      }   
      set((state) => ({
        kpis: state.kpis.map((kpi) =>
          kpi._id === _id ? updatedKpi : kpi
        ),
        ActiveKpis: state.ActiveKpis.map((kpi) =>
          kpi._id === _id ? updatedKpi : kpi
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({error: error.message || 'Failed to update kpi', isLoading: false});

      throw new Error(error.message || 'Failed to update kpi');
    }
  },
 
  // Delete a Kpi
  deleteKpi: async (_id: string): Promise<DeleteKpiResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteKpiResponse = await KpiService.deleteKpi(_id);
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to delete kpi', isLoading: false}); 
       
        return response;
      } 
      set((state) => ({
        kpis: state.kpis.filter((kpi) => kpi._id !== _id),
        ActiveKpis: state.ActiveKpis.filter((kpi) => kpi._id !== _id),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to delete kpi', isLoading: false});

      throw new Error(error.message || 'Failed to delete kpi');
    }
  },
  fetchActiveKpis: async (): Promise<KpiType[] | any> => {
    set({isLoading: true, error: null});
  
    try {
      const response: GetKpiResponse = await KpiService.GetActiveKpis();
      const data: KpiType[] = response?.data;
      set({ActiveKpis: data, isLoading: false});

      return response?.data;


    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch kpi', isLoading: false});

      throw new Error(error.message || 'Failed to fetch kpi');
    }
  },
  updateStatusKpi: async (
    _id: string,
    payload: UpdateKpiStatusPayload
  ): Promise<UpdateKpiResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateKpiResponse = await KpiService.updateKpiStatus(
        _id,
        payload
      );
      const updatedKpi: KpiType = response?.data;

      if (response?.status === 'error') {
        set({
          error: response?.message || 'Failed to update kpi',
          isLoading: false
        });
        void message.error(response?.message);

        return response;
      }
      set((state) => ({
        kpis: state.kpis.map((kpi) => (kpi._id === _id ? updatedKpi : kpi)),
        ActiveKpis: state.ActiveKpis.map((kpi) => (kpi._id === _id ? updatedKpi : kpi)),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to update kpi', isLoading: false});

      throw new Error(error?.message || 'Failed to update kpi');
    }
  }
}));
 
export default useKpiStore;