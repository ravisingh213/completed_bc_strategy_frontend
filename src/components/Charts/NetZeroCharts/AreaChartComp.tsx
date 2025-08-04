/* eslint-disable no-console */
import React from 'react';
import {
  ResponsiveContainer,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
  TooltipProps
} from 'recharts';

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipProps<number, string>['payload'];
  label?: string;
  unit?: string;
}

const AreaChartComp: React.FC<{
  chartData: any;
  strokeColor: string;
  fillColor: string;
  labelX?: any;
  labelY?: any;
  domainX?: any;
  domainY?: any;
  unit?: string;
  tickCount?: number;
}> = ({
  chartData,
  strokeColor,
  fillColor,
  labelX = '',
  labelY = '',
  domainX,
  domainY,
  unit,
  tickCount
}) => {
  const yAxisFormatter = (value: number) =>
    unit ? `${value} ${unit}` : `${value}`;

  const CustomTooltip: React.FC<CustomTooltipProps> = ({
    active,
    payload,
    label,
    unit
  }) => {
    if (active && payload?.length) {
      const data = payload[0]?.payload;

      return (
        <div
          style={{
            backgroundColor: '#000000',
            color: '#ffffff',
            border: '1px solid #ccc',
            borderRadius: '10px',
            padding: '10px',
            fontSize: '12px',
            textAlign: 'center',
            fontFamily: 'Montserrat',
            // position: 'relative',
            minWidth: '106px'
          }}
        >
          <div
            style={{
              color: '#ffffff',
              textAlign: 'center',
              font: 'normal 500 12px Montserrat'
            }}
          >
            {label}
          </div>
          <div
            style={{
              color: '#ffffff',
              textAlign: 'center',
              font: 'normal 600 12px Montserrat'
            }}
          >{`${data?.value ?? 'N/A'} ${unit ?? ''}`}</div>
          {/* <div
            style={{
              position: 'absolute',
              top: '-6px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '0',
              height: '0',
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderBottom: '6px solid #000000',
              zIndex: 1
            }}
          /> */}
        </div>
      );
    }

    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={chartData}
        margin={{top: 30, right: 30, left: 0, bottom: 10}}
      >
        <YAxis
          style={{fontSize: '14px', fontWeight: 500}}
          axisLine={{stroke: '#D9D9D9', strokeWidth: '0.4'}}
          tickLine={false}
          tick={{
            fontFamily: 'Montserrat',
            stroke: '#5B5D6B',
            fontSize: '12px',
            strokeWidth: '0.2'
          }}
          domain={domainY}
          label={labelY}
          tickCount={tickCount}
          tickFormatter={yAxisFormatter}
          dy={-5}
        />
        <XAxis
          dataKey="name"
          style={{fontSize: '14px', fontWeight: 500}}
          axisLine={{stroke: '#D9D9D9', strokeWidth: '0.4'}}
          tick={{
            fontFamily: 'Montserrat',
            stroke: '#5B5D6B',
            fontSize: '12px',
            strokeWidth: '0.2'
          }}
          tickLine={false}
          domain={domainX}
          label={labelX}
          dy={5}
        />
        {/* <Tooltip
          contentStyle={{
            backgroundColor: '#000000',
            color: '#ffffff',
            border: '1px solid #ccc',
            borderRadius: '10px',
            fontSize: '12px',
            textAlign: 'center'
          }}
          cursor
        /> */}
        <Tooltip content={<CustomTooltip unit={unit} />} cursor={false} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={strokeColor}
          strokeWidth={'3'}
          fill={fillColor}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaChartComp;
