export enum CampaignFormFields {
  CampaignName = 'campaignName',
  StakeholderTemplateId = 'stakeholderTemplateId',
  MethodOfSending = 'methodOfSending',
  RemindersCount = 'remindersCount',
  Frequency = 'frequency',
  Timezone = 'timezone',
  ScheduleType = 'scheduleType',
  StartDate = 'startDate',
  Time = 'time'
}

export const ProjectType = {
  ALL: {label: 'All Types', value: ''},
  WASTE_MANAGEMENT: {label: 'Waste Management', value: 'wasteManagement'},
  AGRICULTURE: {label: 'Agriculture', value: 'agriculture'},
  SOLAR_POWER: {label: 'Solar Power', value: 'solarPower'},
  FORESTRY: {label: 'Forestry', value: 'forestry'}
};

export enum ProjectDetailsTab {
  CARBON_CREDIT = 'carbonCredit',
  ESG_SERVICES = 'esgServices',
  CARBON_OFFSET_SOLUTION = 'CarbonOffsetSolution',
  CARBON_OFFSET = 'carbonOffset'
}

export enum Categories {
  ENVIRONMENT = 'ENVIRONMENT',
  SOCIAL = 'SOCIAL',
  GOVERNANCE = 'GOVERNANCE'
}
export const CategoryLabels: Record<Categories, string> = {
  [Categories.GOVERNANCE]: 'Governance',
  [Categories.SOCIAL]: 'Social',
  [Categories.ENVIRONMENT]: 'Environment'
};

export const ServiceOptions = {
  ESG_SERVICES: {value: 'esgServices', label: 'ESG Services'},
  CARBON_OFFSET: {value: 'carbonOffset', label: 'Carbon Offset Solutions'},
  CARBON_CREDIT: {value: 'carbonCredit', label: 'Carbon Credits'}
};

export const CategoryOptions = {
  ENVIRONMENT: {value: 'environment', label: 'Environment'},
  SOCIAL: {value: 'social', label: 'Social'},
  GOVERNANCE: {value: 'governance', label: 'Governance'}
} as const;

export const ScheduleType = {
  NOW: {value: 'now', label: 'Now'},
  LATER: {value: 'later', label: 'Later'}
};

export const PricingOptions = {
  TEN_PER_TON: {value: '$10/ton', label: '<$10/ton'},
  TEN_TO_FIFTY_PER_TON: {value: '$10–$50/ton', label: '$10–$50/ton'},
  FIFTY_PLUS_PER_TON: {value: '$50+/ton', label: '>$50/ton'}
};

export const PurchaseOptions = {
  ONE_TIME: {value: 'One-time purchase', label: 'One-time purchase'},
  MULTI_YEAR: {value: 'Multi-year agreements', label: 'Multi-year agreements'},
  PAY_FOR_PERFORMANCE: {
    value: 'Pay-for-performance',
    label: 'Pay-for-performance'
  }
};

export const EmissionOffsetOptions = {
  OFFSET_UNAVOIDABLE: {
    value: 'Offset unavoidable emissions',
    label: 'Offset unavoidable emissions'
  },
  CARBON_NEUTRALITY: {
    value: 'Achieve carbon neutrality or net zero',
    label: 'Achieve carbon neutrality or net zero'
  },
  ENHANCE_ESG: {
    value: 'Enhance sustainability/ESG credentials',
    label: 'Enhance sustainability/ESG credentials'
  },
  REGULATORY_COMPLIANCE: {
    value: 'Meet regulatory compliance',
    label: 'Meet regulatory compliance'
  },
  OTHER: {
    value: 'Other',
    label: 'Other'
  }
};

export const EmissionScopes = {
  SCOPE_1: {
    value: 'Scope 1 (Direct emissions)',
    label: 'Scope 1 (Direct emissions)'
  },
  SCOPE_2: {
    value: 'Scope 2 (Indirect energy use emissions)',
    label: 'Scope 2 (Indirect energy use emissions)'
  },
  SCOPE_3: {
    value: 'Scope 3 (Supply chain and other indirect emissions)',
    label: 'Scope 3 (Supply chain and other indirect emissions)'
  }
};

export const ProjectCategories = {
  SOCIAL_DEVELOPMENT: {
    value: 'Social/community development',
    label: 'Social/community development'
  },
  BIODIVERSITY_CONSERVATION: {
    value: 'Biodiversity conservation',
    label: 'Biodiversity conservation'
  },
  OTHER: {
    value: 'Other',
    label: 'Other'
  }
};

