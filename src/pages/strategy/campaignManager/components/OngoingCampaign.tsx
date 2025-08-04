import {Card, Row} from 'antd';
import React from 'react';

import logoIcon from '../../../../assets/icons/Lock.svg';

const OngoingCampaign: React.FC = () => {
  return (
    <Card className="cardStyle">
      <Row className='ongoing-card-content' align={'middle'} justify={'center'}>
        <div className="img-container">
          <img src={logoIcon} alt="Ongoing" className="img-ongoing" />
        </div>
        <div className="textStyle">Ongoing ...</div>
      </Row>
    </Card>
  );
};

export default OngoingCampaign;
