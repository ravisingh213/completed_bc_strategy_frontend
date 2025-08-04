import {create} from 'zustand';

import StakeholderService from '../../../helper/services/stakeholder.service';
import {
  StakeholderType,
  StakeholderPayload,
  AddStakeholderResponse,
  UpdateStakeholderPayload,
  UpdateStakeholderResponse,
  getStakeholdersGroupsAndTemplatesResponse,
  StakeholderGroupsType,
  ErrorResponse
} from '../../../types/interfaces';
import {ReorderStakeholders} from '../../../utils/ReOrderStakeholderGroups';

import {StakeholderState} from './Interfaces/interfaces';

const useStakeholderStore = create<StakeholderState>((set) => ({
  stakeholders: [],
  stakeholdersGroups: [],
  isLoading: false,
  error: null,
  hasStakeholdersGroups: false,
  isTemplateLoading: false,

  fetchStakeholders: async (): Promise<StakeholderType[] | ErrorResponse> => {
    set({isLoading: true, error: null});

    try {
      const response = await StakeholderService.getStakeholders();

      const data: StakeholderType[] = response.data;
      set({stakeholders: data, isLoading: false});

      return response.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch stakeholders',
        isLoading: false
      });
      throw new Error(error?.message || 'Failed to fetch stakeholders');
    }
  },

  addStakeholder: async (
    payload: StakeholderPayload
  ): Promise<AddStakeholderResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: AddStakeholderResponse =
        await StakeholderService.addStakeholder(payload);

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add Stakeholder',
          isLoading: false
        });

        return response;
      }
      const newStakeholder: StakeholderType = response.data;
      set((state) => ({
        stakeholders: [newStakeholder, ...state.stakeholders],
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add stakeholder',
        isLoading: false
      });
      console.error('Error adding stakeholder:', error);
      throw new Error(error?.message || 'Failed to add stakeholder');
    }
  },

  updateStakeholders: async (
    _id: string,
    payload: UpdateStakeholderPayload
  ): Promise<UpdateStakeholderResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    try {
      const response: UpdateStakeholderResponse =
        await StakeholderService.updateStakeholder(_id, payload);
      const updatedStakeholder: StakeholderType = response.data;

      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to fetch Stakeholder',
          isLoading: false
        });

        return response;
      }
      set((state) => ({
        stakeholders: state.stakeholders.map((stakeholder) =>
          stakeholder._id === _id ? updatedStakeholder : stakeholder
        ),
        isLoading: false
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to update stakeholder',
        isLoading: false
      });
      console.error('Error updating stakeholder:', error);
      throw new Error(error?.message || 'Failed to update stakeholder');
    }
  },
  fetchStakeholdersGroups: async (
    _id: string,
    token: string
  ): Promise<StakeholderGroupsType[] | ErrorResponse> => {
    set({isLoading: true, error: null});

    set((state) => {
      if (state.hasStakeholdersGroups) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response: getStakeholdersGroupsAndTemplatesResponse =
        await StakeholderService.getStakeholdersGroupsAndTemplates(_id, token);

      const data: StakeholderGroupsType[] = response.data;
      const sortedData = ReorderStakeholders(data);
      set({
        stakeholdersGroups: sortedData,
        isLoading: false,
        hasStakeholdersGroups: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch stakeholder groups data',
        isLoading: false
      });
      throw new Error(
        error?.message || 'Failed to fetch stakeholder groups data'
      );
    }
  },

  deleteTemplate: async (id: string): Promise<any> => {
    set({isTemplateLoading: true, error: null});
    try {
      const response = await StakeholderService.templateDelete(id);

      // console.log("stakeholder delete", stakeholdersGroups);

      set({
        isTemplateLoading: false,
        error: null
      });

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to delete plan',
        isTemplateLoading: false
      });

      throw new Error(error?.message || 'Failed to delete plan');
    }
  }
}));

export default useStakeholderStore;
