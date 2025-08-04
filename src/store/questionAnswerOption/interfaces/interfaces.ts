import {
  AddQuestionAnswerOptionResponse,
  QuestionAnswerOptionErrorResponse,
  QuestionAnswerOptionPayload,
  QuestionAnswerOptionType
} from '../../../types/interfaces';

export interface QuestionAnswerOptionState {
  questionAnswerOptions: QuestionAnswerOptionType[];
  isLoading: boolean;
  error: string | null;
  hasQuestionAnswerOptions: boolean;
  fetchQuestionAnswerOptions: () => Promise<
    QuestionAnswerOptionType[] | QuestionAnswerOptionErrorResponse
  >;
  addQuestionAnswerOption: (
    payload: QuestionAnswerOptionPayload
  ) => Promise<
    AddQuestionAnswerOptionResponse | QuestionAnswerOptionErrorResponse
  >;
}
