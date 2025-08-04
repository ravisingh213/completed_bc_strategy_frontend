/* eslint-disable no-console */
import {SearchOutlined} from '@ant-design/icons';
import {Button, Table, Card, Tabs, Select, Space, Tooltip, Input} from 'antd';
import type {TabsProps, TableProps, TableColumnType, InputRef} from 'antd';
import {FilterDropdownProps} from 'antd/es/table/interface';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';

import PriorityDrawer from '../../components/Drower/priorityDrawer/PriorityDrawer';
import Loader from '../../components/Loader/Loader';
import NoData from '../../components/NoData/NoData';
import PageContent from '../../components/PageContent/PageContent';
import {LabelConstants} from '../../constants/enums';
import {useFinancialYear} from '../../hooks/useFinancialYear/UseFinancialYear';
import usePriorityStore from '../../store/prioritiesStore/PrioritiesStore';
import useUserStore from '../../store/userStore/userStore';

import HeatMapCard from './HeatMapCard';

// const operations = (
//   <Button className="btn-primary">
//     <CloudDownloadOutlined /> Generate Report
//   </Button>
// );

const SDGPriorities: React.FC = () => {
  const [selectedFinancialYear, setSelectedFinancialYear] =
    useState<string>('');
  const [activeTab, setActiveTab] = useState('1');
  const [open, setOpen] = useState<boolean>(false);
  const [highImpactAreaData, setHighImpactAreaData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingHighImpactArea, setLoadingHighImpactArea] =
    useState<boolean>(false);
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const searchInput = useRef<InputRef>(null);
  const {t} = useTranslation();

  const {
    priorities,
    financialYears,
    fetchPriorities,
    fetchFinancialYears,
    fetchEmissionsData,
    fetchIntensityData,
    fetchConsumptionData
  } = usePriorityStore();

  const {user, company} = useUserStore();
  const {currentFinancialYear} = useFinancialYear(company?.fiscalYear);

  useEffect(() => {
    setSelectedFinancialYear(currentFinancialYear);
  }, [currentFinancialYear]);

  const handleSearch = useCallback(
    (
      selectedKeys: string[],
      confirm: FilterDropdownProps['confirm'],
      dataIndex: any
    ) => {
      confirm();
      setSearchText(selectedKeys[0]);
      setSearchedColumn(dataIndex);
    },
    []
  );

  const handleReset = useCallback((clearFilters: () => void) => {
    clearFilters();
    setSearchText('');
  }, []);

  const getColumnSearchProps = useCallback(
    (dataIndex: keyof any): TableColumnType<any> => ({
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters
      }) => (
        <div style={{padding: 8}}>
          <Input
            ref={searchInput}
            placeholder={'Search'}
            value={selectedKeys[0]}
            onChange={(e) => {
              setSelectedKeys(e.target.value ? [e.target.value] : []);
            }}
            onPressEnter={() => {
              handleSearch(selectedKeys as string[], confirm, dataIndex);
            }}
            style={{marginBottom: 8, display: 'block'}}
          />
          <Space>
            <Button
              type="primary"
              onClick={() => {
                handleSearch(selectedKeys as string[], confirm, dataIndex);
              }}
              icon={<SearchOutlined />}
              size="small"
              style={{width: 90}}
            >
              {t(LabelConstants.SEARCH)}
            </Button>
            <Button
              onClick={() => {
                clearFilters && handleReset(clearFilters);
              }}
              size="small"
              style={{width: 90}}
            >
              {t(LabelConstants.RESET)}
            </Button>
          </Space>
        </div>
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}} />
      ),
      onFilter: (value, record) => {
        // Special handling for esgItemActions which is an array
        if (
          dataIndex === 'esgItemActions' &&
          Array.isArray(record[dataIndex])
        ) {
          return record[dataIndex].some((action: any) =>
            action.itemActionTitle
              .toString()
              .toLowerCase()
              .includes((value as string).toLowerCase())
          );
        }

        // Default handling for string fields
        return record[dataIndex]
          ? record[dataIndex]
              .toString()
              .toLowerCase()
              .includes((value as string).toLowerCase())
          : false;
      },
      onFilterDropdownOpenChange: (visible) => {
        if (visible) {
          setTimeout(() => searchInput.current?.select(), 100);
        }
      },
      render: (text) =>
        searchedColumn === dataIndex ? (
          <Highlighter
            highlightStyle={{backgroundColor: '#ffc069', padding: 0}}
            searchWords={[searchText]}
            autoEscape
            textToHighlight={text ? text.toString() : ''}
          />
        ) : (
          text
        )
    }),
    [searchText, searchedColumn, t]
  );

  const columns: TableProps<any>['columns'] = [
    {
      title: 'SDGs',
      dataIndex: 'imageUrl',
      width: '10%',
      render: (_, record) => {
        const imageUrl = record.imageUrl;

        return (
          <Space size="middle">
            <div className="sdgimg">
              <img src={imageUrl} />
            </div>
          </Space>
        );
      }
    },
    {
      title: 'Description',
      dataIndex: 'description',
      width: '50%',
      ...getColumnSearchProps('description'),
      render: (_, record) => <span>{record.description}</span>
    },
    {
      title: 'Action Item',
      dataIndex: 'esgItemActions',
      width: '20%',
      ...getColumnSearchProps('esgItemActions'),
      render: (_, record) => (
        <div className="actItems">
          {record.esgItemActions?.map((action: any) => (
            <div className="actionItems" key={action._id}>
              <p>{action.itemActionTitle}</p>
              <span
                className={`dot ${
                  action.priority === '1'
                    ? 'greendot'
                    : action.priority === '2'
                      ? 'yellowdot'
                      : action.priority === '3'
                        ? 'reddot'
                        : ''
                }`}
              ></span>
            </div>
          ))}
        </div>
      )
    }
  ];

  const onChange = (value: string) => {
    setHighImpactAreaData(null);
    setSelectedFinancialYear(value);
    setActiveTab('1');
  };

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const fetchHighImpactAreaData = async (type: string) => {
    setLoadingHighImpactArea(true);
    try {
      const response =
        type === '1'
          ? await fetchEmissionsData(selectedFinancialYear, user?.company)
          : type === '2'
            ? await fetchIntensityData(selectedFinancialYear, user?.company)
            : await fetchConsumptionData(selectedFinancialYear, user?.company);
      setHighImpactAreaData(response);
    } catch (error: any) {
      console.error('Error fetching financial years:', error);
    } finally {
      setLoadingHighImpactArea(false);
    }
  };

  const onTabChange = (value: string) => {
    setHighImpactAreaData(null);
    setActiveTab(value);
    void fetchHighImpactAreaData(value);
  };

  const fetchData = async (FinancialYear: string, companyId: string) => {
    setLoading(true);
    try {
      await fetchPriorities(FinancialYear, companyId);
      await fetchHighImpactAreaData('1');
    } catch (error: any) {
      console.error('Error fetching priorities:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFinancialYear = async () => {
    setLoading(true);
    try {
      await fetchFinancialYears();
    } catch (error: any) {
      console.error('Error fetching financial years:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchFinancialYear();
  }, []);

  useEffect(() => {
    if (user?.company && selectedFinancialYear) {
      void fetchData(selectedFinancialYear, user?.company);
    }
  }, [selectedFinancialYear]);

  const yearOptions = financialYears
    ? financialYears.map((item) => ({
        label: item,
        value: item
      }))
    : [];

  const tabitems: TabsProps['items'] = useMemo(
    () => [
      {
        key: '1',
        label: 'Emissions',
        children: (
          <div className="purpose">
            <HeatMapCard
              id={'1'}
              highImpactAreaData={highImpactAreaData}
              currentFinancialYear={currentFinancialYear}
              activeTab={activeTab}
            />
          </div>
        )
      },
      {
        key: '2',
        label: 'Intensity',
        children: (
          <div className="purpose">
            <HeatMapCard
              id={'2'}
              highImpactAreaData={highImpactAreaData}
              currentFinancialYear={currentFinancialYear}
              activeTab={activeTab}
            />
          </div>
        )
      },
      {
        key: '3',
        label: 'Consumptions',
        children: (
          <div className="purpose">
            <HeatMapCard
              id={'3'}
              highImpactAreaData={highImpactAreaData}
              currentFinancialYear={currentFinancialYear}
              activeTab={activeTab}
            />
          </div>
        )
      }
    ],
    [highImpactAreaData]
  );

  return (
    <PageContent>
      <Card title="My SDG Priorities" className="SDG_priority">
        <div className="campaignlist">
          <h3>High Impact Areas</h3>
          {''}{' '}
          <Select
            showSearch
            placeholder="Select Financial Year"
            optionFilterProp="label"
            onChange={onChange}
            value={selectedFinancialYear}
            loading={loading}
            options={yearOptions}
          />
        </div>

        {loadingHighImpactArea ? (
          <Loader />
        ) : highImpactAreaData || highImpactAreaData?.length > 0 ? (
          <Tabs activeKey={activeTab} items={tabitems} onChange={onTabChange} />
        ) : (
          <NoData />
        )}

        <Card
          title="Priority SDGs"
          extra={
            <Tooltip
              title={
                priorities?.mergedResult?.length > 0
                  ? 'Priorities are already set for the selected financial year!'
                  : 'Set SDGs Priorities'
              }
            >
              <Button
                disabled={
                  !!(
                    !selectedFinancialYear ||
                    priorities?.mergedResult?.length > 0
                  )
                }
                onClick={showDrawer}
                className="ant-btn ant-btn-default btn-primary"
              >
                Set SDGs
              </Button>
            </Tooltip>
          }
          className="SDG-priority"
        >
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: '#000000'
            }}
          >
            Pillar Selected: {priorities?.pillar?.esgPillarTitle ?? ''}
          </h4>
          <Table
            columns={columns}
            loading={loading}
            dataSource={priorities?.mergedResult}
            pagination={false}
          />
        </Card>

        <PriorityDrawer
          onClose={onClose}
          open={open}
          setOpen={setOpen}
          selectedFinancialYear={selectedFinancialYear}
        />
      </Card>
    </PageContent>
  );
};

export default SDGPriorities;
