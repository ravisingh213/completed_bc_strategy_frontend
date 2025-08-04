import {SearchOutlined} from '@ant-design/icons';
import {
  Flex,
  Input,
  Button,
  Space,
  Table,
  Form,
  Popconfirm,
  Badge,
  message,
  Card
} from 'antd';
import type {InputRef, TableColumnType} from 'antd';
import type {FilterDropdownProps} from 'antd/es/table/interface';
import React, {useState, useEffect, useRef, useCallback, useMemo} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';

import Trash from '../../../assets/icons/Delete.svg';
import Edit from '../../../assets/icons/Edit.svg';
import Model from '../../../components/Models/Model';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants} from '../../../constants/enums';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
import usePillarStore from '../../../store/masterStore/pillarsStore/pillarsStore';
import {
  PillarType,
  PillarPayload,
  UpdatePillarPayload,
  UpdateStatusPillarPayload
} from '../../../types/interfaces';

import PillarForm from './components/PillarForm';

const Pillars: React.FC = () => {
  const [pillarForm] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState<string>('');
  const [pillar, setPillar] = useState<string>('');
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const searchInput = useRef<InputRef>(null);
  const pillarInputRef = useRef<InputRef>(null);
  const {t} = useTranslation();

  // Accessing Zustand stores
  const {
    activeFrameworks,
    isLoading: isFrameworkLoading,
    fetchActiveFrameworks
  } = useFrameworkStore();

  const {
    pillars,
    isLoading,
    hasFetchedPillars,
    fetchPillars,
    addPillar,
    deletePillar,
    updatePillar,
    updatePillarStatus
  } = usePillarStore();


  const fetchData = async () => {
    try {
      await Promise.all([
        fetchActiveFrameworks(),
        (!hasFetchedPillars || pillars.length === 0) && fetchPillars()
      ]);
    } catch (error: any) {}
  };

  useEffect(() => {
    void fetchData();
  }, []);
  
  // Search handlers
  type DataIndex = keyof PillarType;

  const handleSearch = useCallback((
    selectedKeys: string[],
    confirm: FilterDropdownProps['confirm'],
    dataIndex: DataIndex
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  },[]);

  const handleReset = useCallback((clearFilters: () => void) => {
    clearFilters();
    setSearchText('');
  },[]);

  const getColumnSearchProps = useCallback((
    dataIndex: DataIndex
  ): TableColumnType<PillarType> => ({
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
          <Button
            type="link"
            size="small"
            onClick={() => {
              close();
            }}
          >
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
  }),[searchText, searchedColumn]);

  const StatusBadge = React.memo(({isActive, record}: { isActive: boolean; record: PillarType }) => (
    <Popconfirm
          title={t(LabelConstants.ISACTIVE_POPUP)}
          onConfirm={() => {
            void handleStatusUpdate(record);
          }}
          okText={t(LabelConstants.YES)}
          cancelText={t(LabelConstants.NO)}
          okButtonProps={{loading: confirmLoading}}
          placement='topLeft'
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
  ));
  
  StatusBadge.displayName = 'StatusBadge';

  const ActionIcons =  React.memo(({record} : {record: PillarType}) => (
    <Space size="middle" className="action__icon">
          <a
            onClick={() => {
              handleEdit(record);
            }}
          >
            <img src={Edit} className="action-icons" alt="edit" />
          </a>
          <Popconfirm
            title={`${t(LabelConstants.PILLAR_DELETE_POPUP)}`}
            onConfirm={() => {
              void (async () => {
                try {
                  const response = await deletePillar(record?._id);
                  await message.success(response?.message);
                } catch (error: any) {
                  await message.error(error?.message);
                }
              })();
            }}
            okButtonProps={{loading: confirmLoading}}
            okText={t(LabelConstants.YES)}
            cancelText={t(LabelConstants.NO)}
            placement='topLeft'
          >
            <a>
              <img src={Trash} className="action-icons" alt="delete" />
            </a>
          </Popconfirm>
        </Space>
  ));
  ActionIcons.displayName = 'ActionIcons';

  // Columns definition
  const columns: Array<TableColumnType<PillarType>> = useMemo(()=> [
    {
      title: `${t(LabelConstants.PILLAR_TABLE_NAME)}`,
      dataIndex: 'pillarTitle',
      key: 'pillarTitle',
      ...getColumnSearchProps('pillarTitle'),
      render: (text) => <span>{text}</span>
    },
    {
      title: `${t(LabelConstants.FRAMEWORK)}`,
      dataIndex: 'frameworkTitle',
      key: 'frameworkTitle',
      ...getColumnSearchProps('frameworkTitle'),
      render: (text) => <span>{text}</span>
    },
    {
      title: `${t(LabelConstants.STATUS)}`,
      dataIndex: 'isActive',
      key: 'isActive',
      width: '20%',
      filters: [
        {text: 'Active', value: true},
        {text: 'Inactive', value: false}
      ],
      onFilter: (value, record) => record.isActive === value,
      render: (isActive: boolean, record: PillarType) => (
        <StatusBadge isActive={isActive} record={record} />
      )
    },
    {
      title: `${t(LabelConstants.ACTION)}`,
      key: 'action',
      render: (_: any, record: PillarType) => <ActionIcons record={record} />
    }
  ],[searchText, searchedColumn]);

  // Editing state

  const handleEdit = useCallback((record: PillarType) => {
    setPillar(record?._id);
    pillarForm.setFieldsValue({
      frameworkId: record?.frameworkId,
      pillarTitle: record?.pillarTitle,
      isActive: record?.isActive
    });
    setOpen(true);
  },[pillarForm]);

  const handleStatusUpdate = useCallback(async (record: PillarType) => {
    setConfirmLoading(true);
    const newPillar: UpdateStatusPillarPayload = {
      isActive: !record?.isActive
    };
    try {
      const response = await updatePillarStatus(record?._id, newPillar);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  },[]);

  const handleOk = useCallback(async () => {
    setConfirmLoading(true);
    const values = await pillarForm.validateFields();
    const newPillar: PillarPayload = {
      frameworkId: values?.frameworkId,
      pillarTitle: values?.pillarTitle.trim(),
      isActive: true
    };
    const newUpdatedPillar: UpdatePillarPayload = {
      pillarTitle: values?.pillarTitle.trim(),
      isActive: values?.isActive
    };

      try {
        const response = pillar
        ?await updatePillar(pillar, newUpdatedPillar)
        :await addPillar(newPillar);
        void message.success(response?.message);
      } catch (error: any) {
        void message.error(error?.message);
      } finally {
        setConfirmLoading(false);
        handleCancel();
      }
  },[addPillar, updatePillar, pillar]);

  const handleCancel = useCallback(() => {
    setPillar('');
    pillarForm?.resetFields();
    setOpen(false);
  },[]);

  useEffect(() => {
    pillarInputRef.current?.focus();
  }, [open]);

  return (
    <PageContent>
      <Card 
        title={`${t(LabelConstants.PILLARS)}`}
        extra={
            <Button
              onClick={() => {
                setOpen(true);
              }}
              className="btn-primary"
            >
              {t(LabelConstants.PILLAR_ADD_BTN)}
            </Button>
        }
      >
      <Flex align="center" justify="center">
        <div className="pillars-container">
          <Model
            className="pillar-model"
            title={`${t(LabelConstants.PILLARS)}`}
            open={open}
            confirmLoading={confirmLoading}
            handleOk={() => {
              void handleOk();
            }}
            handleCancel={handleCancel}
            element={
              <PillarForm pillarForm={pillarForm} handleOk={handleOk} 
                isFrameworkLoading={isFrameworkLoading} pillar={pillar} 
                activeFrameworks={activeFrameworks} pillarInputRef={pillarInputRef} 
                isLoading={isLoading} confirmLoading={confirmLoading} handleCancel={handleCancel} />
            }
          />

          {/* Pillars Table */}
          <div className="pillar-table">
            <Table<PillarType>
              columns={columns}
              dataSource={pillars}
              rowKey={(record) => record?._id}
              loading={isLoading}
              pagination={{pageSize: 10}}
            />
          </div>
        </div>
      </Flex>
      </Card>
    </PageContent>
  );
};

export default Pillars;
