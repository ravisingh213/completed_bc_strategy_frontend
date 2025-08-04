import {Card, Form, Row, Col, Select, Input, Button, InputRef} from 'antd';
import {FormInstance} from 'antd/es/form';
import {t} from 'i18next';
import React, {useState} from 'react';

import {ValidationRules} from '../../../../constants/Constant';
import {LabelConstants} from '../../../../constants/enums';
import {FrameworkType} from '../../../../types/interfaces';

interface PillarFormProps {
  pillarForm: FormInstance<any>;
  handleOk: () => Promise<void>;
  isFrameworkLoading: boolean;
  pillar: string;
  activeFrameworks: FrameworkType[];
  pillarInputRef: React.RefObject<InputRef>;
  isLoading: boolean;
  confirmLoading: boolean;
  handleCancel: () => void;
}

const PillarForm: React.FC<PillarFormProps> = ({
  pillarForm,
  handleOk,
  isFrameworkLoading,
  pillar,
  activeFrameworks,
  pillarInputRef,
  isLoading,
  confirmLoading,
  handleCancel
}) => {
  const [isFormChanged, setIsFormChanged] = useState(false);

  return (
    <Card className="card__box">
      <Form
        form={pillarForm}
        name="addPillar"
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
        labelCol={{span: 8}}
        initialValues={{isActive: true}}
        onFinish={() => {
          void handleOk();
        }}
        layout="vertical"
        autoComplete="off"
        scrollToFirstError
      >
        <Row className="pillars-name">
          <Col lg={8} md={6} sm={24} className="gutter-row">
            <Form.Item
              label={t(LabelConstants.FRAMEWORK_PAGE_TITLE)}
              name="frameworkId"
              rules={[ValidationRules?.requiredSelect('framework')]}
            >
              <Select
                placeholder={t(LabelConstants.SELECT_FRAMEWORK)}
                loading={isFrameworkLoading}
                disabled={!!pillar || isFrameworkLoading}
                options={activeFrameworks.map((framework) => ({
                  label: framework.frameworkTitle,
                  value: framework._id
                }))}
              />
            </Form.Item>
          </Col>
          <Col lg={8} md={6} sm={24} className="gutter-row">
            <Form.Item
              label={t(LabelConstants.PILLAR_TABLE_NAME)}
              name="pillarTitle"
              rules={[
                ValidationRules?.required('Pillar'),
                ValidationRules?.max('Pillar', 30),
                ValidationRules?.min('Pillar', 3),
                ValidationRules?.allowedSpecialChar('Pillar')
              ]}
            >
              <Input
                className="pillar-input"
                placeholder={t(LabelConstants.PILLAR_INPUT_TXT)}
                ref={pillarInputRef}
              />
            </Form.Item>
          </Col>
          <Col lg={8} md={12} sm={24} className="gutter-row-last">
            <Form.Item label=" ">
              <Button
                className="Add-btn"
                htmlType="submit"
                loading={isLoading || confirmLoading}
                disabled={!isFormChanged || confirmLoading}
                style={{marginRight: 8}}
              >
                {pillar
                  ? `${t(LabelConstants.PILLAR_UPDATE_BTN)}`
                  : `${t(LabelConstants.PILLAR_ADD_BTN)}`}
              </Button>
              {pillar && (
                <div className="cancel_btn">
                  <Button onClick={handleCancel} style={{marginRight: 8}}>
                    {t(LabelConstants.CANCEL)}
                  </Button>
                </div>
              )}
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Card>
  );
};

export default PillarForm;
