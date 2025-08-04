import {ConfigProvider, DatePicker, Space, Typography} from 'antd';
import type {DatePickerProps} from 'antd';
import en from 'antd/es/date-picker/locale/en_US';
import enUS from 'antd/es/locale/en_US';
import dayjs from 'dayjs';
import buddhistEra from 'dayjs/plugin/buddhistEra';
import React from 'react';

dayjs.extend(buddhistEra);

const {Title} = Typography;

// Component level locale
const buddhistLocale: typeof en = {
  ...en,
  lang: {
    ...en.lang,
    fieldDateFormat: 'YYYY-MM-DD',
    fieldDateTimeFormat: 'YYYY-MM-DD HH:mm',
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

const defaultValue = dayjs('2024-01-01 12:00', 'YYYY-MM-DD HH:mm');

const date: React.FC = () => {
  const onChange: DatePickerProps['onChange'] = (value, dateStr) => {
    console.warn('Selected Date & Time:', value?.format('YYYY-MM-DD HH:mm'));
    console.warn('Date String:', dateStr);
  };

  return (
    <Space direction="vertical">
      <Title level={4}>Date Picker With Hours Only</Title>
      <ConfigProvider locale={globalBuddhistLocale}>
        <Space direction="vertical">
          <DatePicker
            defaultValue={defaultValue}
            showTime={{
              format: 'HH:mm a',
              hourStep: 1,
              defaultValue: dayjs('12:00', 'HH:mm'),
              hideDisabledOptions: true,
              disabledMinutes: () => []
            }}
            format="YYYY-MM-DD HH:mm"
            onChange={onChange}
            popupClassName="custom-time-picker"
          />
        </Space>
      </ConfigProvider>

      <style>
        {`
          .custom-time-picker .ant-picker-time-panel-column:nth-child(2) {
            display: none; /* Hide minutes column */
          }
        `}
      </style>
    </Space>
  );
};

export default date;
