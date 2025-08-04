import {Dayjs} from 'dayjs';

import {ResponseStatus} from '../constants/enums';

export interface ErrorResponse {
  message: string[];
  error: string;
  statusCode: number;
}

export interface SuccessResponse {
  message: string;
  data: any;
  statusCode: number;
}

interface UserPermissions {
  permissions: string[];
}
export interface GetUserType extends UserPermissions {
  _id: string;
  firstName: string;
  lastName: string;
  designation: number;
  mobile: string;
  email: string;
  company: string;
  isActive: boolean;
  isDeleted: boolean;
  isCompanyAdmin: boolean;
  auth0UserId: string;
}

export interface ICategory {
  value: number;
  label: string;
  platform: string[];
  countries: number[];
}
export interface GetUserResponse {
  status: string;
  message: string;
  data: GetUserType;
}
export interface FrameworkType {
  _id: string;
  frameworkTitle: string;
  frameworkCategory: string[];
  isActive: boolean;
  isDeleted: boolean;
}
export interface GetCategoryResponse {
  status: string;
  message: string;
  data: ICategory[];
}
export interface GetFrameworksResponse {
  status: ResponseStatus;
  message: string;
  data: FrameworkType[];
}

export interface FrameworkPayload {
  frameworkTitle: string;
  frameworkCategory: string[];
  isActive: boolean;
}

export interface AddFrameworksResponse {
  status: ResponseStatus;
  message: string;
  data: FrameworkType;
}
export type FrameworkFormState = UpdateFrameworkPayload & {_id?: string};
export interface UpdateFrameworkPayload {
  frameworkTitle: string;
  isActive: boolean;
}

export interface FrameworkStatusPayload {
  isActive: boolean;
}
export interface UpdateFrameworkResponse {
  status: ResponseStatus;
  message: string;
  data: FrameworkType;
}
export interface DeleteFrameworksResponse {
  status: ResponseStatus;
  message: string;
  data: FrameworkType;
}

export interface EditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: string;
  inputType: 'number' | 'text';
  record: FrameworkType;
  index: number;
}
// ================================================================
export interface PillarType {
  _id: string;
  pillarTitle: string;
  frameworkId: string;
  isActive: boolean;
  isDeleted: boolean;
  frameworkTitle: string;
}
export interface ActivePillarType {
  _id: string;
  pillarTitle: string;
  frameworkId: string;
}

export interface GetPillarsResponse {
  status: ResponseStatus;
  message: string;
  data: PillarType[];
}

export interface PillarPayload {
  frameworkId: string;
  pillarTitle: string;
  isActive: boolean;
}

export interface AddPillarResponse {
  status: ResponseStatus;
  message: string;
  data: PillarType;
}

export type PillarFormState = UpdatePillarPayload & {_id?: string};

export interface UpdatePillarPayload {
  pillarTitle: string;
  isActive: boolean;
}

export interface UpdatePillarResponse {
  status: ResponseStatus;
  message: string;
  data: PillarType;
}

export interface UpdateStatusPillarPayload {
  isActive: boolean;
}

export interface DeletePillarResponse {
  status: ResponseStatus;
  message: string;
  data: PillarType;
}

// ==========================================================================

export interface ReminderType {
  _id: string;
  daysBeforeEnd: number;
}

export interface stakeholderTemplateIdResponseType {
  stakeholderId: string;
  templateId: string;
  _id: string;
}

