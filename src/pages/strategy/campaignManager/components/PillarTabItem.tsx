import {CaretRightOutlined} from '@ant-design/icons';
import {Card, Collapse, message} from 'antd';
import React, {useEffect, useMemo, useState} from 'react';

import Loader from '../../../../components/Loader/Loader';
import useCampaignStore from '../../../../store/strategyStore/campaignStore/campaignStore';
import {PillarType} from '../../../../types/interfaces';

import CollapsePanelChild from './CollapsePanelChild';
import CollapsePanelHeader from './CollapsePanelHeader';

interface PillarTabProps {
  pillar: PillarType;
  campaignId: string;
}

const PillarTabItem: React.FC<PillarTabProps> = ({pillar, campaignId}) => {
  const {campaignResponses, pillarAndKpiResponses, fetchPillarAndKpiResponses} =
  useCampaignStore();

  const [loading, setLoading] = useState<boolean>(true);
  const selectedCampaignData = campaignResponses[campaignId];

  const filteredKpis = useMemo(
    () =>
      selectedCampaignData?.kpis?.filter(
        (item: any) => item.pillarId === pillar?._id
      ) || [],
    [selectedCampaignData, pillar]
  );

  const matchedKpis = useMemo(() => {
    if (!filteredKpis?.length) return [];

    return filteredKpis.map((kpi) => {
      const matchingRatingData = pillarAndKpiResponses.find(
        (rating) => rating.pillarId === kpi.pillarId && rating.kpiId === kpi._id
      );

      return {
        kpi,
        kpiRating: matchingRatingData ?? null
      };
    });
  }, [filteredKpis, pillarAndKpiResponses]);

  const {Panel} = Collapse;

  useEffect(() => {
    const fetchDataForKpis = async () => {
      setLoading(true);
      if (!filteredKpis || filteredKpis.length === 0) {
        setLoading(false);

        return;
      }

      const hasAllData = filteredKpis.every((kpi) => {
        return pillarAndKpiResponses.some(
          (rating) =>
            rating.pillarId === kpi.pillarId && rating.kpiId === kpi._id
        );
      });
      if (hasAllData) {
        setLoading(false);

        return;
      }
      try {
        await fetchPillarAndKpiResponses(campaignId, pillar?._id);
      } catch (error: any) {
        console.error('Unexpected error fetching campaign reportings:', error);
        void message.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (filteredKpis?.length > 0) {
      void fetchDataForKpis();
    }
  }, [filteredKpis, fetchPillarAndKpiResponses, campaignId, pillar]);

  return (
    <div className="pannelStyle">
      {loading ? (
        <Loader topMargin={true} />
      ) : (
        <Card
          className="analytic-card"
          title={pillar?.pillarTitle}
          extra={
            <div className="extentiontext">
              <div>
                <span></span> Board
              </div>{' '}
              <div>
                <span className="um"></span> Upper Management
              </div>{' '}
              <div>
                <span className="mm"></span> Middle Management
              </div>{' '}
              <div>
                <span className="emp"></span> Employees
              </div>
            </div>
          }
        >
          <Collapse
            bordered={false}
            expandIcon={({isActive}) => (
              <CaretRightOutlined rotate={isActive ? 90 : 0} />
            )}
            className="collapse-section campBuilders"
          >
            {matchedKpis?.length > 0 ? (
              matchedKpis.map((item, index) => (
                <Panel
                  header={
                    <CollapsePanelHeader
                      kpi={item?.kpi}
                      kpiRating={item?.kpiRating}
                    />
                  }
                  key={index}
                  className="site-collapse-custom-panel ifrsAnalysis"
                >
                  <CollapsePanelChild
                    kpiRating={item?.kpiRating}
                    campaignId={campaignId}
                  />
                </Panel>
              ))
            ) : (
              <div>No KPIs Available</div>
            )}
          </Collapse>
        </Card>
      )}
    </div>
  );
};

export default PillarTabItem;
