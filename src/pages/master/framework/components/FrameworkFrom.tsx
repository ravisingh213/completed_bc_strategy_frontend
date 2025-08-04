import {
  Card,
  Form,
  Row,
  Col,
  Input,
  Select,
  Button,
  FormInstance,
  InputRef
} from 'antd';
import {t} from 'i18next';
import React, {useState} from 'react';

import {ValidationRules} from '../../../../constants/Constant';
import {LabelConstants, FrameworkCategories} from '../../../../constants/enums';

interface FrameworkFromProps {
  frameworkForm: FormInstance<any>;
  handleSubmit: () => Promise<void>;
  frameworkInputRef: React.RefObject<InputRef>;
  framework: string;
  confirmLoading: boolean;
  isLoading: boolean;
  handleCancel: () => void;
}

const FrameworkFrom: React.FC<FrameworkFromProps> = ({
  frameworkForm,
  handleSubmit,
  frameworkInputRef,
  framework,
  confirmLoading,
  isLoading,
  handleCancel
}) => {
  const [isFormChanged, setIsFormChanged] = useState(false);

  return (
    <Card className="card__box">
      <Form
        form={frameworkForm}
        onFinish={() => {
          void handleSubmit();
        }}
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
        initialValues={{
          frameworkTitle: '',
          isActive: true
        }}
        layout="vertical"
        scrollToFirstError
      >
        <Row className="framework-name">
          <Col lg={8} md={6} sm={24} className="gutter-row">
            <Form.Item
              label="Framework Name"
              name="frameworkTitle"
              rules={[
                ValidationRules?.required('Framework'),
                ValidationRules?.max('Framework title', 50),
                ValidationRules?.min('Framework title', 3),
                ValidationRules?.allowedSpecialChar('Framework')
              ]}
            >
              <Input
                placeholder={`${t(LabelConstants.FRAMEWORK_INPUT_TXT)}`}
                ref={frameworkInputRef}
              />
            </Form.Item>
          </Col>
          <Col lg={8} md={6} sm={24}>
            <Form.Item
              label="Type"
              name="frameworkCategory"
              rules={[ValidationRules?.required('Type')]}
            >
              <Select
                className="select_multiple"
                allowClear
                mode="multiple"
                placeholder="Select type"
                disabled={!!framework}
                loading={false}
                options={(FrameworkCategories || []).map((framework) => ({
                  label: framework.label,
                  value: framework.value
                }))}
              />
            </Form.Item>
          </Col>
          <Col lg={8} md={12} sm={24} className="gutter-row">
            <Form.Item label=" ">
              <Button
                className="Add-btn"
                htmlType="submit"
                disabled={!isFormChanged}
                loading={confirmLoading || isLoading}
              >
                {framework
                  ? `${t(LabelConstants.UPDATE_FRAMEWORK_BTN)}`
                  : `${t(LabelConstants.FRAMEWORK_ADD_BUTTON)}`}
              </Button>
              {framework && (
                <div className="cancel_btn">
                  <Button
                    className="Add-btn"
                    onClick={handleCancel}
                    style={{marginLeft: 8}}
                  >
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
export default FrameworkFrom;
