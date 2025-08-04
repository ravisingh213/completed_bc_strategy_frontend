import {create} from 'zustand';

import QuestionService from '../../../helper/services/question.service'; 
import {
  QuestionType,
  QuestionPayload,
  UpdateQuestionPayload,
  AddQuestionResponse,
  UpdateQuestionResponse,
  DeleteQuestionResponse,
  typeOfQuestion,
  ErrorResponse,
  UpdateQuestionStatusPayload
} from '../../../types/interfaces';
import usePillarStore from '../pillarsStore/pillarsStore';

import {QuestionStoreState} from './interfaces/interfaces';


const useQuestionStore = create<QuestionStoreState>((set, get) => ({
  questions: [],
  questionsType: [],
  isLoading: false,
  error: null,
  hasFetchedQuestions: false,

  fetchQuestions: async (): Promise<QuestionType[] | null> => {
    set({isLoading: true, error: null});
    const state = get();
    if (state.hasFetchedQuestions) {
      set({isLoading: false, error: null, hasFetchedQuestions: true});

      return null;
    } 
    try {
      const response = await QuestionService.getQuestions(); 
      set({questions: response?.data, isLoading: false, hasFetchedQuestions: true});

      return response?.data;
    } catch (error: any) {
      set({error: 'Failed to fetch questions', isLoading: false});

      throw new Error(error?.message || 'Failed to fetch questions');
    }
  },

  addQuestion: async (payload: QuestionPayload): Promise<AddQuestionResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    const resetPillarsQuestion = usePillarStore.getState().resetPillarsQuestion;
    try {
      const response: AddQuestionResponse = await QuestionService.addQuestions(payload); 
      const newQuestion: QuestionType = response.data;
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to add question', isLoading: false}); 
       
        return response;
      } 
      set((state) => ({
        questions: [newQuestion, ...state.questions],
        isLoading: false
      }));
      resetPillarsQuestion();      

      return response;
    } catch (error: any) {
      set({error: 'Failed to add question', isLoading: false});

      throw new Error(error?.message || 'Failed to add question');
    }
  },

  updateQuestion: async (_id: string, payload: UpdateQuestionPayload): Promise<UpdateQuestionResponse |
   ErrorResponse> => {set({isLoading: true, error: null});
   const resetPillarsQuestion = usePillarStore.getState().resetPillarsQuestion;
    try {
      const response: UpdateQuestionResponse = await QuestionService.updateQuestions(_id, payload); 
      const updatedQuestion: QuestionType = response.data;
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to update question', isLoading: false}); 
       
        throw new Error(response?.message);
      } 
      set((state) => ({
        questions: state.questions.map((question) =>
          question._id === _id ? updatedQuestion : question
        ),
        isLoading: false
      }));
      resetPillarsQuestion();      

      return response;
    } catch (error: any) {
      set({error: 'Failed to update question', isLoading: false});

      throw new Error(error?.message || 'Failed to update question');
    }
  },
  updateQuestionStatus: async (_id: string, payload: UpdateQuestionStatusPayload): Promise<UpdateQuestionResponse |
   ErrorResponse> => {set({isLoading: true, error: null});
   const resetPillarsQuestion = usePillarStore.getState().resetPillarsQuestion;
    try {
      const response: UpdateQuestionResponse = await QuestionService.updateQuestionsStatus(_id, payload); 
      const updatedQuestion: QuestionType = response?.data;
      if(response?.status === 'error') {
        set({error: response?.message || 'Failed to update question', isLoading: false}); 
       
        throw new Error(response?.message);
      } 
      set((state) => ({
        questions: state.questions.map((question) =>
          question._id === _id ? updatedQuestion : question
        ),
        isLoading: false
      }));
      resetPillarsQuestion();      

      return response;
    } catch (error: any) {
      set({error: 'Failed to update question', isLoading: false});

      throw new Error(error?.message || 'Failed to update question');
    }
  },

  deleteQuestion: async (_id: string): Promise<DeleteQuestionResponse | ErrorResponse> => {
    set({isLoading: true, error: null});
    const resetPillarsQuestion = usePillarStore.getState().resetPillarsQuestion;
    try {
      const response: DeleteQuestionResponse = await QuestionService.deleteQuestions(_id); 
      if(response.status === 'error') {
        set({error: response?.message || 'Failed to delete question', isLoading: false}); 
       
        return response;
      } 
      set((state) => ({
        questions: state.questions.filter((question) => question._id !== _id),
        isLoading: false
      }));
      resetPillarsQuestion();

      return response;
    } catch (error: any) {
      set({error: 'Failed to delete question', isLoading: false});

      throw new Error(error?.message || 'Failed to delete question');
    }
  },

  fetchQuestionsType: async (): Promise<typeOfQuestion[] | null> => {
    set({isLoading: true, error: null});
    try {
      const response = await QuestionService.getQuestionsType(); 
      set({questionsType: response?.data, isLoading: false});

      return response?.data;
    } catch (error: any) {
      set({error: 'Failed to fetch questions category!', isLoading: false});

      throw new Error(error?.message || 'Failed to fetch questions category!');
    }
  }

}));

export default useQuestionStore;
