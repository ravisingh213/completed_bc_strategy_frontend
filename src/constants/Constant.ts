import {Dayjs} from 'dayjs';

import {CampaignFormFields} from '../enums/Enums';

export const getInitialFormValues = (
  campaignFormData: string | null
): {
  [key in CampaignFormFields]: string | null | Dayjs | null;
} => ({
  [CampaignFormFields.CampaignName]: '',
  [CampaignFormFields.StakeholderTemplateId]: campaignFormData ?? null,
  [CampaignFormFields.MethodOfSending]: 'email',
  [CampaignFormFields.RemindersCount]: null,
  [CampaignFormFields.Frequency]: null,
  [CampaignFormFields.Timezone]: null,
  [CampaignFormFields.ScheduleType]: null,
  [CampaignFormFields.StartDate]: null as Dayjs | null,
  [CampaignFormFields.Time]: null as Dayjs | null
});

// Dropdown options for frequency
export const frequencyOptions = [
  {label: 'Weekly', value: 'weekly'},
  {label: 'Monthly', value: 'monthly'},
  {label: 'Quarterly', value: 'quarterly'}
];

// Dropdown options for reminders count
export const remindersCountOptions = [
  {label: '1', value: 1},
  {label: '2', value: 2},
  {label: '3', value: 3}
];

// Dropdown options for schedule type
export const scheduleTypeOptions = [
  {label: 'Now', value: 'now'},
  {label: 'Later', value: 'later'}
];

// Dropdown options for sending methods
export const sendingMethod = [
  {label: 'Email', value: 'email'},
  {label: 'SMS', value: 'sms'}
];

export const productPlanCategories = {
  generalQuestions: [
    {label: 'Carbon Offset Answer 0', value: 'carbonOffsetAnswer0'},
    {label: 'Carbon Offset Answer 1', value: 'carbonOffsetAnswer1'},
    {label: 'Carbon Offset Answer 2', value: 'carbonOffsetAnswer2'},
    {label: 'Carbon Offset Answer 3', value: 'carbonOffsetAnswer3'},
    {label: 'Carbon Offset Answer 4', value: 'carbonOffsetAnswer4'}
  ],
  projectDetailsQuestions: [
    {label: 'Emission Sources Answer', value: 'emissionSourcesAnswer'},
    {label: 'Available Space Answer', value: 'availableSpaceAnswer'},
    {
      label: 'Capital Expenditure Preferences Answer',
      value: 'capitalExpenditurePreferencesAnswer'
    },
    {label: 'Desired Benefits Answer', value: 'desiredBenefitsAnswer'}
  ],
  currentPractices: [
    {label: 'Renewable Energy', value: 'renewableEnergy'},
    {
      label: 'Waste Management and Recycling',
      value: 'wasteManagementandRecycling'
    },
    {label: 'Carbon Emission', value: 'carbonEmission'},
    {label: 'Supply Chain', value: 'supplyChain'},
    {label: 'Diversity and Inclusion', value: 'diversityInclusion'},
    {label: 'Governance Compliance', value: 'governanceCompliance'},
    {label: 'Other', value: 'other'}
  ],
  stakeholderEngagement: [
    {label: 'Employees', value: 'employees'},
    {label: 'Suppliers', value: 'suppliers'},
    {label: 'Customers', value: 'customers'},
    {label: 'Investors', value: 'investors'},
    {label: 'Local Communities', value: 'localCommunities'},
    {label: 'Regulatory Bodies', value: 'regulatoryBodies'},
    {label: 'Franchises', value: 'franchises'},
    {label: 'Tenants', value: 'tenants'},
    {label: 'Holdings', value: 'holdings'},
    {label: 'Board Members', value: 'boardMembers'},
    {label: 'Upper Management', value: 'upperManagement'},
    {label: 'Middle Management', value: 'middleManagement'},
    {label: 'Other Stakeholders', value: 'otherStakeholders'}
  ],
  dataAvailability: [
    {label: 'Energy Use', value: 'energyUse'},
    {label: 'Emissions', value: 'emissions'},
    {label: 'Waste Management', value: 'wasteManagement'},
    {label: 'Water Usage', value: 'waterUsage'},
    {label: 'Supply Chain Activities', value: 'supplyChainActivities'},
    {label: 'Employee Metrics', value: 'employeeMetrics'},
    {label: 'Governance Metrics', value: 'governanceMetrics'},
    {label: 'Community Impact', value: 'communityImpact'}
  ],
  budgetAndResources: [
    {label: 'Dedicated ESG Budget', value: 'dedicatedEsgBudget'},
    {label: 'Project Specific Funding', value: 'projectSpecificFunding'},
    {label: 'Training Programs', value: 'trainingPrograms'},
    {label: 'Technology or Tools', value: 'technologyOrTools'},
    {label: 'Infrastructure Upgrades', value: 'infrastructureUpgrades'},
    {label: 'External Partnerships', value: 'externalPartnerships'},
    {label: 'Dedicated ESG Team', value: 'dedicatedEsgTeam'}
  ],
  impactGoals: [{label: 'Impact Goals', value: 'impactGoals'}],
  objectivesAndScope: [
    {label: 'Objective', value: 'objective'},
    {label: 'Emissions Target', value: 'emissionsTarget'}
  ],
  preferencesForCarbonCreditProjects: [
    {label: 'Co-Benefits', value: 'coBenefits'}
  ],
  qualityAndStandards: [{label: 'Assurance', value: 'assurance'}],
  budgetAndFinancials: [
    {label: 'Budget', value: 'budget'},
    {label: 'Payment Model', value: 'paymentModel'}
  ]
};

