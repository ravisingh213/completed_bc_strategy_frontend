export interface ESGServiceState {
  ESGServices: any[];
  ESGServicesPlans: any[];
  isLoading: boolean;
  ESGServicesPlanLoading: boolean;
  error: null;
  hasFetchedESGSCategories: boolean;

  fetchESGServices: (
    companyId: string,
    userId: string,
    esgPillarId?: string,
    actionItemId?: string,
    projectTypeId?: string,
    esgServiceId?: string,
    search?: string
  ) => Promise<any | null>;
  addESGServicePlan: (payload: any) => Promise<any | null>;
}

// ErrorResponse