export interface CampaignType {
  _id: string;
  companyId: string;
  fiscalYear: string;
  campaignName: string;
  frameworkId: string;
  frameworkTitle: string;
  methodOfSending: string;
  remindersCount: number;
  stakeholderTemplateId: stakeholderTemplateIdResponseType[];
  reminders: AddReminderType[];
  frequency: string;
  scheduleType: string;
  endDate: string;
  status: string;
  startDate: string;
  time: string;
  sendCount: number;
  feedbackCount: number;
  participateRate: number;
  timezone: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface GetCampaignResponse {
  status: ResponseStatus;
  message: string;
  data: CampaignType[];
}

export interface AddReminderType {
  daysBeforeEnd: number;
  _id: string;
}

export interface stakeholderTemplateIdType {
  stakeholderId: string;
  templateId: string;
}

export interface CampaignPayload {
  companyId: string;
  fiscalYear: string;
  campaignName: string;
  frameworkId: string;
  methodOfSending: string;
  remindersCount: number;
  stakeholderTemplateId: stakeholderTemplateIdType[];
  reminders: AddReminderType[];
  frequency: string;
  schedule: string;
  status: string;
  timezone: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface AddCampaignResponse {
  status: ResponseStatus;
  message: string;
  data: CampaignType;
}

export interface StakeholderTemplateIdType {
  stakeholderId: string;
  templateId: string;
  _id: string;
}

export interface IncomingCampaignType {
  _id: string;
  companyId: string;
  campaignName: string;
  frameworkId: string;
  methodOfSending: string;
  remindersCount: number;
  stakeholderTemplateId: StakeholderTemplateIdType[];
  reminders: ReminderType[];
  frequency: string;
  scheduleType: string;
  endDate: string;
  status: string;
  startDate: string;
  time: string;
  sendCount: number;
  feedbackCount: number;
  participateRate: number;
  timezone: string;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  frameworkTitle: string; // New field
  campaignType: string[]; // New field
}

export interface campaignResponseType {
  pillars: PillarType[];
  kpis: KpiType[];
  campaign: IncomingCampaignType;
}

export interface getQualitativeQuestionRecordsResponse {
  status: string;
  message: string;
  data: ReportingData;
}

export interface ReportingData {
  campaignId: string;
  pillarId: string;
  kpiId: string;
  kpiTitle: string;
  question: string;
  answers: Answer[];
}

export interface Answer {
  questionId: string;
  answer: number;
  questionType: string;
  frameworkId: string;
  frameworkTitle: string;
  stakeholderId: string[];
  userName: string;
  _id: string;
}

export interface GetCampaignResponses {
  status: ResponseStatus;
  message: string;
  data: campaignResponseType;
}
export interface kpiStakeholderRecord {
  stakeholderId: string;
  averageRating: string;
  answerCount: number | null;
  userCount: number | null;
  oneToTwoRating: number;
  twoToThreeRating: number;
  threeToFourRating: number;
  fourToFiveRating: number;
  stakeHolderName: string;
}

export interface PillarAndKpiResponses {
  pillarId: string;
  kpiId: string;
  kpisRec: kpiStakeholderRecord[];
}
export interface GetPillarAndKpiResponses {
  status: ResponseStatus;
  message: string;
  data: PillarAndKpiResponses[];
}

// ==============================
export interface templateType {
  _id: string;
  name: string;
  pillarId: string[];
  questionId: string[];
  frameworkId: string;
  stakeholderId: string;
  kpiId: string[];
}

export interface stakeholderGroupsTemplatesType {
  _id: string;
  templateCount: number;
  templates: templateType[];
}

export interface GetStakeholderGroupsTemplatesResponse {
  status: ResponseStatus;
  message: string;
  data: stakeholderGroupsTemplatesType[];
}
// ===========================================================================
export interface KpiType {
  _id: string;
  kpiTitle: string;
  pillarId: string;
  isActive: boolean;
  isDeleted: boolean;
  pillarTitle: string;
}
export interface ActiveKpiType {
  _id: string;
  kpiTitle: string;
  pillarId: string;
}

export interface GetKpiResponse {
  status: ResponseStatus;
  message: string;
  data: KpiType[];
}

export interface KpiPayload {
  pillarId: string;
  kpiTitle: string;
  isActive: boolean;
}

export interface AddKpiResponse {
  status: ResponseStatus;
  message: string;
  data: KpiType;
}

export type KpiFormState = UpdateKpiPayload & {_id?: string};

export interface UpdateKpiPayload {
  kpiTitle: string;
  isActive: boolean;
}

export interface UpdateKpiResponse {
  status: ResponseStatus;
  message: string;
  data: KpiType;
}

export interface UpdateKpiStatusPayload {
  isActive: boolean;
}

export interface DeleteKpiResponse {
  status: ResponseStatus;
  message: string;
  data: KpiType;
}

// ==================================
export interface QStakeholder {
  id: string;
  name: string;
}

// export interface QuestionType {
//   _id: string;
//   frameworkId: string;
//   pillarId: string;
//   kpiId: string;
//   stakeholderId: string[];
//   question: string;
//   type: string;
//   isApproved: boolean;
//   isActive: boolean;
//   isDeleted: boolean;
// }
export interface QuestionType {
  question: string;
  type: string;
  isApproved: boolean;
  frameworkId: string;
  pillarId: string;
  kpiId: string;
  stakeholderId: string[];
  questionCateName: string;
  isActive: boolean;
  isDeleted: boolean;
  _id: string;
  frameworkTitle: string;
  pillarTitle: string;
  kpiTitle: string;
  stakeholder: QStakeholder[];
}

export interface GetQuestionsResponse {
  status: ResponseStatus;
  message: string;
  data: QuestionType[];
}

export interface QuestionPayload {
  frameworkId: string;
  pillarId: string;
  kpiId: string;
  stakeholderId: string;
  question: string;
  type: string;
  questionAnswerOptionId?: string;
  isActive: boolean;
  isApproved: boolean;
}

export interface AddQuestionResponse {
  status: ResponseStatus;
  message: string;
  data: QuestionType;
}

export type QuestionFormState = UpdateQuestionPayload & {_id?: string};

export interface UpdateQuestionStatusPayload {
  isActive: boolean;
  isApproved: boolean;
}
export interface UpdateQuestionPayload {
  question: string;
  questionAnswerOptionId?: string;
  isActive: boolean;
  isApproved: boolean;
}

export interface UpdateQuestionResponse {
  status: ResponseStatus;
  message: string;
  data: QuestionType;
}

export interface DeleteQuestionResponse {
  status: ResponseStatus;
  message: string;
  data: QuestionType;
}

export interface typeOfQuestion {
  _id: string;
  questionCateName: string;
  questionSortName: string;
  isActive: boolean;
}

export interface GetQuestionsCategoryResponse {
  status: ResponseStatus;
  message: string;
  data: typeOfQuestion[];
}

// =====================================
export interface KpiForPillarAndQuestion {
  _id: string;
  kpiTitle: string;
  questions: QuestionType[];
}
export interface pillarAndQuestion {
  _id: string;
  pillarTitle: string;
  frameworkId: string;
  isActive: boolean;
  isDeleted: boolean;
  kpi: KpiForPillarAndQuestion[];
}

export interface pillarAndQuestionResponse {
  status: ResponseStatus;
  message: string;
  data: pillarAndQuestion[];
}

export interface TemplateType {
  _id: string;
  name: string;
  questionId: string[];
  frameworkId: string;
  frameworkName: string;
  pillarId: string[];
  kpiId: string[];
  stakeholderId: string;
  stakeholderName: string;
  companyId: string;
  isApproved: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GetTemplatesResponse {
  status: ResponseStatus;
  message: string;
  data: TemplateType[];
}

export interface AddTemplatePayload {
  name: string;
  questionId: string[];
  frameworkId: string[];
  pillarId: string[];
  kpiId: string[];
  stakeholderId: string;
  companyId: string;
  isApproved: boolean;
  isActive: boolean;
}

export interface AddTemplateResponse {
  status: ResponseStatus;
  message: string;
  data: TemplateType;
}

export type templateFormState = UpdateTemplatePayload & {_id?: string};

export interface UpdateTemplatePayload {
  name: string;
  frameworkId: string;
  questionId: string[];
  pillarId: string[];
  kpiId: string[];
  stakeholderId: string;
  companyId: string;
  isApproved: boolean;
  isActive: boolean;
}

export interface UpdateTemplateResponse {
  status: ResponseStatus;
  message: string;
  data: TemplateType;
}

export interface DeleteTemplateResponse {
  status: ResponseStatus;
  message: string;
  data: TemplateType;
}

export interface validateTemplatesNameResponse {
  status: ResponseStatus;
  message: string;
}
// =================================================================

export interface StakeholderType {
  _id: string;
  name: string;
  type: string;
}
// export interface StakeholderType {
//   _id: string;
//   name: string;
//   type: string;
//   isActive: boolean;
//   isDeleted: boolean;
// }
export interface GetStakeholdersResponse {
  status: ResponseStatus;
  message: string;
  data: StakeholderType[];
}

export interface StakeholderPayload {
  name: string;
  type: string;
}

export interface AddStakeholderResponse {
  status: ResponseStatus;
  message: string;
  data: StakeholderType;
}

export type StakeholderFormState = UpdateStakeholderPayload & {_id?: string};

export interface UpdateStakeholderPayload {
  name: string;
  type: string;
}

export interface UpdateStakeholderResponse {
  status: ResponseStatus;
  message: string;
  data: StakeholderType;
}

// =========================================================
export interface User {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  _id: string;
}

export interface StakeholderGroupsType {
  usersCount: number;
  users: User[];
  stakeHolderGroupId: string;
  type: string;
  _id: string;
  templateCount: number;
  templates: TemplateType[];
  stakeholderTitle: string;
}

export interface getStakeholdersGroupsAndTemplatesResponse {
  status: ResponseStatus;
  message: string;
  data: StakeholderGroupsType[];
}

// ==============================
export interface TimezoneType {
  _id: string;
  id: number;
  code: string;
  country: string;
}

export interface GetTimezoneType {
  status: string;
  message: string;
  data: TimezoneType[];
}

export interface stakeholderTrackingType {
  _id: string;
  stakeholderTitle: string;
  sent: number;
  response: number;
}

export interface TemplateTrackingType {
  _id: string;
  name: string;
  questionId: string[];
  frameworkId: string;
  pillarId: string[];
  kpiId: string[];
  stakeholderId: string;
}

export interface answersType {
  questionId: string;
  answer: string;
  _id: string;
}

export interface reportingDataType {
  _id: string;
  campaignId: string;
  email: string;
  answers: answersType[];
  isRatingSuccess: boolean;
}

export interface TrackingType {
  usersCount: number;
  type: string;
  _id: string;
  stakeHolderGroupId: string;
  templateCount: number;
  stakeholderTitle: string;
  users: User[];
  templates: TemplateTrackingType[];
  reportingData: reportingDataType[];
}

export interface GetTrackingType {
  status: string;
  message: string;
  data: {
    internal: TrackingType[] | [];
    external: TrackingType[] | [];
    campaignId: string;
  };
}

export interface CompletedCampaignType {
  _id: string;
  campaignName: string;
}

export interface GetCompletedCampaignResponse {
  status: string;
  message: string;
  data: CompletedCampaignType[];
}

// ESGPILLAR =========================================================

export interface ESGPillarType {
  _id: string;
  esgPillarTitle: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface GetESGPillarResponse {
  status: string;
  message: string;
  data: ESGPillarType[];
}

export interface ESGPillarPayload {
  esgPillarTitle: string;
}

export interface AddESGPillarResponse {
  status: string;
  message: string;
  data: ESGPillarType;
}

export interface UpdateESGPillarPayload {
  esgPillarTitle: string;
  isActive?: boolean;
}

export type ESGPillarFormState = UpdateESGPillarPayload & {_id?: string};

export interface UpdateESGPillarResponse {
  status: string;
  message: string;
  data: ESGPillarType;
}

export interface DeleteESGPillarResponse {
  status: string;
  message: string;
  data: ESGPillarType;
}

// ESGActionItem =========================================================

export interface ESGActionItemType {
  _id: string;
  itemActionTitle: string;
  esgPillarId: string;
  esgPillarTitle: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface GetESGActionItemResponse {
  status: string;
  message: string;
  data: ESGActionItemType[];
}

export interface ESGActionItemPayload {
  esgPillarId: string;
  itemActionTitle: string;
}

export interface AddESGActionItemResponse {
  status: string;
  message: string;
  data: ESGActionItemType;
}

export interface UpdateESGActionItemPayload {
  itemActionTitle: string;
  isActive?: boolean;
}

export type ESGActionItemFormState = UpdateESGActionItemPayload & {
  _id?: string;
};

export interface UpdateESGActionItemResponse {
  status: string;
  message: string;
  data: ESGActionItemType;
}

export interface DeleteESGActionItemResponse {
  status: string;
  message: string;
  data: ESGActionItemType;
}

// ESGProjectType =========================================================

export interface ESGProjectTypeType {
  _id: string;
  projectTypeTitle: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface GetESGProjectTypeResponse {
  status: string;
  message: string;
  data: ESGProjectTypeType[];
}

export interface ESGProjectTypePayload {
  projectTypeTitle: string;
}

export interface AddESGProjectTypeResponse {
  status: string;
  message: string;
  data: ESGProjectTypeType;
}

export interface UpdateESGProjectTypePayload {
  projectTypeTitle: string;
  isActive?: boolean;
}

export type ESGProjectTypeFormState = UpdateESGProjectTypePayload & {
  _id?: string;
};

export interface UpdateESGProjectTypeResponse {
  status: string;
  message: string;
  data: ESGProjectTypeType;
}

export interface DeleteESGProjectTypeResponse {
  status: string;
  message: string;
  data: ESGProjectTypeType;
}

// ESGProjectMasterType =========================================================

interface locationType {
  city: string;
  latitude: string;
  longitude: string;
}

interface CommonProjectProperties {
  disclaimer: string;
  galleryImages: string[];
  isActive: boolean;
  isDeleted: boolean;
  sustainableDevelopmentGoals: string[];
  esgCategory: string;
  location: locationType;
  multiplicationFactor?: number;
  minimumApproximateSpace?: number;
  maximumApproximateSpace?: number;
  _id: string;
}

export interface ESGProjectMasterType extends CommonProjectProperties {
  projectMasterTitle: string;
  projectAboutService: string;
  projectDetailDescription: string;
  esgPillarId: string;
  esgItemActionId: string;
  esgProjectTypeId: string;
}

export interface GetESGProjectMasterTypeResponse {
  status: string;
  message: string;
  data: ESGProjectMasterType[];
}

export interface ESGProjectMasterTypePayload {
  projectMasterTitle: string;
  projectAboutService: string;
  projectDetailDescription: string;
  esgPillarId: string;
  esgItemActionId: string;
  esgProjectTypeId: string;
  sustainableDevelopmentGoals: string[];
  disclaimer: string;
  galleryImages: string[];
  esgCategory: string;
  location: locationType;
  multiplicationFactor?: number;
  minimumApproximateSpace?: number;
  maximumApproximateSpace?: number;
}

export interface AddESGProjectMasterTypeResponse {
  status: string;
  message: string;
  data: ESGProjectMasterType;
}

export interface UpdateESGProjectMasterTypePayload {
  projectMasterTitle: string;
  projectAboutService: string;
  projectDetailDescription: string;
  sustainableDevelopmentGoals: string[];
  disclaimer: string;
  galleryImages: string[];
  esgCategory: string;
  location: locationType;
  multiplicationFactor?: number;
  minimumApproximateSpace?: number;
  maximumApproximateSpace?: number;
}

export type ESGProjectMasterTypeFormState = UpdateESGProjectTypePayload & {
  _id?: string;
};

export interface UpdateESGProjectMasterTypeResponse {
  status: string;
  message: string;
  data: ESGProjectMasterType;
}

export interface UpdateStatusESGProjectMasterPayload {
  isActive: boolean;
}

export interface DeleteESGProjectMasterTypeResponse {
  status: string;
  message: string;
  data: ESGProjectMasterType;
}

// CarbonOffsetProjectMasterType =========================================================

export interface CarbonOffsetProjectMasterType extends CommonProjectProperties {
  carbonOffsetTitle: string;
  carbonOffsetAboutService: string;
  carbonOffsetDetailDescription: string;
  solutionCategory: string;
}

export interface GetCarbonOffsetProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonOffsetProjectMasterType[];
}

export interface CarbonOffsetProjectMasterTypePayload {
  carbonOffsetTitle: string;
  carbonOffsetAboutService: string;
  carbonOffsetDetailDescription: string;
  solutionCategory: string;
  sustainableDevelopmentGoals: string[];
  disclaimer: string;
  galleryImages: string[];
  multiplicationFactor?: number;
  minimumApproximateSpace?: number;
  maximumApproximateSpace?: number;
  esgCategory: string;
  location: locationType;
}

export interface AddCarbonOffsetProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonOffsetProjectMasterType;
}

export interface UpdateCarbonOffsetProjectMasterTypePayload {
  carbonOffsetTitle: string;
  carbonOffsetAboutService: string;
  carbonOffsetDetailDescription: string;
  solutionCategory: string;
  sustainableDevelopmentGoals: string[];
  disclaimer: string;
  galleryImages: string[];
  multiplicationFactor?: number;
  minimumApproximateSpace?: number;
  maximumApproximateSpace?: number;
  esgCategory: string;
  location: locationType;
}

export interface UpdateStatusCarbonOffsetProjectMasterPayload {
  isActive: boolean;
}

export type CarbonOffsetProjectMasterTypeFormState =
  UpdateCarbonOffsetProjectMasterTypePayload & {
    _id?: string;
  };

export interface UpdateCarbonOffsetProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonOffsetProjectMasterType;
}

export interface DeleteCarbonOffsetProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonOffsetProjectMasterType;
}

interface SustainableDevelopmentGoalImages {
  logo: string;
  banner: string;
}

export interface SustainableDevelopmentGoal {
  _id: string;
  id: number;
  name: string;
  images: SustainableDevelopmentGoalImages;
  description: string;
}
export interface CarbonOffsetSolutionType {
  _id: string;
  carbonOffsetTitle: string;
  carbonOffsetAboutService: string;
  carbonOffsetDetailDescription: string;
  solutionCategory: string;
  sustainableDevelopmentGoals: SustainableDevelopmentGoal[];
  disclaimer: string;
  galleryImages: string[];
  solutionCategoryDetails: any;
  isActive: boolean;
  isDeleted: boolean;
}
export interface GetCOSolutionResponse {
  status: string;
  message: string;
  data: CarbonOffsetSolutionType[];
}

// CarbonCreditsProjectMasterType =========================================================

export interface CarbonCreditProjectMasterType extends CommonProjectProperties {
  carbonCreditsTitle: string;
  carbonCreditsAboutService: string;
  carbonCreditsDetailDescription: string;
  carbonCreditsCategory: string;
  projectType: string;
}

export interface GetCarbonCreditProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonCreditProjectMasterType[];
}

export interface CarbonCreditProjectMasterTypePayload {
  carbonOffsetTitle: string;
  carbonOffsetAboutService: string;
  carbonOffsetDetailDescription: string;
  solutionCategory: string;
  sustainableDevelopmentGoals: string[];
  disclaimer: string;
  galleryImages: string[];
  esgCategory: string;
  projectType: string;
  location: locationType;
  multiplicationFactor?: number;
  minimumApproximateSpace?: number;
  maximumApproximateSpace?: number;
}

export interface AddCarbonCreditProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonCreditProjectMasterType;
}

