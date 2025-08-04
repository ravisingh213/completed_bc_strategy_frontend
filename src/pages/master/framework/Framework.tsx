import {SearchOutlined} from '@ant-design/icons';
import {
  Flex,
  Input,
  Button,
  Space,
  Table,
  Form,
  Popconfirm,
  message,
  Badge,
  Tag,
  Card
} from 'antd';
import type {TableProps, TableColumnType, InputRef} from 'antd';
import type {FilterDropdownProps} from 'antd/es/table/interface';
import React, {useState, useEffect, useRef, useMemo, useCallback} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';

import Trash from '../../../assets/icons/Delete.svg';
import Edit from '../../../assets/icons/Edit.svg';
import Model from '../../../components/Models/Model';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants} from '../../../constants/enums';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
import {
  FrameworkType,
  FrameworkPayload,
  FrameworkStatusPayload,
  UpdateFrameworkPayload
} from '../../../types/interfaces';

import FrameworkFrom from './components/FrameworkFrom';

const Framework: React.FC = () => {
  const [frameworkForm] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [framework, setFramework] = useState<string>('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const searchInput = useRef<InputRef>(null);
  const frameworkInputRef = useRef<InputRef>(null);
  const [open, setOpen] = useState(false);
  const {t} = useTranslation();

  const {
    frameworks,
    isLoading,
    hasFetchedFrameworks,
    fetchFrameworks,
    addFramework,
    updateFramework,
    deleteFramework,
    updateStatusFramework
  } = useFrameworkStore();

  const [confirmLoading, setConfirmLoading] = useState(false);

  const fetchFramework = async () => {
    try {
      if (!hasFetchedFrameworks || frameworks.length === 0) {
        await fetchFrameworks();
      }
    } catch (error: any) {}
  };

  useEffect(() => {
    void fetchFramework();
  }, [fetchFrameworks]);

  const getColumnSearchProps = useCallback(
    (dataIndex: keyof FrameworkType): TableColumnType<FrameworkType> => ({
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters
      }) => (
        <div style={{padding: 8}}>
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
    [searchText, searchedColumn, t]
  );

  const StatusBadge = React.memo(
    ({isActive, record}: {isActive: boolean; record: FrameworkType}) => (
      <Popconfirm
        title={t(LabelConstants.FRAMEWORK_UPDATE_POPUP)}
        onConfirm={() => {
          void handleStatusUpdate(record);
        }}
        okText={t(LabelConstants.YES)}
        cancelText={t(LabelConstants.NO)}
        okButtonProps={{loading: confirmLoading}}
        placement="topLeft"
      >
        <div style={{cursor: 'pointer'}}>
          <Badge
            count={
              isActive
                ? `${t(LabelConstants.ISACTIVE_ACTIVE)}`
                : `${t(LabelConstants.ISACTIVE_INACTIVE)}`
            }
            style={{backgroundColor: isActive ? '#90EE90' : '#ff2c2c'}}
          />
        </div>
      </Popconfirm>
    )
  );

  StatusBadge.displayName = 'StatusBadge';

  const ActionIcons = React.memo(({record}: {record: FrameworkType}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          handleEdit(record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title={t(LabelConstants.FRAMEWORK_DELETE_POPUP)}
        onConfirm={() => {
          void (async () => {
            try {
              const response = await deleteFramework(record._id);
              await message.success(response?.message);
            } catch (error: any) {
              await message.error(error?.message);
            }
          })();
        }}
        okButtonProps={{loading: confirmLoading}}
        okText={t(LabelConstants.YES)}
        cancelText={t(LabelConstants.NO)}
        placement="topRight"
      >
        <a>
          <img src={Trash} className="action-icons" alt="delete" />
        </a>
      </Popconfirm>
    </Space>
  ));
  ActionIcons.displayName = 'ActionIcons';

  const columns: TableProps<FrameworkType>['columns'] = useMemo(
    () => [
      {
        title: t(LabelConstants.FRAMEWORK_NAME),
        dataIndex: 'frameworkTitle',
        key: 'frameworkTitle',
        width: '30%',
        ...getColumnSearchProps('frameworkTitle')
      },
      {
        title: 'Type',
        dataIndex: 'frameworkCategory',
        width: '30%',
        render: (records: string[]) =>
          records.map((record, index) => (
            <Tag
              key={index}
              color={record === 'internal' ? '#BCE3AA' : '#7D929E'}
            >
              {record}
            </Tag>
          ))
      },
      {
        title: t(LabelConstants.STATUS),
        dataIndex: 'isActive',
        key: 'isActive',
        width: '30%',
        filters: [
          {text: t(LabelConstants.ISACTIVE_ACTIVE), value: true},
          {text: t(LabelConstants.ISACTIVE_INACTIVE), value: false}
        ],
        onFilter: (value, record) => record.isActive === value,
        render: (isActive, record) => (
          <StatusBadge isActive={isActive} record={record} />
        )
      },
      {
        title: t(LabelConstants.ACTION),
        key: 'action',
        width: '30%',
        render: (_, record) => <ActionIcons record={record} />
      }
    ],
    [searchText, searchedColumn]
  );

  const handleSearch = useCallback(
    (
      selectedKeys: string[],
      confirm: FilterDropdownProps['confirm'],
      dataIndex: keyof FrameworkType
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

  const handleEdit = useCallback((record: FrameworkType) => {
    setOpen(true);
    frameworkInputRef.current?.focus();
    frameworkForm.setFieldsValue({...record});
    setFramework(record?._id);
  }, []);

  const handleStatusUpdate = useCallback(async (record: FrameworkType) => {
    setConfirmLoading(true);
    const newFramework: FrameworkStatusPayload = {isActive: !record.isActive};
    try {
      const response = await updateStatusFramework(record._id, newFramework);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    setConfirmLoading(true);
    const values = await frameworkForm.validateFields();
    const newFramework: FrameworkPayload = {
      frameworkTitle: values.frameworkTitle.trim(),
      frameworkCategory: values.frameworkCategory,
      isActive: true
    };
    const newUpdatedFramework: UpdateFrameworkPayload = {
      frameworkTitle: values.frameworkTitle.trim(),
      isActive: values.isActive
    };
    try {
      const response = framework
        ? await updateFramework(framework, newUpdatedFramework)
        : await addFramework(newFramework);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
      handleCancel();
    }
  }, [addFramework, updateFramework, framework]);

  const handleCancel = useCallback(() => {
    setFramework('');
    frameworkForm.resetFields();
    setOpen(false);
  }, []);

  useEffect(() => {
    frameworkInputRef.current?.focus();
  }, []);

  return (
    <PageContent>
      <Card
        title={t(LabelConstants.FRAMEWORK_PAGE_TITLE)}
        extra={
          <Button
            className="btn-primary"
            onClick={() => {
              setOpen(true);
            }}
          >
            Create Framework
          </Button>
        }
      >
        <Flex align="center" justify="center">
          <div className="framework-container">
            <div className="model-container">
              <Model
                className="framework-model"
                title={`${t(LabelConstants.FRAMEWORK_PAGE_TITLE)}`}
                open={open}
                confirmLoading={confirmLoading}
                handleOk={() => {
                  void handleSubmit();
                }}
                handleCancel={handleCancel}
                element={
                  <FrameworkFrom
                    frameworkForm={frameworkForm}
                    handleSubmit={handleSubmit}
                    frameworkInputRef={frameworkInputRef}
                    framework={framework}
                    confirmLoading={confirmLoading}
                    isLoading={isLoading}
                    handleCancel={handleCancel}
                  />
                }
              />
            </div>
            <div className="framework-table">
              <Table
                columns={columns}
                dataSource={frameworks}
                loading={confirmLoading || isLoading}
                rowKey={(record) => record?._id}
              />
            </div>
          </div>
        </Flex>
      </Card>
    </PageContent>
  );
};

export default Framework;
