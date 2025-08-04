import {SearchOutlined} from '@ant-design/icons';
import {Card, Input, Row, Col, Select, Pagination, Space, Tooltip} from 'antd';
import type {GetProps} from 'antd';
import React, {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';

import HandBag from '../../../assets/icons/Handbag.svg';
import Loader from '../../../components/Loader/Loader';
import NoData from '../../../components/NoData/NoData';
import PageContent from '../../../components/PageContent/PageContent';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import {CategoryOptions} from '../../../enums/Enums';
import useCarbonCreditStore from '../../../store/exploreSolutionStore/carbonCreditStore/carbonCreditStore';
import useCarbonOffsetStore from '../../../store/exploreSolutionStore/carbonOffsetStore/carbonOffsetStore';
import useUserStore from '../../../store/userStore/userStore';

import ProductCard from './ProductCard';


type SearchProps = GetProps<typeof Input.Search>;

const colspacer: React.CSSProperties = {padding: '15px'};
const rowspacer: React.CSSProperties = {
  marginLeft: '-15px',
  marginRight: '-15px'
};

const CarbonOffsetSolution: React.FC = () => {
  const navigate = useNavigate();
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const {isLoading, cOSolutions, fetchCOSolutions} = useCarbonOffsetStore();
  const [searchTerm, setSearchTerm] = useState('');

  const {
    isLoading: categoryLoading,
    fetchCategories,
    hasFetchedCategories
  } = useCarbonCreditStore();
  const {user} = useUserStore();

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

  const fetchSolutions = async (
    companyId: string,
    userId: string,
    category?: string,
    solutionId?: string,
    search?: string
  ) => {
    setLoading(true);
    try {
      await fetchCOSolutions(companyId, userId, category, solutionId, search);
    } catch (error: any) {
      console.error('error', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.company) {
      void fetchSolutions(user?.company, user?._id, '', '', '');
    }
  }, []);

  const fetchSolutionViaFilter = (value: any) => {
    void fetchSolutions(user?.company, user?._id, value, '', '');
  };

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearchTerm(value);
  };
  
  let handler: NodeJS.Timeout | undefined;
  useEffect(()=>{
    clearTimeout(handler);
    handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 2000);
  },[searchTerm]);

  useEffect(() => {
    if (user?.company && debouncedSearch) {
      void fetchCOSolutions(user?.company, user?._id, '', '', debouncedSearch);
    }
  }, [debouncedSearch]);

  const paginatedSolutions = cOSolutions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const onCartClick = () => {
    navigate('/ExploreSolution/CarbonOffsetSolution/carbon-offset-view');
  };

  return (
    <PageContent>
      <div className='carbon_offset_solution'>
      <Card
        title="Decarbonization Solutions"
        extra={
          <div style={{display: 'flex', width: '112.9%', alignItems: 'center', justifyContent: 'center'}}>
            <div className="custom-search-container">
              <input
                type="text"
                placeholder="Search Solutions..."
                className="custom-search-input"
                onChange={(e) => {
                  onSearch(e.target.value);
                }}
                value={searchTerm}
              />
              <SearchOutlined className="custom-search-icon" />
            </div>
            <Tooltip title="Decarbonization Solutions Plans">
              <img
                style={{cursor: 'pointer', margin: '10px 0 10px 10px'}}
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
        <div className="ESG-container">
          <div className="ESGFilters">
            <Space>
              <span  style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#000000'
              }}>Solutions Category :</span>
              <Select
                placeholder="Select Category"
                defaultValue={'All Categories'}
                style={{width: 200}}
                onChange={(value) => {
                  fetchSolutionViaFilter(value);
                }}
                loading={categoryLoading || isLoading}
                options={[
                  {value: '', label: 'All Categories'},
                  ...Object.values(CategoryOptions).map(({value, label}) => ({
                    value,
                    label
                  }))
                ]}
              />
            </Space>
          </div>

          <div className="carbon_offset">
            {isLoading || loading ? (
              <Loader isHome={true} />
            ) : paginatedSolutions.length ? (
              <Row style={rowspacer}>
                {paginatedSolutions.length &&
                  paginatedSolutions.map((item, index) => (
                    <ProductCard key={index} item={item} index={index} />
                  ))}
                <Col span={24} style={colspacer}>
                  <div className="pagonation-con">
                    <Pagination
                      current={currentPage}
                      pageSize={pageSize}
                      total={cOSolutions.length}
                      onChange={handlePageChange}
                      style={{marginTop: '16px', textAlign: 'center'}}
                    />
                  </div>
                </Col>
              </Row>
            ) : (
              <NoData />
            )}
          </div>
        </div>
      </Card>
      </div>
    </PageContent>
  );
};

export default CarbonOffsetSolution;
