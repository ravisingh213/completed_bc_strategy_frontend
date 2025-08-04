export interface PriorityDrawerProps {
  onClose: () => void;
  open: boolean;
  selectedFinancialYear: string | null;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export interface PreDetailsProps {
    pillars?: any;
    values?: any;
    actionItems?: any;
    selectedItems?: any;
};

export interface SelectActionItemsProps {
  actionItems: any[];
  setSelectedItems: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  selectedItems: Record<string, boolean>;
  errors: any[];
  priorityForm: any;
};

export interface SelectPillarProps {
    pillarLoading: boolean;
    pillarOptions: any[];
    selectedFinancialYear: string | null;
    handlePillarChange: (value: string) => void;
    priorityForm: any;
    actionItemInPillar: boolean;
    selectedPillar: string;
}