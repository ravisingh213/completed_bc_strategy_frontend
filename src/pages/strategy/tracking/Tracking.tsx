import {CalendarOutlined, SearchOutlined} from '@ant-design/icons';
import {
  Card,
  Row,
  Col,
  Table,
  Select,
  Form,
  Flex,
  Tag,
  Progress,
  message,
  Input,
  Space,
  Button
} from 'antd';
import type {InputRef, TableColumnType} from 'antd';
import {FilterDropdownProps} from 'antd/es/table/interface';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import {t} from 'i18next';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Highlighter from 'react-highlight-words';
import {BarChart, Bar, Legend, LabelList} from 'recharts';

import users from '../../../assets/icons/Users_Group.svg';
import Loader from '../../../components/Loader/Loader';
import NoData from '../../../components/NoData/NoData';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants} from '../../../constants/enums';
import {useLocalizedDateFormatter} from '../../../hooks/useLocalizedDate/useLocalizedDate';
import useCampaignStore from '../../../store/strategyStore/campaignStore/campaignStore';
import useTrackingStore from '../../../store/strategyStore/trackingStore/trackingStore';
import useUserStore from '../../../store/userStore/userStore';
import {CampaignType} from '../../../types/interfaces';
import {CapitalizeFirstChar} from '../../../utils/CapitalizeFirstChar';
import {ReorderStakeholders} from '../../../utils/ReOrderStakeholderGroups';

dayjs.extend(customParseFormat);
const style: React.CSSProperties = {padding: '8px 0'};
const {Option} = Select;

