import {CaretRightOutlined, InfoCircleOutlined} from '@ant-design/icons';
import {Card, Collapse, Tooltip} from 'antd';
import React from 'react';

import {DataIdOrder} from '../../constants/enums';

import DetailsCard from './DetailsCard';
import HeatMapBar from './HeatMapBar';

const {Panel} = Collapse;

interface HighMapCardProps {
  id: string;
  highImpactAreaData: any[] | null;
  currentFinancialYear: string;
  activeTab?: string;
}

const HeatMapCard: React.FC<HighMapCardProps> = ({
  id,
  highImpactAreaData,
  currentFinancialYear,
  activeTab
}) => {


  return (
    <div className="pannelStyle">
      <Card
        className="analytic-card"
        title={
          <div style={{display: 'flex', alignItems: 'center'}}>
            {activeTab === '1' ? 'Scope Emissions' : activeTab === '2' ? 'Scope Intensity' : 'Resources'}
            <Tooltip
              title={
                activeTab === '1'
          ? 'Scope emissions are direct (Scope 1), indirect (Scope 2), and value chain (Scope 3) GHG emissions.'
          : activeTab === '2' ? 'Scope intensity is emissions per unit of output, like CO₂ per revenue or product.'
          : 'Resources encompass the use of water, waste, and energy in industrial operations and processes.'
              }
            >
              <span style={{marginLeft: 8, cursor: 'pointer'}}>
                <InfoCircleOutlined />
              </span>
            </Tooltip>
          </div>
        }
        extra={
          <div className="extentiontextpriority">
            <div>Priority:</div>
            <div>
              <span className="emp-pr"></span> Low
            </div>{' '}
            <div>
              <span className="um-pr"></span> Medium
            </div>{' '}
            <div>
              <span className="mm-pr"></span> High
            </div>
          </div>
        }
      >
        <Collapse
          bordered={false}
          defaultActiveKey={['1']}
          expandIcon={({isActive}) => (
            <CaretRightOutlined rotate={isActive ? 90 : 0} />
          )}
          className="collapse-section campBuilders"
        >
          {highImpactAreaData
            ?.sort((a, b) => {
              return (
                (DataIdOrder[a.dataId as keyof typeof DataIdOrder] || 999) -
                (DataIdOrder[b.dataId as keyof typeof DataIdOrder] || 999)
              );
            })
            .map((item: any, index: number) => (
              <Panel
                header={<HeatMapBar details={item} index={index} />}
                key={`${index + 1}`}
                className="site-collapse-custom-panel panelChild"
              >
                <div className="industryAverage">Industry Average</div>
                <div className="collpaserating">
                  <DetailsCard
                    id={id}
                    details={item}
                    currentFinancialYear={currentFinancialYear}
                  />
                </div>
              </Panel>
            ))}
        </Collapse>
      </Card>
    </div>
  );
};

export default HeatMapCard;
