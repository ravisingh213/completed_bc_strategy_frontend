import {InfoCircleOutlined} from '@ant-design/icons';
import {Row, Col, Form, Select, Tooltip} from 'antd';
import React, {useEffect} from 'react';

import {SelectPillarProps} from './interfaces/Interfaces';

const SelectPillar: React.FC<SelectPillarProps> = ({
  pillarLoading,
  pillarOptions,
  selectedFinancialYear,
  handlePillarChange,
  priorityForm,
  actionItemInPillar,
  selectedPillar
}) => {
  useEffect(() => {
    if (selectedFinancialYear) {
      priorityForm.setFieldsValue({financialYear: selectedFinancialYear});
    }
  }, [selectedFinancialYear]);

  return (
    <div>
      <Row>
        <Col span={24}>
          <Form.Item
            style={{marginTop: '20px'}}
            label={
              <div style={{display: 'flex', alignItems: 'center'}}>
                Select Pillar
                <Tooltip title="Select A Pillar To Proceed. These Are The Categories For Action Items.">
                  <InfoCircleOutlined style={{marginLeft: 6}} />
                </Tooltip>
              </div>
            }
            name="esgPillarId"
            rules={[{required: true, message: 'Please Select A Pillar!'}]}
          >
            <Select
              placeholder="Select Pillar"
              loading={pillarLoading}
              onChange={handlePillarChange}
              options={pillarOptions}
            />
          </Form.Item>
          {!actionItemInPillar && selectedPillar && !pillarLoading && (
            <div>
              <p style={{color: 'red'}}>
                No Action Items Found In The Selected Pillar
              </p>
            </div>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default SelectPillar;