export const answerOptions = {
  option1: {
    1: 'Very Unclear',
    2: 'Unclear',
    3: 'Neutral',
    4: 'Clear',
    5: 'Very Clear'
  },
  option2: {
    1: 'Very Weak',
    2: 'Weak',
    3: 'Unclear',
    4: 'Neutral',
    5: 'Very Clear'
  },
  option3: {
    1: 'Weekly',
    2: 'Quaterly',
    3: 'Bi - annually',
    4: 'Annually',
    5: 'Often'
  },
  option4: {
    1: 'Very Ineffective',
    2: 'Ineffective',
    3: 'Neutral',
    4: 'Effective',
    5: 'Very Effective'
  },
  option5: {
    1: 'Very Opaque',
    2: 'Opaque',
    3: 'Neutral',
    4: 'Transparent',
    5: 'Very Transparent'
  },
  option6: {
    1: 'Very Unclear',
    2: 'Unclear',
    3: 'Neutral',
    4: 'Clear',
    5: 'Very Clear'
  },
  option7: {
    1: 'Never',
    2: 'Rarely',
    3: 'Sometimes',
    4: 'Often',
    5: 'Always'
  }
};

export const EstimatedEmissionMarks = {
  1000: '1000',
  2000: '2000',
  3000: '3000',
  4000: '4000',
  5000: '5000',
  6000: '6000',
  7000: '7000',
  8000: '8000',
  9000: '9000',
  10000: '10000'
};
// =========Carbon Credit =========
export const center = {
  lat: 23.2599,
  lng: 77.4126
};

export const containerStyle = {
  width: '100%',
  height: '780px',
  borderRadius: '8px'
};

export const ITEMS_PER_PAGE = 4;
export const tileLayer =
  'https://{s}.basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}{r}.png';

// =======       ESG Services  =============

export const ITEMS_PER_ESG_PAGE = 10;

// ===========  form errors =============
export const ValidationRules = {
  // Rule for required field
  required: (label: string): object => ({
    required: true,
    message: `${label} is Mandatory`
  }),

  // Rule for required field Image
  requiredImage: (): object => ({
    required: true,
    message: 'Please upload an image!'
  }),

  requiredSelect: (label: string): object => ({
    required: true,
    message: `Please Select a ${label}`
  }),

  // Rule for type-based validation
  type: (label: string, type: string): object => ({
    type,
    message: `Please enter a valid ${label}`
  }),

  // Rule for pattern validation
  pattern: (label: string, regex: RegExp): object => ({
    pattern: regex,
    message: `Please enter a valid ${label} format`
  }),

  // Rule for exact length
  length: (label: string, len: number): object => ({
    len,
    message: `${label} must be exactly ${len} characters long`
  }),

  // Rule for minimum value/length
  min: (label: string, min: number): object => ({
    min,
    message: `${label} must be at least ${min}`
  }),

  // Rule for maximum value/length
  max: (label: string, max: number): object => ({
    max,
    message: `${label} must not exceed ${max}`
  }),

  // Rule for a range of values
  range: (label: string, min: number, max: number): object => ({
    type: 'number',
    min,
    max,
    message: `${label} must be between ${min} and ${max}`
  }),

  // Rule for enumerated values
  enum: (label: string, values: string[]): object => ({
    type: 'enum',
    enum: values,
    message: `${label} must be one of ${values.join(', ')}`
  }),

  // Custom validation rule
  customValidator: (
    label: string,
    validationFn: (value: any) => boolean,
    errorMessage: string
  ): object => ({
    validator: async (_: any, value: any) => {
      validationFn(value)
        ? await Promise.resolve()
        : await Promise.reject(new Error(errorMessage || `Invalid ${label}`));
    }
  }),

  // Rule for non-decimal positive numbers
  nonDecimalNonNegative: (label: string): object => ({
    pattern: /^[1-9][0-9]*$/,
    message: `${label} must be a non-decimal positive number`
  }),

  // Rule for positive numbers with decimals
  positiveDecimal: (label: string): object => ({
    pattern: /^(?!0\d)\d+(\.\d+)?$/,
    message: `${label} must be a positive number and can include decimals`
  }),

  // Rule for percentages between 0.01 and 100
  percentage: (): object => ({
    pattern: /^(100(\.0{1,2})?|[0-9]{1,2}(\.[0-9]{1,2})?)$/,
    message: 'Percentage should be between 0.01 and 100.00'
  }),

  // Rule for two-digit positive numbers
  twoDigitPositive: (label: string): object => ({
    pattern: /^\d+(\.\d{1,2})?$/,
    message: `${label} must be more than 0 and up to two decimal places`
  }),

  // Rule for specific length number
  validDigitField: (label: string, limit: number): object => ({
    pattern: new RegExp(`^\\d{${limit}}$`),
    message: `Please enter a valid ${limit}-digit ${label} number`
  }),

  // Rule for limiting character length
  notMoreThan: (label: string, limit: number): object => ({
    max: limit,
    message: `${label} should not be more than ${limit} characters`
  }),

  // Rule for minimum character length
  notLessThan: (label: string, limit: number): object => ({
    min: limit,
    message: `${label} should be at least ${limit} ${
      limit === 1 ? 'character' : 'characters'
    }`
  }),

  // Rule for no special characters
  noSpecialChar: (label: string): object => ({
    pattern: /^[a-zA-Z0-9 ]*$/,
    message: `${label} should not contain special characters or numbers`
  }),

  // Rule for specific special characters allowed
  allowedSpecialChar: (label: string): object => ({
    pattern: /^[a-zA-Z0-9 &'",().-]*$/,
    message: `${label} should not contain invalid special characters`
  })
};
