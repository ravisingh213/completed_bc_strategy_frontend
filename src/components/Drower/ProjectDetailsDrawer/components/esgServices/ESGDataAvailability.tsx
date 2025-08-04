import {Checkbox, Form} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {ESGDataAvailabilityEnum} from '../../../../../enums/Enums';

import {ESGDataAvailabilityProps} from './interfaces/Interfaces';

const ESGDataAvailability: React.FC<ESGDataAvailabilityProps> = ({
  dataAvailabilityOptions,
  handleDataAvailabilityClick
}) => {
  const options = Object.values(ESGDataAvailabilityEnum);

  return (
    <div className="questions-box">
      <p>
        Which reliable ESG data has the organization been collecting accurate
        information on? (Select all that apply and provide details in the
        textbox below)
      </p>
      {options.map((option) => (
        <div key={option.value} style={{marginBottom: 10}}>
          <Checkbox
            checked={dataAvailabilityOptions.includes(option.value)}
            onClick={() => {
              handleDataAvailabilityClick(option.value);
            }}
          >
            {option.label}
          </Checkbox>
          {dataAvailabilityOptions.includes(option.value) && (
            <Form.Item
              name={`DataAvailability_${option.value}`}
              rules={[ValidationRules?.required('Details')]}
            >
              <TextArea
                placeholder={
                  option.value === 'none'
                    ? 'Please explain the barriers to data collection and availability.'
                    : 'For ' +
                      option.label.split('(')[0] +
                      ' Briefly describe the sources of your data,' +
                      'its accuracy, and how it is currently being used by the organization.'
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

export default ESGDataAvailability;
