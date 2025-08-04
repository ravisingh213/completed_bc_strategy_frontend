import {Col, Form, Radio, Row} from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import {ValidationRules} from '../../../../../constants/Constant';
import {
  EmissionOffsetOptions,
  EmissionScopes
} from '../../../../../enums/Enums';

const CCObjectivesAndScope: React.FC = () => {
  return (
    <div className="questions-box">
      <div className="questionnaire-type">
        <Form.Item
          name="objective"
          label="What are your goals for purchasing carbon credits?"
          rules={[{required: true, message: 'Please select your goal!'}]}
        >
          <Radio.Group>
            <Row>
              <Col span={12}>
                <Radio value="Offset unavoidable emissions">
                  Offset unavoidable emissions
                </Radio>
              </Col>
              <Col span={12}>
                <Radio value="Achieve carbon neutrality or net zero">
                  Achieve carbon neutrality or net zero
                </Radio>
              </Col>
              <Col span={12}>
                <Radio value="Enhance sustainability/ESG credentials">
                  Enhance sustainability/ESG credentials
                </Radio>
              </Col>
              <Col span={12}>
                <Radio value="Meet regulatory compliance">
                  Meet regulatory compliance
                </Radio>
              </Col>
              <Col span={12}>
                <Radio value="Other">Other</Radio>
              </Col>
            </Row>
          </Radio.Group>
        </Form.Item>
      </div>
      <div className="other_textArea" style={{margin: 0, padding: 0}}>
        <Form.Item shouldUpdate noStyle>
          {({getFieldValue}) => {
            const showOtherField =
              getFieldValue('objective') === EmissionOffsetOptions?.OTHER.value;

            return showOtherField ? (
              <Form.Item
                name="objectiveOthers"
                label="Other Goal"
                rules={[ValidationRules?.required('Other Goals')]}
              >
                <TextArea placeholder="Specify other goals" />
              </Form.Item>
            ) : null;
          }}
        </Form.Item>
      </div>

      {/* New Question: Emissions Target */}
      <div className="questionnaire-type" style={{marginTop: 10}}>
        <Form.Item
          name="emissionsTarget"
          label="Which emissions are you targeting for offset?"
          rules={[ValidationRules?.requiredSelect('Emissions to Target')]}
        >
          <Radio.Group>
            {Object.values(EmissionScopes).map(({value, label}) => (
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

export default CCObjectivesAndScope;
