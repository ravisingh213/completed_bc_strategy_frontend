import {ReloadOutlined, SearchOutlined} from '@ant-design/icons';
import {Autocomplete} from '@react-google-maps/api';
import {Card, Input, Row, Col, Select, Button, Pagination, Tooltip} from 'antd';
import type {GetProps} from 'antd';
import L from 'leaflet';
import React, {useEffect, useState} from 'react';
import 'leaflet/dist/leaflet.css';
import 'leaflet-geosearch/dist/geosearch.css';
import {MapContainer, TileLayer, Marker, Popup, useMap} from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import {useNavigate} from 'react-router-dom';

import HandBag from '../../../assets/icons/Handbag.svg';
import Loader from '../../../components/Loader/Loader';
import NoData from '../../../components/NoData/NoData';
import PageContent from '../../../components/PageContent/PageContent';
import {
  center,
  containerStyle,
  ITEMS_PER_PAGE,
  tileLayer
} from '../../../constants/Constant';
import {CategoryOptions} from '../../../enums/Enums';
import useCarbonCreditStore from '../../../store/exploreSolutionStore/carbonCreditStore/carbonCreditStore';
import useUserStore from '../../../store/userStore/userStore';

import ProductCard from './ProductCard';

type SearchProps = GetProps<typeof Input.Search>;

