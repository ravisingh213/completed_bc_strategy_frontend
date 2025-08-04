import {Flex, Card, Tag} from 'antd';
import React, {FC, useEffect, useState} from 'react';

import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';

import {DetailsProps} from './Interfaces/interfaces';

const TemplateDetails: FC<DetailsProps> = ({pillarsQuestion, templateForm}) => {
  const [values, setValues] = useState<any>({});
  const {activeFrameworks} = useFrameworkStore();

  useEffect(() => {
    const formData = templateForm.getFieldsValue(true);
    setValues(formData);
  }, []);

  const pillarWiseSelection = pillarsQuestion
    .filter((pillar) => {
      const selectedKPIs = pillar.kpi.filter((kpi) =>
        kpi.questions.some(
          (question) => values.questionId?.includes(question._id)
        )
      );

      return selectedKPIs.length > 0;
    })
    .map((pillar) => {
      const selectedKPIs = pillar.kpi.filter((kpi) => kpi.questions.length > 0);

      const selectedQuestionsCount = selectedKPIs.reduce((count, kpi) => {
        return (
          count +
          kpi.questions.filter(
            (question) => values.questionId?.includes(question._id)
          ).length
        );
      }, 0);

      return {
        pillarTitle: pillar.pillarTitle,
        selectedQuestionsCount,
        kpiCount: selectedKPIs.length
      };
    });

  const FrameworkName = activeFrameworks.find(
    (framework) => framework._id === values.frameworkId
  )?.frameworkTitle;

  return (
    <div>
      <div className="steps__head">
        <h2>Preview Details</h2>
      </div>
      <Card>
        <p className="mt-0">
          Framework Name: <strong>{FrameworkName}</strong>
        </p>
        <p className="mt-0">
          Template Name: <strong>{values.name}</strong>
        </p>
        <p className="mt-0">
          Total Questions Selected: <strong>{values.questionId?.length}</strong>
        </p>
        <p>Pillar Wise Selection:</p>
        <Flex gap="4px 0" className="flexWarp">
          {pillarWiseSelection.map((pillar, index) => (
            <Tag key={index} color="#D3EEC6">
              {pillar.pillarTitle} - {pillar.selectedQuestionsCount}/
              {pillar.kpiCount}
            </Tag>
          ))}
        </Flex>
      </Card>
    </div>
  );
};
export default TemplateDetails;
