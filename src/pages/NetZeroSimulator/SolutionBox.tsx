import {
  CheckOutlined,
  InfoCircleOutlined,
  PlusOutlined
} from '@ant-design/icons';
import {Col, Card, Row, Flex, Button} from 'antd';
import React from 'react';
import {Link} from 'react-router-dom';

const colspacer: React.CSSProperties = {padding: '5px'};
interface SolutionBoxProps {
  item: any;
  index: number;
}

const SolutionBox: React.FC<SolutionBoxProps> = ({item, index}) => {
  return (
    <Col key={index} style={colspacer} span={24}>
      <Card>
        <Row>
          <Col span={5}>
            <div className="loca__img">
              <img src={item.galleryImages[0]} className="img" />
            </div>
          </Col>
          <Col span={19}>
            <div className="credit-card-txt">
              <div className="creditcardHed">
                <div style={{font: 'normal 700 14px Montserrat'}}>
                  {item?.carbonOffsetTitle}
                </div>
                <Flex vertical style={{margin: '8px 0'}}>
                  <div>
                    Estimated Emission Reductions:
                    <span
                      style={{
                        font: 'normal 600 12px Montserrat',
                        marginLeft: '5px'
                      }}
                    >
                      {item?.estimatedEmissionReduction} tCO2e
                    </span>
                  </div>
                  <div>
                    Estimated Cost:
                    <span
                      style={{
                        font: 'normal 600 12px Montserrat',
                        marginLeft: '5px'
                      }}
                    >
                      {item?.estimatedCost}
                    </span>
                  </div>
                  <div>
                    Estimated Social Value:
                    <span
                      style={{
                        font: 'normal 600 12px Montserrat',
                        marginLeft: '5px'
                      }}
                    >
                      ${item?.socialValue} per tCO2e
                    </span>
                  </div>
                </Flex>
              </div>
              <div className="btn-credits">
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
                    style={{borderRadius: '8px'}}
                  >
                    {item?.plans?.length > 0 ? (
                      <CheckOutlined />
                    ) : (
                      <PlusOutlined />
                    )}
                    {item?.plans?.length > 0 ? 'Added' : 'Add To Plan'}
                  </Button>
                </Link>
                <Link
                  to={{
                    pathname:
                      '/ExploreSolution/CarbonOffsetSolution/Project-Details',
                    search: `?tab=CarbonOffsetSolution&id=${item?._id}`
                  }}
                >
                  <Button
                    type="default"
                    style={{
                      backgroundColor: '#FFF',
                      borderRadius: '8px',
                      border: '1px solid #D2D4DA',
                      alignItems: 'center'
                    }}
                  >
                    <InfoCircleOutlined />
                    More Info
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

export default SolutionBox;
