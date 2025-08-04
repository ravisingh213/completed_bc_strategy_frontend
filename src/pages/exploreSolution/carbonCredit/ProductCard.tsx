import {
  CheckOutlined,
  InfoCircleOutlined,
  PlusOutlined
} from '@ant-design/icons';
import {Card, Row, Col, Button} from 'antd';
import React from 'react';
import {Link} from 'react-router-dom';

import LocationPin from '../../../assets/icons/Location.svg';

import {ProductCardProps} from './interfaces/Interfaces';

const ProductCard: React.FC<ProductCardProps> = ({credit, category}) => {
  return (
    <Card key={credit._id} className="mb-2">
      <Row>
        <Col span={7}>
          <div className="loca__img">
            <img src={credit?.galleryImages[0]} alt="Carbon Credit" />
          </div>
        </Col>
        <Col span={17}>
          <div className="credit-card-txt">
            <div className="creditcardHed">
              <h4>{credit?.carbonCreditsTitle}</h4>
              <span>
                <img src={LocationPin} /> {credit?.location?.city}
              </span>
            </div>
            <div className="btn-credits">
              <Link
                to={{
                  pathname: '/ExploreSolution/CarbonCredit/Project-Details',
                  search: `?tab=carbonCredit&selectedCategory=${category}&id=${credit?._id}`
                }}
              >
                <Button
                  icon={<InfoCircleOutlined style={{fontSize: '20px'}} />}
                />
              </Link>
              <Link
                to={{
                  pathname: '/ExploreSolution/CarbonCredit/Project-Details',
                  search: `?tab=carbonCredit&plan=true&selectedCategory=${category}&id=${credit?._id}`
                }}
              >
                <Button
                  disabled={credit?.plans?.length > 0}
                  className="btn-primary"
                >
                  {credit?.plans?.length > 0 ? (
                    <CheckOutlined
                      style={{
                        fontSize: '20px'
                      }}
                    />
                  ) : (
                    <PlusOutlined
                      style={{
                        fontSize: '20px'
                      }}
                    />
                  )}
                  {credit?.plans?.length > 0 ? 'Added' : 'Buy Credits'}
                </Button>
              </Link>
            </div>
          </div>
        </Col>
      </Row>
    </Card>
  );
};

export default ProductCard;