export interface UpdateCarbonCreditProjectMasterTypePayload {
  carbonCreditsTitle: string;
  carbonCreditsAboutService: string;
  carbonCreditsDetailDescription: string;
  carbonCreditsCategory: string;
  sustainableDevelopmentGoals: string[];
  disclaimer: string;
  galleryImages: string[];
  esgCategory: string;
  projectType: string;
  location: locationType;
  multiplicationFactor?: number;
  minimumApproximateSpace?: number;
  maximumApproximateSpace?: number;
}

export interface UpdateStatusCarbonCreditsProjectMasterPayload {
  isActive: boolean;
}

export type CarbonCreditProjectMasterTypeFormState =
  UpdateCarbonOffsetProjectMasterTypePayload & {
    _id?: string;
  };

export interface UpdateCarbonCreditProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonCreditProjectMasterType;
}

export interface DeleteCarbonCreditProjectMasterTypeResponse {
  status: string;
  message: string;
  data: CarbonCreditProjectMasterType;
}

// CarbonCreditSolutionCategoryMasterType =========================================================

export interface carbonCreditsCategoryType {
  ENVIRONMENT: string;
  SOCIAL: string;
  GOVERNANCE: string;
}

export interface GetCarbonCreditsCategoryTypeResponse {
  status: string;
  message: string;
  data: carbonCreditsCategoryType;
}

