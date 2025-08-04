import {Collapse, CollapseProps} from 'antd';
import React, {useCallback, useState} from 'react';

import Add from '../../../assets/icons/Add-Circle.svg';
import Remove from '../../../assets/icons/Remove-Circle.svg';
import {ProjectDetailsTab} from '../../../enums/Enums';

import {
  CCObjectivesAndScope,
  CCPreferences,
  CCQualityAndStandards,
  CCBudgetAndFinancials,
  ESGCurrentPractices,
  ESGStakeholderEngagement,
  ESGDataAvailability,
  ESGBudgetAndResources,
  ESGImpactGoals,
  COSGeneralProjectRequirment,
  COSProjectDetails
} from './components/Pages';
import {QuestionnaireProps} from './interfaces/Interfaces';

const Questionnaire: React.FC<QuestionnaireProps> = ({
  currentPracticesOptions,
  handleCurrentPracticesClick,
  stakeholderEngagementOptions,
  handleStakeholderEngagementClick,
  dataAvailabilityOptions,
  handleDataAvailabilityClick,
  budgetandResourcesOptions,
  handleBudgetAndResourcesClick,
  haveEmissionSource,
  setHaveEmissionSource,
  onDesiredBenefitsChange,
  goalIsOther,
  tab
}) => {
  const [activePanels, setActivePanels] = useState<string[]>([]);

  const handleCollapseChange = useCallback((keys: string | string[]) => {
    setActivePanels(Array.isArray(keys) ? keys : [keys]);
  }, []);

  const collapseLabel = (labelHeading: string, key: string) => {
    return (
      <div
        className="collapse-label"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <p>{labelHeading}</p>

        <img
          src={activePanels.includes(key) ? Remove : Add}
          className="action-icons"
          alt={activePanels.includes(key) ? 'remove' : 'add'}
          onClick={(e) => {
            e.stopPropagation();
            setActivePanels((prevKeys) =>
              prevKeys.includes(key)
                ? prevKeys.filter((keyItem) => keyItem !== key)
                : [...prevKeys, key]
            );
          }}
        />
      </div>
    );
  };

  const itemsCarbonCredit: CollapseProps['items'] = [
    {
      key: '1',
      label: collapseLabel('Objectives and Scope', '1'),
      children: <p>{<CCObjectivesAndScope />}</p>
    },
    {
      key: '2',
      label: collapseLabel('Preferences for Carbon Credit Projects', '2'),
      children: <p>{<CCPreferences />}</p>
    },
    {
      key: '3',
      label: collapseLabel('Quality and Standards', '3'),
      children: <p>{<CCQualityAndStandards />}</p>
    },
    {
      key: '4',
      label: collapseLabel('Budget and Financials', '4'),
      children: <p>{<CCBudgetAndFinancials />}</p>
    }
  ];

  const itemsEsgServices: CollapseProps['items'] = [
    {
      key: '1',
      label: collapseLabel('Current Practices', '1'),
      children: (
        <div>
          {
            <ESGCurrentPractices
              currentPracticesOptions={currentPracticesOptions}
              handleCurrentPracticesClick={handleCurrentPracticesClick}
            />
          }
        </div>
      )
    },
    {
      key: '2',
      label: collapseLabel('Stakeholder Engagement', '2'),
      children: (
        <div>
          {
            <ESGStakeholderEngagement
              stakeholderEngagementOptions={stakeholderEngagementOptions}
              handleStakeholderEngagementClick={
                handleStakeholderEngagementClick
              }
            />
          }
        </div>
      )
    },
    {
      key: '3',
      label: collapseLabel('Data Availability', '3'),
      children: (
        <div>
          {
            <ESGDataAvailability
              dataAvailabilityOptions={dataAvailabilityOptions}
              handleDataAvailabilityClick={handleDataAvailabilityClick}
            />
          }
        </div>
      )
    },
    {
      key: '4',
      label: collapseLabel('Budget and Resources', '4'),
      children: (
        <div>
          {
            <ESGBudgetAndResources
              budgetandResourcesOptions={budgetandResourcesOptions}
              handleBudgetAndResourcesClick={handleBudgetAndResourcesClick}
            />
          }
        </div>
      )
    },
    {
      key: '5',
      label: collapseLabel('Impact Goals', '5'),
      children: <div>{<ESGImpactGoals />}</div>
    }
  ];
  const itemsCarbonOffsetSolution: CollapseProps['items'] = [
    {
      key: '1',
      label: collapseLabel('General Project Requirements', '1'),
      children: <p>{<COSGeneralProjectRequirment />}</p>
    },
    {
      key: '2',
      label: collapseLabel('Project Details', '2'),
      children: (
        <p>
          {
            <COSProjectDetails
              haveEmissionSource={haveEmissionSource}
              setHaveEmissionSource={setHaveEmissionSource}
              onDesiredBenefitsChange={onDesiredBenefitsChange}
              goalIsOther={goalIsOther}
            />
          }
        </p>
      )
    }
  ];

  const getCurrentTabItems = () => {
    switch (tab) {
      case ProjectDetailsTab?.CARBON_CREDIT:
        return {
          heading: 'Carbon Credit Procurement Strategy Questionnaire',
          questions: itemsCarbonCredit
        };
      case ProjectDetailsTab?.ESG_SERVICES:
        return {
          heading: 'ESG Service Suitability Questionnaire',
          questions: itemsEsgServices
        };
      case ProjectDetailsTab?.CARBON_OFFSET_SOLUTION:
        return {
          heading: 'Project Suitability Questionnaire',
          questions: itemsCarbonOffsetSolution
        };
    }
  };

  return (
    <div className="questionnaire-colla">
      <h3>{getCurrentTabItems()?.heading}</h3>
      <Collapse
        // accordion={false}
        // collapsible="header"
        // defaultActiveKey={getCurrentTabItems()?.questions.map((_, index) =>
        //   String(index + 1)
        // )}
        items={getCurrentTabItems()?.questions}
        bordered={false}
        onChange={handleCollapseChange}
        activeKey={activePanels}
      />
    </div>
  );
};

export default Questionnaire;