export const VerificationCriteria = {
  THIRD_PARTY_VERIFICATION: {
    value: 'Third-party verification',
    label: 'Third-party verification'
  },
  PROOF_OF_ADDITIONALITY: {
    value: 'Proof of additionality',
    label: 'Proof of additionality'
  },
  LOW_RISK_HIGH_PERMANENCE: {
    value: 'Low risk of leakage and high permanence',
    label: 'Low risk of leakage and high permanence'
  }
};

// Enum for General Project Requirement Questions
export const GeneralProjectRequirementEnum = {
  FEASIBILITY_REPORT: {
    value: 'FEASIBILITY_REPORT',
    label:
      'Do you need a feasibility report for this technology-based solution?'
  },
  DESIGN_BASIS_REPORT: {
    value: 'DESIGN_BASIS_REPORT',
    label: 'Do you need a Design Basis Report (DBR)?'
  },
  EQUIPMENT_SUPPLY: {
    value: 'EQUIPMENT_SUPPLY',
    label: 'Do you need equipment supply and technology implementation?'
  },
  CARBON_CREDIT_DEVELOPMENT: {
    value: 'CARBON_CREDIT_DEVELOPMENT',
    label:
      'Do you need assistance in developing this project into a carbon credit project?'
  },
  CARBON_CREDIT_MONETIZATION: {
    value: 'CARBON_CREDIT_MONETIZATION',
    label:
      'Do you want to register carbon credits for this project and monetize them?'
  }
};

// Enum for Radio Group Options
export const YesNoOptionsEnum = {
  YES: {value: 'yes', label: 'Yes'},
  NO: {value: 'no', label: 'No'}
};

export const SpaceRangeOptionsEnum = {
  RANGE_500: {value: '500', label: '500'},
  RANGE_500_TO_1000: {value: '500-1000', label: '500-1,000'},
  RANGE_1000_TO_5000: {value: '1000-5000', label: '1,000-5,000'},
  RANGE_5000_TO_10000: {value: '5000-10000', label: '5,000-10,000'},
  RANGE_10000_PLUS: {value: '10000+', label: '10,000+'}
};

export const DesiredBenefitsEnum = {
  HIGH_CO2_OFFSET: {value: 'High CO₂ Offset', label: 'High CO₂ Offset'},
  RENEWABLE_ENERGY: {
    value: 'Renewable Energy Generation',
    label: 'Renewable Energy Generation'
  },
  RESOURCE_EFFICIENCY: {
    value: 'Resource Efficiency',
    label: 'Resource Efficiency'
  },
  COST_REDUCTION: {value: 'Cost Reduction', label: 'Cost Reduction'},
  OTHER: {value: 'Other', label: 'Other (Please specify)'}
};

export const CapitalExpenditurePreferencesEnum = {
  LOW: {value: 'low', label: 'Low'},
  MODERATE: {value: 'moderate', label: 'Moderate'},
  HIGH: {value: 'high', label: 'High'}
};

export const ESGBudgetAndResourcesEnum = {
  DEDICATED_ESG_BUDGET: {
    value: 'dedicatedEsgBudget',
    label:
      'Dedicated ESG Budget (e.g., for sustainability projects or compliance)'
  },
  PROJECT_SPECIFIC_FUNDING: {
    value: 'projectSpecificFunding',
    label: 'Project-Specific Funding (e.g., renewable energy, waste upgrades)'
  },
  TRAINING_PROGRAMS: {
    value: 'trainingPrograms',
    label: 'Training Programs (e.g., employee workshops, manager training)'
  },
  TECHNOLOGY_OR_TOOLS: {
    value: 'technologyOrTools',
    label:
      'Technology or Tools (e.g., carbon tracking software, energy systems)'
  },
  INFRASTRUCTURE_UPGRADES: {
    value: 'infrastructureUpgrades',
    label: 'Infrastructure Upgrades (e.g., EV charging, water recycling)'
  },
  EXTERNAL_PARTNERSHIPS: {
    value: 'externalPartnerships',
    label: 'External Partnerships (e.g., consultants, NGO collaborations)'
  },
  DEDICATED_ESG_TEAM: {
    value: 'dedicatedEsgTeam',
    label: 'Dedicated ESG Team'
  },
  NONE: {
    value: 'none',
    label: 'None (Explain barriers if selected)'
  }
};

