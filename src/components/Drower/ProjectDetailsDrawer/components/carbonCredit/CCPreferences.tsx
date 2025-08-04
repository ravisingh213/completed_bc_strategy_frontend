import {Col, Form, Radio, Row} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {ProjectCategories} from '../../../../../enums/Enums';

const CCPreferences: React.FC = () => {
  return (
    <div className="questions-box">
      <div className="questionnaire-type">
        <Form.Item
          name="coBenefits"
          label="In projects, which of the additional co-benefits do you value?"
          rules={[ValidationRules?.requiredSelect('Co-Benefits')]}
        >
          <Radio.Group>
            <Row>
              {Object.values(ProjectCategories).map(({value, label}) => (
                <Col key={value} span={12}>
                  <Radio value={value}>{label}</Radio>
                </Col>
              ))}
            </Row>
          </Radio.Group>
        </Form.Item>
      </div>
      <div className="other_textArea">
        <Form.Item shouldUpdate>
          {({getFieldValue}) =>
            getFieldValue('coBenefits') === ProjectCategories?.OTHER?.value && (
              <Form.Item
                name="coBenefitsOthers"
                label="Other Co-benefit"
                rules={[ValidationRules?.required('Other Co-benefit')]}
              >
                <TextArea placeholder="Specify other co-benefits" />
              </Form.Item>
            )
          }
        </Form.Item>
      </div>
    </div>
  );
};

export default CCPreferences;
