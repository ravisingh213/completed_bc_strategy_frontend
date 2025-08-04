import {Col, Form, Radio, Row} from 'antd';
import React from 'react';

const CCQualityAndStandards: React.FC = () => {
  return (
    <div className="questions-box">
      <div className="questionnaire-type">
        <Form.Item
          name="assurance"
          label="What level of assurance do you need?"
          rules={[
            {required: true, message: 'Please select a level of assurance!'}
          ]}
        >
          <Radio.Group>
            <Row>
              <Col span={12}>
                <Radio value="Third-party verification">
                  Third-party verification
                </Radio>
              </Col>
              <Col span={12}>
                <Radio value="Proof of additionality">
                  Proof of additionality
                </Radio>
              </Col>
              <Col span={12}>
                <Radio value="Low risk of leakage and high permanence">
                  Low risk of leakage and high permanence
                </Radio>
              </Col>
            </Row>
          </Radio.Group>
        </Form.Item>
      </div>
    </div>
  );
};

export default CCQualityAndStandards;
