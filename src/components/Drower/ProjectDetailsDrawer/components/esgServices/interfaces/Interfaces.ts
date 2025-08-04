export interface ESGBudgetAndResourcesProps {
    budgetandResourcesOptions: string[];
    handleBudgetAndResourcesClick: (option: string) => void;
}

export interface ESGCurrentPracticesProps {
    currentPracticesOptions: string[]
    handleCurrentPracticesClick: (option: string) => void;
}

export interface ESGDataAvailabilityProps {
    dataAvailabilityOptions: string[];
    handleDataAvailabilityClick: (value: string) => void;
  }

export interface ESGStakeholderEngagementProps {
    stakeholderEngagementOptions: string[];
    handleStakeholderEngagementClick: (value: string) => void;
  }