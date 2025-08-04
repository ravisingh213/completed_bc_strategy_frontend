import {
  AddNetZeroTargetTypePayload,
  NetZeroTargetEmissionByPeriodType,
  NetZeroTargetEmissionReductionTimelineType,
  NetZeroTargetResponse,
  NetZeroTargetType,
  updateNetZeroTargetTypePayload
} from '../../../types/interfaces';

export interface NetZeroTargetState {
  netZeroTarget: NetZeroTargetType | null;
  isLoading: boolean;
  error: string | null;
  hasNetZeroTarget: boolean;
  netZeroTargetEmissionReductionTimeline: NetZeroTargetEmissionReductionTimelineType | null;
  isLoadingNetZeroTargetEmissionReductionTimeline: boolean;
  errorEmissionReductionTimeline: string | null;
  hasNetZeroTargetEmissionReductionTimeline: boolean;
  hasNetZeroTargetEmissionByPeriod: boolean;
  NetZeroTargetEmissionByPeriod: NetZeroTargetEmissionByPeriodType[] | null;
  isLoadingNetZeroTargetEmissionByPeriod: boolean;
  errorNetZeroTargetEmissionByPeriod: string | null;
  fetchNetZeroTarget: (_id: string) => Promise<NetZeroTargetType | null>;
  addNetZeroTarget: (
    payload: AddNetZeroTargetTypePayload
  ) => Promise<NetZeroTargetResponse | null>;
  updateNetZeroTarget: (
    _id: string,
    payload: updateNetZeroTargetTypePayload
  ) => Promise<NetZeroTargetResponse | null>;
  fetchEmissionReductionTimeLineData: (
    _id: string
  ) => Promise<NetZeroTargetEmissionReductionTimelineType | null>;
  fetchNetZeroTargetEmissionByPeriodData: (
    _id: string
  ) => Promise<NetZeroTargetEmissionByPeriodType[] | null>;
}
