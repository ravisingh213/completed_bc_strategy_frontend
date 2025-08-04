import {Table} from 'antd';
import {ColumnsType} from 'antd/es/table';
import React from 'react';

interface MKpiPanelProps {
  stakeholderGroup: any;
}
const MaterialityCollapsePanelChild: React.FC<MKpiPanelProps> = ({
  stakeholderGroup
}) => {
  const createTableData = (response: {pillars: any[]}) => {
    const importanceLevels = {
      High: 1,
      Medium: 2,
      Low: 3
    };

    const dataSource: Array<{
      key: string;
      pillarId: string;
      esg: string;
      keymat: string;
      importance: any;
    }> = [];

    // Iterate over pillars and KPIs
    response.pillars.forEach(
      (pillar: {kpiRec: any[]; _id: string; pillarTitle: string}) => {
        const sortedKpis = [...pillar.kpiRec].sort((a, b) => {
          const aImportance = parseFloat(a.score);
          const bImportance = parseFloat(b.score);

          const aLevel = isNaN(aImportance)
            ? 3
            : aImportance >= 4
              ? importanceLevels.High
              : aImportance >= 2 && aImportance <= 3.9
                ? importanceLevels.Medium
                : importanceLevels.Low;

          const bLevel = isNaN(bImportance)
            ? 3
            : bImportance >= 4
              ? importanceLevels.High
              : bImportance >= 2 && bImportance <= 3.9
                ? importanceLevels.Medium
                : importanceLevels.Low;

          return aLevel - bLevel;
        });

        sortedKpis.forEach(
          (kpi: {
            _id: string;
            kpiDetail: {kpiTitle: string};
            score: string;
          }) => {
            if (kpi.kpiDetail) {
              dataSource.push({
                key: kpi._id,
                pillarId: pillar._id,
                esg: pillar.pillarTitle,
                keymat: kpi.kpiDetail.kpiTitle,
                importance: kpi.score
              });
            }
          }
        );
      }
    );

    return dataSource;
  };

  const tableData = createTableData(stakeholderGroup);

  const columns: ColumnsType<any> = [
    {
      title: 'ESG',
      dataIndex: 'esg',
      key: 'esg',
      className: 'centered-column',
      width: '20%',
      render: (_: any, record: {esg: string}) => {
        switch (record?.esg) {
          case 'Environment':
            return <div className="circle-matrix high"></div>;
          case 'Social':
            return <div className="circle-matrix low"></div>;
          case 'Governance':
            return <div className="circle-matrix medium"></div>;
          default:
            return <div className="circle-matrix default"></div>;
        }
      }
    },
    {
      title: 'Key Matrial Topics',
      dataIndex: 'keymat',
      key: 'keymat',
      align: 'center'
    },
    {
      title: 'Importance',
      dataIndex: 'importance',
      key: 'importance',
      align: 'center',
      sorter: (a: {importance: string}, b: {importance: string}) =>
        Number(a.importance) - Number(b.importance),
      render: (_: any, record: {importance: string}) => {
        const importance = parseFloat(record.importance);
        if (isNaN(importance)) {
          return <span>Unknown</span>;
        }
        if (importance < 1.9) {
          return <span>Low</span>;
        } else if (importance >= 2 && importance <= 3.9) {
          return <span>Medium</span>;
        } else if (importance >= 4) {
          return <span>High</span>;
        } else {
          return <span>Unknown</span>;
        }
      }
    }
  ];

  const tableFormate = (
    <div className="priority-rates matrix__table">
      <Table
        dataSource={tableData || []}
        columns={columns}
        pagination={false}
        bordered
        className="borderless-table"
      />
      <div style={{borderBottom: '1px solid #e8e8e8'}}></div>
    </div>
  );

  return <div className="collpaseMatrixTable">{tableFormate}</div>;
};

export default MaterialityCollapsePanelChild;
