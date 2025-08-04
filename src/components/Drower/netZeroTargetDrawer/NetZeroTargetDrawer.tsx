import {CheckOutlined, InfoCircleOutlined} from '@ant-design/icons';
import {
  Drawer,
  Steps,
  Button,
  Radio,
  Card,
  Form,
  DatePicker,
  Select,
  Row,
  Col,
  Slider,
  Input,
  Flex,
  Tag,
  InputNumber,
  Tooltip
} from 'antd';
import type {RadioChangeEvent} from 'antd';
import dayjs from 'dayjs';
import React, {useState} from 'react';

import ArrowLeft from '../../../assets/icons/ArrowLeft.svg';
import ArrowRight from '../../../assets/icons/ArrowRight.svg';
import Close from '../../../assets/icons/Close.svg';
import {ValidationRules} from '../../../constants/Constant';
import {ReductionTargetEnum, ScenarioEnum} from '../../../enums/Enums';
import useNetZeroTargetStore from '../../../store/netZeroTargetStore/netZeroTargetStore';

import {NetZeroTargetDrawerProps} from './interfaces/Interfaces';

type ScopeKey = 'scope1' | 'scope2' | 'scope3';

const NetZeroTargetDrawer: React.FC<NetZeroTargetDrawerProps> = ({
  onClose,
  open,
  form,
  yearRange,
  setYearRange,
  onSubmit,
  formData,
  setFormData,
  selectedReductionTarget,
  setSelectedReductionTarget,
  current,
  setCurrent,
  loading,
  errorMessage,
  setErrorMessage
}) => {
  const selectedYear = Form.useWatch(
    ['inputScopeEmissionData', 'selectedYears'],
    form
  );
  const [isFormChanged, setIsFormChanged] = useState(false);

  const [scopeValues, setScopeValues] = useState<Record<ScopeKey, number>>({
    scope1: 0,
    scope2: 0,
    scope3: 0
  });

  const {netZeroTarget} = useNetZeroTargetStore();
  const currentYear = dayjs().year();

  const generateInitialValues = (baseYear: number) => {
    const years = [];
    const initialData: any = {
      baseYear: dayjs(baseYear.toString()),
      inputScopeEmissionData: {}
    };

    for (let year = baseYear; year <= currentYear; year++) {
      years.push(year);
      initialData.inputScopeEmissionData[year] = {
        scope1: '',
        scope2: '',
        scope3: ''
      };
    }
    setYearRange(years);
    form.setFieldsValue(initialData);
  };

  const handleBaseYearChange = (date: any) => {
    setYearRange([]);
    form.resetFields();
    if (date) {
      const selectedYear = date.year();
      generateInitialValues(selectedYear);
    }
  };

  const SetBaseYear = (
    <div className="setBaseyear">
      <h4 style={{marginTop: 0}}>
        Choose Base Year{' '}
        <Tooltip
          placement="topLeft"
          title="Set a reference/base year when your company began tracking emissions"
        >
          *
        </Tooltip>
      </h4>
      <Form.Item
        name={'baseYear'}
        rules={[ValidationRules?.requiredSelect('Base Year')]}
      >
        <DatePicker
          picker="year"
          placeholder="Select Year"
          disabledDate={(current) => {
            return (
              current &&
              (current.year() < 2015 || current.year() > dayjs().year())
            );
          }}
          style={{width: '100%'}}
          onChange={handleBaseYearChange}
          disabled={!!netZeroTarget?._id}
        />
      </Form.Item>

      {yearRange?.length > 0 && (
        <Card style={{marginTop: 20}} className="pastyear-scope">
          <h4>
            Input Scope Emissions Data{' '}
            <Tooltip
              placement="top"
              title="Input Scope Emissions Data from the Base Year to Current Year"
            >
              <InfoCircleOutlined />
            </Tooltip>
          </h4>
          <div className="qest-options">
            <Form.Item
              name={['inputScopeEmissionData', 'selectedYears']}
              rules={[ValidationRules?.requiredSelect('Years')]}
            >
              <Radio.Group style={{width: '100%'}}>
                <Row gutter={10}>
                  {yearRange?.map((year) => (
                    <Col key={year} span={currentYear === year ? 12 : 6}>
                      <Radio value={year.toString()}>
                        {currentYear === year ? 'Current Financial Year' : year}
                      </Radio>
                    </Col>
                  ))}
                </Row>
              </Radio.Group>
            </Form.Item>
            <p>These years map to your financial years emissions data</p>
            {errorMessage && (
              <div style={{marginBottom: '5px', color: 'red'}}>
                {errorMessage}
              </div>
            )}
          </div>

          {selectedYear && (
            <div className="scope-inputs">
              <Form.Item
                name={['inputScopeEmissionData', selectedYear, 'scope1']}
                label="Scope 1"
                rules={[ValidationRules?.required('Scope 1 emissions')]}
              >
                <Input
                  placeholder="1000 tCO2e"
                  addonAfter="tCO2e"
                  type="number"
                  disabled={
                    selectedYear !== currentYear.toString() &&
                    !!netZeroTarget?._id
                  }
                />
              </Form.Item>
              <Form.Item
                name={['inputScopeEmissionData', selectedYear, 'scope2']}
                label="Scope 2"
                rules={[ValidationRules?.required('Scope 2 emissions')]}
              >
                <Input
                  placeholder="1000 tCO2e"
                  addonAfter="tCO2e"
                  type="number"
                  disabled={
                    selectedYear !== currentYear.toString() &&
                    !!netZeroTarget?._id
                  }
                />
              </Form.Item>
              <Form.Item
                name={['inputScopeEmissionData', selectedYear, 'scope3']}
                label="Scope 3"
                rules={[ValidationRules?.required('Scope 3 Emissions')]}
              >
                <Input
                  placeholder="1000 tCO2e"
                  addonAfter="tCO2e"
                  type="number"
                  disabled={
                    selectedYear !== currentYear.toString() &&
                    !!netZeroTarget?._id
                  }
                />
              </Form.Item>
            </div>
          )}
        </Card>
      )}
    </div>
  );

  const handleSelectReduction = (e: RadioChangeEvent) => {
    setSelectedReductionTarget(e.target.value);
    form.resetFields([
      'selectScenario',
      'selectTargetYear',
      'reductionPercentange'
    ]);
  };

  const getTargetYearOptions = (baseYear: number) => {
    const options = [];
    const startYear = baseYear + 5;
    const endYear = baseYear + 10;

    for (let year = startYear; year <= endYear; year++) {
      options.push({
        value: year.toString(),
        label: year.toString()
      });
    }

    return options;
  };

  const SetTargetYear = (
    <div className="SetTarget__Year" style={{padding: '0 20px'}}>
      <h4 style={{marginBottom: '10px'}}>Set Reduction Target</h4>
      <style>{`
        .ant-radio-wrapper.ant-radio-wrapper-disabled
          .ant-radio-disabled
          + span {
          color: rgba(0, 0, 0, 0.85) !important;
        }
      `}</style>
      <Form.Item
        name="selectReductionTarget"
        rules={[ValidationRules?.requiredSelect('Reduction Target')]}
      >
        <Radio.Group className="option-group" onChange={handleSelectReduction}>
          <Radio
            value={ReductionTargetEnum.SBTI}
            disabled={!!netZeroTarget?._id}
          >
            {/* {ReductionTargetLabels[ReductionTargetEnum.SBTI]} */}
            Set Target as per SBTi Scenario
          </Radio>
          <Radio
            value={ReductionTargetEnum.SET_OWN_SCOPE}
            disabled={!!netZeroTarget?._id}
          >
            {/* {ReductionTargetLabels[ReductionTargetEnum.SET_OWN_SCOPE]} */}
            Set Own Targets
          </Radio>
        </Radio.Group>
      </Form.Item>

      {selectedReductionTarget === 'sbti' && (
        <div>
          <h4>Select Scenario</h4>
          <Form.Item
            name="selectScenario"
            rules={[ValidationRules?.requiredSelect('Scenario')]}
          >
            <Select
              placeholder="Select Scenario"
              disabled={!!netZeroTarget?._id}
              options={[
                {
                  value: ScenarioEnum.ABSOLUTE_1_5C,
                  label: ScenarioEnum.ABSOLUTE_1_5C
                },
                {
                  value: ScenarioEnum.ABSOLUTE_WELL_BELOW_2C,
                  label: ScenarioEnum.ABSOLUTE_WELL_BELOW_2C
                }
              ]}
            />
          </Form.Item>
        </div>
      )}

      <h4>Choose Target Year</h4>
      <Form.Item
        name="selectTargetYear"
        rules={[ValidationRules?.requiredSelect('Target Year')]}
      >
        <Select
          placeholder="Select Target Year"
          disabled={!!netZeroTarget?._id}
          options={getTargetYearOptions(form.getFieldValue('baseYear')?.year())}
        />
      </Form.Item>

      {selectedReductionTarget === 'set own scope' && (
        <div>
          {[1, 2, 3]?.map((data) => {
            const scopeKey = `scope${data}` as ScopeKey;

            return (
              <div
                style={{color: '#5B5D6B'}}
                className="setScopetar"
                key={data}
              >
                <p>Set Scope {data} Percentage</p>
                <Row>
                  <Col span={18}>
                    <Form.Item
                      name={['reductionPercentange', `scope${data}`]}
                      rules={[
                        {
                          required: true,
                          message: `Please set Scope ${data} reduction percentage`
                        }
                      ]}
                      noStyle
                    >
                      <Slider
                        min={0}
                        max={100}
                        disabled={!!netZeroTarget?._id}
                        value={scopeValues[scopeKey]}
                        onChange={(value) => {
                          setScopeValues((prev) => ({
                            ...prev,
                            [scopeKey]: value
                          }));
                          form.setFieldsValue({
                            reductionPercentange: {
                              ...form.getFieldValue('reductionPercentange'),
                              [scopeKey]: value?.toString()
                            }
                          });
                        }}
                      />
                    </Form.Item>
                    <div style={{color: '#5B5D6B', marginLeft: '3px'}}>
                      scope {data} to reduce by{' '}
                      {form.getFieldValue([
                        'reductionPercentange',
                        `scope${data}`
                      ])}
                      % by the set target year{' '}
                    </div>
                  </Col>
                  <Col span={6} style={{textAlign: 'end'}}>
                    <Form.Item
                      name={['reductionPercentange', `scope${data}`]}
                      noStyle
                    >
                      <InputNumber
                        disabled={!!netZeroTarget?._id}
                        min={0}
                        max={100}
                        value={scopeValues[scopeKey]}
                        formatter={(value) => `${value}${value ? ' %' : ''}`}
                        parser={(value) =>
                          value?.replace('%', '') as unknown as number
                        }
                        onChange={(value) => {
                          // Format to 2 decimal places if value exists
                          const formattedValue =
                            value !== null && value !== undefined
                              ? Number(parseFloat(value.toString()).toFixed(2))
                              : value;

                          setScopeValues((prev) => ({
                            ...prev,
                            [scopeKey]: formattedValue
                          }));

                          form.setFieldsValue({
                            reductionPercentange: {
                              ...form.getFieldValue('reductionPercentange'),
                              [scopeKey]: formattedValue?.toString()
                            }
                          });
                        }}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const PreDetails = (
    <div>
      <div className="steps__head">
        <h2>Preview Details</h2>
      </div>
      <Card>
        <p className="mt-0">
          <strong> Base Year : </strong> {formData?.baseYear}
        </p>
        <strong>Past Years :</strong>
        {yearRange?.map((year, index) => {
          return (
            <div key={index}>
              <p>{year}</p>
              <Flex gap="4px 0" className="previewTags">
                <Tag color="#d3eec6">
                  Scope 1 :{' '}
                  {formData?.inputScopeEmissionData?.[year]
                    ? formData.inputScopeEmissionData[year].scope1
                    : 'N'}{' '}
                  tCO2e
                </Tag>
                <Tag color="#d3eec6">
                  Scope 2 :{' '}
                  {formData?.inputScopeEmissionData?.[year]
                    ? formData.inputScopeEmissionData[year].scope2
                    : 'N'}{' '}
                  tCO2e
                </Tag>
                <Tag color="#d3eec6">
                  Scope 3 :{' '}
                  {formData?.inputScopeEmissionData?.[year]
                    ? formData.inputScopeEmissionData[year].scope3
                    : 'N'}{' '}
                  tCO2e
                </Tag>
              </Flex>
            </div>
          );
        })}

        {formData?.selectReductionTarget === 'sbti' && (
          <p>
            {' '}
            <strong>Scenario Selected :</strong> {formData?.selectScenario}
          </p>
        )}

        <p>
          {' '}
          <strong>Selected Target Year :</strong> {formData?.selectTargetYear}
        </p>
        {formData?.selectReductionTarget === 'set own scope' && (
          <Flex gap="4px 0" className="previewTags">
            <Tag color="#d3eec6">
              Scope 1 : Reduce by {formData?.reductionPercentange?.scope1} %
            </Tag>
            <Tag color="#d3eec6">
              Scope 2 : Reduce by {formData?.reductionPercentange?.scope2} %
            </Tag>
            <Tag color="#d3eec6">
              Scope 3 : Reduce by {formData?.reductionPercentange?.scope3} %
            </Tag>
          </Flex>
        )}
      </Card>
    </div>
  );

  const steps = [
    {
      title: 'Set Base Year',
      content: SetBaseYear
    },
    {
      title: 'Set Target Year',
      content: SetTargetYear
    },
    {
      title: 'Last',
      content: PreDetails
    }
  ];

  const next = async () => {
    try {
      await form.validateFields(true);

      if (current === 0) {
        const values = await form?.getFieldsValue(true);
        const isValid = yearRange.every((year) => {
          const yearData = values?.inputScopeEmissionData[year];

          return yearData?.scope1 && yearData?.scope2 && yearData?.scope3;
        });

        if (!isValid) {
          setErrorMessage('Fill All Year Scope Data');
          throw new Error('Please Fill Scope Data For All Years');
        } else {
          setErrorMessage(false);
        }
      }

      const data = await form?.getFieldsValue(true);
      let formattedData;

      if (selectedReductionTarget === 'sbti') {
        formattedData = {
          baseYear: String(data?.baseYear?.year()),
          inputScopeEmissionData: data?.inputScopeEmissionData,
          selectReductionTarget: data?.selectReductionTarget,
          selectScenario: data?.selectScenario,
          selectTargetYear: data?.selectTargetYear
        };
      } else {
        formattedData = {
          baseYear: String(data?.baseYear?.year()),
          inputScopeEmissionData: data?.inputScopeEmissionData,
          selectReductionTarget: data?.selectReductionTarget,
          selectTargetYear: data?.selectTargetYear,
          reductionPercentange: data?.reductionPercentange
        };
      }
      setFormData(formattedData);
      setCurrent(current + 1);
    } catch (error) {
      console.error('Validation error:', error);
      const errorFields = form
        .getFieldsError()
        .filter(({errors}: {errors: any[]}) => errors.length);

      if (errorFields.length > 0) {
        const fieldName = errorFields[0].name;
        setTimeout(() => {
          form.scrollToField(fieldName, {
            behavior: 'smooth',
            block: 'center',
            scrollMode: 'if-needed'
          });
        }, 100);
      }
    }
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const items = steps.map((item) => ({key: item.title, title: item.title}));

  return (
    <Drawer onClose={onClose} open={open} closable={false}>
      <Form
        layout="vertical"
        form={form}
        onFinish={onSubmit}
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
      >
        <Steps current={current} items={items} />
        <div className="steps__con">
          <div className="stepsContents">{steps[current].content}</div>
        </div>
        <div className="btn-drawer">
          <Button disabled={loading} onClick={onClose}>
            Cancel <img src={Close} alt="close" />
          </Button>
          <div className="btn-bottom">
            {current > 0 && (
              <Button
                style={{margin: '0 8px'}}
                disabled={loading}
                onClick={() => {
                  prev();
                }}
              >
                <img src={ArrowLeft} alt="left" /> Back
              </Button>
            )}
            {current < steps.length - 1 && (
              <Button
                type="primary"
                className="ms-auto"
                disabled={loading}
                onClick={() => {
                  void next();
                }}
              >
                Next <img src={ArrowRight} alt="right" />
              </Button>
            )}
            {current === steps.length - 1 && (
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                disabled={loading || !isFormChanged}
              >
                {netZeroTarget?._id ? 'Update' : 'Submit'} <CheckOutlined />
              </Button>
            )}
          </div>
        </div>
      </Form>
    </Drawer>
  );
};

export default NetZeroTargetDrawer;
