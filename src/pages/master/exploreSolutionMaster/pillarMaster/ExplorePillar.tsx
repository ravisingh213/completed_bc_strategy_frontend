import {SearchOutlined} from '@ant-design/icons';
import {
  Flex,
  Input,
  Button,
  Space,
  Table,
  Col,
  Card,
  Row,
  Form,
  Popconfirm,
  message,
  Badge
} from 'antd';
import type {TableProps, TableColumnType, InputRef} from 'antd';
import type {FilterDropdownProps} from 'antd/es/table/interface';
import React, {useState, useEffect, useRef, useMemo, useCallback} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';

import Trash from '../../../../assets/icons/Delete.svg';
import Edit from '../../../../assets/icons/Edit.svg';
import Model from '../../../../components/Models/Model';
import PageContent from '../../../../components/PageContent/PageContent';
import {ValidationRules} from '../../../../constants/Constant';
import {LabelConstants} from '../../../../constants/enums';
import usePillarMasterStore from '../../../../store/masterStore/exploreSolutionMasterStore/pillarMasterStore/pillarMasterStore';
import {
  ESGPillarType,
  ESGPillarPayload,
  UpdateESGPillarPayload
} from '../../../../types/interfaces';

const ExplorePillar: React.FC = () => {
  const [ESGPillarForm] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [esgPillar, setEsgPillar] = useState<string>('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const [isFormChanged, setIsFormChanged] = useState(false);
  const searchInput = useRef<InputRef>(null);
  const ESGPillarInputRef = useRef<InputRef>(null);
  const [open, setOpen] = useState(false);
  const {t} = useTranslation();

  const {
    isLoading,
    hasFetchedExploreSolutionPillars,
    exploreSolutionPillars,
    fetchExploreSolutionPillars,
    addExploreSolutionPillars,
    updateExploreSolutionPillars,
    deleteExploreSolutionPillars
  } = usePillarMasterStore();

  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleSearch = useCallback(
    (
      selectedKeys: string[],
      confirm: FilterDropdownProps['confirm'],
      dataIndex: keyof ESGPillarType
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

  const getColumnSearchProps = (
    dataIndex: keyof ESGPillarType
  ): TableColumnType<ESGPillarType> => ({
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
            Search
          </Button>
          <Button
            onClick={() => {
              clearFilters && handleReset(clearFilters);
            }}
            size="small"
            style={{width: 90}}
          >
            Reset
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
  });

  const handleStatusUpdate = useCallback(async (record: ESGPillarType) => {
    setConfirmLoading(true);
    const newUpdatedESGPillar = {
      esgPillarTitle: record?.esgPillarTitle,
      isActive: !record.isActive
    };
    try {
      const response = await updateExploreSolutionPillars(
        record?._id,
        newUpdatedESGPillar
      );
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  }, []);

  const StatusBadge = React.memo(
    ({isActive, record}: {isActive: boolean; record: ESGPillarType}) => (
      <Popconfirm
        title="Are you sure you want to update the pillar status"
        onConfirm={() => {
          void handleStatusUpdate(record);
        }}
        okText="Yes"
        cancelText="No"
        okButtonProps={{loading: confirmLoading}}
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

  const handleEdit = useCallback((record: ESGPillarType) => {
    setOpen(true);
    ESGPillarInputRef.current?.focus();
    ESGPillarForm.setFieldsValue({...record});
    setEsgPillar(record?._id);
  }, []);

  const ActionIcons = React.memo(({record}: {record: ESGPillarType}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          handleEdit(record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title="Are you sure you want to delete the pillar"
        onConfirm={() => {
          void (async () => {
            try {
              const response = await deleteExploreSolutionPillars(record._id);
              await message.success(response?.message);
            } catch (error: any) {
              await message.error(error?.message);
            }
          })();
        }}
        okButtonProps={{loading: confirmLoading}}
        okText="Yes"
        cancelText="No"
        placement="topRight"
      >
        <a>
          <img src={Trash} className="action-icons" alt="delete" />
        </a>
      </Popconfirm>
    </Space>
  ));
  ActionIcons.displayName = 'ActionIcons';

  const columns: TableProps<ESGPillarType>['columns'] = useMemo(
    () => [
      {
        title: 'Pillar Name',
        dataIndex: 'esgPillarTitle',
        key: 'esgPillarTitle',
        width: '30%',
        ...getColumnSearchProps('esgPillarTitle')
      },
      {
        title: 'Status',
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
        title: 'Action',
        key: 'action',
        width: '30%',
        render: (_, record) => <ActionIcons record={record} />
      }
    ],
    [searchText, searchedColumn]
  );

  const handleSubmit = async () => {
    setConfirmLoading(true);
    const values = await ESGPillarForm.validateFields();
    const newESGPillar: ESGPillarPayload = {
      esgPillarTitle: values.esgPillarTitle.trim()
    };
    const newUpdatedESGPillar: UpdateESGPillarPayload = {
      esgPillarTitle: values.esgPillarTitle.trim()
    };
    try {
      const response = esgPillar
        ? await updateExploreSolutionPillars(esgPillar, newUpdatedESGPillar)
        : await addExploreSolutionPillars(newESGPillar);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      ESGPillarForm.resetFields();
      setEsgPillar('');
      setConfirmLoading(false);
      setOpen(false);
    }
  };

  const handleCancel = useCallback(() => {
    setEsgPillar('');
    ESGPillarForm.resetFields();
    setOpen(false);
  }, []);

  const fetchESGPillar = async () => {
    try {
      if (
        !hasFetchedExploreSolutionPillars ||
        exploreSolutionPillars?.length === 0
      ) {
        await fetchExploreSolutionPillars();
      }
    } catch (error: any) {}
  };

  useEffect(() => {
    void fetchESGPillar();
  }, [fetchExploreSolutionPillars]);

  useEffect(() => {
    ESGPillarInputRef.current?.focus();
  }, []);

  return (
    <PageContent>
      <Card 
        title="Pillar"
        extra={
            <Button
              className="btn-primary"
              onClick={() => {
                setOpen(true);
              }}
            >
              Create Pillar
            </Button>
        }
      >
      <Flex align="center" justify="center">
        <div className="explorePillar-container">
          <div className="model-container">
            <Model
              className="explorePillar-model"
              title="Pillar"
              open={open}
              confirmLoading={confirmLoading}
              handleOk={() => {
                void handleSubmit();
              }}
              handleCancel={handleCancel}
              element={
                <Card className="card__box">
                  <Form
                    form={ESGPillarForm}
                    onValuesChange={() => {setIsFormChanged(true);}}
                    onFinish={() => {
                      void handleSubmit();
                    }}
                    initialValues={{
                      esgPillarTitle: ''
                    }}
                  >
                    <Row className="explorePillar-name">
                      <Col span={10} className="gutter-row">
                        <Form.Item
                          label="Pillar Name"
                          name="esgPillarTitle"
                          rules={[
                            ValidationRules?.required('Pillar'), 
                            ValidationRules?.max('Pillar', 50), 
                            ValidationRules?.min('Pillar', 3), 
                            ValidationRules?.allowedSpecialChar('Pillar')  
                          ]}
                        >
                          <Input
                            placeholder="Enter Pillar Name"
                            ref={ESGPillarInputRef}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={6} className="gutter-row">
                        <Form.Item>
                          <Button
                            className="Add-btn"
                            htmlType="submit"
                            loading={confirmLoading}
                            disabled={confirmLoading || !isFormChanged}
                          >
                            {esgPillar ? 'Update Pillar' : 'Create Pillar '}
                          </Button>
                          {esgPillar && (
                            <div className='cancel_btn'>
                            <Button
                              className="Add-btn"
                              onClick={handleCancel}
                              style={{marginLeft: 8}}
                              >
                              Cancel
                            </Button>
                          </div>
                          )}
                        </Form.Item>
                      </Col>
                    </Row>
                  </Form>
                </Card>
              }
            />
          </div>
          <div className="explorePillar-table">
            <Table
              columns={columns}
              dataSource={exploreSolutionPillars}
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

export default ExplorePillar;
