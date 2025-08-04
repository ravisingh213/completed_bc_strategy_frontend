/* eslint-disable array-callback-return */
/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-dynamic-delete */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-console */
import {
  CalendarOutlined,
  CaretRightOutlined,
  PlusOutlined,
  SearchOutlined,
  UserOutlined,
  CloudDownloadOutlined
} from '@ant-design/icons';
import {
  Flex,
  Button,
  Table,
  Form,
  Tag,
  Card,
  Tabs,
  Select,
  Collapse,
  message,
  Input,
  Space,
  Row,
  Col,
  Tooltip
} from 'antd';
import type {InputRef, TableColumnType, TabsProps} from 'antd';
import {FilterDropdownProps} from 'antd/es/table/interface';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import {t} from 'i18next';
import React, {useState, useEffect, useRef, useMemo, useCallback} from 'react';
import Highlighter from 'react-highlight-words';
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  // Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

import Rating from '../../../assets/icons/emotions.svg';
import ActionBtn from '../../../assets/icons/File_Download.svg';
import users from '../../../assets/icons/Users_Group.svg';
import CampaignDrawer from '../../../components/Drower/campaign/CampaignDrawer';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants, StakeholderEnum} from '../../../constants/enums';
import {useLocalizedDateFormatter} from '../../../hooks/useLocalizedDate/useLocalizedDate';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import useCampaignStore from '../../../store/strategyStore/campaignStore/campaignStore';
import useUserStore from '../../../store/userStore/userStore';
import {CampaignType, StakeholderGroupsType} from '../../../types/interfaces';
import {CapitalizeFirstChar} from '../../../utils/CapitalizeFirstChar';

import CampaignGraphCard from './components/CampaignsGraphCard';

dayjs.extend(customParseFormat);

const {Option} = Select;

