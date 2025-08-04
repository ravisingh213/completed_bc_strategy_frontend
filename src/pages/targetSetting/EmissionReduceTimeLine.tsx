import {Card} from 'antd';
import React from 'react';

import {ReactComponent as Cloud} from '../../assets/icons/Cloud.svg';
import {ReactComponent as Speed} from '../../assets/icons/speed.svg';

const EmissionReduceTimeLine: React.FC<{
  data: {
    totalEmission: number;
    targetEmission: number;
    baseYear: string;
    targetYear: string;
    currentYearEmission: number;
  };
}> = ({data}) => {
  const currentYear = new Date().getFullYear();
  const baseYear = parseInt(data?.baseYear);
  const targetYear = parseInt(data?.targetYear);

  const totalYears = targetYear - baseYear;
  const yearsPassed = currentYear - baseYear;
  const yearsRemaining = targetYear - currentYear;

  const progressAchieved = Math.min(
    (yearsPassed / (totalYears + 2)) * 100,
    100
  );
  const progressRemaining = Math.min(
    (yearsRemaining / (totalYears + 2)) * 100,
    100
  );

  const marginLeftRight = (100 - (progressAchieved + progressRemaining)) / 2;

  const targetAchieved = (
    (data?.targetEmission / data?.currentYearEmission) *
    100
  ).toFixed(2);

  const yearLabels = Array.from(
    {length: targetYear - baseYear + 1},
    (_, i) => baseYear + i
  );

  return (
    <Card title="Emission Reduction Timeline">
      <div className="timeline-container" style={{margin: '25px 0px'}}>
        <div
          className="timeline-bar"
          style={{margin: `0 calc(${marginLeftRight}% + 12px)`}}
        >
          <div
            className="progress achieved"
            style={{width: `${progressAchieved}%`}}
          >
            <span className="progress-text">
              <strong>Target Achieved : </strong>
              <text style={{color: 'green'}}>{targetAchieved}%</text>
            </span>
          </div>
          <div
            className="progress remaining"
            style={{width: `${progressRemaining}%`}}
          >
            <span className="progress-text">
              <strong>Target Remaining : </strong>
              <text style={{color: 'green'}}>
                {(100 - Number(targetAchieved))?.toFixed(2)}%
              </text>
            </span>
          </div>
        </div>
        <div className="timeline-labels">
          <span key={baseYear - 1}>{baseYear - 1}</span>
          {yearLabels.map((year) => {
            if (year === baseYear) {
              return (
                <span key={year} style={{fontWeight: 'bold'}}>
                  {year}
                </span>
              );
            } else if (year === currentYear) {
              return (
                <span key={year} style={{fontWeight: 'bold'}}>
                  {year}
                </span>
              );
            } else if (year === targetYear) {
              return (
                <span key={year} style={{fontWeight: 'bold'}}>
                  {year}
                </span>
              );
            }

            return <span key={year}>{year}</span>;
          })}
          <span key={targetYear + 1}>{targetYear + 1}</span>
        </div>
        <div className="timeline-labels2">
          <span
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              color: 'white',
              visibility: 'hidden',
              overflow: 'hidden',
              margin: '0%',
              padding: '0%'
            }}
            key={baseYear - 1}
          >
            {baseYear - 1}
          </span>
          {yearLabels.map((year, index) => {
            if (year === baseYear) {
              return (
                <span key={index} style={{fontWeight: 'bold'}}>
                  Base Year
                </span>
              );
            } else if (year === currentYear) {
              return (
                <span key={index} style={{fontWeight: 'bold'}}>
                  Current Year
                </span>
              );
            } else if (year === targetYear) {
              return (
                <span key={index} style={{fontWeight: 'bold'}}>
                  Target Year
                </span>
              );
            }

            return (
              <span
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white',
                  visibility: 'hidden',
                  overflow: 'hidden',
                  margin: '0%',
                  padding: '0%'
                }}
                key={year}
              >
                {year}
              </span>
            );
          })}
          <span
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              color: 'white',
              visibility: 'hidden',
              overflow: 'hidden',
              margin: '0%',
              padding: '0%'
            }}
            key={targetYear + 1}
          >
            {targetYear + 1}
          </span>
        </div>
        <div className="timeline-footer">
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Cloud style={{fontSize: '25px', marginRight: '5px'}} />
            <strong style={{marginRight: '5px'}}> Total Emissions : </strong>
            {'  '}
            {data?.totalEmission?.toLocaleString('en-IN', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}{' '}
            tCO2e
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Speed style={{fontSize: '25px', marginRight: '5px'}} />
            <strong style={{marginRight: '5px'}}>Target Emissions : </strong>
            {'  '}
            {data.targetEmission?.toLocaleString('en-IN', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}{' '}
            tCO2e
          </div>
        </div>
      </div>
    </Card>
  );
};

export default EmissionReduceTimeLine;
