import {Form, Radio} from 'antd';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {
  GeneralProjectRequirementEnum,
  YesNoOptionsEnum
} from '../../../../../enums/Enums';

const COSGeneralProjectRequirment: React.FC = () => {
  return (
    <div>
      {Object.values(GeneralProjectRequirementEnum)?.map((question, index) => (
        <div key={index} className="questions-box">
          <div className="questionnaire-type">
            <p>{question.label}</p>
            <Form.Item
              name={`carbonOffsetAnswer${index}`}
              rules={[ValidationRules?.requiredSelect('Yes or No')]}
            >
              <Radio.Group className="checkquestions">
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
        </div>
      ))}
    </div>
  );
};

export default COSGeneralProjectRequirment;
