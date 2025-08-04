import {Form} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';

const ESGImpactGoals: React.FC = () => {
  return (
    <div>
      <p>
        What specific outcome does your organization aim to achieve through{' '}
        <strong>[ESG service name]</strong>?{' '}
        <span>(Please share details in the textbox below)</span>
      </p>
      <Form.Item
        name={'impactGoals'}
        rules={[ValidationRules?.required('Details')]}
      >
        <TextArea
          placeholder={
            'Please describe the specific outcome your organization aims to achieve through [ESG service name],' +
            'including measurable goals, desired impacts, and key performance indicators.'
          }
          rows={4}
        />
      </Form.Item>
    </div>
  );
};

export default ESGImpactGoals;
