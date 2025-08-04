import {
  CheckOutlined,
  InfoCircleOutlined,
  PlusOutlined
} from '@ant-design/icons';
import {Col, Card, Row, Flex, Tag, Button} from 'antd';
import React from 'react';
import {Link} from 'react-router-dom';

import {CapitalizeFirstChar} from '../../../utils/CapitalizeFirstChar';

const colspacer: React.CSSProperties = {padding: '5px'};
interface ProductCardProps {
  item: any;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({item, index}) => {
  return (
    <Col key={index} style={colspacer} span={12}>
      <Card>
        <Row>
          <Col span={5}>
            <div className="loca__img">
              <img src={item.galleryImages[0]} />
            </div>
          </Col>
          <Col span={19}>
            <div className="credit-card-txt">
              <div className="creditcardHed">
                <Flex>
                  <Tag color="#EFEFEF" className="custom-tag">
                    {CapitalizeFirstChar(item?.esgCategory)}
                  </Tag>
                </Flex>
                <h3>{item?.carbonOffsetTitle}</h3>
              </div>

              <div className="btn-credits">
                <Link
                  to={{
                    pathname:
                      '/ExploreSolution/CarbonOffsetSolution/Project-Details',
                    search: `?tab=CarbonOffsetSolution&id=${item?._id}`
                  }}
                >
                  <Button
                    icon={<InfoCircleOutlined style={{fontSize: '20px'}} />}
                  />
                </Link>
                <Link
                  to={{
                    pathname:
                      '/ExploreSolution/CarbonOffsetSolution/Project-Details',
                    search: `?tab=CarbonOffsetSolution&plan=true&id=${item?._id}`
                  }}
                >
                  <Button
                    type="default"
                    className="btn-primary"
                    disabled={item?.plans?.length > 0}
                  >
                    {' '}
                    {item?.plans?.length > 0 ? (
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
                    {item?.plans?.length > 0 ? 'Added' : 'Add To Plan'}
                  </Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Card>
    </Col>
  );
};

export default ProductCard;
