/* eslint-disable no-console */
import {create} from 'zustand';

import QuestionAnswerOptionService from '../../helper/services/questionAnswerOption.service';
import {
  AddQuestionAnswerOptionResponse,
  QuestionAnswerOptionErrorResponse,
  QuestionAnswerOptionPayload,
  QuestionAnswerOptionResponse,
  QuestionAnswerOptionType
} from '../../types/interfaces';

import {QuestionAnswerOptionState} from './interfaces/interfaces';

const useQuestionAnswerStore = create<QuestionAnswerOptionState>((set) => ({
  questionAnswerOptions: [],
  isLoading: false,
  error: null,
  hasQuestionAnswerOptions: false,

  fetchQuestionAnswerOptions: async (): Promise<
    QuestionAnswerOptionType[] | QuestionAnswerOptionErrorResponse
  > => {
    set({isLoading: true, error: null});
    set((state: any) => {
      if (state.hasQuestionAnswerOptions) {
        return {isLoading: false};
      }

      return state;
    });
    try {
      const response: QuestionAnswerOptionResponse =
        await QuestionAnswerOptionService.getQuestionAnswerOption();

      const data = response.data;

      set({
        questionAnswerOptions: data,
        isLoading: false,
        hasQuestionAnswerOptions: true
      });

      return response?.data;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to fetch question answer options',
        isLoading: false,
        hasQuestionAnswerOptions: false
      });

      throw new Error(
        error?.message || 'Failed to fetch question answer options'
      );
    }
  },

  addQuestionAnswerOption: async (
    payload: QuestionAnswerOptionPayload
  ): Promise<
    AddQuestionAnswerOptionResponse | QuestionAnswerOptionErrorResponse
  > => {
    set({isLoading: true, error: null});
    try {
      const response: AddQuestionAnswerOptionResponse =
        await QuestionAnswerOptionService.addQuestionAnswerOption(payload);
      if (response.status === 'error') {
        set({
          error: response?.message || 'Failed to add question answer option',
          isLoading: false
        });

        console.warn('response store', response);

        return response;
      }

      const data = response.data;

      set((state) => ({
        questionAnswerOptions: [...state.questionAnswerOptions, data],
        isLoading: false,
        error: null
      }));

      return response;
    } catch (error: any) {
      set({
        error: error?.message || 'Failed to add question answer option',
        isLoading: false
      });

      throw new Error(error?.message || 'Failed to add question answer option');
    }
  }
}));

export default useQuestionAnswerStore;
