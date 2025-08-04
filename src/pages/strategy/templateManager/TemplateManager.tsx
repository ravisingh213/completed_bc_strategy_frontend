import {
  CalendarOutlined,
  EnterOutlined,
  SearchOutlined
} from '@ant-design/icons';
import {
  Flex,
  Input,
  Button,
  Space,
  Table,
  Popconfirm,
  message,
  Badge,
  Card
} from 'antd';
import type {TableColumnType, InputRef} from 'antd';
import React, {useState, useEffect, useRef, useCallback, useMemo} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router-dom';

import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants} from '../../../constants/enums';
import {useLocalizedDateFormatter} from '../../../hooks/useLocalizedDate/useLocalizedDate';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import useTemplateStore from '../../../store/strategyStore/templateStore/templateStore';
import useUserStore from '../../../store/userStore/userStore';
import {TemplateType, UpdateTemplatePayload} from '../../../types/interfaces';

const TemplateManager: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const searchInput = useRef<InputRef>(null);
  const {t} = useTranslation();
  const navigate = useNavigate();

  const {
    templates,
    isLoading,
    hasFetchedTemplates,
    fetchTemplates,
    updateTemplate
  } = useTemplateStore();
  const {user, token} = useUserStore();
  const {fetchStakeholdersGroups} = useStakeholderStore();

  const {formatLocalizedDate} = useLocalizedDateFormatter();

  const fetchData = async (companyId: string) => {
    try {
      if ((!isLoading && !hasFetchedTemplates) || templates.length === 0) {
        await fetchTemplates(companyId);
      }
    } catch (error: any) {}
  };
  useEffect(() => {
    if (user?.company) {
      void fetchData(user?.company);
    }
  }, [fetchTemplates]);

  type DataIndex = keyof TemplateType;
  const handleSearch = useCallback(
    (selectedKeys: string[], confirm: any, dataIndex: DataIndex) => {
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
    (dataIndex: DataIndex): TableColumnType<TemplateType> => ({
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
            placeholder={`Search ${dataIndex}`}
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
      onFilter: (value, record) =>
        record[dataIndex]
          .toString()
          .toLowerCase()
          .includes((value as string).toLowerCase()),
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

  const StatusBadge = React.memo(
    ({isActive, record}: {isActive: boolean; record: TemplateType}) => (
      <Popconfirm
        title="Do you want to update?"
        onConfirm={() => {
          void handleStatusUpdate(true, record);
        }}
        okText="Yes"
        cancelText="No"
        okButtonProps={{loading: isLoading}}
        placement="topLeft"
      >
        <div style={{cursor: 'pointer'}}>
          <Badge
            count={isActive ? 'Active' : 'Inactive'}
            style={{backgroundColor: isActive ? '#90EE90' : '#ff2c2c'}}
          />
        </div>
      </Popconfirm>
    )
  );

  StatusBadge.displayName = 'StatusBadge';

  const ApprovalBadge = React.memo(
    ({isApproved, record}: {isApproved: boolean; record: TemplateType}) => (
      <Popconfirm
        title="Do you want to update?"
        onConfirm={() => {
          void handleStatusUpdate(false, record);
        }}
        okText="Yes"
        cancelText="No"
        okButtonProps={{loading: isLoading}}
        placement="topLeft"
      >
        <div style={{cursor: 'pointer'}}>
          <Badge
            count={isApproved ? 'Approved' : 'Pending'}
            style={{backgroundColor: isApproved ? '#90EE90' : '#ff2c2c'}}
          />
        </div>
      </Popconfirm>
    )
  );

  ApprovalBadge.displayName = 'ApprovalBadge';

  const columns: Array<TableColumnType<TemplateType>> = useMemo(
    () => [
      {
        title: 'Template ID',
        dataIndex: '_id',
        key: '_id',
        width: '20%',
        ...getColumnSearchProps('_id'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Template Name',
        dataIndex: 'name',
        key: 'name',
        width: '20%',
        ...getColumnSearchProps('name'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Created On',
        dataIndex: 'createdAt',
        key: 'createdAt',
        width: '15%',
        render: (text) => (
          <Flex>
            <span className="board-des-camp">
              <CalendarOutlined />
            </span>
            <span>{formatLocalizedDate(text)}</span>
          </Flex>
        )
      },
      {
        title: 'Last Updated',
        dataIndex: 'updatedAt',
        key: 'updatedAt',
        width: '15%',
        render: (text) => (
          <Flex>
            <span className="board-des-camp">
              <CalendarOutlined />
            </span>
            <span>{formatLocalizedDate(text)}</span>
          </Flex>
        )
      },
      {
        title: 'Total Questions',
        dataIndex: 'questionId',
        key: 'questionId',
        width: '10%',
        render: (questionIds: string[]) => <span>{questionIds.length}</span>
      },
      {
        title: 'Status',
        dataIndex: 'isActive',
        key: 'isActive',
        width: '10%',
        filters: [
          {text: 'Active', value: true},
          {text: 'Inactive', value: false}
        ],
        onFilter: (value, record) => record.isActive === value,
        render: (isActive: boolean, record: TemplateType) => (
          <StatusBadge isActive={isActive} record={record} />
        )
      },
      {
        title: 'Approval',
        dataIndex: 'isApproved',
        key: 'isApproved',
        width: '15%',
        filters: [
          {text: 'Approved', value: true},
          {text: 'Pending', value: false}
        ],
        onFilter: (value, record) => record.isApproved === value,
        render: (isApproved: boolean, record: TemplateType) =>
          isApproved ? (
            <Badge
              count="Approved"
              style={{backgroundColor: '#90EE90', cursor: 'default'}}
            />
          ) : (
            <ApprovalBadge isApproved={isApproved} record={record} />
          )
      }
    ],
    [searchText, searchedColumn]
  );

  const handleStatusUpdate = useCallback(
    async (key: boolean, record: TemplateType) => {
      const updatedTemplate: UpdateTemplatePayload = {
        name: record.name,
        questionId: record.questionId,
        stakeholderId: record.stakeholderId,
        frameworkId: record.frameworkId,
        companyId: record.companyId,
        pillarId: record.pillarId,
        kpiId: record.kpiId,
        isApproved: key ? record.isApproved : !record.isApproved,
        isActive: key ? !record.isActive : record.isActive
      };
      try {
        const response = await updateTemplate(record._id, updatedTemplate);
        await fetchStakeholdersGroups(user?.company, token);
        void message.success(response?.message);
      } catch (error: any) {
        void message.error(error?.message);
      }
    },
    []
  );

  return (
    <PageContent>
      <Card
        title="Templates"
        extra={
          <div className="Add-btn-div">
            <Button
              className="campaign-btn"
              icon={<EnterOutlined />}
              onClick={() => {
                navigate('/StakeholderEngagement/TemplateBuilder');
              }}
            >
              Create Template
            </Button>
          </div>
        }
      >
        <Flex align="center" justify="center">
          <div className="framework-container">
            <div className="template-table">
              <Table<TemplateType>
                columns={columns}
                dataSource={templates}
                rowKey={(record) => record._id}
                loading={isLoading}
                pagination={{pageSize: 10}}
                scroll={{x: 'max-content'}}
              />
            </div>
          </div>
        </Flex>
      </Card>
    </PageContent>
  );
};

export default TemplateManager;