export const ESGCurrentPracticesEnum = {
  RENEWABLE_ENERGY: {
    value: 'renewableEnergy',
    label: `Renewable Energy and Energy Efficiency (e.g., solar panels, 
            energy audits, LED upgrades, renewable energy sourcing)`
  },
  WASTE_MANAGEMENT_AND_RECYCLING: {
    value: 'wasteManagementandRecycling',
    label: `Waste Management and Recycling (e.g., composting, recycling programs, 
            waste audits, single-use plastic reduction)`
  },
  CARBON_EMISSION: {
    value: 'carbonEmission',
    label: `Carbon Emission Tracking and Reduction (e.g., carbon footprint assessments, 
            emission reduction strategies, offset programs)`
  },
  SUPPLY_CHAIN: {
    value: 'supplyChain',
    label:
      'Supply Chain Sustainability (e.g., ethical sourcing, supplier evaluations, lifecycle assessments)'
  },
  DIVERSITY_INCLUSION: {
    value: 'diversityInclusion',
    label: `Diversity and Inclusion Programs (e.g., gender equality initiatives, 
            inclusive hiring practices, employee training)`
  },
  GOVERNANCE_COMPLIANCE: {
    value: 'governanceCompliance',
    label:
      'Governance and Compliance Policies (e.g., ESG reporting, anti-corruption measures, board diversity)'
  },
  OTHER: {
    value: 'other',
    label: 'Other'
  },
  NONE: {
    value: 'none',
    label: 'None of the above'
  }
};

export const ESGDataAvailabilityEnum = {
  ENERGY_USE: {
    value: 'energyUse',
    label:
      'Energy Use (e.g., electricity, renewable energy usage, fuel consumption, energy efficiency metrics)'
  },
  EMISSIONS: {
    value: 'emissions',
    label:
      'Emissions (e.g., Scope 1, Scope 2, Scope 3 emissions, carbon offsets, emission intensity)'
  },
  WASTE_MANAGEMENT: {
    value: 'wasteManagement',
    label:
      'Waste Management (e.g., waste generation, recycling rates, hazardous waste tracking)'
  },
  WATER_USAGE: {
    value: 'waterUsage',
    label:
      'Water Usage (e.g., water consumption, wastewater discharge, water recycling metrics)'
  },
  SUPPLY_CHAIN_ACTIVITIES: {
    value: 'supplyChainActivities',
    label:
      'Supply Chain Activities (e.g., supplier sustainability data, lifecycle assessments, procurement practices)'
  },
  EMPLOYEE_METRICS: {
    value: 'employeeMetrics',
    label:
      'Employee Metrics (e.g., diversity, inclusion, turnover, training programs)'
  },
  GOVERNANCE_METRICS: {
    value: 'governanceMetrics',
    label:
      'Governance Metrics (e.g., board diversity, ESG compliance, anti-corruption measures)'
  },
  COMMUNITY_IMPACT: {
    value: 'communityImpact',
    label:
      'Community Impact (e.g., community engagement, donations, local development metrics)'
  },
  NONE: {
    value: 'none',
    label:
      'None of the Above (Please explain the barriers to data collection and availability.)'
  }
};

