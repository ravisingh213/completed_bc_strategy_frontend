import {CloudDownloadOutlined} from '@ant-design/icons';
import {Button, Tabs, TabsProps} from 'antd';
import React, {useState} from 'react';

import useCampaignStore from '../../../../store/strategyStore/campaignStore/campaignStore';
import useUserStore from '../../../../store/userStore/userStore';

import PillarTabItem from './PillarTabItem';

interface CampaignInsightsProps {
  campaignId: string;
}

const IFRSCampaigns: React.FC<CampaignInsightsProps> = ({campaignId}) => {
  const {campaignResponses} = useCampaignStore();
  const [generateLink, setGenerateLink] = useState<boolean>();
  const {fetchStrategyReportResponses} = useCampaignStore();
  const {company} = useUserStore();

  const selectedCampaignData = campaignResponses[campaignId];

  const tabItems: TabsProps['items'] =
    selectedCampaignData?.pillars?.length > 0
      ? selectedCampaignData.pillars.map((item, index) => ({
          key: String(index),
          label: item.pillarTitle,
          children: (
            <div className={item.pillarTitle}>
              <PillarTabItem campaignId={campaignId} pillar={item} />
            </div>
          )
        }))
      : [];

  const handleGenerateClick = () => {
    setGenerateLink(true);
    const getCurrentYear = (): number => new Date().getFullYear();
    const currentYear: number = getCurrentYear();
    const nextYear: number = currentYear + 1;
    const formattedPeriod: string = `${currentYear}-${nextYear}`;
    fetchStrategyReportResponses(formattedPeriod, company._id)
      .then((response) => {
        const reportLink = response.data.urls;
        const fileName = reportLink.split('/');
        const link = document.createElement('a');
        link.href = reportLink;
        link.target = '_blank';
        link.download = fileName?.[fileName.length - 1]; // specify the filename
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch(() => {})
      .finally(() => {
        setGenerateLink(false);
      });
  };

  const operations = (
    <Button
      className="btn-primary"
      onClick={() => {
        handleGenerateClick();
      }}
    >
      <CloudDownloadOutlined />{' '}
      {generateLink ? 'Generating...' : 'Generate Report'}
    </Button>
  );

  return (
    <Tabs
      defaultActiveKey="0"
      items={tabItems}
      tabBarExtraContent={operations}
    />
  );
};

export default IFRSCampaigns;
