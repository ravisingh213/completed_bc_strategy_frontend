import {
  Card,
  Select,
  DatePicker,
  Form,
  Col,
  InputNumber,
  Row,
  Slider,
  ConfigProvider,
  Space
} from 'antd';
import en from 'antd/es/date-picker/locale/en_US';
import enUS from 'antd/es/locale/en_US';
import dayjs from 'dayjs';
import React, {FC, useState, useEffect} from 'react';

import {
  frequencyOptions,
  remindersCountOptions,
  scheduleTypeOptions,
  sendingMethod,
  ValidationRules
} from '../../../constants/Constant';
import {ScheduleType} from '../../../enums/Enums';
import useUserStore from '../../../store/userStore/userStore';

import {CampaignSendingProps} from './Interfaces/interfaces';

const SendingPreference: FC<CampaignSendingProps> = ({form}) => {
  const [isDateTimePickerEnabled, setIsDateTimePickerEnabled] = useState(false);
  const [reminderValues, setReminderValues] = useState<
    Record<`reminder${number}`, number>
  >({});
  const [dayCount, setDayCount] = useState<Record<`reminder${number}`, number>>(
    {}
  );
  const [reminderDates, setReminderDates] = useState<{
    start: number;
    end: number;
  }>({start: 0, end: 0});
  const {timezone} = useUserStore();
  const {Option} = Select;

  useEffect(() => {
    const scheduleType = form.getFieldValue('scheduleType');
    if (scheduleType === ScheduleType?.NOW?.value) {
      setIsDateTimePickerEnabled(false);
    } else if (scheduleType === ScheduleType?.LATER?.value) {
      setIsDateTimePickerEnabled(true);
    }
  }, []);

  const handleScheduleChange = (value: string) => {
    if (value === ScheduleType?.NOW?.value) {
      setIsDateTimePickerEnabled(false);
    } else {
      setIsDateTimePickerEnabled(true);
    }
  };

  const handleRemindersCountChange = (value: number) => {
    const newReminderValues: Record<`reminder${number}`, number> = {};
    for (let i = 1; i <= value; i++) {
      newReminderValues[`reminder${i}`] =
        form.getFieldValue(`reminder${i}`) || 1;
    }
    setReminderValues(newReminderValues);
    setDayCount(newReminderValues);
    form.setFieldsValue(newReminderValues);
  };

  useEffect(() => {
    const currentCount = form.getFieldValue('remindersCount');
    if (currentCount) {
      handleRemindersCountChange(currentCount);
    }
  }, [form.getFieldValue('remindersCount')]);

  useEffect(() => {
    const frequency = form.getFieldValue('frequency');
    if (frequency) {
      switch (frequency) {
        case 'weekly':
          setReminderDates({start: 1, end: 7});
          break;
        case 'monthly':
          setReminderDates({start: 1, end: 30});
          break;
        case 'quarterly':
          setReminderDates({start: 1, end: 90});
          break;

        default:
          setReminderDates({start: 0, end: 0});
      }
    }
  }, [form.getFieldValue('frequency')]);

  const renderReminderSliders = () => {
    const count = Object.keys(reminderValues)?.length || 0;
    const sliders = [];

    for (let i = 1; i <= count; i++) {
      const reminderKey = `reminder${i}`;

      sliders.push(
        <div className="Reminder-Slider" key={i}>
          <Form.Item
            key={i}
            label={`Reminder ${i}`}
            name={reminderKey}
            rules={[ValidationRules?.required('Setting reminder')]}
          >
            <Row gutter={16}>
              <Col span={20}>
                <Form.Item name={reminderKey} noStyle>
                  <Slider
                    min={reminderDates?.start}
                    max={reminderDates?.end - 1}
                    value={form.getFieldValue(reminderKey)}
                    onChange={(value) => {
                      const formValues = form.getFieldsValue();
                      form.setFieldsValue({
                        ...formValues,
                        [reminderKey]: value
                      });
                      setDayCount((prevValues) => ({
                        ...prevValues,
                        [reminderKey]: value
                      }));
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={4}>
                <Form.Item name={reminderKey} noStyle>
                  <InputNumber
                    min={reminderDates?.start}
                    max={reminderDates?.end - 1}
                    type="number"
                    style={{margin: '0 16px'}}
                    value={form.getFieldValue(reminderKey)}
                    precision={0}
                    step={1}
                    parser={(value) => (value ? Math.floor(Number(value)) : 0)}
                    onChange={(value) => {
                      const intValue =
                        value !== null
                          ? Math.floor(Number(value))
                          : reminderDates?.start;
                      const formValues = form.getFieldsValue();
                      form.setFieldsValue({
                        ...formValues,
                        [reminderKey]: intValue
                      });
                      setDayCount((prevValues) => ({
                        ...prevValues,
                        [reminderKey]: intValue
                      }));
                    }}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form.Item>
          <div className="slider__label">{`${
            reminderDates?.end -
            (dayCount as Record<string, number>)[reminderKey]
          } ${
            reminderDates?.end -
              (dayCount as Record<string, number>)[reminderKey] ===
            1
              ? 'Day'
              : 'Days'
          } before the Campaign Ends`}</div>
        </div>
      );
    }

    return sliders;
  };

  const handleFrequencyChange = (value: any) => {
    form.resetFields(['remindersCount']);
    setReminderValues({});
    setDayCount({});
    const reminderKeys = Object.keys(reminderValues);
    reminderKeys.forEach((key) => {
      form.resetFields([key]);
    });

    switch (value) {
      case 'weekly':
        setReminderDates({start: 1, end: 7});
        break;
      case 'monthly':
        setReminderDates({start: 1, end: 30});
        break;
      case 'quarterly':
        setReminderDates({start: 1, end: 90});
        break;

      default:
        setReminderDates({start: 0, end: 0});
    }
  };

  // Component level locale
  const buddhistLocale: typeof en = {
    ...en,
    lang: {
      ...en.lang,
      fieldDateFormat: 'DD-MM-YYYY',
      fieldDateTimeFormat: 'DD-MM-YYYY HH:mm',
      yearFormat: 'YYYY',
      cellYearFormat: 'YYYY'
    }
  };

  // ConfigProvider level locale
  const globalBuddhistLocale: typeof enUS = {
    ...enUS,
    DatePicker: {
      ...enUS.DatePicker!,
      lang: buddhistLocale.lang
    }
  };

  return (
    <div>
      <div className="steps__head">
        <h3>Sending Preferences</h3>
      </div>
      <Card>
        <div className="steps-body">
          <Form.Item
            label="Method of Sending"
            name="methodOfSending"
            rules={[ValidationRules?.requiredSelect('Sending Method')]}
          >
            <Select placeholder="Select Method">
              {sendingMethod.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>

          {/* Schedule */}
          <Form.Item
            label="Schedule"
            name="scheduleType"
            rules={[ValidationRules?.requiredSelect('Schedule Type')]}
          >
            <Select
              placeholder="Select Schedule"
              onChange={(value) => {
                handleScheduleChange(value);

                if (value === 'now') {
                  form.setFieldsValue({startDateTime: dayjs()});
                }
              }}
            >
              {scheduleTypeOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>

          {/* Start Date and Time */}
          <Form.Item label="Choose Start Date & Time">
            <ConfigProvider locale={globalBuddhistLocale}>
              <Space direction="vertical" style={{width: '100%'}}>
                <Form.Item
                  name="startDateTime"
                  rules={[
                    {required: true, message: 'Please Select Start Date & Time'}
                  ]}
                >
                  <DatePicker
                    disabled={!isDateTimePickerEnabled}
                    placeholder="Pick Date & Time"
                    style={{width: '100%'}}
                    disabledDate={(current) =>
                      current && current < dayjs().startOf('day')
                    }
                    showTime={{
                      format: 'HH:mm a',
                      hourStep: 1,
                      defaultValue: dayjs().startOf('hour'),
                      hideDisabledOptions: true,
                      disabledTime: () => {
                        return {
                          disabledMinutes: () => []
                        };
                      }
                    }}
                    format="DD-MM-YYYY HH:mm"
                    popupClassName="custom-time-picker"
                  />
                </Form.Item>
              </Space>
            </ConfigProvider>
            <style>
              {`
          .custom-time-picker .ant-picker-time-panel-column:nth-child(2) {
            display: none; /* Hide minutes column */
          }
        `}
            </style>
          </Form.Item>

          {/* Timezone */}
          <Form.Item
            label="Timezone"
            name="timezone"
            rules={[ValidationRules?.requiredSelect('Timezone')]}
          >
            <Select
              placeholder="Select Timezone"
              showSearch
              filterOption={(input, option) =>
                (option?.children?.toString() ?? '')
                  .toLowerCase()
                  .includes(input.toLowerCase())
              }
              optionFilterProp="children"
              allowClear
            >
              {timezone?.length > 0 &&
                timezone?.map((zone, index) => {
                  return (
                    <Option key={index} value={zone?.code}>
                      {zone?.code}
                    </Option>
                  );
                })}
            </Select>
          </Form.Item>

          {/* Frequency */}
          <Form.Item
            label="Choose Frequency for Recurring Campaigns"
            name="frequency"
            rules={[ValidationRules?.requiredSelect('Frequency')]}
          >
            <Select
              placeholder="Choose Frequency"
              onChange={(value) => {
                handleFrequencyChange(value);
              }}
            >
              {frequencyOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>

          {/* Reminders */}
          <Form.Item
            label="Reminders & Timeline"
            name="remindersCount"
            rules={[ValidationRules?.requiredSelect('Reminders')]}
          >
            <Select
              placeholder="Select Reminder"
              onChange={handleRemindersCountChange}
              disabled={reminderDates?.start === 0}
            >
              {remindersCountOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>

          {renderReminderSliders()}
        </div>
      </Card>
    </div>
  );
};
export default SendingPreference;
