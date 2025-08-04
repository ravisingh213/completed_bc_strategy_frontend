import {ReloadOutlined, SearchOutlined} from '@ant-design/icons';
import {
  Card,
  Input,
  Row,
  Col,
  Select,
  Button,
  Pagination,
  Space,
  Tooltip
} from 'antd';
import type {GetProps} from 'antd';
import React, {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';

import HandBag from '../../../assets/icons/Handbag.svg';
import Loader from '../../../components/Loader/Loader';
import NoData from '../../../components/NoData/NoData';
import PageContent from '../../../components/PageContent/PageContent';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import {ITEMS_PER_ESG_PAGE} from '../../../constants/Constant';
import ESGActionItemService from '../../../helper/services/exploreSolution/masterServices/actionItem.service';
import useESGServiceStore from '../../../store/exploreSolutionStore/ESGServiceStore/ESGServiceStore';
import useESGActionMasterStore from '../../../store/masterStore/exploreSolutionMasterStore/actionItemStore/actionItemStore';
import useESGProjectTypeStore from '../../../store/masterStore/exploreSolutionMasterStore/projectTypeStore/projectTypeStore';
import useUserStore from '../../../store/userStore/userStore';

import ProductCard from './ProductCard';

type SearchProps = GetProps<typeof Input.Search>;

const colspacer: React.CSSProperties = {padding: '15px'};
const rowspacer: React.CSSProperties = {
  marginLeft: '-15px',
  marginRight: '-15px'
};

const ESGService: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [ESGServiceLoading, setESGServiceLoading] = useState<boolean>(false);
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [esgActionItems, setEsgActionItems] = useState<any[]>([]);
  const [selectedPillar, setSelectedPillar] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<string>('');
  const [selectedProjectType, setSelectedProjectType] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState('');

  // const {
  //   exploreSolutionPillars,
  //   hasFetchedExploreSolutionPillars,
  //   fetchExploreSolutionPillars
  // } = usePillarMasterStore();

  const {
    esgPillarDropDown,
    hasFetchedEsgPillarDropDown,
    fetchEsgPillarDropDown
  } = useESGActionMasterStore();
  const {user} = useUserStore();

  const {
    esgProjectTypeDropdown,
    hasFetchedEsgProjectTypeDropdown,
    fetchEsgProjectTypeDropdown
  } = useESGProjectTypeStore();
  const {ESGServices, fetchESGServices} = useESGServiceStore();

  const fetchData = async () => {
    const promises = [];

    if (!hasFetchedEsgPillarDropDown || esgPillarDropDown?.length === 0) {
      promises.push(fetchEsgPillarDropDown());
    }

    if (
      !hasFetchedEsgProjectTypeDropdown ||
      esgProjectTypeDropdown?.length === 0
    ) {
      promises.push(fetchEsgProjectTypeDropdown());
    }

    try {
      await Promise.all(promises);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  useEffect(() => {
    void fetchData();
  }, []);

  const fetchActionItems = async (id: string) => {
    setLoading(true);
    setSelectedPillar(id);
    setSelectedItem('');
    try {
      const response = await ESGActionItemService.getEsgActionItemsByPillar(id);
      setEsgActionItems(response?.data);
    } catch (error: any) {
      console.error(error.message || 'Failed to fetch Action Items');
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async (
    companyId: string,
    userId: string,
    selectedPillar?: string,
    selectedItem?: string,
    selectedProjectType?: string,
    serviceId?: string,
    search?: string
  ) => {
    setESGServiceLoading(true);
    try {
      await fetchESGServices(
        companyId,
        userId,
        selectedPillar,
        selectedItem,
        selectedProjectType,
        serviceId,
        search
      );
    } catch (error: any) {
      console.error(error.message || 'Failed to fetch Services');
    } finally {
      setESGServiceLoading(false);
    }
  };

  useEffect(() => {
    if (user?.company) {
      void fetchServices(
        user?.company,
        user?._id,
        selectedPillar,
        selectedItem,
        selectedProjectType,
        '',
        ''
      );
    }
  }, [selectedPillar, selectedItem, selectedProjectType]);

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearchTerm(value);
  };

  let handler: NodeJS.Timeout | undefined;
  useEffect(() => {
    clearTimeout(handler);
    handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 2000);
  }, [searchTerm]);

  useEffect(() => {
    if (user?.company && debouncedSearch) {
      void fetchServices(
        user?.company,
        user?._id,
        '',
        '',
        '',
        '',
        debouncedSearch
      );
    }
  }, [debouncedSearch]);

  const paginatedServices = ESGServices.slice(
    (currentPage - 1) * ITEMS_PER_ESG_PAGE,
    currentPage * ITEMS_PER_ESG_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const onCartClick = () => {
    navigate('/ExploreSolution/ESGService/Esg-Service-view');
  };

  return (
    <PageContent>
      <div className="ESG_Service_page">
        <Card
          title="ESG Services"
          extra={
            <div
              style={{
                display: 'flex',
                width: '112.9%',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div className="custom-search-container">
                <input
                  type="text"
                  placeholder="Search Services..."
                  className="custom-search-input"
                  onChange={(e) => {
                    onSearch(e.target.value);
                  }}
                  value={searchTerm}
                />
                <SearchOutlined className="custom-search-icon" />
              </div>
              <Tooltip title="ESG Services Plans">
                <img
                  style={{cursor: 'pointer', margin: '7px', marginLeft: '10px'}}
                  src={HandBag}
                  alt="HandBag"
                  onClick={() => {
                    onCartClick();
                  }}
                />{' '}
              </Tooltip>
            </div>
          }
        >
          <div className="ESG-container">
            <div className="ESGFilters">
              <Select
                className="select-dropdown"
                placeholder="Select ESG Pillar"
                style={{width: 200}}
                onChange={(value) => {
                  void fetchActionItems(value);
                }}
                value={selectedPillar || undefined}
                options={
                  esgPillarDropDown?.length > 0
                    ? esgPillarDropDown?.map((pillar) => ({
                        value: pillar._id,
                        label: pillar.esgPillarTitle
                      }))
                    : []
                }
              />

              <Space>
                <Select
                  placeholder="Select ESG Action Item"
                  disabled={loading || selectedPillar === ''}
                  loading={loading || ESGServiceLoading}
                  style={{width: 200}}
                  onChange={(value) => {
                    setSelectedItem(value);
                  }}
                  value={selectedItem || undefined}
                  options={
                    esgActionItems.length > 0
                      ? esgActionItems.map((item) => ({
                          value: item?._id,
                          label: item?.itemActionTitle
                        }))
                      : []
                  }
                />
              </Space>
              <Select
                placeholder="Select ESG Project Type"
                style={{width: 200}}
                loading={ESGServiceLoading}
                onChange={(value) => {
                  setSelectedProjectType(value);
                }}
                value={selectedProjectType || undefined}
                options={
                  esgProjectTypeDropdown?.length > 0
                    ? esgProjectTypeDropdown?.map((project) => ({
                        value: project._id,
                        label: project.projectTypeTitle
                      }))
                    : []
                }
              />
              <Button
                icon={<ReloadOutlined />}
                onClick={() => {
                  setSelectedPillar('');
                  setSelectedItem('');
                  setSelectedProjectType('');
                  setSearchTerm('');
                  setDebouncedSearch('');
                }}
              />
            </div>

            <div className="ESGServices">
              <Row style={rowspacer}>
                {ESGServiceLoading ? (
                  <Loader topMargin={true} />
                ) : paginatedServices.length > 0 ? (
                  <>
                    {paginatedServices.map((service, index) => (
                      <ProductCard
                        key={index}
                        service={service}
                        index={index}
                      />
                    ))}
                    <Col span={24} style={colspacer}>
                      <div className="pagonation-con">
                        <Pagination
                          current={currentPage}
                          total={ESGServices.length}
                          pageSize={ITEMS_PER_ESG_PAGE}
                          onChange={handlePageChange}
                        />
                      </div>
                    </Col>
                  </>
                ) : (
                  <div style={{marginLeft: '47%'}}>
                    <NoData topMargin={true} />
                  </div>
                )}
              </Row>
            </div>
          </div>
        </Card>
      </div>
    </PageContent>
  );
};

export default ESGService;