const defaultIcon = L.icon({
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = defaultIcon;

const SetMapCenter = ({
  center,
  zoom
}: {
  center: {lat: number; lng: number};
  zoom: number;
}) => {
  const map = useMap();
  map.setView(center, zoom);

  return null;
};

const colspacer: React.CSSProperties = {padding: '15px'};

const CarbonCredit: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [place, setPlace] = useState<any>(null);
  const [category, setCategory] = useState<string>('');
  const [address, setAddress] = useState<string | undefined>();
  const [debouncedSearch, setDebouncedSearch] = useState<string | undefined>(
    ''
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [autocomplete, setAutocomplete] =
    useState<google.maps.places.Autocomplete | null>(null);

  const {
    isLoading,
    fetchCarbonCredits,
    carbonCredits,
    fetchCategories,
    hasFetchedCategories
  } = useCarbonCreditStore();
  const {user} = useUserStore();

  const currentCredits = carbonCredits || [];

  let handler: NodeJS.Timeout | undefined;
  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearchTerm(value);
  };

  const onPlaceSelected = () => {
    if (autocomplete) {
      const place = autocomplete.getPlace();
      const locationObject = {
        city: place.formatted_address ?? '',
        latitude: String(place.geometry?.location?.lat()) ?? 0,
        longitude: String(place.geometry?.location?.lng()) ?? 0
      };

      setPlace(locationObject?.city);
      setAddress(locationObject?.city);
      setAddress(locationObject?.city);
    }
  };

  const fetchCredits = async (
    companyId?: any,
    userId?: any,
    category?: any,
    location?: any,
    creditId?: any,
    search?: any
  ) => {
    setLoading(true);
    try {
      await fetchCarbonCredits(
        companyId,
        userId,
        category,
        location,
        creditId,
        search
      );
    } catch (error: any) {
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    clearTimeout(handler);
    handler = setTimeout(() => {
      handler = setTimeout(() => {
        setDebouncedSearch(searchTerm);
      }, 1000);
    }, 1000);
  }, [searchTerm]);

  useEffect(() => {
    if (user?.company && debouncedSearch) {
      void fetchCredits(user?.company, user?._id, '', '', '', debouncedSearch);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    if (user?.company) {
      void fetchCredits(user?.company, user?._id, category, place, '', '');
    }
  }, [place, category]);

  const fetchCategory = async () => {
    if (!hasFetchedCategories) {
      try {
        await fetchCategories();
      } catch (error: any) {
        console.error(error?.message || 'Failed to fetch categories');
      }
    }
  };

  useEffect(() => {
    void fetchCategory();
  }, [fetchCategories, hasFetchedCategories]);

  const paginatedCredits = currentCredits.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  const onCartClick = () => {
    navigate('/ExploreSolution/CarbonCredit/carbon-credits-view');
  };

  return (
    <PageContent>
      <div className="credit-container">
        <Card
          title="Carbon Credit"
          extra={
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div className="custom-search-container">
                <input
                  type="text"
                  placeholder="Search Credits..."
                  className="custom-search-input"
                  onChange={(e) => {
                    onSearch(e.target.value);
                  }}
                  value={searchTerm}
                />
                <SearchOutlined className="custom-search-icon" />
              </div>
              <Tooltip title="Carbon Credit Plans">
                <img
                  style={{cursor: 'pointer', margin: '7px 0px 7px 15px'}}
                  src={HandBag}
                  alt="HandBag"
                  onClick={() => {
                    onCartClick();
                  }}
                />
              </Tooltip>
            </div>
          }
        >
          <div className="credit-filters">
            <div>
              <strong>{carbonCredits?.length || 0}</strong>
              <span className="projectshow"> Projects Available</span>
            </div>
            <div className="filter-dropdown">
              <div className="credit_Autocomplete">
                <Autocomplete
                  onLoad={(autocomplete) => {
                    setAutocomplete(autocomplete);
                  }}
                  onPlaceChanged={onPlaceSelected}
                >
                  <Input
                    placeholder="Search location"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                    }}
                  />
                </Autocomplete>
              </div>

              <Select
                placeholder="Select Categories"
                style={{width: 300}}
                defaultValue={''}
                onChange={(value) => {
                  setCategory(value);
                }}
                value={category}
                loading={isLoading}
                options={[
                  {value: '', label: 'All Categories'},
                  ...Object.values(CategoryOptions).map(({value, label}) => ({
                    value,
                    label
                  }))
                ]}
              />
              <Button
                icon={<ReloadOutlined />}
                onClick={() => {
                  setAddress('');
                  setPlace('');
                  setCategory('');
                  setSearchTerm('');
                  setDebouncedSearch('');
                }}
              />
            </div>
          </div>
          <div className="location__lists">
            <Row>
              {isLoading || loading ? (
                <div style={{textAlign: 'center', minWidth: '50%'}}>
                  <Loader topMargin={true} />
                </div>
              ) : paginatedCredits.length > 0 ? (
                <Col span={12} style={{minWidth: '50%'}}>
                  {paginatedCredits?.map((credit: any, index: number) => {
                    return (
                      <ProductCard
                        key={index}
                        credit={credit}
                        category={category}
                      />
                    );
                  })}
                </Col>
              ) : (
                <div style={{textAlign: 'center', minWidth: '50%'}}>
                  <NoData topMargin={true} />
                </div>
              )}
              <Col span={12}>
                <div className="credit-locationMap">
                  <MapContainer style={containerStyle}>
                    <SetMapCenter center={center} zoom={2} />
                    <TileLayer url={tileLayer} />
                    <MarkerClusterGroup>
                      {paginatedCredits?.map((credit: any) => {
                        if (
                          credit?.location?.latitude &&
                          credit?.location.longitude
                        ) {
                          return (
                            <Marker
                              key={credit._id}
                              position={[
                                credit?.location?.latitude,
                                credit?.location?.longitude
                              ]}
                              eventHandlers={{
                                mouseover: (e) => {
                                  e.target.openPopup();
                                },
                                mouseout: (e) => {
                                  e.target.closePopup();
                                }
                              }}
                            >
                              <Popup offset={[0, -30]}>
                                {credit.carbonCreditsTitle}
                              </Popup>
                            </Marker>
                          );
                        }

                        return null;
                      })}
                    </MarkerClusterGroup>
                  </MapContainer>
                </div>
                <Col span={24} style={colspacer}>
                  <div className="pagonation-con">
                    <Pagination
                      current={currentPage}
                      total={currentCredits.length}
                      pageSize={ITEMS_PER_PAGE}
                      onChange={handlePageChange}
                    />
                  </div>
                </Col>
              </Col>
            </Row>
          </div>
        </Card>
      </div>
    </PageContent>
  );
};

export default CarbonCredit;
