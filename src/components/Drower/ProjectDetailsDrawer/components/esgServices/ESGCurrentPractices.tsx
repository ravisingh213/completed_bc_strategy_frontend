import {Checkbox, Form} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {ESGCurrentPracticesEnum} from '../../../../../enums/Enums';

import {ESGCurrentPracticesProps} from './interfaces/Interfaces';

const ESGCurrentPractices: React.FC<ESGCurrentPracticesProps> = ({
  currentPracticesOptions,
  handleCurrentPracticesClick
}) => {
  const options = Object.values(ESGCurrentPracticesEnum);

  return (
    <div className="questions-box">
      <p>
        Does your organization currently have initiatives addressing
        environmental, social, and governance aspects, such as renewable energy,
        waste management, or ethical sourcing? (Select all that apply and
        briefly explain your efforts for each selected option in the textbox
        provided)
      </p>
      {options.map((option) => (
        <div key={option.value} style={{marginBottom: 10}}>
          <Checkbox
            checked={currentPracticesOptions.includes(option.value)}
            onClick={() => {
              handleCurrentPracticesClick(option.value);
            }}
          >
            {option.label}
          </Checkbox>
          {option.value !== 'none' &&
            currentPracticesOptions.includes(option.value) && (
              <Form.Item
                name={`Practices_${option.value}`}
                rules={[ValidationRules?.required('Details')]}
              >
                <TextArea
                  placeholder={`Explain your efforts for ${
                    option.label.split('(')[0]
                  }`}
                  rows={3}
                />
              </Form.Item>
            )}
        </div>
      ))}
    </div>
  );
};

export default ESGCurrentPractices;
