import {Row, Col, Typography, Table, Button} from 'antd';
import type {TableProps} from 'antd';
import React, {useState} from 'react';

import Happy from '../../../../assets/icons/emotions.svg';
import Model from '../../../../components/Models/Model';
import campaignMangerService from '../../../../helper/services/campaignManger.service';

interface KpiPanelProps {
  kpiRating: any;
  campaignId: string;
}

type LoadingButtons = Record<string, boolean>;

const {Title} = Typography;

const CollapsePanelChild: React.FC<KpiPanelProps> = ({
  kpiRating,
  campaignId
}) => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [loadingButtons, setLoadingButtons] = useState<LoadingButtons>({});
  const [qualitativeData, setQualitativeData] = useState<any>();

  const avgTotalRating = kpiRating?.kpisRec?.reduce(
    (total: number, item: any) => total + parseFloat(item.score || 0),
    0
  );
  const averageRating = avgTotalRating / (kpiRating?.kpisRec?.length || 1);

  const getCommentText = (averageRating: number) => {
    if (averageRating <= 2)
      return `Indicates a low clarity of purpose, where most 
      respondents find the organization’s purpose unclear or only slightly clear.`;

    if (averageRating > 2 && averageRating <= 3)
      return `Indicates moderate clarity, suggesting that there is 
    some understanding of the purpose, but it may not be fully 
    communicated or aligned across the organization.`;

    if (averageRating > 3 && averageRating <= 4)
      return `Indicates good clarity, where most respondents have a clear understanding 
    of the organization’s purpose.`;

    if (averageRating > 4 && averageRating <= 5)
      return `Indicates very high clarity, showing that the organization’s 
    purpose is very well understood and aligned with all stakeholder groups.`;

    return 'No comment available for this organization';
  };

  interface DataType {
    key: string;
    name: string;
    answer: string;
  }

  const columns: TableProps<DataType>['columns'] = [
    {
      title: 'Name',
      dataIndex: 'userName',
      key: '_id',
      fixed: 'left',
      width: 200,
      render: (text) => <span>{text}</span>
    },
    {
      title: 'Answer',
      dataIndex: 'answer',
      key: '_id',
      width: 500
    }
  ];

  const getQualitativeRecords = async (
    payload: {
      campaignId: string;
      pillarId: string;
      kpiId: string;
      stakeHolderId: string;
    },
    item: any
  ) => {
    setLoadingButtons((prev) => ({...prev, [item?.stakeholderId]: true}));

    try {
      const response =
        await campaignMangerService.getQualitativeQuestionRecords(payload);
      setQualitativeData(response?.data || []);
    } catch (error: any) {
      console.error('Error fetching qualitative question records:', error);
    } finally {
      setLoadingButtons((prev) => ({...prev, [item?.stakeholderId]: false}));
    }
  };

  const handleOpenModal = async (item: any) => {
    const payload = {
      campaignId,
      pillarId: kpiRating?.pillarId,
      kpiId: kpiRating.kpiId,
      stakeHolderId: item?.stakeholderId
    };
    await getQualitativeRecords(payload, item);
    setOpenModal(true);
  };

  const renderUserAnswer = () => {
    return (
      <div>
        <Row>
          <Title level={5}>{`Question : ${qualitativeData?.question}`}</Title>
        </Row>
        <Row>
          <Table<DataType>
            columns={columns}
            dataSource={qualitativeData ? qualitativeData.answers : []}
            pagination={false}
            scroll={{y: 300}}
          />
        </Row>
      </div>
    );
  };

  const text = (
    <div className="ratingtypeCon">
      {openModal && (
        <Model
          title={qualitativeData?.kpiTitle}
          open={openModal}
          confirmLoading={false}
          handleCancel={() => {
            setOpenModal(false);
          }}
          handleOk={() => {
            setOpenModal(false);
          }}
          element={renderUserAnswer()}
          className={'modal-lg'}
        />
      )}
      {kpiRating?.kpisRec?.length > 0 &&
        kpiRating?.kpisRec?.map((item: any, index: number) => {
          const firstPilePercentage =
            item.answerCount > 0
              ? (item.oneToTwoRating / item.answerCount) * 100
              : 0;
          const secondPilePercentage =
            item.answerCount > 0
              ? (item.twoToThreeRating / item.answerCount) * 100
              : 0;
          const thirdPilePercentage =
            item.answerCount > 0
              ? (item.threeToFourRating / item.answerCount) * 100
              : 0;
          const fourthPilePercentage =
            item.answerCount > 0
              ? (item.fourToFiveRating / item.answerCount) * 100
              : 0;

          const getColorClass = (percentage: number) => {
            if (percentage >= 75) return 'darkg-color';
            if (percentage >= 50) return 'mid-color';
            if (percentage >= 25) return 'lightse-color';

            return 'light-color';
          };

          return (
            <div key={index} className="rateTypeLists">
              <React.Fragment>
                <div className="headname">{item?.stakeHolderName}</div>
                {kpiRating?.questionType === 'QUALITATIVE' ? (
                  <Button
                    className="btn-primary"
                    loading={loadingButtons[item?.stakeholderId]}
                    disabled={loadingButtons[item?.stakeholderId]}
                    onClick={() => {
                      void handleOpenModal(item);
                    }}
                  >
                    See Responses
                  </Button>
                ) : (
                  <>
                    <div className="ratingColorBoxes">
                      {
                        <span
                          className={`racolorBox ${getColorClass(
                            firstPilePercentage
                          )}`}
                        ></span>
                      }
                      {
                        <span
                          className={`racolorBox ${getColorClass(
                            secondPilePercentage
                          )}`}
                        ></span>
                      }
                      {
                        <span
                          className={`racolorBox ${getColorClass(
                            thirdPilePercentage
                          )}`}
                        ></span>
                      }
                      {
                        <span
                          className={`racolorBox ${getColorClass(
                            fourthPilePercentage
                          )}`}
                        ></span>
                      }
                    </div>
                    <span className="rateNumber">{`${item?.score}`}</span>
                  </>
                )}
              </React.Fragment>
            </div>
          );
        })}

      {kpiRating?.questionType === 'QUALITATIVE' ? null : (
        <>
          <div className="ratevalue">
            <div>
              <span className="valuecolor below25"></span> Below 25%
            </div>
            <div>
              <span className="valuecolor middleval"></span> 25% - 50%
            </div>
            <div>
              <span className="valuecolor highval"></span> 50% - 75%
            </div>
            <div>
              <span className="valuecolor vhighval"></span> 75% Above
            </div>
          </div>

          <div className="overallrating">
            <div className="AnalyticRateing">
              <img src={Happy} /> <span>{averageRating.toFixed(2) || 0}</span>
            </div>
            <p>{getCommentText(averageRating)}</p>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div>
      {kpiRating?.questionType === 'QUALITATIVE' ? null : (
        <div className="score-chip-container">
          <Row gutter={10}>
            <Col span={6}>
              <div className="score-chip">Score</div>
            </Col>
            <Col className="score-point-container" span={15}>
              <Row align={'middle'} justify={'space-between'}>
                <span className="score-point">1-2</span>
                <span className="score-point">2-3</span>
                <span className="score-point">3-4</span>
                <span className="score-point score-point-last">4-5</span>
              </Row>
            </Col>
          </Row>
        </div>
      )}
      <div className="collpaserating">{text}</div>
    </div>
  );
};

export default CollapsePanelChild;
