import {message} from 'antd';
import {create} from 'zustand';

import ESGProjectMasterService from '../../../../helper/services/exploreSolution/masterServices/projectMaster.service';
import {
  AddCarbonCreditProjectMasterTypeResponse,
  AddCarbonOffsetProjectMasterTypeResponse,
  AddESGProjectMasterTypeResponse,
  CarbonCreditProjectMasterType,
  CarbonCreditProjectMasterTypePayload,
  CarbonOffsetProjectMasterType,
  CarbonOffsetProjectMasterTypePayload,
  DeleteCarbonCreditProjectMasterTypeResponse,
  DeleteCarbonOffsetProjectMasterTypeResponse,
  DeleteESGProjectMasterTypeResponse,
  ESGProjectMasterType,
  ESGProjectMasterTypePayload,
  UpdateCarbonCreditProjectMasterTypePayload,
  UpdateCarbonCreditProjectMasterTypeResponse,
  UpdateCarbonOffsetProjectMasterTypePayload,
  UpdateCarbonOffsetProjectMasterTypeResponse,
  UpdateESGProjectMasterTypePayload,
  UpdateESGProjectMasterTypeResponse,
  UpdateStatusCarbonCreditsProjectMasterPayload,
  UpdateStatusCarbonOffsetProjectMasterPayload,
  UpdateStatusESGProjectMasterPayload
} from '../../../../types/interfaces';

import {ProjectMasterState} from './interfaces/interfaces';

