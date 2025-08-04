import {pillarAndQuestion} from '../../../../types/interfaces';
interface FormValues {
  _id?: string;
}
export interface TBDrawerProps {
    onClose: () => void;
    open: boolean;
    stakeholderId: string;
    selectedStakeholderName: string;
    templateForm: any
    current: number;
    setCurrent: React.Dispatch<React.SetStateAction<number>>
    formValues: FormValues;
    setFormValues: React.Dispatch<React.SetStateAction<any[]>>;
    BtnDisabled: boolean;
    setBtnDisabled: React.Dispatch<React.SetStateAction<boolean>>
    handleSubmit: ()=> void;
    loading: boolean;
    setQuestions: React.Dispatch<React.SetStateAction<any[]>>;
    questions: any[];
  }
  export  interface SelectQuestionnaireProps {
    pillarsQuestion: pillarAndQuestion[];
    questionId: string[];
    templateForm: any; 
    stakeholderId: string;
    selectedStakeholderName: string;
  }

  export interface DetailsProps {
    pillarsQuestion: pillarAndQuestion[];
    templateForm: any;
}

export interface templateNameProps {
  handleFrameworkChange: (value: string, stakeholderId: string) => void;
  stakeholderId: string;
  templateForm: any;
  isValid: boolean | null;
  setIsValid: React.Dispatch<React.SetStateAction<boolean | null>>;
}