// Net Zero Target  =========================================================

interface ScopeEmissionData {
  scope1: string;
  scope2: string;
  scope3: string;
  _id: string;
}

type InputScopeEmissionData = Record<string, ScopeEmissionData>;

interface ReductionPercentage {
  scope1: number;
  scope2: number;
  scope3: number;
  _id: string;
}

export interface NetZeroTargetType {
  _id: string;
  baseYear: string | Dayjs;
  companyId: string;
  userId: string;
  inputScopeEmissionData: InputScopeEmissionData;
  selectReductionTarget: string;
  selectTargetYear: string;
  selectScenario?: string;
  reductionPercentange?: ReductionPercentage;
  isActive: boolean;
  isDeleted: boolean;
}

export interface NetZeroTargetResponse {
  status: string;
  message: string;
  data: NetZeroTargetType;
}

export interface AddNetZeroTargetTypePayload {
  baseYear: string;
  companyId: string;
  userId: string;
  inputScopeEmissionData: InputScopeEmissionData;
  selectReductionTarget: string;
  selectTargetYear: string;
  selectScenario?: string;
  reductionPercentange?: ReductionPercentage;
}

export interface updateNetZeroTargetTypePayload {
  baseYear: string;
  companyId: string;
  userId: string;
  inputScopeEmissionData: InputScopeEmissionData;
  selectReductionTarget: string;
  selectTargetYear: string;
  selectScenario?: string;
  reductionPercentange?: ReductionPercentage;
}

