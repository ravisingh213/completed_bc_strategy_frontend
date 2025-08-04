/* eslint-disable max-len */
import {CalendarOutlined} from '@ant-design/icons';
import type {TableProps} from 'antd';
import {Table, Card, Select, Tag, Row, Col, Flex} from 'antd';
import dayjs from 'dayjs';
import L from 'leaflet';
import React, {useEffect, useMemo, useState} from 'react';
import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import MarkerClusterGroup from 'react-leaflet-cluster';

import LocationPin from '../../../assets/icons/Location.svg';
import Right from '../../../assets/icons/Right.svg';
import Loader from '../../../components/Loader/Loader';
import {SolutionType} from '../../../enums/Enums';
import {useLocalizedDateFormatter} from '../../../hooks/useLocalizedDate/useLocalizedDate';
import useNetZeroPlanStore from '../../../store/netZeroPlanStore/netZeroPlanStore';
import useUserStore from '../../../store/userStore/userStore';
import {NetZeroPlanProjectType} from '../../../types/interfaces';

interface SolutionTypeInterface {
  value: string;
  label: string;
}

const NetZeroPlan: React.FC = () => {
  const {formatLocalizedDate} = useLocalizedDateFormatter();
  const [loadingNetZeroPlan, setLoadingNetZeroPlan] = useState<boolean>(true);
  const [selectedSolutionType, setSelectedSolutionType] = useState<string>('');
  const {esgCategoryCount, netZeroPlan, fetchNetZeroPlan} =
    useNetZeroPlanStore();

  const {user} = useUserStore();

  const CarbonCreditProjects = netZeroPlan.filter(
    (item: any) => item?.carbonCredits?.solutionName === 'carbonCredit'
  );

  const columns: TableProps<NetZeroPlanProjectType>['columns'] = useMemo(
    () => [
      {
        title: 'Project Name',
        dataIndex: 'title',
        key: 'title',
        width: '30%'
      },
      {
        title: 'Start Date',
        dataIndex: 'updatedAt',
        key: 'updatedAt',
        render: (record: string, row: any) => {

          return (
            <Flex key={`endDate-${row.id}`}>
              <span className="board-des-camp">
                <CalendarOutlined />
              </span>
              <span>{formatLocalizedDate(dayjs(record)?.toDate())}</span>
            </Flex>
          );
        }
      },
      {
        title: 'End Date',
        dataIndex: 'updatedAt',
        key: 'updatedAt',
        render: (record: string, row: any) => {
          return (
            <Flex key={`endDate-${row.id}`}>
              <span className="board-des-camp">
                <CalendarOutlined />
              </span>
              <span>{formatLocalizedDate(dayjs(record)?.toDate())}</span>
            </Flex>
          );
        }
      },
      {
        title: 'Location',
        dataIndex: 'carbonCredits',
        key: 'carbonCredits',
        render: (record: any, row: any) => {

          return (
            record?.solutionName === 'carbonCredit' ? (
              <span key={`location-${row.id}`}>
                <img src={LocationPin} alt="location" />{' '}
                {record?.location?.city?.split(',')[0] || record?.location?.city}
              </span>
            ) : (
              <Tag key={`location-${row.id}`} color={'#B3261E29'}>No Location</Tag>
            )
          );
          
        }
      },
      {
        title: 'Progress',
        dataIndex: 'isBuy',
        key: 'isBuy',
        render: (records: boolean, row: any) => {
          return (
            <Tag key={`progress-${row.id}`} color={'#BAF6EB'}>
              Ongoing
            </Tag>
          );
        }
      },
      {
        title: 'Action',
        dataIndex: 'action',
        key: 'action',
        render: (_, row: any) => {
          return (
            <Tag
              key={`action-${row.id}`}
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#F5FBF3',
                border: 'none',
                padding: '4px 6px',
                cursor: 'pointer'
              }}
              onClick={() => {
                window.open(
                  'https://www.figma.com/proto/P4AzGUpoMnK791PDhlW5iR/Bharat-Carbon?node-id=5861-12972&t=JNqBu3Kh9QrUjmsG-1&scaling=min-zoom&content-scaling=fixed&page-id=33%3A6671&starting-point-node-id=1680%3A5269',
                  '_blank'
                );
              }}
              color="#F5FBF3"
            >
              <img src={Right} alt="Action" />
            </Tag>
          );
        }
      }
    ],
    []
  );

  const createCustomMarker = (color: string) => {
    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="width: 20px; height: 20px; background-color: ${color}; border-radius: 50%;"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });
  };

  const categoryColors: Record<string, string> = {
    social: '#FF832B',
    governance: '#356683',
    environment: '#91C577'
  };

  const locations: Array<{
    position: [any, any];
    color: string;
    value?: string;
  }> = CarbonCreditProjects?.map((item: any) => ({
    position: [
      parseFloat(item?.carbonCredits?.location?.latitude),
      parseFloat(item?.carbonCredits?.location?.longitude)
    ],
    color: categoryColors[item.esgCategory],
    value: item.multiplicationFactor
      ? `${item?.minimumApproximateSpace * item?.multiplicationFactor} tCo2e`
      : undefined
  }));

  const handleMarkerHover = (e: any) => {
    const popup = e?.target?.getPopup();
    popup?.setLatLng(e?.latlng).openOn(e?.target?._map);
  };

  const handleMarkerOut = (e: any) => {
    const popup = e.target.getPopup();
    popup.remove();
  };

  const fetchNetZeroPlanData = async () => {
    setLoadingNetZeroPlan(true);
    try {
      if (user?._id) {
        await fetchNetZeroPlan(user?.company, user?._id, selectedSolutionType);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingNetZeroPlan(false);
    }
  };

  const onChange = (value: string) => {
    setSelectedSolutionType(value);
  };

  useEffect(() => {
    void fetchNetZeroPlanData();
  }, [selectedSolutionType]);

  const options: SolutionTypeInterface[] = Object.values(SolutionType);

  return (
    <Card
      title="Begin Your Journey!"
      extra={
        <div className="inline-select">
          <label>Solutions Type :</label>
          <Select
            style={{minHeight: '40px'}}
            onChange={onChange}
            value={selectedSolutionType}
          >
            {options.map((option) => (
              <Select.Option key={option.value} value={option.value}>
                {option.label}
              </Select.Option>
            ))}
          </Select>
        </div>
      }
    >
      <div className="netzeroPlan-map">
        {!loadingNetZeroPlan ? (
          <div className="map-wrapper">
            <MapContainer
              center={[28.6139, 77.209]}
              zoom={2}
              minZoom={1}
              style={{height: '600px', width: '100%'}}
            >
              <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}{r}.png" />
              <MarkerClusterGroup>
                {locations?.map((location, index) => (
                  <Marker
                    key={index}
                    position={location?.position}
                    icon={createCustomMarker(location?.color)}
                    eventHandlers={{
                      mouseover: handleMarkerHover,
                      mouseout: handleMarkerOut
                    }}
                  >
                    <Popup offset={[0, -2]}>
                      <p>{location?.value ?? 'No Data'}</p>
                    </Popup>
                  </Marker>
                ))}
              </MarkerClusterGroup>
            </MapContainer>
            <Row className="map-legend">
              <Col span={8} className="Tabstxt-con">
                <div className="TabstxtEnv">
                  <span className="indiColor"></span>
                  <h6>Environment</h6>
                  <h5>
                    {esgCategoryCount?.environment?.Count
                      ? esgCategoryCount?.environment?.Count
                      : 0}{' '}
                    Projects
                  </h5>
                  <span className="tag-stye tagongoing">
                    {esgCategoryCount?.environment?.Ongoing
                      ? esgCategoryCount?.environment?.Ongoing
                      : 0}{' '}
                    Ongoing
                  </span>
                  <br />
                  <span className="tag-stye tabcomplete">
                    {esgCategoryCount?.environment?.Completed
                      ? esgCategoryCount?.environment?.Completed
                      : 0}{' '}
                    Completed
                  </span>
                </div>
              </Col>
              <Col span={8} className="Tabstxt-con">
                <div className="Tabstxtsocial">
                  <span className="indiColor"></span>
                  <h6>Social</h6>
                  <h5>
                    {esgCategoryCount?.social?.Count
                      ? esgCategoryCount?.social?.Count
                      : 0}{' '}
                    Projects
                  </h5>
                  <span className="tag-stye tagongoing">
                    {esgCategoryCount?.social?.Ongoing
                      ? esgCategoryCount?.social?.Ongoing
                      : 0}{' '}
                    Ongoing
                  </span>
                  <br />
                  <span className="tag-stye tabcomplete">
                    {esgCategoryCount?.social?.Completed
                      ? esgCategoryCount?.social?.Completed
                      : 0}{' '}
                    Completed
                  </span>
                </div>
              </Col>
              <Col span={8} className="Tabstxt-con border-right-none">
                <div className="Tabstxtgover">
                  <span className="indiColor"></span>
                  <h6>Governance</h6>
                  <h5>
                    {esgCategoryCount?.governance?.Count
                      ? esgCategoryCount?.governance?.Count
                      : 0}{' '}
                    Projects
                  </h5>
                  <span className="tag-stye tagongoing">
                    {esgCategoryCount?.governance?.Ongoing
                      ? esgCategoryCount?.governance?.Ongoing
                      : 0}{' '}
                    Ongoing
                  </span>
                  <br />
                  <span className="tag-stye tabcomplete">
                    {esgCategoryCount?.governance?.Completed
                      ? esgCategoryCount?.governance?.Completed
                      : 0}{' '}
                    Completed
                  </span>
                </div>
              </Col>
            </Row>
          </div>
        ) : (
          <Loader />
        )}
      </div>

      <div className="netzeroTable">
        <div className="inline-select">
          <label>Progress :</label>
          <Select
            style={{minHeight: '40px'}}
            onChange={onChange}
            defaultValue="All"
          >
            <Select.Option value="All">All</Select.Option>
            <Select.Option value="Other">Other</Select.Option>
          </Select>
        </div>
        <Table
          columns={columns}
          dataSource={netZeroPlan}
          scroll={{x: 'max-content'}}
          loading={loadingNetZeroPlan}
          rowKey="_id"
        />
      </div>
    </Card>
  );
};

export default NetZeroPlan;
