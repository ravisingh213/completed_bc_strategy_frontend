import {Card, message, Select} from 'antd';
import React, {useCallback, useEffect, useState} from 'react';

import Loader from '../../../../components/Loader/Loader';
import NoData from '../../../../components/NoData/NoData';
import {StakeholderEnum} from '../../../../constants/enums';
import useCampaignStore from '../../../../store/strategyStore/campaignStore/campaignStore';
import {CampaignType} from '../../../../types/interfaces';

import IFRSCampaigns from './IFRSCampaigns';
import MaterialityCampaigns from './MaterialityCampaigns';
import OngoingCampaign from './OngoingCampaign';

const CampaignGraphCard: React.FC = () => {
  const [selectedStakeholderType, setSelectedStakeholderType] =
    useState<string>('');
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignType | any>(
    null
  );
  const [campaignLoading, setCampaignLoading] = useState<boolean>(false);
  const [ongoingCampaign, setOngoingCampaign] = useState<CampaignType | any>(
    null
  );
  const {campaigns, campaignResponses, fetchCampaignResponses} =
    useCampaignStore();

  const onCampaignChange = useCallback(
    async (value: string) => {
      const selectedCampaign = campaigns.find(
        (campaign) => campaign?._id === value
      );
      if (selectedCampaign?.status === 'ongoing') {
        setOngoingCampaign(selectedCampaign);
      }
      setSelectedCampaign(selectedCampaign);
      setCampaignLoading(true);
      try {
        await fetchCampaignResponses(value);
      } catch (error: any) {
        void message.error(error.message);
      } finally {
        setCampaignLoading(false);
      }
    },
    [campaigns, fetchCampaignResponses]
  );

  useEffect(() => {
    if (campaigns?.length > 0 && !selectedCampaign) {
      const defaultCampaign = campaigns?.filter(
        (c) => c.status !== 'upcoming'
      )[0];
      setSelectedCampaign(defaultCampaign);
      if (defaultCampaign) {
        void onCampaignChange(defaultCampaign?._id);
      }
    }
  }, [campaigns]);

  const onStakeholderTypeChange = useCallback((value: string) => {
    setSelectedStakeholderType(value);
  }, []);

  const onSearch = (value: string) => {
    console.error('search:', value);
  };

  const getFrameworkTitle = (
    selectedCampaign: CampaignType | null
  ): string | null => {
    if (!selectedCampaign?._id || !Object.keys(campaignResponses).length) {
      return null;
    }

    const matchingReport = Object.values(campaignResponses).find(
      (report) => report?.campaign?._id === selectedCampaign?._id
    );
    const frameworkTitle = matchingReport?.campaign?.frameworkTitle;
    if (!frameworkTitle) return null;

    const firstWord = frameworkTitle?.split(' ')[0];

    return `${firstWord} Framework`;
  };

  const matchedCampaign = selectedCampaign
    ? Object.values(campaignResponses)?.find(
        (report) => report?.campaign?._id === selectedCampaign?._id
      )
    : null;

  return (
    <Card
      title={getFrameworkTitle(selectedCampaign)}
      extra={
        <div className="campaignList">
          <label>Campaign List:</label>{' '}
          <Select
            showSearch
            placeholder="Select Campaign"
            optionFilterProp="label"
            loading={campaignLoading}
            onChange={(value) => {
              setOngoingCampaign(null);
              void onCampaignChange(value);
            }}
            onSearch={onSearch}
            options={
              campaigns?.length
                ? campaigns
                    .filter((c) => c.status !== 'upcoming')
                    .map((campaign) => {
                      const formattedName = campaign?.campaignName
                        .replace(/\s-\s\d{2,4}-\d{2}-\d{2,4}$/, '')
                        .trim();

                      return {
                        label:
                          campaign.status === 'ongoing'
                            ? `${formattedName} - Ongoing`
                            : campaign?.campaignName,
                        value: campaign?._id
                      };
                    })
                : []
            }
            value={selectedCampaign?._id}
          />
          <Select
            showSearch
            placeholder="Select Stakeholder Type"
            defaultValue="Internal"
            disabled={matchedCampaign?.campaign?.campaignType?.length === 1}
            onChange={onStakeholderTypeChange}
            options={
              StakeholderEnum.length
                ? StakeholderEnum.map((stakeholder) => ({
                    label: stakeholder.label,
                    value: stakeholder.value
                  }))
                : []
            }
          />
        </div>
      }
      className='campaign-graph-card'
    >
      <div className="campaign-list-container">
        {campaignLoading ? (
          <Loader topMargin={true} />
        ) : selectedCampaign ? (
          <>
            <div className="campaign-insights-wrapper">
              {matchedCampaign?.campaign?.campaignType?.length === 2 ? (
                <MaterialityCampaigns
                  campaignId={selectedCampaign?._id}
                  selectedStakeholderType={selectedStakeholderType}
                />
              ) : (
                <IFRSCampaigns campaignId={selectedCampaign?._id} />
              )}
            </div>
            {ongoingCampaign?.status === 'ongoing' && !campaignLoading && (
              <div className="ongoing-campaign-wrapper">
                <OngoingCampaign />
              </div>
            )}
          </>
        ) : (
          <NoData />
        )}
      </div>
    </Card>
  );
};

export default CampaignGraphCard;
