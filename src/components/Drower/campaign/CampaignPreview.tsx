import {Card, Tag, Typography, Divider} from 'antd';
import dayjs from 'dayjs';
import React, {FC, useEffect, useState} from 'react';

import {CapitalizeFirstChar} from '../../../utils/CapitalizeFirstChar';

import {CampaignPreviewProps} from './Interfaces/interfaces';
const {Text} = Typography;

const CampaignPreview: FC<CampaignPreviewProps> = ({
  form,
  checkedState,
  stakeholders,
  setUserCount
}) => {
  const [previewData, setPreviewData] = useState<any>({});
  const [stakeholderInfo, setStakeholderInfo] = useState<string[]>([]);
  const [reminderData, setReminderData] = useState<number[]>([]);

  useEffect(() => {
    const formData = form.getFieldsValue(true);
    const filterStakeChecked = formData?.stakeholderTemplateId?.filter(
      (item: string, index: number) => checkedState[index]
    );
    setPreviewData({...formData, stakeholderTemplateId: filterStakeChecked});
    const stakeInfo = filterStakeChecked.map((item: any) => {
      const matchedStakeHolder = stakeholders?.find(
        (stake) => stake._id === item.stakeholderId
      );
      if (matchedStakeHolder?.usersCount) {
        setUserCount((count: number) => count + matchedStakeHolder?.usersCount);
      }

      return {
        stakeholderTitle: matchedStakeHolder?.stakeholderTitle
      };
    });
    setStakeholderInfo(stakeInfo);

    const reminderCount = formData?.remindersCount;
    const newReminderValues: Record<`reminder${number}`, number> = {};

    for (let i = 1; i <= reminderCount; i++) {
      newReminderValues[`reminder${i}`] = formData[`reminder${i}`];
    }
    const newReminderList = Object.values(newReminderValues);
    setReminderData([...newReminderList]);
  }, []);

  const getReminderDayes = (days: number) => {
    if (previewData?.frequency) {
      switch (previewData?.frequency) {
        case 'weekly':
          return 7 - days;
        case 'monthly':
          return 30 - days;
        case 'quarterly':
          return 90 - days;
        default:
          return 0;
      }
    }
  };

  return (
    <div className="preview-campaign">
      <h3>Preview Details</h3>
      <Card style={{maxWidth: 700, margin: '10px auto'}}>
        <Text>Stakeholders Selected: </Text>
        <Text strong>
          {stakeholderInfo?.map((item: any, index: number) => (
            <Tag
              key={`stakeholder-${item.stakeholderTitle}-${index}`}
              color="green"
            >
              {item.stakeholderTitle}
            </Tag>
          ))}
        </Text>

        <Divider />
        <Text>Method of Sending: </Text>
        <Tag color="green">
          {CapitalizeFirstChar(previewData?.methodOfSending)}
        </Tag>

        <Divider />
        <Text>Schedule: </Text>
        <Text strong>
          {dayjs(previewData?.startDateTime?.$d).format('MMM DD')}
          <span>{dayjs(previewData?.startDateTime?.$d).format(' YYYY')}</span> ,
          {dayjs(previewData?.startDateTime?.$d).format(' hh:mm A')}
          {' - ' + previewData?.timezone}
        </Text>

        <Divider />
        <Text>Frequency: </Text>
        <Text strong>{CapitalizeFirstChar(previewData?.frequency)}</Text>

        <Divider />
        <Text>Reminders & Timeline: </Text>
        <Text strong>
          {previewData?.remindersCount}
          {previewData?.remindersCount === 1 ? ' Reminder' : ' Reminders'}
        </Text>
        <ul style={{paddingLeft: 20}}>
          {reminderData?.map((item: number, index: number) => (
            <li key={index}>
              {getReminderDayes(item)}
              {getReminderDayes(item) === 1 ? ' Day' : ' Days'} before the end
              date
            </li>
          ))}
        </ul>
      </Card>

      <div>
        <strong>Note: </strong>The campaign ends automatically before the start
        of the next campaign in the frequency.
      </div>
    </div>
  );
};

export default CampaignPreview;
