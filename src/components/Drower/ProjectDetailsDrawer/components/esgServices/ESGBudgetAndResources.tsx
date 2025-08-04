import {Checkbox, Form} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {ESGBudgetAndResourcesEnum} from '../../../../../enums/Enums';

import {ESGBudgetAndResourcesProps} from './interfaces/Interfaces';

const ESGBudgetAndResources: React.FC<ESGBudgetAndResourcesProps> = ({
  budgetandResourcesOptions,
  handleBudgetAndResourcesClick
}) => {
  const options = Object.values(ESGBudgetAndResourcesEnum);

  return (
    <div className="questions-box">
      <p>
        Does your organization allocate specific budgets or resources for ESG
        initiatives? (Select all that apply and provide details in the textbox
        below)
      </p>
      {options.map((option) => (
        <div key={option.value} style={{marginBottom: 10}}>
          <Checkbox
            checked={budgetandResourcesOptions.includes(option.value)}
            onClick={() => {
              handleBudgetAndResourcesClick(option.value);
            }}
          >
            {option.label}
          </Checkbox>
          {budgetandResourcesOptions.includes(option.value) && (
            <Form.Item
              name={`BudgetAndResources_${option.value}`}
              rules={[ValidationRules?.required('Details')]}
            >
              <TextArea
                placeholder={
                  option.value === 'none'
                    ? 'Please explain the Challenges in resource allocation and usage.'
                    : `For ${
                        option.label.split('(')[0]
                      } Briefly describe how resources are allocated and used.`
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

export default ESGBudgetAndResources;
