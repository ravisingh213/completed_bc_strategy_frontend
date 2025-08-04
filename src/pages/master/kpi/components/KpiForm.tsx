import {Card, Form, Row, Col, Select, Input, Button, FormInstance} from 'antd';
import {t} from 'i18next';
import React, {useState} from 'react';

import {ValidationRules} from '../../../../constants/Constant';
import {LabelConstants} from '../../../../constants/enums';
import {ActivePillarType} from '../../../../types/interfaces';

interface KpiFormProps {
  kpiForm: FormInstance<any>;
  handleSubmit: () => Promise<void>;
  kpi: string;
  isPillarLoading: boolean;
  activePillars: ActivePillarType[];
  confirmLoading: boolean;
  isLoading: boolean;
  handleCancel: () => void;
}

const KpiForm: React.FC<KpiFormProps> = ({
  kpiForm,
  handleSubmit,
  kpi,
  isPillarLoading,
  activePillars,
  confirmLoading,
  isLoading,
  handleCancel
}) => {
  const [isFormChanged, setIsFormChanged] = useState(false);

  return (
    <Card className="card__box">
      <Form
        form={kpiForm}
        name="addKpi"
        labelCol={{span: 8}}
        initialValues={{isActive: false}}
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
        onFinish={() => {
          void handleSubmit();
        }}
        layout="vertical"
        autoComplete="off"
        scrollToFirstError
      >
        <Row className="kpis-name" gutter={16}>
          <Col span={8} className="gutter-row">
            <Form.Item
              label={t(LabelConstants.PILLARS)}
              name="pillarId"
              rules={[ValidationRules?.requiredSelect('Pillar')]}
            >
              <Select
                placeholder={t(LabelConstants.SELECT_PILLAR)}
                allowClear
                disabled={!!kpi || isPillarLoading}
                loading={isPillarLoading}
                options={activePillars.map((pillar) => ({
                  label: pillar.pillarTitle,
                  value: pillar._id
                }))}
              />
            </Form.Item>
          </Col>

          <Col span={8} className="gutter-row">
            <Form.Item
              label={t(LabelConstants.KPI_TABLE_NAME)}
              name="kpiTitle"
              rules={[
                ValidationRules?.required('Kpi'),
                ValidationRules?.max('Kpi', 80),
                ValidationRules?.min('Kpi', 3),
                ValidationRules?.allowedSpecialChar('Kpi')
              ]}
            >
              <Input
                className="kpi-input"
                placeholder={t(LabelConstants.KPI_INPUT_TXT)}
              />
            </Form.Item>
          </Col>

          <Col span={4} className="gutter-row-center">
            <Form.Item label=" ">
              <Button
                className="ques-btn"
                htmlType="submit"
                loading={confirmLoading || isLoading}
                disabled={confirmLoading || !isFormChanged}
                style={{marginRight: 8}}
              >
                {kpi
                  ? `${t(LabelConstants.KPI_UPDATE_BTN)}`
                  : `${t(LabelConstants.KPI_ADD_BTN)}`}
              </Button>
              {kpi && (
                <div className="cancel_btn">
                  <Button
                    className="ques-btn"
                    onClick={handleCancel}
                    style={{marginRight: 8}}
                  >
                    Cancel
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

export default KpiForm;
