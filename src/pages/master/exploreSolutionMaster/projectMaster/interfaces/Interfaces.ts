export interface FormData {
    solutionName?: string;
    esgPillarId?: string;
    esgItemActionId?: string;
    esgProjectTypeId?: string;
    selectCategory?: string;
    location?: string;
    projectMasterTitle?: string;
    carbonOffsetTitle?: string;
    carbonOffsetAboutService?: string;
    carbonCreditsAboutService?: string;
    carbonCreditsCategory?: string;
    sustainableDevelopmentGoals: string[];
    projectAboutService?: string;
    carbonOffsetDetailDescription?: string;
    carbonCreditsTitle?: string;
    galleryImages: string[];
    projectDetailDescription?: string;
    disclaimer: string;
    carbonCreditsDetailDescription: string;
    solutionCategory?: string;
    multiplicationFactor?: number;
    minimumApproximateSpace?: number;
    maximumApproximateSpace?: number;
  }

export interface UploadFile {
    size: number;
    type: string;
    originFileObj?: File;
    url?: string;
  }