export interface NetZeroTargetEmissionReductionTimelineType {
  _id: string;
  baseYear: string | Dayjs;
  companyId: string;
  userId: string;
  inputScopeEmissionData: InputScopeEmissionData;
  selectReductionTarget: string;
  selectTargetYear: string;
  selectScenario?: string;
  reductionPercentange?: ReductionPercentage;
  isActive: boolean;
  isDeleted: boolean;
  targetEmission: number;
  totalEmission: number;
}

export interface NetZeroTargetEmissionReductionTimelineResponse {
  status: string;
  message: string;
  data: NetZeroTargetEmissionReductionTimelineType;
}

export interface NetZeroTargetEmissionByPeriodType {
  year: string;
  scope1: number;
  scope2: number;
  scope3: number;
}

export interface NetZeroTargetEmissionByPeriodResponse {
  status: string;
  message: string;
  data: NetZeroTargetEmissionByPeriodType[];
}

export interface CarbonCreditsPlanViewType {
  _id: string;
  carbonCreditsMasterId: string;
  carbonCreditsTitle: string;

  preferencesForCarbonCreditProjects: {
    question: string;
    answer: string;
    preferencesForCarbonCreditProjectsOthers?: string;
  };

  qualityAndStandards: {
    question: string;
    answer: string;
  };