const Tracking: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [searchedColumn, setSearchedColumn] = useState<string>('');
  const [sortedStakeholder, setSortedStakeholder] = useState<{
    internal: any[];
    external: any[];
  }>({
    internal: [],
    external: []
  });
  const {campaigns, isLoading, hasFetchedCampaign, fetchCampaign} =
    useCampaignStore();
  const {user} = useUserStore();
  const {
    tracking,
    fetchTracking,
    completedCampaigns,
    completedCampaignLoading,
    hasFetchedCompletedCampaign,
    fetchCompletedCampaign
  } = useTrackingStore();

  const searchInput = useRef<InputRef>(null);

  // Search handlers
  type DataIndex = keyof CampaignType;

  useEffect(() => {
    if (tracking) {
      const internal = Array.isArray(tracking?.internal)
        ? ReorderStakeholders(tracking?.internal)
        : [];
      const external = Array.isArray(tracking?.external)
        ? ReorderStakeholders(tracking?.external)
        : [];
      setSortedStakeholder({internal, external});
    }
  }, [tracking]);

  const [selectedCampaign, setSelectedCampaign] = React.useState<
    string | undefined
  >('');

  const {formatLocalizedDate} = useLocalizedDateFormatter();

  const [filteredCampaigns, setFilteredCampaigns] =
    React.useState<string>('all');

  const handleCampaignStatusFilter = useCallback((value: string) => {
    setFilteredCampaigns(value);
  }, []);

  // Filter the data based on selected status
  const filteredCampaignsData =
    filteredCampaigns === 'all'
      ? campaigns
      : campaigns.filter((item) => item.status === filteredCampaigns);

  const handleSearch = useCallback(
    (
      selectedKeys: string[],
      confirm: FilterDropdownProps['confirm'],
      dataIndex: DataIndex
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
    (dataIndex: DataIndex): TableColumnType<CampaignType> => ({
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters,
        close
      }) => (
        <div
          style={{padding: 8}}
          onKeyDown={(e) => {
            e.stopPropagation();
          }}
        >
          <Input
            ref={searchInput}
            placeholder={dataIndex === '_id' ? 'Template ID' : 'Template Name'}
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
            <Button
              type="link"
              size="small"
              onClick={() => {
                confirm({closeDropdown: false});
                setSearchText((selectedKeys as string[])[0]);
                setSearchedColumn(dataIndex);
              }}
            >
              {t(LabelConstants.FILTER)}
            </Button>
            <Button type="link" size="small" onClick={close}>
              {t(LabelConstants.CLOSE)}
            </Button>
          </Space>
        </div>
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}} />
      ),
      onFilter: (value, record) => {
        const recordValue = record[dataIndex];

        return recordValue !== undefined && recordValue !== null
          ? recordValue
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
    [searchText, searchedColumn]
  );

  const columns: Array<TableColumnType<CampaignType>> = useMemo(
    () => [
      {
        title: 'Campaign ID',
        dataIndex: '_id',
        fixed: 'left',
        ...getColumnSearchProps('_id')
      },
      {
        title: 'Campaign Name',
        dataIndex: 'campaignName',
        ...getColumnSearchProps('campaignName')
      },
      {
        title: 'Framework',
        dataIndex: 'frameworkTitle',
        ...getColumnSearchProps('frameworkTitle')
      },
      {
        title: 'Date',
        dataIndex: 'startDate',
        ...getColumnSearchProps('startDate'),
        render: (text) => (
          <Flex>
            <span className="board-des-camp">
              <CalendarOutlined />
            </span>
            <span>{formatLocalizedDate(dayjs(text)?.toDate())}</span>
          </Flex>
        )
      },
      {
        title: 'Count',
        dataIndex: 'sendCount',
        ...getColumnSearchProps('sendCount'),
        render: (record: number) => (
          <Flex>
            <span className="board-des">
              <img src={users} className="action-icons" alt="users" />
              {record}
            </span>
          </Flex>
        )
      },
      {
        title: 'Delivery',
        dataIndex: 'methodOfSending',
        ...getColumnSearchProps('methodOfSending'),
        render: (records: string) => (
          <>
            <Tag
              color={
                records === 'upcoming'
                  ? '#7D929E'
                  : records === 'ongoing'
                    ? '#BAF5EA'
                    : '#BCE3AA'
              }
            >
              {CapitalizeFirstChar(records)}
            </Tag>
          </>
        )
      },
      {
        title: 'Participate Rate',
        dataIndex: 'participateRate',
        ...getColumnSearchProps('participateRate'),
        render: (record: number) => (
          <Flex>
            <Progress
              percent={parseFloat(record?.toFixed(2))}
              size="small"
              strokeColor="#356683"
              strokeWidth={1}
              trailColor="#e6e6e6"
              format={(percent) => (
                <span style={{color: 'black'}}>{percent?.toFixed(0)}%</span>
              )}
            />
          </Flex>
        )
      },
      {
        title: 'Status',
        dataIndex: 'status',
        width: '8%',
        fixed: 'right',
        filters: [
          {text: 'Upcoming', value: 'upcoming'},
          {text: 'Ongoing', value: 'ongoing'},
          {text: 'Completed', value: 'completed'}
        ],
        onFilter: (value, record) => record.status === value,
        render: (records: string) => (
          <>
            <Tag
              color={
                records === 'upcoming'
                  ? '#7D929E'
                  : records === 'ongoing'
                    ? '#BAF5EA'
                    : '#BCE3AA'
              }
            >
              {CapitalizeFirstChar(records)}
            </Tag>
          </>
        )
      }
    ],
    []
  );

  const handleCampaignChange = useCallback(
    async (value: string) => {
      setLoading(true);
      setSelectedCampaign(value);
      try {
        const response = await fetchTracking(value);
        void message.success(response?.message);
      } catch (error: any) {
        void message.error(error?.message);
      } finally {
        setLoading(false);
      }
    },
    [fetchTracking]
  );

  const fetchData = async () => {
    try {
      await Promise.all([
        (!hasFetchedCampaign || campaigns.length === 0) &&
          fetchCampaign(user?.company),
        (!hasFetchedCompletedCampaign || completedCampaigns?.length === 0) &&
          fetchCompletedCampaign(user?.company)
      ]);
    } catch (error: any) {}
  };

  useEffect(() => {
    if (user?.company && !isLoading && !completedCampaignLoading) {
      void fetchData();
    }
  }, []);

  useEffect(() => {
    if (completedCampaigns?.length > 0 && !selectedCampaign && !tracking) {
      const firstCampaignId = completedCampaigns[0]._id;
      void handleCampaignChange(firstCampaignId);
    } else {
      setSelectedCampaign(tracking?.campaignId);
    }
  }, [completedCampaigns]);

  return (
    <PageContent>
      <Card title="Campaign Tracker">
        <Card
          extra={
            <Row justify={'end'} align={'middle'}>
              <Col style={{marginRight: '10px'}}>
                {' '}
                <b>Campaigns : </b>{' '}
              </Col>
              <Col>
                <div className="selectCampaign">
                  <Select
                    showSearch
                    className="selectCampaignWidth"
                    placeholder="Select Campaign"
                    optionFilterProp="label"
                    onChange={(e) => {
                      void handleCampaignChange(e);
                    }}
                    value={selectedCampaign}
                  >
                    {completedCampaigns?.length > 0 &&
                      completedCampaigns.map((item: any) => (
                        <Option
                          key={item._id}
                          value={item._id}
                          label={item.campaignName}
                        >
                          {item.campaignName}
                        </Option>
                      ))}
                  </Select>
                </div>
              </Col>
            </Row>
          }
        >
          {tracking ? (
            sortedStakeholder?.internal?.length > 0 && (
              <>
                <b>Internal Stakeholders</b>
                <Row gutter={8}>
                  {sortedStakeholder?.internal?.map((track, index) => {
                    return (
                      <Col
                        className="gutter-row"
                        key={index}
                        xs={24}
                        sm={24}
                        md={12}
                        lg={6}
                        xl={6}
                      >
                        <div style={style}>
                          <Card className="strategy_d trackingbar">
                            <div className="card__Tile">
                              <h2>{track?.stakeholderTitle}</h2>
                              <span
                                className="board-des"
                                style={{fontWeight: 500, fontSize: '20px'}}
                              >
                                <img
                                  src={users}
                                  className="action-icons"
                                  alt="users"
                                />{' '}
                                {track?.usersCount}
                              </span>
                            </div>
                            <div className="sort__chart">
                              <BarChart
                                width={220}
                                height={100}
                                data={[
                                  {
                                    sent: track?.usersCount || 0,
                                    responded: track?.reportingData?.length || 0
                                  }
                                ]}
                                barGap={10}
                                barCategoryGap={20}
                              >
                                <Legend
                                  layout="vertical"
                                  verticalAlign="middle"
                                  align="left"
                                  iconType="circle"
                                  content={({payload}) => (
                                    <ul
                                      style={{
                                        listStyle: 'none',
                                        padding: 0,
                                        margin: 0
                                      }}
                                    >
                                      {payload?.map((entry, index) => (
                                        <li
                                          key={`item-${index}`}
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            marginTop:
                                              index === 0
                                                ? '20px'
                                                : index === 0
                                                  ? '10px'
                                                  : '0px',
                                            marginRight: '10px'
                                          }}
                                        >
                                          <span
                                            style={{
                                              display: 'inline-block',
                                              width: 15,
                                              height: 15,
                                              borderRadius: '50%',
                                              backgroundColor: entry.color,
                                              marginRight: 8
                                            }}
                                          />
                                          <span
                                            style={{
                                              fontSize: 12,
                                              fontWeight: 700
                                            }}
                                          >
                                            {entry.value
                                              .charAt(0)
                                              .toUpperCase() +
                                              entry.value.slice(1)}
                                          </span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                />
                                <Bar
                                  dataKey="sent"
                                  fill="#356683"
                                  barSize={43}
                                  shape={(props: any) => {
                                    const {x, y, width, height} = props;
                                    const radius = 6;
                                    const actualHeight = Math.max(height, 2);
                                    const actualY = height < 2 ? y - 1 : y;

                                    if (height < radius * 2) {
                                      return (
                                        <rect
                                          x={x}
                                          y={actualY}
                                          width={width}
                                          height={actualHeight}
                                          fill="#356683"
                                        />
                                      );
                                    }

                                    return (
                                      <path
                                        d={`
                                          M ${x},${actualY + actualHeight}
                                          L ${x},${actualY + radius}
                                          Q ${x},${actualY} ${
                                            x + radius
                                          },${actualY}
                                          L ${x + width - radius},${actualY}
                                          Q ${x + width},${actualY} ${
                                            x + width
                                          },${actualY + radius}
                                          L ${x + width},${
                                            actualY + actualHeight
                                          }
                                          Z
                                        `}
                                        fill="#356683"
                                      />
                                    );
                                  }}
                                >
                                  <LabelList
                                    dataKey="sent"
                                    position="top"
                                    fill={
                                      track?.usersCount === 0
                                        ? '#356683'
                                        : 'white'
                                    }
                                    formatter={(value: any) =>
                                      value !== null ? value : ''
                                    }
                                  />
                                </Bar>
                                <Bar
                                  dataKey="responded"
                                  fill="#b1c4cf"
                                  barSize={43}
                                  shape={(props: any) => {
                                    const {x, y, width, height} = props;
                                    const radius = 6;
                                    const actualHeight = Math.max(height, 2);
                                    const actualY = height < 2 ? y - 1 : y;

                                    if (height < radius * 2) {
                                      return (
                                        <rect
                                          x={x}
                                          y={actualY}
                                          width={width}
                                          height={actualHeight}
                                          fill="#b1c4cf"
                                        />
                                      );
                                    }

                                    return (
                                      <path
                                        d={`
                                          M ${x},${actualY + actualHeight}
                                          L ${x},${actualY + radius}
                                          Q ${x},${actualY} ${
                                            x + radius
                                          },${actualY}
                                          L ${x + width - radius},${actualY}
                                          Q ${x + width},${actualY} ${
                                            x + width
                                          },${actualY + radius}
                                          L ${x + width},${
                                            actualY + actualHeight
                                          }
                                          Z
                                        `}
                                        fill="#b1c4cf"
                                      />
                                    );
                                  }}
                                >
                                  <LabelList
                                    dataKey="responded"
                                    position="top"
                                    fill={
                                      track?.reportingData?.length === 0
                                        ? '#356683'
                                        : 'white'
                                    }
                                    formatter={(value: any) =>
                                      value !== null ? value : ''
                                    }
                                  />
                                </Bar>
                              </BarChart>
                            </div>
                          </Card>
                        </div>
                      </Col>
                    );
                  })}
                </Row>
              </>
            )
          ) : loading ? (
            <Loader />
          ) : (
            <NoData topMargin={true} />
          )}
          {tracking && sortedStakeholder?.external?.length > 0 && (
            <>
              <b>External Stakeholders</b>
              <Row gutter={8}>
                {sortedStakeholder?.external?.map((track, index) => {
                  return (
                    <Col
                      className="gutter-row"
                      key={index}
                      xs={24}
                      sm={24}
                      md={12}
                      lg={6}
                      xl={6}
                    >
                      <div style={style}>
                        <Card className="strategy_d">
                          <div className="card__Tile">
                            <h2>{track?.stakeholderTitle}</h2>
                            <span
                              className="board-des"
                              style={{fontWeight: 500, fontSize: '20px'}}
                            >
                              <img
                                src={users}
                                className="action-icons"
                                alt="users"
                              />{' '}
                              {track?.usersCount}
                            </span>
                          </div>
                          <div className="sort__chart">
                            <BarChart
                              width={220}
                              height={100}
                              data={[
                                {
                                  sent: track?.usersCount || 0,
                                  responded: track?.reportingData?.length || 0
                                }
                              ]}
                              barGap={10}
                              barCategoryGap={20}
                            >
                              <Legend
                                layout="vertical"
                                verticalAlign="middle"
                                align="left"
                                iconType="circle"
                                content={({payload}) => (
                                  <ul
                                    style={{
                                      listStyle: 'none',
                                      padding: 0,
                                      margin: 0
                                    }}
                                  >
                                    {payload?.map((entry, index) => (
                                      <li
                                        key={`item-${index}`}
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          marginTop:
                                            index === 0
                                              ? '20px'
                                              : index === 0
                                                ? '10px'
                                                : '0px',
                                          marginRight: '10px'
                                        }}
                                      >
                                        <span
                                          style={{
                                            display: 'inline-block',
                                            width: 15,
                                            height: 15,
                                            borderRadius: '50%',
                                            backgroundColor: entry.color,
                                            marginRight: 8
                                          }}
                                        />
                                        <span
                                          style={{
                                            fontSize: 12,
                                            fontWeight: 700
                                          }}
                                        >
                                          {entry.value.charAt(0).toUpperCase() +
                                            entry.value.slice(1)}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              />
                              <Bar
                                dataKey="sent"
                                fill="#356683"
                                barSize={43}
                                shape={(props: any) => {
                                  const {x, y, width, height} = props;
                                  const radius = 6;
                                  const actualHeight = Math.max(height, 2);
                                  const actualY = height < 2 ? y - 1 : y;

                                  if (height < radius * 2) {
                                    return (
                                      <rect
                                        x={x}
                                        y={actualY}
                                        width={width}
                                        height={actualHeight}
                                        fill="#356683"
                                      />
                                    );
                                  }

                                  return (
                                    <path
                                      d={`
                                          M ${x},${actualY + actualHeight}
                                          L ${x},${actualY + radius}
                                          Q ${x},${actualY} ${
                                            x + radius
                                          },${actualY}
                                          L ${x + width - radius},${actualY}
                                          Q ${x + width},${actualY} ${
                                            x + width
                                          },${actualY + radius}
                                          L ${x + width},${
                                            actualY + actualHeight
                                          }
                                          Z
                                        `}
                                      fill="#356683"
                                    />
                                  );
                                }}
                              >
                                <LabelList
                                  dataKey="sent"
                                  position="top"
                                  fill={
                                    track?.usersCount === 0
                                      ? '#356683'
                                      : 'white'
                                  }
                                  formatter={(value: any) =>
                                    value !== null ? value : ''
                                  }
                                />
                              </Bar>
                              <Bar
                                dataKey="responded"
                                fill="#b1c4cf"
                                barSize={43}
                                shape={(props: any) => {
                                  const {x, y, width, height} = props;
                                  const radius = 6;
                                  const actualHeight = Math.max(height, 2);
                                  const actualY = height < 2 ? y - 1 : y;

                                  if (height < radius * 2) {
                                    return (
                                      <rect
                                        x={x}
                                        y={actualY}
                                        width={width}
                                        height={actualHeight}
                                        fill="#b1c4cf"
                                      />
                                    );
                                  }

                                  return (
                                    <path
                                      d={`
                                          M ${x},${actualY + actualHeight}
                                          L ${x},${actualY + radius}
                                          Q ${x},${actualY} ${
                                            x + radius
                                          },${actualY}
                                          L ${x + width - radius},${actualY}
                                          Q ${x + width},${actualY} ${
                                            x + width
                                          },${actualY + radius}
                                          L ${x + width},${
                                            actualY + actualHeight
                                          }
                                          Z
                                        `}
                                      fill="#b1c4cf"
                                    />
                                  );
                                }}
                              >
                                <LabelList
                                  dataKey="responded"
                                  position="top"
                                  fill={
                                    track?.reportingData?.length === 0
                                      ? '#356683'
                                      : 'white'
                                  }
                                  formatter={(value: any) =>
                                    value !== null ? value : ''
                                  }
                                />
                              </Bar>
                            </BarChart>
                          </div>
                        </Card>
                      </div>
                    </Col>
                  );
                })}
              </Row>
            </>
          )}
        </Card>

        <Row align={'middle'} justify={'space-between'} className="allTracking">
          <Col>
            <b>All Trackings</b>
          </Col>
          <Col>
            <Form.Item>
              <Select
                className="selectWidth"
                placeholder="All Campaign"
                onChange={handleCampaignStatusFilter}
                value={filteredCampaigns}
              >
                <Option value="all">All</Option>
                <Option value="upcoming">Upcoming</Option>
                <Option value="ongoing">Ongoing</Option>
                <Option value="completed">Completed</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <div className="table_style">
              <Table
                scroll={{x: 'max-content'}}
                loading={isLoading}
                dataSource={filteredCampaignsData || campaigns}
                columns={columns}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </PageContent>
  );
};

export default Tracking;
