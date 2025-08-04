import {
  CheckOutlined,
  InfoCircleOutlined,
  PlusOutlined
} from '@ant-design/icons';
import {Col, Card, Row, Flex, Tag, Button} from 'antd';
import React from 'react';
import {Link} from 'react-router-dom';

const colspacer: React.CSSProperties = {padding: '5px'};
interface ProductCardProps {
  service: any;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({service, index}) => {
  return (
    <Col key={index} style={colspacer} span={12}>
      <Card>
        <Row>
          <Col span={5}>
            <div className="loca__img">
              <img src={service.galleryImages[0]} />
            </div>
          </Col>
          <Col span={19}>
            <div className="credit-card-txt">
              <div className="creditcardHed">
                <Flex wrap="wrap" gap={4}>
                  <Tag color="#D3EEC6" className="custom-tag">
                    {service?.esgPillarTitle}
                  </Tag>
                  <Tag color="#D3EEC6" className="custom-tag">
                    {service?.projectTypeTitle}
                  </Tag>
                  <Tag color="#EFEFEF" className="custom-tag">
                    {service?.esgCategory
                      ? service.esgCategory.charAt(0).toUpperCase() +
                        service.esgCategory.slice(1)
                      : ''}
                  </Tag>
                </Flex>
                <h3>{service?.projectMasterTitle}</h3>
              </div>

              <div className="btn-credits">
                <Link
                  to={{
                    pathname: '/ExploreSolution/ESGService/Project-Details',
                    search: `?tab=esgServices&id=${service?._id}`
                  }}
                >
                  <Button
                    icon={<InfoCircleOutlined style={{fontSize: '20px'}} />}
                  />
                </Link>
                <Link
                  to={{
                    pathname: '/ExploreSolution/ESGService/Project-Details',
                    search: `?tab=esgServices&plan=true&id=${service?._id}`
                  }}
                >
                  <Button
                    className="btn-primary"
                    disabled={service?.plans?.length > 0}
                  >
                    {' '}
                    {service?.plans?.length > 0 ? (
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
                    {service?.plans?.length > 0 ? 'Added' : 'Add To Plan'}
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