  budgetAndFinancials: Array<{
    question: string;
    answer: string;
    budgetAndFinancialsOthers?: string;
  }>;

  carbonCreditsCategory: string;

  companyId: string;

  userId?: string;

  isActive: boolean;

  isDeleted: boolean;

  createdAt: Date;

  createdBy: string;

  updatedAt: Date;

  updatedBy: string;
}

export interface CarbonOffsetSolutionPlanViewType {
  _id: string;
  carbonOffsetSolutionId: string;
  carbonOffsetSolutionsTitle: string;

  carbonOffsetGeneralProjectRequirements: Array<{
    carbonOffsetQuestion: string;
    carbonOffsetAnswer: string;
  }>;

  emissionSources: {
    question: string;
    answer: 'yes' | 'no';
    emissionSourcesOthers?: string;
  };

  availableSpace: {
    question: string;
    answer: string;
  };

  capitalExpenditurePreferences: {
    question: string;
    answer: string;
  };

  desiredBenefits: {
    question: string;
    answer: string[];
    desiredBenefitsOther?: string;
  };

  solutionCategory: string;

  companyId: string;
  userId?: string;

  isActive: boolean;
  isDeleted: boolean;

  createdAt: Date;
  createdBy: string;

  updatedAt: Date;
  updatedBy: string;
}
export interface ESGServicePlanViewType {
  _id: string;
  esgServiceId: string;
  esgServiceTitle: string;

