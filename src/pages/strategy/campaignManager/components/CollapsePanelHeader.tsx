import React from 'react';

import Rating from '../../../../assets/icons/emotions.svg';
import {KpiType} from '../../../../types/interfaces';
import {ReorderStakeholders} from '../../../../utils/ReOrderStakeholderGroups';

interface PanelHeaderProps {
  kpi: KpiType;
  kpiRating: any;
}

const CollapsePanelHeader: React.FC<PanelHeaderProps> = ({kpi, kpiRating}) => {
  const avgTotalRating = kpiRating?.kpisRec?.reduce(
    (total: number, item: any) => total + parseFloat(item.score || 0),
    0
  );
  ReorderStakeholders(kpiRating?.kpisRec);
  const averageRating = avgTotalRating / (kpiRating?.kpisRec?.length || 1);
  const getClassByStakeholderId = (id: string) => {
    const classMap: Record<string, string> = {
      '67165df8b537893ed8a26a14': 'boardC boardsratebox',
      '67165df8b537893ed8a26a17': 'emplyeeC boardsratebox',
      '67165df8b537893ed8a26a15': 'apperMaC boardsratebox',
      '67165df8b537893ed8a26a16': 'middleM boardsratebox'
    };

    return classMap[id] || 'defaultClass';
  };

  return (
    <div className="analyticCoHeader">
      <div className="headname tabName">{kpi?.kpiTitle}</div>
      <React.Fragment>
        <div className="analyticName">
          {kpiRating?.kpisRec?.length > 0 &&
            kpiRating.kpisRec.map((item: any, index: number) => (
              <div
                key={index}
                className={getClassByStakeholderId(item.stakeholderId)}
              >
                {`${
                  kpiRating?.questionType === 'QUALITATIVE' ? '' : item?.score
                } (${item?.answerCount || 0} People)`}
              </div>
            ))}
        </div>
      </React.Fragment>
      {kpiRating?.questionType === 'QUALITATIVE' ? <span style={{width:'58px', display:'hidden'}}></span> : (
        <div
          className="AnalyticRateing"
          style={{
            backgroundColor: averageRating < 2.5 ? '#FBE9EA' : '#e1f3d9'
          }}
        >
          <img src={Rating} alt="Rating Icon" />
          <span>{averageRating.toFixed(2) || 0}</span>
        </div>
      )}
    </div>
  );
};

export default CollapsePanelHeader;
