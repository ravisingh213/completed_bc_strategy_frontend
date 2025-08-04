export interface NetZeroTargetDrawerProps {
  onClose: () => void;
  open: boolean;
  form: any;
  yearRange: number[];
  setYearRange: (yearRange: number[]) => void;
  onSubmit: () => void;
  formData: any;
  setFormData: (formData: any) => void;
  selectedReductionTarget: string;
  setSelectedReductionTarget: (selectedReductionTarget: string) => void;
  current: number;
  setCurrent: (current: number) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  errorMessage: boolean | string;
  setErrorMessage: React.Dispatch<React.SetStateAction<string | boolean>>;
}