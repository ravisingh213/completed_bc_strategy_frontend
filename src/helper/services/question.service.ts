import {GetQuestionsResponse, QuestionPayload, UpdateQuestionPayload, AddQuestionResponse, UpdateQuestionResponse, DeleteQuestionResponse, GetQuestionsCategoryResponse, UpdateQuestionStatusPayload} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const QuestionService = {
    
    getQuestions: async (): Promise<GetQuestionsResponse> => {
        try{const response = await axiosInstance.get(urlConfig?.question?.getQuestions);

        return response?.data;}
        catch (error: any | null) {
          
          throw error || 'Oops something went wrong!';
          }
    },

    addQuestions: async (data: QuestionPayload): Promise<AddQuestionResponse> => {
        try{const response = await axiosInstance.post(urlConfig?.question?.addQuestion, data);

        return response?.data;}
        catch (error: any | null) {
          throw error || 'Oops something went wrong!';
      
          }
    },

     updateQuestions: async (_id: string, data: UpdateQuestionPayload): Promise<UpdateQuestionResponse> => {
        try{const response = await axiosInstance.put(`${urlConfig?.question?.updateQuestion}${_id}`, data);

        return response?.data;}
        catch (error: any | null) {
          throw error || 'Oops something went wrong!';
           
          }
    },  
    
 updateQuestionsStatus: 
async (_id: string, data: UpdateQuestionStatusPayload): Promise<UpdateQuestionResponse> => {
        try{const response = await axiosInstance.put(`${urlConfig?.question?.updateQuestionStatus}${_id}`, data);

        return response?.data;}
        catch (error: any | null) {
          throw error || 'Oops something went wrong!';
           
          }
    }, 

     deleteQuestions: async (_id: string): Promise<DeleteQuestionResponse> => {
        try{const response = await axiosInstance.delete(urlConfig?.question?.deleteQuestion + _id);
        
        return response?.data;}
        catch (error: any | null) {
          throw error || 'Oops something went wrong!';
           
          }
    },

     getQuestionsType: async (): Promise<GetQuestionsCategoryResponse> => {
        try{const response = await axiosInstance.get(urlConfig?.question?.getQuestionsCategory);

        return response?.data;}
        catch (error: any | null) {
          throw error || 'Oops something went wrong!';
           
          }
    }
};

export default QuestionService;