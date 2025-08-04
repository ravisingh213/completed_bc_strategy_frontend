import {Card, Select, Form, Button, message, Col, Row} from 'antd';
import dayjs from 'dayjs';
import React, {useEffect, useState} from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

import {ReactComponent as Down} from '../../assets/icons/Down.svg';
import NetZeroTargetDrawer from '../../components/Drower/netZeroTargetDrawer/NetZeroTargetDrawer';
import Loader from '../../components/Loader/Loader';
import NoData from '../../components/NoData/NoData';
import {ESGScopeEnum} from '../../enums/Enums';
import useNetZeroTargetStore from '../../store/netZeroTargetStore/netZeroTargetStore';
import useUserStore from '../../store/userStore/userStore';

import EmissionReduceTimeLine from './EmissionReduceTimeLine';

const TargetSetting: React.FC = () => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState<boolean>(false);
  const [yearRange, setYearRange] = useState<number[]>([]);
  const [formData, setFormData] = useState<any>({});
  const [current, setCurrent] = useState(0);
  const [errorMessage, setErrorMessage] = useState<boolean | string>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingNetZeroTarget, setLoadingNetZeroTarget] =
    useState<boolean>(true);
  const [selectedReductionTarget, setSelectedReductionTarget] =
    useState<string>('');
  const [selectedScope, setSelectedScope] = useState<string>('all');
  const [yMax, setYMax] = useState(0);

  const {
    fetchNetZeroTarget,
    hasNetZeroTarget,
    addNetZeroTarget,
    updateNetZeroTarget,
    netZeroTarget,
    NetZeroTargetEmissionByPeriod,
    hasNetZeroTargetEmissionByPeriod,
    fetchNetZeroTargetEmissionByPeriodData,
    fetchEmissionReductionTimeLineData,
    netZeroTargetEmissionReductionTimeline,
    hasNetZeroTargetEmissionReductionTimeline
  } = useNetZeroTargetStore();

  const {user} = useUserStore();

  const currentYear = dayjs().year();

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    form.resetFields();
    setYearRange([]);
    setFormData({});
    setErrorMessage(false);
    setSelectedReductionTarget('');
    setLoading(false);
    setOpen(false);
    setTimeout(() => {
      setCurrent(0);
    }, 1000);
  };

  const handleChange = (value: string) => {
    setSelectedScope(value);
  };

  const handleFormSubmit = async () => {
    setLoading(true);
    if (!(await form.validateFields())) {
      void message.error('Form is invalid fill all the required fields!');

      return;
    }

    const rawData = {...formData};

    delete rawData?.inputScopeEmissionData?.selectedYears;

    const formDataSave = {
      ...rawData,
      companyId: user?.company,
      userId: user?._id
    };

    try {
      setLoadingNetZeroTarget(true);
      if (netZeroTarget?._id) {
        await updateNetZeroTarget(netZeroTarget?._id, formDataSave);
        void message.success('Net Zero Target update successfully!');
      } else {
        await addNetZeroTarget(formDataSave);
        void message.success('Net Zero Target saved successfully!');
      }
      onClose();
      await fetchEmissionReductionTimeLineData(user?.company);
      await fetchNetZeroTargetEmissionByPeriodData(user?.company);
    } catch (error: any) {
      void message.error('Net Zero Target save failed!');
    } finally {
      setLoadingNetZeroTarget(false);
      setLoading(false);
    }
  };

  const fetchNetZeroTargetData = async () => {
    setLoadingNetZeroTarget(true);
    try {
      if (user?._id) {
        if (!hasNetZeroTarget && !netZeroTarget?._id) {
          await fetchNetZeroTarget(user?.company);
        }
        if (
          !hasNetZeroTargetEmissionReductionTimeline ||
          !netZeroTargetEmissionReductionTimeline?._id
        ) {
          await fetchEmissionReductionTimeLineData(user?.company);
        }
        if (
          !hasNetZeroTargetEmissionByPeriod ||
          !NetZeroTargetEmissionByPeriod
        ) {
          await fetchNetZeroTargetEmissionByPeriodData(user?.company);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingNetZeroTarget(false);
    }
  };

  useEffect(() => {
    void fetchNetZeroTargetData();
  }, []);

  useEffect(() => {
    if (netZeroTarget?._id) {
      const years = [];
      for (
        let year = Number(netZeroTarget?.baseYear);
        year <= currentYear;
        year++
      ) {
        years.push(year);
      }
      setYearRange(years);
      const updatedComeData = {...netZeroTarget};
      updatedComeData.baseYear = dayjs(updatedComeData.baseYear);
      setSelectedReductionTarget(updatedComeData?.selectReductionTarget ?? '');
      form.setFieldsValue(updatedComeData);
      form.setFieldsValue({
        inputScopeEmissionData: {
          selectedYears: yearRange[0]?.toString()
        }
      });
    }
  }, [netZeroTarget, open]);

  const convertTimelineData = (
    netZeroTargetEmissionReductionTimeline: any
  ): any => {
    if (
      !netZeroTargetEmissionReductionTimeline?.targetEmission ||
      !netZeroTargetEmissionReductionTimeline.totalEmission
    ) {
      return null;
    }

    const currentYear = new Date().getFullYear();
    const emissions =
      netZeroTargetEmissionReductionTimeline?.inputScopeEmissionData[
        currentYear
      ] || {};

    const timelineData = {
      totalEmission: netZeroTargetEmissionReductionTimeline.totalEmission,
      targetEmission: netZeroTargetEmissionReductionTimeline.targetEmission,
      baseYear: netZeroTargetEmissionReductionTimeline.baseYear,
      targetYear: netZeroTargetEmissionReductionTimeline.selectTargetYear,
      currentYearEmission:
        parseInt(emissions?.scope1) +
        parseInt(emissions?.scope2) +
        parseInt(emissions?.scope3)
    };

    return timelineData;
  };

  const timelineData = convertTimelineData(
    netZeroTargetEmissionReductionTimeline
  );

  const scopeOptions = Object.values(ESGScopeEnum);

  return (
    <Card
      title="My Net Zero Target"
      extra={
        netZeroTargetEmissionReductionTimeline && (
          <div>
            <Button
              onClick={showDrawer}
              className="btn-primary"
              loading={loadingNetZeroTarget}
              disabled={loadingNetZeroTarget}
            >
              {netZeroTargetEmissionReductionTimeline?._id ? 'Edit' : 'Add'}
            </Button>
          </div>
        )
      }
    >
      {loadingNetZeroTarget ? (
        <Loader />
      ) : netZeroTargetEmissionReductionTimeline ? (
        netZeroTargetEmissionReductionTimeline?.baseYear ? (
          <EmissionReduceTimeLine data={timelineData} />
        ) : (
          <NoData />
        )
      ) : (
        <NoData />
      )}

      {NetZeroTargetEmissionByPeriod && (
        <Card
          style={{marginTop: 20}}
          title="Emission By Period"
          extra={
            <div className="selectScope">
              <Select
                defaultValue="All"
                style={{width: 200, minHeight: '40px'}}
                onChange={handleChange}
                options={scopeOptions.map((option) => ({
                  value: option.value,
                  label: option.label
                }))}
              />
            </div>
          }
        >
          <Row>
            {netZeroTarget?.selectReductionTarget === 'sbti' ? (
              <>
                <Col span={12}>
                  <Down style={{fontSize: 20}} />
                  <span
                    style={{
                      marginLeft: 10,
                      color: '#71717A',
                      fontWeight: 700,
                      fontSize: 12,
                      fontSmooth: 'always'
                    }}
                  >
                    Reduce by{' '}
                    <span style={{color: 'green'}}>
                      {netZeroTarget?.selectScenario ===
                      'Absolute Scenario- Well below 2°C'
                        ? '2.5 % '
                        : '4.2 % '}
                    </span>
                    per year to achieve target emission
                  </span>
                </Col>
              </>
            ) : (
              <Col span={24} style={{textAlign: 'right'}}>
                <b style={{marginRight: '30px'}}>
                  {netZeroTarget?.selectReductionTarget}
                </b>
              </Col>
            )}
            <Col span={12} style={{textAlign: 'right'}}>
              <div
                style={{
                  textAlign: 'right',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: '10px',
                  justifyContent: 'flex-end',
                  gap: '10px',
                  marginRight: '30px',
                  fontWeight: 500,
                  fontSize: 12,
                  fontSmooth: 'always'
                }}
              >
                {(selectedScope === 'scope1' || selectedScope === 'all') && (
                  <div style={{display: 'flex', alignItems: 'center'}}>
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        backgroundColor: '#B1C4CF',
                        borderRadius: '50%'
                      }}
                    ></div>
                    <span
                      style={{
                        fontSize: '10px',
                        color: '#557F97',
                        marginLeft: '5px'
                      }}
                    >
                      Scope 1
                    </span>
                  </div>
                )}

                {(selectedScope === 'scope2' || selectedScope === 'all') && (
                  <div style={{display: 'flex', alignItems: 'center'}}>
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        backgroundColor: '#557F97',
                        borderRadius: '50%'
                      }}
                    ></div>
                    <span
                      style={{
                        fontSize: '10px',
                        color: '#557F97',
                        marginLeft: '5px'
                      }}
                    >
                      Scope 2
                    </span>
                  </div>
                )}

                {(selectedScope === 'scope3' || selectedScope === 'all') && (
                  <div style={{display: 'flex', alignItems: 'center'}}>
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        backgroundColor: '#024064',
                        borderRadius: '50%'
                      }}
                    ></div>
                    <span
                      style={{
                        fontSize: '10px',
                        color: '#557F97',
                        marginLeft: '5px'
                      }}
                    >
                      Scope 3
                    </span>
                  </div>
                )}

                <div style={{display: 'flex', alignItems: 'center'}}>
                  <div
                    style={{
                      width: '10px',
                      height: '10px',
                      backgroundColor: '#20E2BD',
                      borderRadius: '50%'
                    }}
                  ></div>
                  <span
                    style={{
                      fontSize: '10px',
                      color: '#557F97',
                      marginLeft: '5px'
                    }}
                  >
                    Expected Reduction
                  </span>
                </div>

                <div style={{display: 'flex', alignItems: 'center'}}>
                  <div
                    style={{
                      width: '10px',
                      height: '10px',
                      backgroundColor: '#9fd983',
                      borderRadius: '50%'
                    }}
                  ></div>
                  <span
                    style={{
                      fontSize: '10px',
                      color: '#557F97',
                      marginLeft: '5px'
                    }}
                  >
                    Actual Reduction
                  </span>
                </div>
              </div>

              <b
                style={{
                  marginRight: '30px',
                  color: '#71717A',
                  fontWeight: 700,
                  fontSize: 12,
                  fontSmooth: 'always'
                }}
              >
                {netZeroTarget?.selectScenario?.replace(/(\d+)C$/, '$1°C')}
              </b>
            </Col>
          </Row>

          <ResponsiveContainer width={'100%'} height={400}>
            <LineChart
              data={NetZeroTargetEmissionByPeriod}
              margin={{top: 40, right: 20, bottom: 40, left: 40}}
            >
              <XAxis
                dataKey="year"
                padding={{left: 30, right: 30}}
                label={{
                  value: 'Year',
                  position: 'insideBottom',
                  offset: -10,
                  style: {
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }
                }}
              />
              <YAxis
                tickFormatter={(value) => {
                  setYMax((prevMax) => Math.max(prevMax, value));

                  return value;
                }}
                label={{
                  value: 'tCO2e',
                  angle: -90,
                  position: 'insideLeft',
                  offset: -5,
                  dy: 23,
                  style: {
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }
                }}
              />
              <Tooltip
                labelFormatter={(label) => `Year : ${label}`}
                formatter={(value: number) => `${value.toFixed(2)}  tCO2e`}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{opacity: 0, pointerEvents: 'none'}}
              />
              {(selectedScope === 'scope1' || selectedScope === 'all') && (
                <Line
                  type="monotone"
                  dataKey="scope1"
                  name="Scope 1"
                  stroke="#B1C4CF"
                  activeDot={{r: 8}}
                />
              )}
              {(selectedScope === 'scope2' || selectedScope === 'all') && (
                <Line
                  type="monotone"
                  dataKey="scope2"
                  name="Scope 2"
                  stroke="#557F97"
                  activeDot={{r: 8}}
                />
              )}
              {(selectedScope === 'scope3' || selectedScope === 'all') && (
                <Line
                  type="monotone"
                  dataKey="scope3"
                  name="Scope 3"
                  stroke="#024064"
                  activeDot={{r: 8}}
                />
              )}
              <Line
                type="monotone"
                dataKey="expectedEmissions"
                name="Expected Reduction"
                stroke="#20E2BD"
              />
              <Line
                type="monotone"
                dataKey="actualEmissions"
                name="Actual Reduction"
                stroke="#9fd983"
              />
              <ReferenceLine x={currentYear.toString()} stroke="#AABCC7" />
              <ReferenceLine
                y={yMax / 2}
                stroke="#ADAFB7"
                strokeDasharray="3 3"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      <NetZeroTargetDrawer
        onClose={onClose}
        open={open}
        form={form}
        yearRange={yearRange}
        setYearRange={setYearRange}
        onSubmit={() => {
          void handleFormSubmit();
        }}
        formData={formData}
        setFormData={setFormData}
        setSelectedReductionTarget={setSelectedReductionTarget}
        selectedReductionTarget={selectedReductionTarget}
        current={current}
        setCurrent={setCurrent}
        loading={loading}
        setLoading={setLoading}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
      />
    </Card>
  );
};

export default TargetSetting;
