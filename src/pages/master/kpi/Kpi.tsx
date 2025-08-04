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
  Card
} from 'antd';
import type {InputRef, TableColumnType} from 'antd';
import React, {useState, useEffect, useRef, useCallback, useMemo} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';

import Trash from '../../../assets/icons/Delete.svg';
import Edit from '../../../assets/icons/Edit.svg';
import Model from '../../../components/Models/Model';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants} from '../../../constants/enums';
import useKpiStore from '../../../store/masterStore/kpiStore/kpiStore';
import usePillarStore from '../../../store/masterStore/pillarsStore/pillarsStore';
import {
  KpiType,
  KpiPayload,
  UpdateKpiPayload,
  UpdateKpiStatusPayload
} from '../../../types/interfaces';

import KpiForm from './components/KpiForm';

const Kpi: React.FC = () => {
  const [kpiForm] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState<string>('');
  const [kpi, setKpi] = useState<string>('');
  const [confirmLoading, setConfirmLoading] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const searchInput = useRef<InputRef>(null);
  const {t} = useTranslation();

  // Accessing Zustand stores
  const {
    activePillars,
    isLoading: isPillarLoading,
    fetchActivePillars
  } = usePillarStore();

  const {
    kpis,
    isLoading,
    hasFetchedKpis,
    fetchKpis,
    addKpi,
    deleteKpi,
    updateKpi,
    updateStatusKpi
  } = useKpiStore();


  
  useEffect(() => {
    const fetchData = async () => {
      try {
  
        await Promise.all([
          fetchActivePillars(),
          (!hasFetchedKpis || kpis.length === 0) ? fetchKpis() : Promise.resolve()
        ]);
      } catch (error: any) { }
    };
    void fetchData();
  }, []);

  // Search and filter functionality
  type DataIndex = keyof KpiType;

  const handleSearch = useCallback((
    selectedKeys: string[],
    confirm: any,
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
  ): TableColumnType<KpiType> => ({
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
  }),[searchText, searchedColumn]);


  const StatusBadge = React.memo(({isActive, record}: { isActive: boolean; record: KpiType }) => (
    <Popconfirm
    title={t(LabelConstants.ISACTIVE_POPUP)}
    onConfirm={() => {
      void handleStatusUpdate(record);
    }}
    okText="Yes"
    cancelText="No"
    okButtonProps={{loading: confirmLoading}}
    placement='topLeft'
  >
    <div style={{cursor: 'pointer'}}>
      <Badge
        count={isActive ? 'Active' : 'Inactive'}
        style={{backgroundColor: isActive ? '#90EE90' : '#ff2c2c'}}
      />
    </div>
  </Popconfirm>
  ));
  
  StatusBadge.displayName = 'StatusBadge';

  const ActionIcons =  React.memo(({record} : {record: KpiType}) => (
    <Space size="middle" className="action__icon">
          <a
            onClick={() => {
              handleEdit(record);
            }}
          >
            <img src={Edit} className="action-icons" alt="edit" />
          </a>
          <Popconfirm
            title={`${t(LabelConstants.KPI_DELETE_POPUP)}`}
            onConfirm={() => {
              void (async () => {
                try {
                  const response = await deleteKpi(record._id);
                  await message.success(response?.message);
                } catch (error: any) {
                  await message.error(error?.message);
                }
              })();
            }}
            okButtonProps={{loading: confirmLoading}}
            okText={t(LabelConstants.YES)}
            cancelText={t(LabelConstants.NO)}
            placement='topRight'
          >
            <a>
              <img src={Trash} className="action-icons" alt="delete" />
            </a>
          </Popconfirm>
        </Space>
  ));
  ActionIcons.displayName = 'ActionIcons';

  // Columns for the KPI table
  const columns: Array<TableColumnType<KpiType>> = useMemo(()=> [
    {
      title: `${t(LabelConstants.KPI_TABLE_NAME)}`,
      dataIndex: 'kpiTitle',
      key: 'kpiTitle',
      width: '30%',
      ...getColumnSearchProps('kpiTitle'),
      render: (text) => <span>{text}</span>
    },
    {
      title: `${t(LabelConstants.PILLAR_TABLE_NAME)}`,
      dataIndex: 'pillarTitle',
      key: 'pillarTitle',
      ...getColumnSearchProps('pillarTitle'),
      render: (text) => <span>{text}</span>
    },
    {
      title: `${t(LabelConstants.STATUS)}`,
      dataIndex: 'isActive',
      key: 'isActive',
      width: '20%',
      filters: [
        {text: `${t(LabelConstants.ISACTIVE_ACTIVE)}`, value: true},
        {text: `${t(LabelConstants.ISACTIVE_INACTIVE)}`, value: false}
      ],
      onFilter: (value, record) => record.isActive === value,
      render: (isActive: boolean, record: KpiType) => (
        <StatusBadge isActive={isActive} record={record} />
      )
    },
    {
      title: `${t(LabelConstants.ACTION)}`,
      key: 'action',
      render: (_: any, record: KpiType) => <ActionIcons record={record} />
    }
  ],[searchText, searchedColumn]);

  // Editing state
  const handleEdit = useCallback((record: KpiType) => {
    setKpi(record?._id);
    kpiForm.setFieldsValue({...record});
    setOpen(true);
  },[]);

  const handleStatusUpdate = useCallback(async (record: KpiType) => {
    setConfirmLoading(true);
    const updatedKpi: UpdateKpiStatusPayload = {
      isActive: !record.isActive
    };
    try {
      const response = await updateStatusKpi(record._id, updatedKpi);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  },[updateStatusKpi]);

  const handleSubmit = useCallback(async () => {
    setConfirmLoading(true);
    const values = await kpiForm.validateFields();
    const newKpi: KpiPayload = {
      pillarId: values?.pillarId,
      kpiTitle: values?.kpiTitle.trim(),
      isActive: true
    };
    const updatedKpi: UpdateKpiPayload = {
      kpiTitle: values?.kpiTitle.trim(),
      isActive: values?.isActive
    };
 
      try {
        const response = kpi 
        ?await updateKpi(kpi, updatedKpi)
        :await addKpi(newKpi);
        void message.success(response?.message);
      } catch (error: any) {
        void message.error(error?.message);
      } finally {
        setConfirmLoading(false);
        handleCancel();
      }
  },[kpi, updateKpi, addKpi]);

  const handleCancel = useCallback(() => {
    setKpi('');
    kpiForm?.resetFields();
    setOpen(false);
  },[]);

  return (
    <PageContent>
      <Card 
        title={t(LabelConstants.KPI)}
        extra={
            <Button
              onClick={() => {
                setOpen(true);
              }}
              className="btn-primary"
            >
              {t(LabelConstants.KPI_ADD_BTN)}
            </Button>
        }  
      >
      <Flex align="center" justify="center">
        <div className="kpis-container">
          <Model
            className="kpi-model"
            title={`${t(LabelConstants.KPI)}`}
            open={open}
            confirmLoading={confirmLoading}
            handleOk={() => {
              void handleSubmit();
            }}
            handleCancel={handleCancel}
            element={
              <KpiForm kpiForm={kpiForm} handleSubmit={handleSubmit} kpi={kpi} 
               isPillarLoading={isPillarLoading} activePillars={activePillars} 
               confirmLoading={confirmLoading} isLoading={isLoading} 
               handleCancel={handleCancel} />
            }
          />

          {/* Add KPI Form */}

          {/* KPI Table */}
          <div className="kpi-table">
            <Table<KpiType>
              columns={columns}
              dataSource={kpis}
              rowKey={(record) => record._id}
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

export default Kpi;
