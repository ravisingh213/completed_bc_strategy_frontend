import {Form, Radio} from 'antd';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {PricingOptions, PurchaseOptions} from '../../../../../enums/Enums';

const CCBudgetAndFinancials: React.FC = () => {
  return (
    <div className="questions-box">
      <div className="questionnaire-type">
        <Form.Item
          name="budget"
          label="What is your budget range for carbon credits?"
          rules={[ValidationRules?.requiredSelect('Budget Range')]}
        >
          <Radio.Group>
            {Object.values(PricingOptions).map(({value, label}) => (
              <Radio key={value} value={value}>
                {label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </div>
      <div className="questionnaire-type">
        <Form.Item
          name="paymentModel"
          label="What payment model do you prefer?"
          rules={[ValidationRules?.requiredSelect('Payment Model')]}
        >
          <Radio.Group>
            {Object.values(PurchaseOptions).map(({value, label}) => (
              <Radio key={value} value={value}>
                {label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </div>
    </div>
  );
};

export default CCBudgetAndFinancials;
