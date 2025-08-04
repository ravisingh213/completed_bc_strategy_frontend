import {
  AddQuestionAnswerOptionResponse,
  QuestionAnswerOptionPayload,
  QuestionAnswerOptionResponse
} from '../../types/interfaces';
import urlConfig from '../../urlConfig/UrlConfig';
import {axiosInstance} from '../api/axiosInstance';

const QuestionAnswerOptionService = {
  getQuestionAnswerOption: async (): Promise<QuestionAnswerOptionResponse> => {
    try {
      const response = await axiosInstance.get(
        `${urlConfig?.questionAnswerOption?.questionAnswerOptionRoute}`
      );

      return response?.data;
    } catch (error: any) {
      throw error || 'Oops something went wrong!';
    }
  },

  addQuestionAnswerOption: async (
    data: QuestionAnswerOptionPayload
  ): Promise<AddQuestionAnswerOptionResponse | any> => {
    try {
      const response = await axiosInstance.post(
        urlConfig?.questionAnswerOption?.questionAnswerOptionRoute,
        data
      );

      console.warn('response services', response);

      return response?.data;
    } catch (error: any | null) {
      throw error || 'Oops something went wrong!';
    }
  }
};

export default QuestionAnswerOptionService;
