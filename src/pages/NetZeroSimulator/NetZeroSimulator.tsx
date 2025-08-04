/* eslint-disable no-console */
import {Card, Row, Col, Flex, InputNumber, Button, Form} from 'antd';
import React, {useEffect, useState} from 'react';

import {ReactComponent as DownloadReport} from '../../assets/icons/DownloadReport.svg';
import BoxWithTitle from '../../components/BoxWithTitle/BoxWithTitle';
import AreaChartComp from '../../components/Charts/NetZeroCharts/AreaChartComp';
import Loader from '../../components/Loader/Loader';
import ProgressBarWithTitle from '../../components/ProgressComp/ProgressBarWithTitle';
import UserService from '../../helper/services/user.service';
import useCarbonOffsetStore from '../../store/exploreSolutionStore/carbonOffsetStore/carbonOffsetStore';
import useUserStore from '../../store/userStore/userStore';
import {formatIndian, parseIndian} from '../../utils/FormatNumber';

import {netZeroRisk} from './constants/commonConstants';
import {
  buildingsIndustry,
  carbonDioxideRemoval,
  energyEfficiency,
  energySupplyArray,
  SolutionsBuildingsIndustry,
  SolutionsCarbonDioxideRemoval,
  SolutionsEnergySupply,
  SolutionsWaste,
  waste
} from './constants/RiskEmissionsOpexData';
import EmissionsOpexSvg from './EmissionsOpexSvg';

export interface FieldValue {
  name: string;
  value: number;
  allocatedValue: number;
}

