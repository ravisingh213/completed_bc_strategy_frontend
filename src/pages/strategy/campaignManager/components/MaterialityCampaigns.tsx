import {CaretRightOutlined, CloudDownloadOutlined} from '@ant-design/icons';
import {Collapse, Row, Col, message, Button} from 'antd';
import React, {useEffect, useState} from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ReferenceArea,
  ResponsiveContainer
} from 'recharts';
import {Props as RechartsScatterProps} from 'recharts/types/component/DefaultLegendContent';

import Loader from '../../../../components/Loader/Loader';
import NoData from '../../../../components/NoData/NoData';
import useCampaignStore from '../../../../store/strategyStore/campaignStore/campaignStore';
import useUserStore from '../../../../store/userStore/userStore';

import MaterialityCollapsePanelChild from './MaterialityCollapsePanelChild';
import MaterialityCollapsePanelHeader from './MaterialityCollapsePanelHeader';

// Define the type for the data points
interface DataPoint {
  pillarId: string;
  pillarTitle: string;
  kpiId: string;
  kpiTitle: string;
  x: number;
  y: number;
  size: number;
}

// Sample data

const categoryColors: Record<string, string> = {
  Environment: '#719A5D',
  Social: '#F1C21B',
  Governance: '#557F97'
};

const {Panel} = Collapse;
interface MyScatterChartProps {
  campaignId: string;
  selectedStakeholderType: string;
}