  currentPractices: Array<{
    selectedPractices: string;
    selectedPracticesDetails?: string;
  }>;

  stakeholderEngagement: Array<{
    selectedStakeholderEngagement: string;
    selectedStakeholderEngagementDetails?: string;
  }>;

  dataAvailability: Array<{
    selectedDataAvailability: string;
    selectedDataAvailabilityDetails?: string;
  }>;

  budgetAndResources: Array<{
    selectedBudgetAndResources: string;
    selectedBudgetAndResourcesDetails?: string;
  }>;

  impactGoals: string;

  companyId: string;

  userId?: string;

  esgPillarId: string;

  esgItemActionId: string;

  esgProjectTypeId: string;

  isActive: boolean;

  isDeleted: boolean;

  createdAt: Date;

  createdBy: string;

  updatedAt: Date;

  updatedBy: string;
}

// SDG Priority section =================================================================

interface EsgItemAction {
  _id: string;
  itemActionTitle: string;
  esgPillarId: string;
  priority: string;
}

interface MergedResult {
  _id: string;
  id: number;
  name: string;
  imageUrl: string;
  esgItemActions: EsgItemAction[];
}

export interface PrioritiesType {
  pillar: {
    _id: string;
    esgPillarTitle: string;
  };
  mergedResult: MergedResult[];
}