const campaignManager: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [searchedColumn, setSearchedColumn] = useState<string>('');
  const [campaignFormData, setCampaignFormData] = useState<any>([]);
  const [current, setCurrent] = useState(0);
  const [confirmBtnDisable, setConfirmBtnDisable] = useState(false);
  const [userCount, setUserCount] = React.useState<any>(0);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);
  const [form] = Form.useForm();
  const searchInput = useRef<InputRef>(null);
  const {formatLocalizedDate} = useLocalizedDateFormatter();

  const {campaigns, isLoading, addCampaign, hasFetchedCampaign, fetchCampaign} =
    useCampaignStore();
  const {fetchActiveFrameworks} = useFrameworkStore();

  const {
    stakeholdersGroups,
    error: errorStakeholders,
    fetchStakeholdersGroups,
    hasStakeholdersGroups
  } = useStakeholderStore();

  // Search handlers
  type DataIndex = keyof CampaignType;

  const {user, token, company, timezone, hasFetchedTimezone, fetchTimezone} =
    useUserStore();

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

  // Columns definition
  const columns: Array<TableColumnType<CampaignType>> = useMemo(
    () => [
      {
        title: '#ID',
        dataIndex: '_id',
        key: '_id',
        fixed: 'left',
        width: 200,
        ...getColumnSearchProps('_id'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Campaign Name',
        dataIndex: 'campaignName',
        key: 'campaignName',
        fixed: 'left',
        width: 200,
        ...getColumnSearchProps('campaignName'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Framework',
        dataIndex: 'frameworkTitle',
        key: 'frameworkTitle',
        ...getColumnSearchProps('frameworkTitle'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Start Date',
        dataIndex: 'startDate',
        key: 'startDate',
        width: 100,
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
        title: 'End Date',
        dataIndex: 'endDate',
        key: 'endDate',
        width: 100,
        ...getColumnSearchProps('endDate'),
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
        title: 'Responses',
        dataIndex: 'feedbackCount',
        key: 'Response',
        width: 100,
        ...getColumnSearchProps('feedbackCount'),
        render: (record: number) => (
          <Flex>
            <span className="board-des">
              <img src={users} className="action-icons" alt="users" />
              {record || 0}
            </span>
          </Flex>
        )
      },
      // {
      //   title: 'Trend',
      //   dataIndex: 'delivery',
      //   key: 'delivery',
      //   filters: [
      //     {text: 'Trending', value: 'trending'},
      //     {text: 'Not Trending', value: 'notTrending'}
      //   ]
      //   // onFilter: (value, record) => record.status === value,
      // },
      {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        filters: [
          {text: 'Upcoming', value: 'upcoming'},
          {text: 'Ongoing', value: 'ongoing'},
          {text: 'Completed', value: 'completed'}
        ],
        onFilter: (value, record) => record.status === value,
        render: (records: any) => (
          <>
            <Tag
              color={
                records === 'upcoming'
                  ? '#7D929E'
                  : records === 'ongoing'
                    ? '#BAF5EA'
                    : '#BCE3AA'
              }
              key="2"
            >
              {CapitalizeFirstChar(records)}
            </Tag>
          </>
        )
      },
      {
        title: 'Action',
        dataIndex: 'action',
        key: 'action',
        width: '8%',
        // fixed: 'right',
        render: (_record: any) => (
          <Tooltip title="Generate Report">
            <Space size="middle" className="action__icon">
              <a href="#">
                <img
                  src={ActionBtn}
                  className="action-icons"
                  alt="edit"
                  style={{marginRight: '0px'}}
                />
              </a>
            </Space>
          </Tooltip>
        )
      }
    ],
    [searchText, searchedColumn]
  );

  const fetchData = async () => {
    try {
      await Promise.all([
        (!hasFetchedCampaign || campaigns.length === 0) &&
          fetchCampaign(user?.company).catch((error) => {
            void message.error('Failed to fetch campaigns.');
            throw error;
          }),
        fetchActiveFrameworks().catch((error) => {
          void message.error('Failed to fetch active frameworks.');
          throw error;
        }),
        (!hasFetchedTimezone || timezone.length === 0) &&
          fetchTimezone().catch((error) => {
            void message.error('Failed to fetch timezone.');
            throw error;
          }),
        fetchStakeholdersGroups(user?.company, token).catch((error) => {
          void message.error('Failed to fetch stakeholder groups.');
          throw error;
        })
      ]);
    } catch (error: any) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (user?.company) {
      void fetchData();
    }
  }, [user]);

  const createCampaignTemplate = (
    stakeholdersGroups: StakeholderGroupsType[]
  ) => {
    const stakeholderTemplateId: any[] = [];
    stakeholdersGroups?.map((stakeholder) => {
      stakeholderTemplateId.push({
        stakeholderId: stakeholder?._id,
        templateId: null
      });
    });

    return stakeholderTemplateId;
  };

  useEffect(() => {
    const campaignFormDataList = createCampaignTemplate(stakeholdersGroups);
    setCampaignFormData(campaignFormDataList);
  }, [stakeholdersGroups]);

  useEffect(() => {
    setCheckedState(stakeholdersGroups?.map(() => false));
  }, [stakeholdersGroups]);

  // Handle checkbox change
  const handleCheckboxChange = (
    index: number,
    checked: boolean,
    _value: string
  ) => {
    const updatedCheckedState = [...checkedState];
    updatedCheckedState[index] = checked;
    setCheckedState(updatedCheckedState);

    const values = form.getFieldValue('stakeholderTemplateId');
    if (!checked) {
      const updatedStakeholderTemplateId = values.map(
        (item: any, ind: number) => {
          if (ind === index) {
            return {
              ...item,
              templateId: null
            };
          }

          return item;
        }
      );
      form.setFieldsValue({
        stakeholderTemplateId: updatedStakeholderTemplateId
      });
    }
  };

  const onClose = useCallback(() => {
    form.resetFields();
    setCheckedState([]);
    setOpen(false);
    setTimeout(() => {
      setCurrent(0);
    }, 1000);
  }, []);

  const getReminderDay = (frequency: string) => {
    switch (frequency) {
      case 'weekly':
        return 7;
      case 'monthly':
        return 30;
      case 'quarterly':
        return 90;

      default:
        return 0;
    }
  };

  const handleFormSubmit = useCallback(
    async (formData: any) => {
      const remindersCount = Number(formData?.remindersCount);
      const reminders = [];
      const reminderDay = getReminderDay(formData?.frequency);
      // Collect all reminder values
      for (let i = 1; i <= remindersCount; i++) {
        reminders.push({
          daysBeforeEnd: reminderDay - formData[`reminder${i}`]
        });
        delete formData[`reminder${i}`];
      }

      const filterStakeChecked = formData?.stakeholderTemplateId?.filter(
        (item: any, index: number) => checkedState[index]
      );

      const filteredData = {
        ...formData,
        campaignName: formData?.campaignName.trim(),
        stakeholderTemplateId: filterStakeChecked,
        remindersCount,
        companyId: user?.company,
        fiscalYear: company?.fiscalYear,
        reminders,
        isActive: true,
        status: 'upcoming'
      };

      const startDateTime = dayjs(formData?.startDateTime);

      const updatedFilteredData = {
        ...filteredData,
        startDate: startDateTime.format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
        time: startDateTime.format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
        startDateTime: undefined
      };
      delete updatedFilteredData.startDateTime;

      try {
        const response = await addCampaign(updatedFilteredData);
        void message.success(
          response.message || 'Campaign Created Successfuly'
        );
        onClose();
      } catch (error: any) {
        void message.error(error.message || 'failed To Create Campign!');
      } finally {
        setUserCount(0);
        setConfirmBtnDisable(false);
      }
    },
    [addCampaign, checkedState]
  );

  return (
    <PageContent>
      <Card
        title={
          <Flex align="center" justify="center" style={{padding: '0 25px'}}>
            <div className="kpis-container">
              <h1 className="page-title">My Campaign</h1>
            </div>
            <Form.Item>
              <Button
                className="btn-primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setOpen(true);
                }}
              >
                New Campaign
              </Button>
            </Form.Item>
          </Flex>
        }
      >
        {/* // Campaign Card file to show quantitative graph */}
        <CampaignGraphCard />

        <div className="campaignTable mt-24">
          <div className="cardTile">
            <h4>All Campaigns</h4>
            <div className="selectFilter">
              <Form.Item>
                <Select
                  placeholder="All Campaign"
                  className="selectWidth"
                  onChange={handleCampaignStatusFilter}
                  value={filteredCampaigns}
                >
                  <Option value="all">All</Option>
                  <Option value="upcoming">Upcoming</Option>
                  <Option value="ongoing">Ongoing</Option>
                  <Option value="completed">Completed</Option>
                </Select>
              </Form.Item>
            </div>
          </div>
          <Table
            scroll={{x: 'max-content'}}
            loading={isLoading}
            dataSource={filteredCampaignsData || campaigns}
            columns={columns}
            rowKey="_id"
          />
        </div>
      </Card>

      <CampaignDrawer
        onClose={onClose}
        open={open}
        onFormSubmit={handleFormSubmit}
        stakeholderGroupsTemplates={stakeholdersGroups}
        campaignFormData={campaignFormData}
        checkedState={checkedState}
        setCheckedState={setCheckedState}
        handleCheckboxChange={handleCheckboxChange}
        form={form}
        current={current}
        setCurrent={setCurrent}
        confirmBtnDisable={confirmBtnDisable}
        setConfirmBtnDisable={setConfirmBtnDisable}
        userCount={userCount}
        setUserCount={setUserCount}
      />
    </PageContent>
  );
};

export default campaignManager;
