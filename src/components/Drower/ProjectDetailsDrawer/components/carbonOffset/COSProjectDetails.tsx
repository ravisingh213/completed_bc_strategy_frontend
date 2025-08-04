import {Form, Radio, Checkbox} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {
  CapitalExpenditurePreferencesEnum,
  DesiredBenefitsEnum,
  SpaceRangeOptionsEnum,
  YesNoOptionsEnum
} from '../../../../../enums/Enums';

import {COSProjectDetailsProps} from './interfaces/Interfaces';

const COSProjectDetails: React.FC<COSProjectDetailsProps> = ({
  haveEmissionSource,
  setHaveEmissionSource,
  onDesiredBenefitsChange,
  goalIsOther
}) => {
  return (
    <div className="questions-box">
      <p style={{fontWeight: 'bold'}}>Emission Sources</p>
      <div className="questionnaire-type">
        <p>
          Do you have carbon emissions as stack emissions from your process?
        </p>

        <Form.Item
          name="emissionSourcesAnswer"
          rules={[ValidationRules?.requiredSelect('Yes or No')]}
        >
          <Radio.Group
            className="checkquestions"
            value={haveEmissionSource}
            onChange={(e) => {
              setHaveEmissionSource(e.target.value);
            }}
          >
            {Object.values(YesNoOptionsEnum).map((option) => (
              <Radio
                key={option.value}
                value={option.value}
                className={`${option.value}check`}
              >
                {option.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </div>
      {haveEmissionSource === YesNoOptionsEnum?.YES?.value && (
        <Form.Item
          name="emissionSourcesOthers"
          rules={[ValidationRules?.required('Other Emission Sources')]}
        >
          <TextArea placeholder="Specify other emission sources" />
        </Form.Item>
      )}

      <p style={{fontWeight: 'bold'}}>Available Space </p>
      <div className="questionnaire-type">
        <p>
          What is the approximate space available for the project (in square
          meters)?{' '}
        </p>
      </div>
      <div className="">
        <Form.Item
          name="availableSpaceAnswer"
          rules={[ValidationRules?.requiredSelect('Available Space')]}
        >
          <Radio.Group className="checkquestions">
            {Object.values(SpaceRangeOptionsEnum).map((option) => (
              <Radio key={option.value} value={option.value}>
                {option.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </div>
      <p style={{fontWeight: 'bold'}}>
        Capital Expenditure (Capex) Preferences
      </p>
      <div className="questionnaire-type">
        <p>What is your preferred investment range?</p>
      </div>
      <div className="">
        <Form.Item
          name="capitalExpenditurePreferencesAnswer"
          rules={[ValidationRules?.requiredSelect('Capital Expenditure')]}
        >
          <Radio.Group className="checkquestions">
            {Object.values(CapitalExpenditurePreferencesEnum).map((option) => (
              <Radio key={option.value} value={option.value}>
                {option.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </div>
      <p style={{fontWeight: 'bold'}}>Desired Benefits</p>
      <div className="questionnaire-type">
        <p>
          What are your main goals for project benefits? (Select all that apply)
        </p>
      </div>
      <div className="">
        <div className="checkquestions">
          <Form.Item
            name="desiredBenefitsAnswer"
            rules={[
              ValidationRules?.requiredSelect('Desired Benefits Options')
            ]}
          >
            <Checkbox.Group
              className="checkquestions"
              onChange={onDesiredBenefitsChange}
            >
              {Object.values(DesiredBenefitsEnum).map((option) => (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              ))}
            </Checkbox.Group>
          </Form.Item>
        </div>
        {goalIsOther && (
          <Form.Item
            name="desiredBenefitsOther"
            rules={[ValidationRules?.required('Other Desired Benefits')]}
          >
            <TextArea placeholder="Specify other desired benefits" />
          </Form.Item>
        )}
      </div>
    </div>
  );
};

export default COSProjectDetails;
