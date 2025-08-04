import {Checkbox, Form} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {ESGStakeholderEngagementEnum} from '../../../../../enums/Enums';

import {ESGStakeholderEngagementProps} from './interfaces/Interfaces';

const ESGStakeholderEngagement: React.FC<ESGStakeholderEngagementProps> = ({
  stakeholderEngagementOptions,
  handleStakeholderEngagementClick
}) => {
  const options = Object.values(ESGStakeholderEngagementEnum);

  return (
    <div className="questions-box">
      <p>
        Which Internal & External stakeholders have been involved in defining or
        aligning with your organization’s sustainability/ESG objectives? (Select
        all that apply and provide details in the textbox below)
      </p>
      {options.map((option) => (
        <div key={option.value} style={{marginBottom: 10}}>
          <Checkbox
            checked={stakeholderEngagementOptions.includes(option.value)}
            onClick={() => {
              handleStakeholderEngagementClick(option.value);
            }}
          >
            {option.label}
          </Checkbox>
          {option.value !== 'none' &&
            stakeholderEngagementOptions.includes(option.value) && (
              <Form.Item
                name={`StakeholderEngagement_${option.value}`}
                rules={[ValidationRules?.required('Details')]}
              >
                <TextArea
                  placeholder={
                    'For' +
                    option.label.split('(')[0] +
                    'Briefly describe the nature of their involvement, such as the activities,' +
                    'feedback, or partnerships, and the outcomes achieved.'
                  }
                  rows={3}
                />
              </Form.Item>
            )}
        </div>
      ))}
    </div>
  );
};

export default ESGStakeholderEngagement;
