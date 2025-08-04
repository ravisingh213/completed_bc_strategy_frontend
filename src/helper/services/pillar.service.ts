import {GetPillarsResponse, PillarPayload, UpdatePillarPayload, AddPillarResponse, UpdatePillarResponse, DeletePillarResponse, pillarAndQuestionResponse, UpdateStatusPillarPayload} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const PillarService = {
    
    getPillars: async (): Promise<GetPillarsResponse> => {
        try{const response = await axiosInstance.get(urlConfig?.pillar?.getPillars);

        return response?.data;}
        catch (error: any | null) {

          throw error || 'Oops something went wrong!';         
          }
    },

    addPillar: async (data: PillarPayload): Promise<AddPillarResponse> => {
        try{const response = await axiosInstance.post(urlConfig?.pillar?.addPillar, data);

        return response?.data;}
        catch (error: any | null) {

          throw error || 'Oops something went wrong!';  
          }
    },


    updatePillar: async (_id: string, data: UpdatePillarPayload): Promise<UpdatePillarResponse> => {
        try{const response = await axiosInstance.put(`${urlConfig?.pillar?.updatePillar}${_id}`, data);

        return response?.data;}
        catch (error: any | null) {

          throw error || 'Oops something went wrong!';
          }
    },  

    deletePillar: async (_id: string): Promise<DeletePillarResponse> => {
        try{const response = await axiosInstance.delete(urlConfig?.pillar?.deletePillar + _id);
        
        return response?.data;}
        catch (error: any | null) {
          
          throw error || 'Oops something went wrong!';  
          }
    },
    
    GetActivePillars: async (): Promise<GetPillarsResponse> => {
        try{const response = await axiosInstance.get(urlConfig?.pillar?.getActivePillars);

        return response?.data;}
        catch (error: any | null) {
          
          throw error || 'Oops something went wrong!';
          }
    },

    GetActivePillarsWithId: async (_id: string): Promise<GetPillarsResponse> => {
        try{const response = await axiosInstance.get(urlConfig?.pillar?.getActivePillarsByFramework + _id);

        return response?.data;}
        catch (error: any | null) {
          
          throw error || 'Oops something went wrong!'; 
          }
    },

    pillarsQuestion: async (): Promise<pillarAndQuestionResponse> => {
        try{const response = await axiosInstance.get(urlConfig?.pillar?.getQuestionByPillar);
        
        return response?.data;}
        catch (error: any | null) {
          
          throw error || 'Oops something went wrong!';  
          }
    },

    updateStatusPillar: async (
      _id: string,
      data: UpdateStatusPillarPayload
    ): Promise<UpdatePillarResponse> => {
      try {
        const response = await axiosInstance.put(`${urlConfig?.pillar?.updatePillarStatus}${_id}`, data);
  
        return response?.data;
      } catch (error: any | null) {
        
        throw error || 'Oops something went wrong!';
      }
    }
};

export default PillarService;