const useProjectMasterStore = create<ProjectMasterState>((set) => ({
  exploreSolutionProjectMaster: [],
  isLoading: false,
  error: null,
  hasFetchedExploreSolutionProjectMaster: false,
  carbonOffsetProjectMaster: [],
  hasFetchedCarbonOffsetProjectMaster: false,
  carbonCreditProjectMaster: [],
  hasFetchedCarbonCreditProjectMaster: false,

  fetchExploreSolutionProjectMaster: async (): Promise<
    ESGProjectMasterType[] | null
  > => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasFetchedExploreSolutionProjectMaster) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response = await ESGProjectMasterService.getESGProjectMaster();

      const data = response.data;
      set({
        exploreSolutionProjectMaster: data,
        isLoading: false,
        hasFetchedExploreSolutionProjectMaster: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch project',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to fetch project'); 
    }
  },

  addExploreSolutionProjectMaster: async (
    payload: ESGProjectMasterTypePayload
  ): Promise<AddESGProjectMasterTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: AddESGProjectMasterTypeResponse =
        await ESGProjectMasterService.addESGProjectMaster(payload);
      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add project',
          isLoading: false
        });

        return response;
      }

      const newESGProjectMaster = response.data;
      set((state: any) => ({
        exploreSolutionProjectMaster: [
          newESGProjectMaster,
          ...state.exploreSolutionProjectMaster
        ],
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to create Project',
        isLoading: false
      });
      throw new Error(error?.message || 'Failed to create Project');
    }
  },

  updateExploreSolutionProjectMaster: async (
    _id: string,
    payload: UpdateESGProjectMasterTypePayload
  ): Promise<UpdateESGProjectMasterTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateESGProjectMasterTypeResponse =
        await ESGProjectMasterService.updateESGProjectMaster(_id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update project',
          isLoading: false
        });

        return response;
      }
      const updatedESGProject = response.data;
      set((state: any) => ({
        exploreSolutionProjectMaster: state.exploreSolutionProjectMaster.map(
          (esgProject: ESGProjectMasterType) =>
            esgProject?._id === _id ? updatedESGProject : esgProject
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update project',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add project');
    }
  },

  deleteExploreSolutionProjectMaster: async (
    _id: string
  ): Promise<DeleteESGProjectMasterTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteESGProjectMasterTypeResponse =
        await ESGProjectMasterService.deleteESGProjectMaster(_id);
      if (response.status === 'error') {
        set({
          error: response.message || 'Failed to delete project',
          isLoading: false
        });
        void message.error(response.message);

        return response;
      }
      set((state: any) => ({
        exploreSolutionProjectMaster: state.exploreSolutionProjectMaster.filter(
          (esgProject: ESGProjectMasterType) => esgProject._id !== _id
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to delete project',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to delete project');
    }
  },

  updateStatusExploreSolutionProjectMaster: async (
    id: string,
    payload: UpdateStatusESGProjectMasterPayload
  ): Promise<UpdateESGProjectMasterTypeResponse> => {
    set({isLoading: true, error: null});
    try {
      const response =
        await ESGProjectMasterService.updateStatusESGProjectMaster(id, payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update project status',
          isLoading: false
        });

        return response;
      }
      const updatedESGProject = response.data;

      set((state: any) => ({
        exploreSolutionProjectMaster: state.exploreSolutionProjectMaster.map(
          (esgProject: any) =>
            esgProject._id === id ? updatedESGProject : esgProject
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update project status',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update project status');
    }
  },

  fetchCarbonOffsetProjectMaster: async (): Promise<
    CarbonOffsetProjectMasterType[] | null
  > => {
    try {
      const response =
        await ESGProjectMasterService.getCarbonOffsetProjectMaster();

      const data = response.data;
      set({
        carbonOffsetProjectMaster: data,
        hasFetchedCarbonOffsetProjectMaster: true
      });

      return response?.data;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to fetch Carbon Offset Project');
    }
  },

  addCarbonOffsetProjectMaster: async (
    payload: CarbonOffsetProjectMasterTypePayload
  ): Promise<AddCarbonOffsetProjectMasterTypeResponse | null> => {
    try {
      const response: AddCarbonOffsetProjectMasterTypeResponse =
        await ESGProjectMasterService.addCarbonOffsetProjectMaster(payload);
      if (response.status === 'error') {
        return response;
      }

      const newCarbonOffsetProjectMaster = response.data;
      set((state: any) => ({
        carbonOffsetProjectMaster: [
          newCarbonOffsetProjectMaster,
          ...state.carbonOffsetProjectMaster
        ]
      }));

      return response;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to create Project');
    }
  },

  updateCarbonOffsetProjectMaster: async (
    _id: string,
    payload: UpdateCarbonOffsetProjectMasterTypePayload
  ): Promise<UpdateCarbonOffsetProjectMasterTypeResponse | null> => {
    try {
      const response: UpdateCarbonOffsetProjectMasterTypeResponse =
        await ESGProjectMasterService.updateCarbonOffsetProjectMaster(
          _id,
          payload
        );

      if (response.status === 'error') {
        return response;
      }
      const updatedCarbonOffsetProjectMaster = response.data;
      set((state: any) => ({
        carbonOffsetProjectMaster: state.carbonOffsetProjectMaster.map(
          (esgCarbonOffset: CarbonOffsetProjectMasterType) =>
            esgCarbonOffset?._id === _id
              ? updatedCarbonOffsetProjectMaster
              : esgCarbonOffset
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update project',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update project');
    }
  },

  deleteCarbonOffsetProjectMaster: async (
    _id: string
  ): Promise<DeleteCarbonOffsetProjectMasterTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteCarbonOffsetProjectMasterTypeResponse =
        await ESGProjectMasterService.deleteCarbonOffsetProjectMaster(_id);
      if (response.status === 'error') {
        set({
          error: response.message || 'Failed to delete project',
          isLoading: false
        });
        void message.error(response.message);

        return response;
      }
      set((state: any) => ({
        carbonOffsetProjectMaster: state.carbonOffsetProjectMaster.filter(
          (esgCarbonOffset: CarbonOffsetProjectMasterType) =>
            esgCarbonOffset?._id !== _id
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to delete project',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to delete project');
    }
  },

  fetchCarbonCreditProjectMaster: async (): Promise<
    CarbonCreditProjectMasterType[] | null
  > => {
    try {
      const response =
        await ESGProjectMasterService.getCarbonCreditProjectMaster();

      const data = response.data;
      set({
        carbonCreditProjectMaster: data,
        hasFetchedCarbonCreditProjectMaster: true
      });

      return response?.data;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to fetch Carbon Credit Project');
    }
  },

  addCarbonCreditProjectMaster: async (
    payload: CarbonCreditProjectMasterTypePayload
  ): Promise<AddCarbonCreditProjectMasterTypeResponse | null> => {
    try {
      const response: AddCarbonCreditProjectMasterTypeResponse =
        await ESGProjectMasterService.addCarbonCreditProjectMaster(payload);

      if (response.status === 'error') {
        return response;
      }

      const newCarbonCreditProjectMaster = response.data;
      set((state: any) => ({
        carbonCreditProjectMaster: [
          newCarbonCreditProjectMaster,
          ...state.carbonCreditProjectMaster
        ]
      }));

      return response;
    } catch (error: any) {
      throw new Error(error?.message || 'Failed to create Project');
    }
  },

  updateCarbonCreditProjectMaster: async (
    _id: string,
    payload: UpdateCarbonCreditProjectMasterTypePayload
  ): Promise<UpdateCarbonCreditProjectMasterTypeResponse | null> => {
    try {
      const response: UpdateCarbonCreditProjectMasterTypeResponse =
        await ESGProjectMasterService.updateCarbonCreditProjectMaster(
          _id,
          payload
        );

      if (response.status === 'error') {
        return response;
      }
      const updatedCarbonCreditProjectMaster = response.data;
      set((state: any) => ({
        carbonCreditProjectMaster: state?.carbonCreditProjectMaster?.map(
          (esgCarbonCredit: CarbonCreditProjectMasterType) =>
            esgCarbonCredit?._id === _id
              ? updatedCarbonCreditProjectMaster
              : esgCarbonCredit
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update project',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update project');
    }
  },

  deleteCarbonCreditProjectMaster: async (
    _id: string
  ): Promise<DeleteCarbonCreditProjectMasterTypeResponse | null> => {
    set({isLoading: true, error: null});
    try {
      const response: DeleteCarbonCreditProjectMasterTypeResponse =
        await ESGProjectMasterService.deleteCarbonCreditProjectMaster(_id);
      if (response.status === 'error') {
        set({
          error: response.message || 'Failed to delete project',
          isLoading: false
        });
        void message.error(response.message);

        return response;
      }
      set((state: any) => ({
        carbonCreditProjectMaster: state.carbonCreditProjectMaster.filter(
          (esgCarbonCredit: CarbonCreditProjectMasterType) =>
            esgCarbonCredit?._id !== _id
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to delete project',
        isLoading: false
      });

      throw new Error(error.message || 'Failed to delete project');
    }
  },
  updateStatusCarbonOffsetProjectMaster: async (
    id: string,
    payload: UpdateStatusCarbonOffsetProjectMasterPayload
  ): Promise<UpdateCarbonOffsetProjectMasterTypeResponse> => {
    set({isLoading: true, error: null});
    try {
      const response =
        await ESGProjectMasterService.updateStatusCarbonOffsetProjectMaster(
          id,
          payload
        );

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update project status',
          isLoading: false
        });

        return response;
      }
      const updatedCarbonOffset = response.data;

      set((state: any) => ({
        carbonOffsetProjectMaster: state.carbonOffsetProjectMaster.map(
          (carbonOffsetProject: any) =>
            carbonOffsetProject._id === id
              ? updatedCarbonOffset
              : carbonOffsetProject
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update status',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update status');
    }
  },
  updateStatusCarbonCreditProjectMaster: async (
    id: string,
    payload: UpdateStatusCarbonCreditsProjectMasterPayload
  ): Promise<UpdateCarbonCreditProjectMasterTypeResponse> => {
    set({isLoading: true, error: null});
    try {
      const response =
        await ESGProjectMasterService.updateStatusCarbonCreditProjectMaster(
          id,
          payload
        );

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to update status',
          isLoading: false
        });

        return response;
      }
      const updatedCarbonCredit = response.data;

      set((state: any) => ({
        carbonCreditProjectMaster: state.carbonCreditProjectMaster.map(
          (carbonCredit: any) =>
            carbonCredit?._id === id ? updatedCarbonCredit : carbonCredit
        ),
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update status',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to update status');
    }
  }
}));

export default useProjectMasterStore;