export const ESGStakeholderEngagementEnum = {
  EMPLOYEES: {
    value: 'employees',
    label:
      'Employees (e.g., through training, workshops, surveys, or initiatives like green teams)'
  },
  SUPPLIERS: {
    value: 'suppliers',
    label:
      'Suppliers (e.g., via sustainable procurement policies, supplier evaluations, or partnership programs)'
  },
  CUSTOMERS: {
    value: 'customers',
    label:
      'Customers (e.g., through feedback sessions, sustainable product offerings, or awareness campaigns)'
  },
  INVESTORS: {
    value: 'investors',
    label:
      'Investors (e.g., via ESG reporting, shareholder engagement, or funding sustainability projects)'
  },
  LOCAL_COMMUNITIES: {
    value: 'localCommunities',
    label:
      'Local Communities (e.g., through community development programs, partnerships, or climate resilience projects)'
  },
  REGULATORY_BODIES: {
    value: 'regulatoryBodies',
    label:
      'Regulatory Bodies (e.g., compliance with ESG regulations, participation in public consultations)'
  },
  FRANCHISES: {
    value: 'franchises',
    label:
      'Franchises (e.g., ensuring sustainable practices across franchise operations)'
  },
  TENANTS: {
    value: 'tenants',
    label:
      'Tenants (e.g., promoting green building practices, waste management, or energy efficiency within leased spaces)'
  },
  HOLDINGS: {
    value: 'holdings',
    label:
      'Holdings (e.g., aligning group-level sustainability objectives and strategies)'
  },
  BOARD_MEMBERS: {
    value: 'boardMembers',
    label:
      'Board Members (e.g., through ESG strategy approval, risk oversight, or policy development)'
  },
  UPPER_MANAGEMENT: {
    value: 'upperManagement',
    label:
      'Upper Management (e.g., strategic leadership, resource allocation, or sustainability target setting)'
  },
  MIDDLE_MANAGEMENT: {
    value: 'middleManagement',
    label:
      'Middle Management (e.g., operational execution, team-level initiatives, or feedback mechanisms)'
  },
  OTHER_STAKEHOLDERS: {
    value: 'otherStakeholders',
    label: 'Other Stakeholders (Please specify)'
  },
  NONE: {
    value: 'none',
    label: 'None of the above'
  }
};

export const ESGScopeEnum = {
  ALL: {
    value: 'all',
    label: 'All'
  },
  SCOPE_1: {
    value: 'scope1',
    label: 'Scope 1'
  },
  SCOPE_2: {
    value: 'scope2',
    label: 'Scope 2'
  },
  SCOPE_3: {
    value: 'scope3',
    label: 'Scope 3'
  }
};

export enum ScenarioEnum {
  ABSOLUTE_1_5C = 'Absolute Scenario- 1.5°C',
  ABSOLUTE_WELL_BELOW_2C = 'Absolute Scenario- Well below 2°C'
}

export enum ReductionTargetEnum {
  SBTI = 'sbti',
  SET_OWN_SCOPE = 'set own scope'
}

export const ReductionTargetLabels = {
  [ReductionTargetEnum.SBTI]: 'Set scope as per selected scenario',
  [ReductionTargetEnum.SET_OWN_SCOPE]: 'Set own scope'
};

export enum StaticQuestionsEnum {
  FEASIBILITY_REPORT = 'Do you need a feasibility report for this technology-based solution?',
  DBR = 'Do you need a Design Basis Report (DBR)?',
  EQUIPMENT_SUPPLY = 'Do you need equipment supply and technology implementation?',
  CARBON_CREDIT_ASSISTANCE = 'Do you need assistance in developing this project into a carbon credit project?',
  CARBON_CREDIT_MONETIZATION = 'Do you want to register carbon credits for this project and monetize them?'
}

export enum financialYear {
  AprMar = 'AprMar',
  JanDec = 'JanDec',
  JulJun = 'JulJun',
  OctSep = 'OctSep'
}

export type FinancialYearType = 'AprMar' | 'JanDec' | 'JulJun' | 'OctSep';

export const SolutionType = {
  ALL: {value: '', label: 'All'},
  ESG_SERVICE: {value: 'esgService', label: 'ESG Services'},
  CARBON_OFFSET: {
    value: 'carbonOffsetSolution',
    label: 'Carbon Offset Solutions'
  },
  CARBON_CREDITS: {value: 'carbonCredits', label: 'Carbon Credits'}
};

export const SortedStakeholder = {
  Board_Members: {
    value: '67165df8b537893ed8a26a14',
    label: 'Board Members'
  },
  Upper_Management: {
    value: '67165df8b537893ed8a26a15',
    label: 'Upper Management'
  },
  Middle_Management: {
    value: '67165df8b537893ed8a26a16',
    label: 'Middle Management'
  },
  Employees: {
    value: '67165df8b537893ed8a26a17',
    label: 'Employees'
  },
  Holdings: {
    value: '67165df8b537893ed8a26a19',
    label: 'Holdings'
  },
  Franchises: {
    value: '67165df8b537893ed8a26a1b',
    label: 'Franchises'
  },
  Tenants: {
    value: '67165df8b537893ed8a26a1a',
    label: 'Tenants'
  },
  Suppliers: {
    value: '67165df8b537893ed8a26a18',
    label: 'Suppliers'
  }
};
