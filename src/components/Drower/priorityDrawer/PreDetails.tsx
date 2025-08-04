import {Card, Flex, Tag} from 'antd';
import React from 'react';

import {PreDetailsProps} from './interfaces/Interfaces';

const PreDetails: React.FC<PreDetailsProps> = ({
  pillars,
  actionItems,
  values,
  selectedItems
}) => {
  const selectedPillar = pillars?.filter(
    (pillar: any) => values?.esgPillarId === pillar._id
  );
  const selected = values?.actionItem?.filter(
    (itemId: any) => selectedItems[itemId.actionItemId]
  );
  const filteredActionItems = actionItems?.filter(
    (actionItem: any) =>
      selected?.some((item: any) => item.actionItemId === actionItem._id)
  );

  return (
    <div>
      <div className="steps__head">
        <h2>Preview Details</h2>
      </div>
      <Card>
        <p className="mt-0">
          Pillar Selected: <strong>{selectedPillar[0]?.esgPillarTitle}</strong>
        </p>
        <p>Total Item Selected:</p>
        <Flex gap="4px 0" className="flexWarp">
          {filteredActionItems?.map((item: any, index: number) => (
            <Tag key={index} color="#D3EEC6">
              {item?.itemActionTitle}
            </Tag>
          ))}
        </Flex>
      </Card>
    </div>
  );
};

export default PreDetails;