const NetZeroSimulator: React.FC = () => {
  const [form] = Form.useForm();
  const {getFieldValue} = form;
  const [loading, setLoading] = useState<boolean>(false);

  const {fetchCOSolutions, isLoading} = useCarbonOffsetStore();
  const cOSolutions = useCarbonOffsetStore.getState().cOSolutions;

  const {user} = useUserStore();

  const {company, token} = useUserStore.getState();
  const [categoryJson, setCategoryJson] = useState<any>();
  const [budget, setBudget] = useState<number>(0);
  const [allFieldValues, setAllFieldValues] = useState<FieldValue[]>([]);
  const [filterCOSolutions, setFilterCOSolutions] = useState<any>();

  const [emissionsArrow, setEmissionsArrow] = useState<any>();
  const [opexArrow, setOpexArrow] = useState<any>();

  const [riskEmissionsOpexValues, setRiskEmissionsOpexValues] = useState<any>(
    {}
  );
  const filteredSolutionsGroupedArray = (dataIdArray: any) => {
    const allocatedValueMap = allFieldValues.reduce((acc: any, field: any) => {
      acc[field.name] = field.allocatedValue;

      return acc;
    }, {});

    const filteredDataIdArray = dataIdArray
      .map((categoryItem: any) => {
        return {
          ...categoryItem,
          dataId: categoryItem?.dataId.filter((data: any) => {
            const allocatedValue = allocatedValueMap[categoryItem?.category];

            return (
              allocatedValue !== undefined &&
              allocatedValue > data.occurrenceInViewSolutions
            );
          })
        };
      })
      .filter((categoryItem: any) => categoryItem.dataId.length > 0);

    const grouped = cOSolutions?.reduce((acc: any, solution: any) => {
      const match = filteredDataIdArray?.find((item: any) => {
        return item?.dataId?.some(
          (d: any) => d.name === solution.carbonOffsetTitle
        );
      });
      if (match) {
        const matchedData = match.dataId.find(
          (d: any) => d.name === solution.carbonOffsetTitle
        );

        const finalSolution = {
          ...solution,
          estimatedEmissionReduction: matchedData.estimatedEmissionReduction,
          estimatedCost: matchedData.estimatedCost,
          socialValue: matchedData.socialValue,
          occurrenceInViewSolutions: matchedData.occurrenceInViewSolutions
        };

        acc[match.category] = acc[match.category] || [];
        acc[match.label] = acc[match.label] || [];
        acc[match.category].push(finalSolution);
      }

      return acc;
    }, {});

    return Object.entries(grouped).map(([category, solutions]) => {
      const categoryItem = filteredDataIdArray.find(
        (item: any) => item.category === category
      );

      return {
        category,
        label: categoryItem ? categoryItem.label : '',
        solutions
      };
    });
  };
  useEffect(() => {
    setFilterCOSolutions(
      filteredSolutionsGroupedArray([
        ...SolutionsEnergySupply,
        ...SolutionsCarbonDioxideRemoval,
        ...SolutionsBuildingsIndustry,
        ...SolutionsWaste
      ])
    );
  }, [allFieldValues, budget]);

  const filterByDataIdArray = (dataId: string[]) => {
    return filterCOSolutions?.filter((item: any) => {
      return dataId?.includes(item?.category);
    });
  };

  useEffect(() => {
    const value = findRiskEmissionsOpex(allFieldValues, [
      ...energySupplyArray,
      ...buildingsIndustry,
      ...carbonDioxideRemoval,
      ...energyEfficiency,
      ...waste
    ]);
    setRiskEmissionsOpexValues(value);

    setEmissionsArrow(
      value?.emissions < 0
        ? {direction: 'down', fillColor: '#92c578'}
        : {direction: 'up', fillColor: '#da1e28'}
    );
    setOpexArrow(
      value?.opex < 0
        ? {direction: 'down', fillColor: '#92c578'}
        : {direction: 'up', fillColor: '#da1e28'}
    );
  }, [allFieldValues]);

  const companyGrowthChartData = [
    {
      name: '2024',
      value: 17
    },
    {
      name: '2026',
      value: 32
    },
    {
      name: '2028',
      value: 55
    },
    {
      name: '2030',
      value: 50
    },
    {
      name: '2032',
      value: 100
    }
  ];
  const emissionsTrajectoryChartData = [
    {
      name: '2024',
      value: 25
    },
    {
      name: '2026',
      value: 15
    },
    {
      name: '2028',
      value: 9
    },
    {
      name: '2030',
      value: 5
    },
    {
      name: '2032',
      value: 2.5
    }
  ];

  useEffect(() => {
    const fetchCategory = async (): Promise<void> => {
      try {
        const response = await UserService.getCompanyCategory(token);
        setCategoryJson(response?.data);
      } catch (error) {
        console.error('Error fetching category:', error);
      }
    };

    fetchCategory().catch((error) => {
      console.error('Error:', error);
    });
  }, []);

  const fetchSolutions = async (
    companyId: string,
    userId: string,
    category?: string,
    solutionId?: string,
    search?: string
  ) => {
    setLoading(true);
    try {
      await fetchCOSolutions(companyId, userId, category, solutionId, search);
    } catch (error: any) {
      console.error('error', error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (user?.company) {
      void fetchSolutions(user?.company, user?._id, '', '', '');
    }
  }, []);

  const handleFieldValueChange = (name: string, value: number) => {
    const budget = getFieldValue('budget') ?? 0;
    const allocatedValue = (value / 100) * budget;

    setAllFieldValues((prevValues) => {
      const existingIndex = prevValues.findIndex((item) => item.name === name);

      if (existingIndex !== -1) {
        const updatedValues = [...prevValues];
        updatedValues[existingIndex] = {name, value, allocatedValue};

        return updatedValues;
      } else {
        return [...prevValues, {name, value, allocatedValue}];
      }
    });
  };

  const calculateRisk = (risk: any) => {
    if (!risk || !Array.isArray(risk) || risk.length === 0) {
      return netZeroRisk.High;
    }
    const riskCounts = risk?.reduce(
      (acc: any, item: any) => {
        acc[item] = (acc[item] || 0) + 1;

        return acc;
      },
      {High: 0, Medium: 0, Low: 0}
    );
    const highRisk = riskCounts[netZeroRisk.High];
    const mediumRisk = riskCounts[netZeroRisk.Medium];
    const lowRisk = riskCounts[netZeroRisk.Low];

    const uniqueRisks = new Set(risk?.map((item: any) => item?.risk));
    if (uniqueRisks?.size === risk?.length) {
      if (risk?.some((item: any) => item?.risk === netZeroRisk.High))
        return netZeroRisk.High;
      if (risk?.some((item: any) => item?.risk === netZeroRisk.Medium))
        return netZeroRisk.Medium;

      return netZeroRisk.Low;
    }

    if (highRisk === mediumRisk && mediumRisk === lowRisk) {
      return netZeroRisk.High;
    }

    const counts = [
      {risk: netZeroRisk.High, count: highRisk},
      {risk: netZeroRisk.Medium, count: mediumRisk},
      {risk: netZeroRisk.Low, count: lowRisk}
    ];
    const maxCount = Math.max(highRisk, mediumRisk, lowRisk);
    const maxRisks = counts?.filter((item) => item?.count === maxCount);

    if (maxRisks.length === 2) {
      const riskNames = maxRisks?.map((item) => item?.risk);
      if (
        riskNames?.includes(netZeroRisk.High) &&
        riskNames?.includes(netZeroRisk.Low)
      )
        return netZeroRisk.High;
      if (
        riskNames?.includes(netZeroRisk.Medium) &&
        riskNames?.includes(netZeroRisk.Low)
      )
        return netZeroRisk.Medium;
      if (
        riskNames?.includes(netZeroRisk.High) &&
        riskNames?.includes(netZeroRisk.Medium)
      )
        return netZeroRisk.High;
    }

    if (highRisk >= mediumRisk && highRisk >= lowRisk) return netZeroRisk.High;
    if (mediumRisk >= highRisk && mediumRisk >= lowRisk)
      return netZeroRisk.Medium;

    return netZeroRisk.Low;
  };

  const findRiskEmissionsOpex = (allFieldValues: any, array: any) => {
    const fieldValue = allFieldValues?.map((items: any) => items?.name);

    const filtered = array
      ?.filter((item: any) => fieldValue?.includes(item?.name))
      ?.map((item: any) => item?.data);

    const risk = allFieldValues?.map((field: any) => {
      const fieldIndex = fieldValue?.indexOf(field?.name);
      const data = filtered[fieldIndex];

      const dataRisk = data.reduce((prev: any, curr: any) =>
        Math.abs(curr?.percentage - field?.value) <
        Math.abs(prev?.percentage - field?.value)
          ? curr
          : prev
      );

      return dataRisk?.risk;
    });
    const emissions = allFieldValues
      ?.map((field: any) => {
        const fieldIndex = fieldValue.indexOf(field.name);
        const data = filtered[fieldIndex];

        const dataEmissions = data.reduce((prev: any, curr: any) =>
          Math.abs(curr.percentage - field?.value) <
          Math.abs(prev.percentage - field?.value)
            ? curr
            : prev
        );

        return dataEmissions.emissionValue;
      })
      .reduce((sum: any, item: any) => sum + item, 0)
      ?.toFixed(2);

    const opex = allFieldValues
      ?.map((field: any) => {
        const fieldIndex = fieldValue.indexOf(field.name);
        const data = filtered[fieldIndex];

        const dataOpex = data.reduce((prev: any, curr: any) =>
          Math.abs(curr.percentage - field.value) <
          Math.abs(prev.percentage - field.value)
            ? curr
            : prev
        );

        return dataOpex.opexValue;
      })
      .reduce((sum: any, item: any) => sum + item, 0)
      ?.toFixed(2);

    return {risk: calculateRisk(risk), emissions, opex};
  };

  useEffect(() => {
    if (budget !== null) {
      setAllFieldValues((prevValues) =>
        prevValues.map((item) => ({
          ...item,
          allocatedValue: (item.value / 100) * budget
        }))
      );
    }
  }, [budget]);

  return isLoading || loading ? (
    <Loader isHome={true} />
  ) : (
    <Card
      title={
        <div style={{font: 'normal 500 20px Montserrat'}}>
          {
            categoryJson?.find((item: any) => item?.value === company?.category)
              ?.label
          }
        </div>
      }
      extra={
        <Button onClick={() => {}} className="btn-primary">
          <DownloadReport />
          Download Report
        </Button>
      }
    >
      <Row gutter={[20, 20]}>
        <Col span={12} style={{height: '330px'}}>
          <BoxWithTitle
            title="Company Growth"
            content={
              <AreaChartComp
                chartData={companyGrowthChartData}
                strokeColor={'#17A086'}
                fillColor={'#20E2BD1A'}
                domainY={[0, 100]}
                unit="Cr"
              />
            }
          />
        </Col>
        <Col span={12} style={{height: '330px'}}>
          <BoxWithTitle
            title="Your Emissions Trajectory"
            content={
              <AreaChartComp
                chartData={emissionsTrajectoryChartData}
                strokeColor={'#FF832B'}
                fillColor={'#FF832B1A'}
                labelY={{
                  value: 'GtCO2e',
                  angle: -90,
                  position: 'insideLeft',
                  font: 14,
                  fontWeight: '600',
                  fill: '#5B5D6B',
                  fontFamily: 'Montserrat',
                  offset: 15
                }}
                domainY={[0, 25]}
                tickCount={6}
              />
            }
          />
        </Col>

        <div style={{width: '100%'}}>
          <Form form={form}>
            <Row gutter={[20, 20]} style={{padding: '0px 10px'}}>
              <Col span={7}>
                <Flex
                  style={{
                    border: '1px solid #D2D4DA',
                    borderRadius: '10px',
                    height: '114px',
                    padding: '20px'
                  }}
                  vertical
                >
                  <div
                    style={{
                      font: 'normal 700 14px Montserrat',
                      paddingBottom: '8px'
                    }}
                  >
                    Budget
                  </div>
                  <Form.Item name={'budget'}>
                    <InputNumber
                      style={{
                        width: '100%',
                        height: '50px',
                        fontSize: '18px',
                        fontWeight: '500',
                        alignItems: 'center'
                      }}
                      prefix={'₹'}
                      formatter={(value) => formatIndian(value)}
                      parser={parseIndian}
                      controls={false}
                      onChange={(value: any) => {
                        setBudget(value ?? 0);
                      }}
                    />
                  </Form.Item>
                </Flex>
              </Col>
              <Col span={17}>
                <Flex
                  style={{
                    border: '1px solid #D2D4DA',
                    borderRadius: '10px',
                    height: '114px',
                    padding: '20px',
                    width: '100%'
                  }}
                  vertical
                >
                  <div
                    style={{
                      font: 'normal 700 14px Montserrat',
                      paddingBottom: '8px'
                    }}
                  >
                    Impact
                  </div>
                  <Flex
                    vertical={false}
                    style={{width: '100%'}}
                    gap={10}
                    justify="space-between"
                  >
                    <Flex className="impactSection" vertical={false}>
                      <div className="impactTitle">Risk:</div>
                      <div
                        className={`riskCircle ${
                          riskEmissionsOpexValues?.risk === netZeroRisk?.High
                            ? 'highCircle'
                            : riskEmissionsOpexValues?.risk ===
                                netZeroRisk?.Medium
                              ? 'mediumCircle'
                              : 'lowCircle'
                        }`}
                      ></div>
                      <div className="impactOutput">
                        {riskEmissionsOpexValues?.risk}
                      </div>
                    </Flex>
                    <Flex className="impactSection" vertical={false}>
                      <div className="impactTitle">Emissions:</div>
                      <div className="impactOutput">
                        {allFieldValues?.length === 0
                          ? '– GtCO2e'
                          : `${formatIndian(
                              Math.abs(riskEmissionsOpexValues.emissions)
                            )} GtCO2e`}
                      </div>
                      {allFieldValues?.length !== 0 && (
                        <EmissionsOpexSvg colorDirection={emissionsArrow} />
                      )}
                    </Flex>
                    <Flex className="impactSection" vertical={false}>
                      <div className="impactTitle">Opex:</div>
                      <div className="impactOutput">
                        {allFieldValues?.length === 0
                          ? '₹ -'
                          : `₹ ${formatIndian(
                              Math.abs(riskEmissionsOpexValues.opex)
                            )}`}
                      </div>
                      {allFieldValues?.length !== 0 && (
                        <EmissionsOpexSvg colorDirection={opexArrow} />
                      )}
                    </Flex>
                  </Flex>
                </Flex>
              </Col>
              <Col span={12} style={{height: 'auto'}}>
                <BoxWithTitle
                  title="Energy Supply"
                  viewSolutions={true}
                  cOSolutions={filterByDataIdArray([
                    'renewables',
                    'naturalGas',
                    'bioenergy'
                  ])}
                  content={
                    <ProgressBarWithTitle
                      data={energySupplyArray}
                      onSliderChange={handleFieldValueChange}
                      allFieldValues={allFieldValues}
                    />
                  }
                />
              </Col>
              <Col span={12}>
                <Row gutter={[20, 20]}>
                  <Col span={24} style={{height: 'auto'}}>
                    <BoxWithTitle
                      title="Transport"
                      viewSolutions={true}
                      cOSolutions={[]}
                      dataId={[
                        'Solar energy panels with advanced technologies',
                        'Solar energy harvesting using Photosynthesis',
                        'Hydrogen as clean fuel, renewable energy based hydrogen generation'
                      ]}
                      content={
                        <ProgressBarWithTitle
                          data={energyEfficiency}
                          onSliderChange={handleFieldValueChange}
                          allFieldValues={allFieldValues}
                        />
                      }
                    />
                  </Col>
                  <Col span={24} style={{height: 'auto'}}>
                    <BoxWithTitle
                      title="Buildings and Industry"
                      viewSolutions={true}
                      cOSolutions={filterByDataIdArray([
                        'energyEfficiency',
                        'electrification'
                      ])}
                      content={
                        <ProgressBarWithTitle
                          data={buildingsIndustry}
                          onSliderChange={handleFieldValueChange}
                          allFieldValues={allFieldValues}
                        />
                      }
                    />
                  </Col>
                </Row>
              </Col>
              <Col span={12} style={{height: 'auto'}}>
                <BoxWithTitle
                  title="Carbon Dioxide Removal"
                  viewSolutions={true}
                  cOSolutions={filterByDataIdArray([
                    'natureBased',
                    'technological'
                  ])}
                  dataId={[]}
                  content={
                    <ProgressBarWithTitle
                      data={carbonDioxideRemoval}
                      onSliderChange={handleFieldValueChange}
                      allFieldValues={allFieldValues}
                    />
                  }
                />
              </Col>
              <Col span={12} style={{height: 'auto'}}>
                <BoxWithTitle
                  title="Waste"
                  viewSolutions={true}
                  cOSolutions={filterByDataIdArray([
                    'WasteManagement',
                    'leakage'
                  ])}
                  content={
                    <ProgressBarWithTitle
                      data={waste}
                      onSliderChange={handleFieldValueChange}
                      allFieldValues={allFieldValues}
                    />
                  }
                />
              </Col>
            </Row>
          </Form>
        </div>
      </Row>
    </Card>
  );
};

export default NetZeroSimulator;