export interface EsgPillarType {
  _id: string;
  esgPillarTitle: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface HighImpactAreaType {
  dataId: string;
  value: number;
  unit: string;
  benchmark: number;
  variance: number;
}

export interface HighImpactAreaResponseType {
  status: string;
  message: string;
  data: HighImpactAreaType[];
}

// Net Zero Plan section =============================================

export interface ESGCategoryCount {
  Count: number;
  Completed: number;
  Ongoing: number;
}

interface Location {
  city: string;
  latitude: string;
  longitude: string;
  _id: string;
}

export interface NetZeroPlanProjectType {
  _id: string;
  solutionName?: string;
  projectMasterTitle?: string;
  projectAboutService?: string;
  projectDetailDescription?: string;
  esgPillarId?: string;
  esgItemActionId?: string;
  esgProjectTypeId?: string;
  carbonOffsetTitle?: string;
  carbonOffsetAboutService?: string;
  carbonOffsetDetailDescription?: string;
  carbonCreditsTitle?: string;
  carbonCreditsAboutService?: string;
  carbonCreditsDetailDescription?: string;
  esgCategory: string;
  sustainableDevelopmentGoals: string[];
  location: Location;
  disclaimer: string;
  multiplicationFactor: number;
  minimumApproximateSpace: number;
  maximumApproximateSpace: number;
  galleryImages: string[];
  isActive: boolean;
  isBuy: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  title: string;
}
export interface NetZeroPlanResponseType {
  status: string;
  message: string;
  data: {
    esgCategoryCount: {
      social: ESGCategoryCount;
      governance: ESGCategoryCount;
      environment: ESGCategoryCount;
    };
    list: NetZeroPlanProjectType[];
  };
}

// Carbon Credit Types =========================================================
export interface Plans {
  _id: string;
  carbonCreditsId: string;
  companyId: string;
  userId: string;
}

export interface CarbonCredit {
  _id: string;
  carbonCreditsTitle: string;
  carbonCreditsAboutService: string;
  carbonCreditsDetailDescription: string;
  esgCategory: string;
  location: Location;
  sustainableDevelopmentGoals: SustainableDevelopmentGoal[];
  multiplicationFactor: number;
  minimumApproximateSpace: number;
  maximumApproximateSpace: number;
  disclaimer: string;
  galleryImages: string[];
  isActive: boolean;
  plans: Plans[];
  isDeleted: boolean;
}

// questionansweroption interface

export interface QuestionAnswerOptionPayload {
  options: Record<string, string>;
}

export interface QuestionAnswerOptionType {
  _id: string;
  options: Record<string, string>;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface QuestionAnswerOptionResponse {
  status: string;
  message: string;
  data: QuestionAnswerOptionType[];
}

export interface AddQuestionAnswerOptionResponse {
  status: string;
  message: string;
  data: QuestionAnswerOptionType;
}

export interface QuestionAnswerOptionErrorResponse {
  status: string;
  message: string;
}
