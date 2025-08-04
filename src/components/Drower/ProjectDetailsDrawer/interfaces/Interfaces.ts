import {FormInstance} from 'antd';

export interface ProjectDetailsDrawerProps {
  onClose: () => void;
  onSubmit: () => void;
  open: boolean;
  loading: boolean;
  tab: 'CarbonOffsetSolution' | 'esgServices' | 'carbonCredit' | null;
  form: FormInstance;
  current: number;
  setCurrent: (current: number) => void;
}

export interface QuestionnaireProps {
  tab: 'CarbonOffsetSolution' | 'esgServices' | 'carbonCredit' | null;
  currentPracticesOptions: string[];
  handleCurrentPracticesClick: (value: string) => void;
  stakeholderEngagementOptions: string[];
  handleStakeholderEngagementClick: (option: string) => void;
  dataAvailabilityOptions: string[];
  handleDataAvailabilityClick: (option: string) => void;
  budgetandResourcesOptions: string[];
  handleBudgetAndResourcesClick: (option: string) => void;
  haveEmissionSource: string;
  setHaveEmissionSource: React.Dispatch<React.SetStateAction<string>>;
  onDesiredBenefitsChange: (selectedValues: any) => void;
  goalIsOther: boolean;
}

export interface PreviousDetailsProps {
  formValues: any;
  tab: 'CarbonOffsetSolution' | 'esgServices' | 'carbonCredit' | null;
  impactGoalsValue: any;
}
