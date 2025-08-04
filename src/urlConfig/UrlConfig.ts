const urlConfig = {
  carbonCredit: {
    carbonCreditList: '/carboncredits/carbon-credits/list',
    addCreditPlan: '/carboncredits/create/carbon-credits-plan',
    carbonCreditPlans: '/carboncredits/carbon-credits/view/plan',
    getCreditCategories: '/carboncredits/carbon-credits/category',
    deleteCreditPlan: '/carboncredits/carbon-credits/plan/'
  },
  carbonOffset: {
    carbonOffsetCategories: '/carbonoffsetsolution/category',
    carbonOffsetList: '/carbonoffsetsolution/category/solution',
    addCarbonOffsetPlan: '/carbonoffsetsolution/create/carbon-offset-plan',
    carbonOffsetPlans: '/carbonoffsetsolution/carbon-offset/view/plan',
    deleteCreditPlan: '/carbonoffsetsolution/carbon-offset/plan/'
  },
  // ============ ESG Service ==============
  esgService: {
    esgServiceList: '/esgprojectmaster/esg-service/list',
    addEsgServicePlans: '/esgprojectmaster/create/esg-service-plan',
    esgServicePlans: '/esgprojectmaster/esgService/view/plan',
    deleteesgServicePlan: '/esgprojectmaster/esgService/plan/'
  },
  esgServiceActionItems: {
    esgServiceActionItems: '/esgitemaction',
    addEsgServiceActionItem: '/esgitemaction',
    updateEsgServiceActionItem: '/esgitemaction/',
    deleteEsgServiceActionItem: '/esgitemaction/',
    getActiveEsgPillars: '/esgpillars/active',
    getActionItemsByPillar: '/esgitemaction'
  },
  esgServicePillars: {
    getEsgServicePillars: '/esgpillars',
    addEsgServicePillar: '/esgpillars',
    updateEsgServicePillar: '/esgpillars/',
    deleteEsgServicePillar: '/esgpillars/'
  },

  // ============ ESG Project Type ==============
  esgProjectType: {
    getEsgProjectTypes: '/esgprojecttype',
    getActiveEsgProjectTypes: '/esgprojecttype/active',
    addEsgProjectType: '/esgprojecttype',
    updateEsgProjectType: '/esgprojecttype/',
    deleteEsgProjectType: '/esgprojecttype/'
  },

  // ============ Project ==============
  project: {
    getEsgProjects: '/esgprojectmaster',
    addEsgProject: '/esgprojectmaster',
    updateEsgProject: '/esgprojectmaster/',
    deleteEsgProject: '/esgprojectmaster/',
    updateEsgProjectStatus: '/esgprojectmaster/active/',
    getCarbonOffsetProjects: '/carbonoffsetsolution',
    addCarbonOffsetProject: '/carbonoffsetsolution',
    updateCarbonOffsetProject: '/carbonoffsetsolution/',
    deleteCarbonOffsetProject: '/carbonoffsetsolution/',
    updateCarbonOffsetProjectStatus: '/carbonoffsetsolution/active/',
    getCarbonCreditProjects: '/carboncredits',
    addCarbonCreditProject: '/carboncredits',
    updateCarbonCreditProject: '/carboncredits/',
    deleteCarbonCreditProject: '/carboncredits/',
    updateCarbonCreditProjectStatus: '/carboncredits/active/'
  },

  // ============ Campaign Manager ==============
  campaignManager: {
    getCampaigns: '/campaign/all',
    addCampaign: '/campaign',
    getCampaignReportings: '/campaign/',
    getPillarAndKpiReportings: '/reporting/',
    getQualitativeQuestionReportings: '/reporting/get-report',
    getScatterPlotReportings: '/reporting/report/',
    getScatterPlotReportingsTwo: '/scatterplotgraph',
    getTemplatesWithStackholderGroup: '/template/templateListStakeholderWise',
    getMaterialityCampaignsReportings: '/reporting/',
    downloadStrategyReport: '/strategyreport/export/'
  },

  // ============ Framework ==============
  framework: {
    getFrameworks: '/framework',
    addFramework: '/framework',
    updateFramework: '/framework/',
    deleteFramework: '/framework/',
    updateFrameworkStatus: '/framework/',
    getActiveFrameworks: '/framework/get-framework-options',
    getFrameworkByStakeholderType: '/framework/stakeholderType/'
  },

  // ============ KPI ==============
  kpi: {
    getKpis: '/kpis',
    addKpi: '/kpis',
    updateKpi: '/kpis/',
    deleteKpi: '/kpis/',
    getActiveKpis: '/kpis/active-kpis',
    updateKpiStatus: '/kpis/'
  },

  // ============ Pillar ==============
  pillar: {
    getPillars: '/pillars',
    addPillar: '/pillars',
    updatePillar: '/pillars/',
    deletePillar: '/pillars/',
    getActivePillars: '/pillars/active-pillars',
    updatePillarStatus: '/pillars/',
    getActivePillarsByFramework: '/pillars/pillars-by-framework/',
    getQuestionByPillar: '/pillars/pillars-kpi-questions'
  },

  // ============ Question ==============
  question: {
    getQuestions: '/question',
    addQuestion: '/question',
    updateQuestion: '/question/',
    deleteQuestion: '/question/',
    getActiveQuestions: '/question/active-questions',
    updateQuestionStatus: '/question/',
    getQuestionsCategory: '/question/questiontype'
  },

  // ============ Stakeholder ==============
  stakeholder: {
    getStakeholders: '/stakeholdergroup',
    addStakeholder: '/stakeholdergroup',
    updateStakeholder: '/stakeholdergroup/',
    getStakeholderGroupAndTemplate: '/template/stakeholderWiseUser/',
    teplateDelete: '/template/deleteTemplate/'
  },

  // ============ Template ==============
  template: {
    getTemplates: '/template',
    addTemplate: '/template',
    updateTemplate: '/template/',
    deleteTemplate: '/template/',
    validateTemplateName: '/template/checkduplicate/'
  },

  // ============ User ==============
  user: {
    getUser: 'user/me',
    getCompany: 'company/',
    getTimeZones: '/campaign/timezone'
  },
  // ============ Tracking ==============
  tracking: {
    getTracking: '/campaign/tracking/',
    getCompledetCampaigns: '/campaign/completed/'
  },

  // ========== netzero plan ========
  netZeroPlan: {
    getNetZeroPlan: '/netzeroplan?'
  },

  // ========== Net Zero Target ========
  netZeroTarget: {
    getNetZeroTarget: '/netzerotarget?',
    addNetZeroTarget: '/netzerotarget',
    updateNetZeroTarget: '/netzerotarget/',
    getEmissionReductionTimeline: '/netzerotarget/emission-reduction-timeline?',
    getEmissionByPeriod: '/netzerotarget/get-graph-record/'
  },

  // ========= Priorities =================
  priorities: {
    getFinancialYears: '/setsdgpriorities/tenYears',
    getActionItems: '/esgitemaction/active/itemAction',
    getSdgGoals: '/esgprojectmaster/sdg/list',
    getUpdatedActionItems: '/sdgpriorities',
    addSdgInActionItem: '/sdgpriorities',
    updateSdgInActionItem: '/sdgpriorities/',
    deleteSdgInActionItem: '/sdgpriorities/',
    getActivePillars: '/esgpillars/active',
    addPriority: '/setsdgpriorities',
    getPriorities: '/esgpillars/pillarWise-sdg/',
    getEmissions: '/nzm/strategy/SDG/scopeWise/',
    getIntensities: '/nzm/strategy/SDG/intensity/',
    getConsumptions: '/nzm/strategy/SDG/consumption/',
    getActionItemsByPillar: '/esgitemaction/checkAvailableSdg'
  },

  // ============= question answer option route =============
  questionAnswerOption: {
    questionAnswerOptionRoute: '/questionansweroption'
  },

  dropdownCategory: {
    category: '/dropdown/categories'
  }
};

export default urlConfig;
