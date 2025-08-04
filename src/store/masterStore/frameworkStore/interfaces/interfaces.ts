import {FrameworkType, FrameworkPayload, UpdateFrameworkPayload, ErrorResponse, AddFrameworksResponse, UpdateFrameworkResponse, DeleteFrameworksResponse, FrameworkStatusPayload} from '../../../../types/interfaces';

export interface FrameworkState {
    frameworks: FrameworkType[];
    activeFrameworks: FrameworkType[];
    isLoading: boolean;
    error: string | null;
    hasFetchedFrameworks: boolean;
    fetchFrameworks: () => Promise<FrameworkType[] | null>;
    fetchActiveFrameworks: () => Promise<FrameworkType[] | null>;
    addFramework: (payload: FrameworkPayload) => Promise<AddFrameworksResponse | ErrorResponse>;
    updateFramework: (_id: string, payload: UpdateFrameworkPayload) => Promise<UpdateFrameworkResponse | ErrorResponse>;
    deleteFramework: (id: string) => Promise<DeleteFrameworksResponse | ErrorResponse>;
    updateStatusFramework: (_id: string, payload: FrameworkStatusPayload) =>
      Promise<UpdateFrameworkResponse | ErrorResponse>;
  }