const MaterialityCampaigns: React.FC<MyScatterChartProps> = ({
  campaignId,
  selectedStakeholderType
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [stakeholderType, setStakeholderType] = useState<string>('Internal');
  const [filteredStakeholderGroups, setFilteredStakeholderGroups] =
    useState<any>([]);

  const {
    materialityCampaignsResponseLoading,
    materialityCampaigns,
    scatterPlotChartResponses,
    fetchMaterialityCampaignResponses,
    fetchScatterPlotChartResponse
  } = useCampaignStore();

  const {company} = useUserStore();

  const selectedCampaign = materialityCampaigns[campaignId];
  const selectedCampaignForScatterPlotChart =
    scatterPlotChartResponses[campaignId];

  useEffect(() => {
    setStakeholderType(selectedStakeholderType);
  }, [selectedStakeholderType]);

  useEffect(() => {
    if (
      Array.isArray(selectedCampaign?.stakeholders) &&
      selectedCampaign?.stakeholders?.length > 0
    ) {
      const filtered = selectedCampaign?.stakeholders.filter(
        (item: {type: string}) => item.type === (stakeholderType || 'Internal')
      );
      setFilteredStakeholderGroups(filtered);
    }
  }, [selectedCampaign, stakeholderType]);

  const fetchData = async (campaignId: string) => {
    setLoading(true);
    try {
      await Promise.all([
        fetchScatterPlotChartResponse(campaignId, company?._id),
        fetchMaterialityCampaignResponses(campaignId)
      ]);
    } catch (error: any) {
      void message.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    void fetchData(campaignId);
  }, [campaignId]);

  const data: DataPoint[] =
    selectedCampaignForScatterPlotChart?.scatterPlotGraphResponse || [];

  return (
    <div>
      <div className="scatter-chart-container">
        <Row align={'middle'}>
          <Col span={12}>
            <h4 className="">Materiality Matrix</h4>
          </Col>
          <Col span={12} style={{display: 'flex', justifyContent: 'flex-end'}}>
            <Button
              style={{alignSelf: 'flex-end', maxWidth: '180px'}}
              className="btn-primary"
            >
              <CloudDownloadOutlined /> Generate Report
            </Button>
          </Col>
        </Row>
        <Row gutter={3}>
          <Col span={22}>
            <ResponsiveContainer width="100%" height={500}>
              <ScatterChart margin={{top: 20, right: 20, bottom: 40, left: 40}}>
                {/* X Axis */}
                <XAxis
                  type="number"
                  dataKey="x"
                  domain={[-1, 6]}
                  ticks={[0, 2.5, 5]} // Only show 0, 2.5, and 5
                  tickFormatter={(tick) => {
                    if (tick === 0) return 'Low';
                    if (tick === 2.5) return 'Moderate';
                    if (tick === 5) return 'High';
                    if (tick === 6) return '';
                    if (tick === -1) return '';

                    return '';
                  }}
                  label={{
                    value: 'Increasing Importance for Internal Stakeholders',
                    position: 'insideBottom',
                    offset: -30,
                    style: {
                      fontSize: '12px',
                      fontWeight: '500',
                      lineHeight: '120%',
                      color: '#52525B'
                    }
                  }}
                  tick={(props: {
                    x: number;
                    y: number;
                    payload: {value: number};
                  }) => {
                    const {x, y, payload} = props;
                    let displayText = '';
                    if (payload.value === 0) displayText = 'Low';
                    if (payload.value === 2.5) displayText = 'Moderate';
                    if (payload.value === 5) displayText = 'High';

                    return (
                      <text
                        x={x}
                        y={y}
                        dy={20}
                        dx={3}
                        textAnchor="middle"
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}
                      >
                        {displayText}
                      </text>
                    );
                  }}
                />

                {/* Y Axis */}
                <YAxis
                  type="number"
                  dataKey="y"
                  domain={[-1, 6]}
                  ticks={[0, 2.5, 5]}
                  tickFormatter={(tick) => {
                    if (tick === 0) return 'Low';
                    if (tick === 2.5) return 'Moderate';
                    if (tick === 5) return 'High';
                    if (tick === 6) return '';
                    if (tick === -1) return '';

                    return '';
                  }}
                  label={{
                    value: 'Increasing Importance for External Stakeholders',
                    angle: -90,
                    position: 'insideLeft',
                    offset: -10,
                    dy: 160,
                    style: {
                      fontSize: '12px',
                      fontWeight: '500',
                      lineHeight: '120%',
                      color: '#52525B'
                    }
                  }}
                  tick={(props: {
                    x: number;
                    y: number;
                    payload: {value: number};
                  }) => {
                    const {x, y, payload} = props;
                    let displayText = '';
                    if (payload.value === 0) displayText = 'Low';
                    if (payload.value === 2.5) displayText = 'Moderate';
                    if (payload.value === 5) displayText = 'High';

                    return (
                      <text
                        x={x}
                        y={y}
                        dy={-10}
                        dx={10}
                        textAnchor="middle"
                        transform={`rotate(-90, ${x}, ${y})`}
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}
                      >
                        {displayText}
                      </text>
                    );
                  }}
                />

                <ReferenceArea
                  x1={2.5}
                  x2={5}
                  y1={2.5}
                  y2={5}
                  fill="#D3EEC6"
                  stroke="none"
                />
                {/* Quadrant 2: Top-left (x < 2.5, y > 2.5) */}
                <ReferenceArea
                  x1={0}
                  x2={2.5}
                  y1={2.5}
                  y2={5}
                  fill="#d7f7d7" // Light blue
                  stroke="none"
                />
                {/* Quadrant 3: Bottom-left (x < 2.5, y < 2.5) */}
                <ReferenceArea
                  x1={0}
                  x2={2.5}
                  y1={0}
                  y2={2.5}
                  fill="#F3F4F8"
                  stroke="none"
                />
                {/* Quadrant 4: Bottom-right (x > 2.5, y < 2.5) */}
                <ReferenceArea
                  x1={2.5}
                  x2={5}
                  y1={0}
                  y2={2.5}
                  fill="#d7f7d7"
                  stroke="none"
                />
                {/* // ============= */}
                <ReferenceArea
                  x1={5}
                  x2={6}
                  y1={2.5}
                  y2={5}
                  fill="#D3EEC6" // Same color as Quadrant 1
                  stroke="none"
                />
                <ReferenceArea
                  x1={2.5}
                  x2={5}
                  y1={5}
                  y2={6}
                  fill="#D3EEC6" // Same color as Quadrant 1
                  stroke="none"
                />
                <ReferenceArea
                  x1={5}
                  x2={6}
                  y1={0}
                  y2={2.5}
                  fill="#d7f7d7" // Same color as Quadrant 4
                  stroke="none"
                />
                <ReferenceArea
                  x1={0}
                  x2={2.5}
                  y1={5}
                  y2={6}
                  fill="#ffffff" // Same color as Quadrant 3
                  stroke="none"
                />
                <ReferenceArea
                  x1={5}
                  x2={6}
                  y1={5}
                  y2={6}
                  fill="#D3EEC6" // Same color as Quadrant 2
                  stroke="none"
                />

                {/* ========== */}
                <ReferenceArea
                  x1={-1}
                  x2={0}
                  y1={-1}
                  y2={0}
                  fill="#F3F4F8" // Same color as Quadrant 1
                  stroke="none"
                />
                <ReferenceArea
                  x1={-1}
                  x2={0}
                  y1={0}
                  y2={2.5}
                  fill="#F3F4F8" // Same color as Quadrant 1
                  stroke="none"
                />
                <ReferenceArea
                  x1={-1}
                  x2={0}
                  y1={2.5}
                  y2={6}
                  fill="#d7f7d7" // Same color as Quadrant 4
                  stroke="none"
                />
                <ReferenceArea
                  x1={0}
                  x2={2.5}
                  y1={5}
                  y2={6}
                  fill="#d7f7d7" // Same color as Quadrant 3
                  stroke="none"
                />
                <ReferenceArea
                  x1={0}
                  x2={2.5}
                  y1={-1}
                  y2={0}
                  fill="#F3F4F8" // Same color as Quadrant 2
                  stroke="none"
                />
                <ReferenceArea
                  x1={2.5}
                  x2={6}
                  y1={-1}
                  y2={0}
                  fill="#d7f7d7" // Same color as Quadrant 2
                  stroke="none"
                />
                {/* ======== */}

                {/* Scatter Data for each pillarTitle */}
                {['Environment', 'Social', 'Governance'].map((pillarTitle) => (
                  <Scatter
                    key={pillarTitle}
                    name={pillarTitle}
                    data={data.filter(
                      (item) => item.pillarTitle === pillarTitle
                    )}
                    fill={categoryColors[pillarTitle]}
                    shape={(
                      props: RechartsScatterProps & {
                        cx?: number;
                        cy?: number;
                        payload?: DataPoint;
                      }
                    ) => {
                      const {cx = 0, cy = 0, payload} = props;

                      return (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={payload?.size}
                          fill={categoryColors[pillarTitle]}
                        />
                      );
                    }}
                  />
                ))}

                {/* Tooltip and Legend */}
                <Tooltip
                  cursor={{strokeDasharray: '3 3'}}
                  content={(props: any) => {
                    const {payload} = props;
                    if (payload && payload.length > 0) {
                      const data = payload[0].payload;

                      let indicatorColor = '';
                      let indicatorText = '';

                      const avgValue = (data.x + data.y) / 2;
                      if (data.x >= 2.5 && data.y >= 2.5) {
                        indicatorText = 'High';
                        indicatorColor = '#D3EEC6';
                      } else if (
                        (data.x >= 2.5 && data.y < 2.5) ||
                        (data.x < 2.5 && data.y >= 2.5)
                      ) {
                        indicatorText = 'Moderate';
                        indicatorColor = '#d7f7d7';
                      } else {
                        indicatorText = 'Low';
                        indicatorColor = '#F3F4F8';
                      }

                      return (
                        <div
                          style={{
                            backgroundColor: 'white',
                            padding: '10px',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '8px',
                              marginBottom: '8px'
                            }}
                          >
                            <p style={{margin: '4px 0'}}>
                              <strong>{data?.kpiTitle}</strong>
                            </p>
                            <div
                              style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: indicatorColor
                              }}
                            ></div>
                          </div>
                          <p style={{margin: '4px 0'}}>
                            <p>{`${indicatorText} Rating : ${avgValue}`}</p>
                          </p>
                        </div>
                      );
                    }

                    return null;
                  }}
                />
                <Legend verticalAlign="top" align="right" height={36} />
              </ScatterChart>
            </ResponsiveContainer>
          </Col>
          <Col span={2} className="quadrant-indicator">
            <ul>
              <li>
                <b>High</b>
              </li>
              <li>
                <b>Moderate</b>
              </li>
              <li>
                <b>Low</b>
              </li>
            </ul>
          </Col>
        </Row>
      </div>

      <div className="matrix-bars-sty">
        <Collapse
          bordered={false}
          expandIcon={({isActive}) => (
            <CaretRightOutlined rotate={isActive ? 90 : 0} />
          )}
          className="collapse-section campBuilders"
        >
          {loading || materialityCampaignsResponseLoading ? (
            <Loader />
          ) : filteredStakeholderGroups?.length > 0 ? (
            filteredStakeholderGroups?.map(
              (item: {_id: string}, index: string | number) => (
                <Panel
                  header={
                    <MaterialityCollapsePanelHeader stakeholderGroup={item} />
                  }
                  key={index}
                  // className="site-collapse-custom-panel"
                >
                  <MaterialityCollapsePanelChild stakeholderGroup={item} />
                </Panel>
              )
            )
          ) : (
            <NoData />
          )}
        </Collapse>
      </div>
    </div>
  );
};

export default MaterialityCampaigns;
