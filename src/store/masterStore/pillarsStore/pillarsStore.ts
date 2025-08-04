/* eslint-disable no-console */

import {create} from 'zustand';

import PillarService from '../../../helper/services/pillar.service';
import {PillarType, PillarPayload, GetPillarsResponse, AddPillarResponse, UpdatePillarResponse, UpdatePillarPayload, DeletePillarResponse, pillarAndQuestionResponse, pillarAndQuestion, ErrorResponse, UpdateStatusPillarPayload} from '../../../types/interfaces';

import {PillarState} from './interfaces/interfaces';

 
const usePillarStore = create<PillarState>((set, get) => ({
  pillars: [],
  activePillars: [],
  pillarsQuestion: [],
  isLoading: false,
  error: null,
  hasFetchedPillars: false,
  hasFetchedPillarsQuestion: false,
 
  // Fetch pillars
  fetchPillars: async (): Promise<PillarType[] | null> => {
    set({isLoading: true, error: null});

    const state = get();
    if (state.hasFetchedPillars) {
      set({isLoading: false, error: null});

      return null;
    } 
    try {
      const response: GetPillarsResponse = await PillarService.getPillars();
      const data: PillarType[] = response?.data;
      set({pillars: data, isLoading: false, hasFetchedPillars: true});

      return response.data;
    } catch (error: any) {
      set({error: error.message || 'Failed to fetch pillars', isLoading: false});

      throw new Error(error.message || 'Failed to fetch pillars');
    }
  },
 
  // Add a new pillar
  addPillar: async (payload: PillarPayload): Promise<AddPillarResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: AddPillarResponse = await PillarService.addPillar(payload);
   
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to create pillar', isLoading: false}); 
       
        return response;
      } 
      const newPillar: PillarType = response?.data;
      set((state) => ({
        pillars: [newPillar, ...state.pillars ],
        activePillars: [newPillar, ...state.activePillars ],
         isLoading: false
        }));

        return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to create pillar', isLoading: false});

      throw new Error(error?.message || 'Failed to create pillar');
    }
  },
 
  // Update an existing pillar
  updatePillar: async (_id: string , payload: UpdatePillarPayload ): Promise<UpdatePillarResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdatePillarResponse = await PillarService.updatePillar(_id, payload);
      const updatedPillar: PillarType = response?.data;
      if(response?.status === 'error') {
        set({error: response?.message || 'Failed to update pillar', isLoading: false}); 
       
        return response;
      } 
      set((state) => ({
        pillars: state.pillars.map((pillar) =>
          pillar._id === _id ? updatedPillar : pillar
        ),
        activePillars: state.activePillars.map((pillar) =>
          pillar._id === _id ? updatedPillar : pillar
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({error: error?.message || 'Failed to update pillar', isLoading: false});

      throw new Error(error.message || 'Failed to update pillar');
    }
  },
 
  // Delete a pillar
  deletePillar: async (_id: string): Promise<DeletePillarResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
       const response: DeletePillarResponse = await PillarService.deletePillar(_id);
       if(response.status === 'error') {
        set({error: response?.message || 'Failed to delete pillar', isLoading: false}); 
       
        return response;
      } 
       set((state) => ({
        pillars: state.pillars.filter((pillar) => pillar._id !== _id),
        activePillars: state.activePillars.filter((pillar) => pillar._id !== _id),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({error: error.message || 'Failed to delete pillar', isLoading: false});

      throw new Error(error.message || 'Failed to delete pillar');
    }
  },
  fetchActivePillars: async (): Promise<PillarType[] | null> => {
    set({isLoading: true, error: null});
    try {
 
        const response: GetPillarsResponse = await PillarService.GetActivePillars();
        const data: PillarType[] = response?.data;
        set({activePillars: data, isLoading: false}); 
        
        return response.data;

    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch pillars', isLoading: false});

      throw new Error(error.message || 'Failed to fetch pillars');
    }
  },

  fetchPillarsQuestion: async (): Promise<pillarAndQuestion[] | null> => {
    set({isLoading: true, error: null});
   
    try {
      const state = get();
      if(!state.hasFetchedPillarsQuestion) {
        const response: pillarAndQuestionResponse = await PillarService.pillarsQuestion();
        const data: pillarAndQuestion[] = response?.data;
        set({pillarsQuestion: data, isLoading: false, hasFetchedPillarsQuestion: true});

        return response?.data;
      } else {
        set({isLoading: false});

        return null;
      }
        

    } catch (error: any) {
      set({error: error?.message || 'Failed to fetch Pillars Question', isLoading: false});

      throw new Error(error.message || 'Failed to fetch Pillars Question');
    }
  }, 

  updatePillarStatus: async (
    _id: string,
    payload: UpdateStatusPillarPayload
  ): Promise<UpdatePillarResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdatePillarResponse = await PillarService.updateStatusPillar(
        _id,
        payload
      );
      const updatedPillar: PillarType = response?.data;
      if (response?.status === 'error') {
        set({
          error: response.message || 'Failed to update pillar',
          isLoading: false
        });

        return response;
      }
      set((state) => ({
        pillars: state.pillars.map((pillar) =>
          pillar._id === _id ? updatedPillar : pillar
        ),
        activePillars: state.activePillars.map((pillar) =>
          pillar._id === _id ? updatedPillar : pillar
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to update pillar',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to update pillar');
    }
  },

  resetPillarsQuestion: () => {
    set({pillarsQuestion: [], hasFetchedPillarsQuestion: false});
  }
}));
 
export default usePillarStore;