import {Card, Tag} from 'antd';
import React from 'react';

import {productPlanCategories} from '../../../../constants/Constant';
import {PreviousDetailsProps} from '../interfaces/Interfaces';

const PreviousDetails: React.FC<PreviousDetailsProps> = ({
  formValues,
  tab,
  impactGoalsValue
}) => {
  const generalQuestions = productPlanCategories?.generalQuestions.map(
    (question: {value: any}) => question.value
  );
  const projectDetailsQuestions =
    productPlanCategories?.projectDetailsQuestions.map(
      (question: {value: any}) => question.value
    );
  const currentPractices = productPlanCategories?.currentPractices.map(
    (question: {value: any}) => question.value
  );
  const StakeholderEngagement =
    productPlanCategories?.stakeholderEngagement.map(
      (question: {value: any}) => question.value
    );
  const DataAvailability = productPlanCategories?.dataAvailability.map(
    (question: {value: any}) => question.value
  );
  const BudgetAndResources = productPlanCategories?.budgetAndResources.map(
    (question: {value: any}) => question.value
  );
  const ImpactGoals = productPlanCategories?.impactGoals.map(
    (question: {value: any}) => question.value
  );
  const ObjectivesandScope = productPlanCategories?.objectivesAndScope.map(
    (question: {value: any}) => question.value
  );
  const PreferencesforCarbonCreditProjects =
    productPlanCategories?.preferencesForCarbonCreditProjects.map(
      (question: {value: any}) => question.value
    );
  const QualityandStandards = productPlanCategories?.qualityAndStandards.map(
    (question: {value: any}) => question.value
  );
  const BudgetandFinancials = productPlanCategories?.budgetAndFinancials.map(
    (question: {value: any}) => question.value
  );

  const safeFormValues = formValues || {};
  const calculateESGAnsweredQuestions = (questionsArray: any, prefix: any) => {
    return questionsArray.filter(
      (question: any) => `${prefix}_${question}` in safeFormValues
    ).length;
  };
  const calculateCarbonOffsetQuestions = (
    questions: string[],
    formData: Record<string, any>
  ) => {
    const totalQuestions = questions.length;
    const answeredQuestions = questions.filter((key: string | number) => {
      const value = formData[key];

      return Array.isArray(value) ? value.length > 0 : !!value;
    }).length;

    return {totalQuestions, answeredQuestions};
  };
  const calculateCarbonCreditAnsweredQuestions = (questionsArray: any) => {
    return questionsArray.filter((question: any) =>
      safeFormValues.hasOwnProperty(question)
    ).length;
  };

  const ESGQuestions = [
    {
      category: 'Current Practices',
      question: currentPractices.length,
      answered: calculateESGAnsweredQuestions(currentPractices, 'Practices')
    },
    {
      category: 'Stakeholder Engagement',
      question: StakeholderEngagement.length,
      answered: calculateESGAnsweredQuestions(
        StakeholderEngagement,
        'StakeholderEngagement'
      )
    },
    {
      category: 'Data Availability',
      question: DataAvailability.length,
      answered: calculateESGAnsweredQuestions(
        DataAvailability,
        'DataAvailability'
      )
    },
    {
      category: 'Budget And Resources',
      question: BudgetAndResources.length,
      answered: calculateESGAnsweredQuestions(
        BudgetAndResources,
        'BudgetAndResources'
      )
    },
    {
      category: 'Impact Goals',
      question: ImpactGoals.length,
      answered: impactGoalsValue ? 1 : 0
    }
  ];
  const CarbonOffsetQuestions = [
    {
      category: 'General Project Requirements',
      question: generalQuestions.length,
      answered: calculateCarbonOffsetQuestions(generalQuestions, safeFormValues)
        .answeredQuestions
    },
    {
      category: 'Project Details',
      question: projectDetailsQuestions.length,
      answered: calculateCarbonOffsetQuestions(
        projectDetailsQuestions,
        safeFormValues
      ).answeredQuestions
    }
  ];
  const CarbonCreditQuestions = [
    {
      category: 'Objectives and Scope',
      question: ObjectivesandScope.length,
      answered: calculateCarbonCreditAnsweredQuestions(ObjectivesandScope)
    },
    {
      category: 'Preferences for Carbon Credit Projects',
      question: PreferencesforCarbonCreditProjects.length,
      answered: calculateCarbonCreditAnsweredQuestions(
        PreferencesforCarbonCreditProjects
      )
    },
    {
      category: 'Quality and Standards',
      question: QualityandStandards.length,
      answered: calculateCarbonCreditAnsweredQuestions(QualityandStandards)
    },
    {
      category: 'Budget and Financials',
      question: BudgetandFinancials.length,
      answered: calculateCarbonCreditAnsweredQuestions(BudgetandFinancials)
    }
  ];

  return (
    <div>
      <div className="steps__head">
        <h2>Preview Details</h2>
      </div>
      <Card>
        {(() => {
          const questionData = {
            CarbonOffsetSolution: CarbonOffsetQuestions,
            esgServices: ESGQuestions,
            carbonCredit: CarbonCreditQuestions
          };

          const selectedQuestions = tab ? questionData[tab] || [] : [];

          return selectedQuestions.map((item: any, index: number) => (
            <div key={index}>
              <p>
                <Tag color="#D3EEC6">{item.category}</Tag>
              </p>
              <p>
                Total questions: <strong>{item.question}</strong>
              </p>
              <p>
                Total questions answered: <strong>{item.answered}</strong>
              </p>
            </div>
          ));
        })()}
      </Card>
    </div>
  );
};

export default PreviousDetails;
