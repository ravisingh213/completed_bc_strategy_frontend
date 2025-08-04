import {
  CaretDownOutlined,
  CaretUpOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import {Col, Row, Tooltip} from 'antd';
import React from 'react';

import {formatIntencity} from '../../utils/formatFloatNumber';
import {formatVariance} from '../../utils/FormatNumber';

interface DetailsCardProps {
  id: string;
  details: any;
  currentFinancialYear: string;
}

const DetailsCard: React.FC<DetailsCardProps> = ({
  id,
  details,
  currentFinancialYear
}) => {
  function convertScientificToDecimal(num: number) {
    if (num.toString().includes('e')) {
      return num.toFixed(20).replace(/\.?0+$/, '');
    }

    return num.toString();
  }

  return (
    <div className="priority-rates">
      <div style={{display: 'flex', flexDirection: 'row'}}>
        <div style={{padding: '10px 20px 20px 20px'}}>
          <div className="boldtxt info__txt">
            <span>Industry Average</span>
            <Tooltip title="Average Emission Of All Companies in The Industry">
              <span>
                <InfoCircleOutlined />
              </span>
            </Tooltip>
          </div>
          <div style={{width: '123px'}} className="boldtxt info__txt">
            <span>Company Performance</span>
            <Tooltip title="Current Year Performance Of The Company">
              <span>
                <InfoCircleOutlined />
              </span>
            </Tooltip>
          </div>
        </div>
        <div className="divider"></div>
        <Col span={17} style={{padding: '20px'}}>
          <p className="boldtxt">
            {convertScientificToDecimal(
              details?.benchmark.toLocaleString('en-IN')
            )}{' '}
            {details?.unit}
          </p>
          <div className="scopedes">
            <Row>
              <Col
                span={12}
                className=""
                style={{borderRight: '1px solid #666'}}
              >
                <p>
                  {currentFinancialYear === details?.year
                    ? 'Selected Year'
                    : details?.year}
                </p>
                {formatVariance(details?.value, id)?.toLocaleString('en-IN')}{' '}
                {details?.unit}
              </Col>
              <Col
                span={12}
                style={{
                  color: Number(details?.variance) > 0 ? '#FF4D4F' : '#4CAF50'
                }}
              >
                <Row justify="center" align={'middle'}>
                  <Col>
                    <p>Variance</p>
                    {formatIntencity(details?.variance)}
                    {' %'}
                  </Col>
                  <Col style={{marginLeft: '10px'}}>
                    {formatIntencity(details?.variance) > 0 ? (
                      <CaretUpOutlined />
                    ) : formatIntencity(details?.variance) < 0 ? (
                      <CaretDownOutlined />
                    ) : null}
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
        </Col>
      </div>
    </div>
  );
};

export default DetailsCard;
