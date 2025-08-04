import {
    QuestionType,
    QuestionPayload,
    UpdateQuestionPayload,
    typeOfQuestion,
    AddQuestionResponse,
    ErrorResponse,
    UpdateQuestionResponse,
    DeleteQuestionResponse,
    UpdateQuestionStatusPayload
  } from '../../../../types/interfaces';

export interface QuestionStoreState {
    questions: QuestionType[];
    questionsType: typeOfQuestion[];
    isLoading: boolean;
    error: string | null;
    hasFetchedQuestions: boolean;
    fetchQuestions: () => Promise<QuestionType[] | null>;
    addQuestion: (payload: QuestionPayload) => Promise<AddQuestionResponse | ErrorResponse>;
    updateQuestion: (_id: string, payload: UpdateQuestionPayload) => Promise<UpdateQuestionResponse | ErrorResponse>;
    updateQuestionStatus: (_id: string, payload: UpdateQuestionStatusPayload) => 
      Promise<UpdateQuestionResponse | ErrorResponse>;
    deleteQuestion: (_id: string) => Promise<DeleteQuestionResponse | ErrorResponse>;
    fetchQuestionsType: () => Promise<typeOfQuestion[] | null>;
  }