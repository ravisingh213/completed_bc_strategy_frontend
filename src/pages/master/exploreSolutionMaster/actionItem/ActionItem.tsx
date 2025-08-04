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
  Badge,
  Select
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
import useESGActionMasterStore from '../../../../store/masterStore/exploreSolutionMasterStore/actionItemStore/actionItemStore';
import {
  ESGActionItemType,
  ESGActionItemPayload,
  UpdateESGActionItemPayload
} from '../../../../types/interfaces';

const ActionItem: React.FC = () => {
  const [esgActionItemForm] = Form.useForm();
  const [searchText, setSearchText] = useState<string>('');
  const [actionItems, setActionItems] = useState<string>('');
  const [searchedColumn, setSearchedColumn] = useState<string>('');
  const [isFormChanged, setIsFormChanged] = useState(false);
  const searchInput = useRef<InputRef>(null);
  const esgActionItemInputRef = useRef<InputRef>(null);
  const [open, setOpen] = useState<boolean>(false);
  const {t} = useTranslation();

  const {
    isLoading,
    fetchEsgActionItems,
    esgActionItems,
    updateEsgActionItem,
    addEsgActionItem,
    deleteEsgActionItem,
    fetchEsgPillarDropDown,
    esgPillarDropDown,
    hasFetchedEsgActionItems
  } = useESGActionMasterStore();

  const [confirmLoading, setConfirmLoading] = useState<boolean>(false);
  const [esgPillarLoading, setEsgPillarLoading] = useState<boolean>(false);

  const handleSearch = useCallback(
    (
      selectedKeys: string[],
      confirm: FilterDropdownProps['confirm'],
      dataIndex: keyof ESGActionItemType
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
    dataIndex: keyof ESGActionItemType
  ): TableColumnType<ESGActionItemType> => ({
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
  });

  const handleStatusUpdate = useCallback(async (record: ESGActionItemType) => {
    setConfirmLoading(true);
    const newUpdatedESGAction = {
      itemActionTitle: record.itemActionTitle,
      isActive: !record.isActive
    };
    try {
      const response = await updateEsgActionItem(
        record?._id,
        newUpdatedESGAction
      );
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  }, []);

  const StatusBadge = React.memo(
    ({isActive, record}: {isActive: boolean; record: ESGActionItemType}) => (
      <Popconfirm
        title="Are you sure to update action item status"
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

  const handleEdit = useCallback((record: ESGActionItemType) => {
    setOpen(true);
    esgActionItemInputRef.current?.focus();
    esgActionItemForm.setFieldsValue({...record});
    setActionItems(record?._id);
  }, []);

  const ActionIcons = React.memo(({record}: {record: ESGActionItemType}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          handleEdit(record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title="Are you sure to delete action item"
        onConfirm={() => {
          void (async () => {
            try {
              const response = await deleteEsgActionItem(record?._id);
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

  const columns: TableProps<ESGActionItemType>['columns'] = useMemo(
    () => [
      {
        title: 'Action Item Name',
        dataIndex: 'itemActionTitle',
        key: 'itemActionTitle',
        width: '30%',
        ...getColumnSearchProps('itemActionTitle')
      },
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
    const values = await esgActionItemForm?.validateFields();
    const newESGAction: ESGActionItemPayload = {
      itemActionTitle: values?.itemActionTitle?.trim(),
      esgPillarId: values.esgPillarId
    };
    const newUpdatedESGAction: UpdateESGActionItemPayload = {
      itemActionTitle: values?.itemActionTitle?.trim()
    };
    try {
      const response = actionItems
        ? await updateEsgActionItem(actionItems, newUpdatedESGAction)
        : await addEsgActionItem(newESGAction);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      esgActionItemForm.resetFields();
      setActionItems('');
      setConfirmLoading(false);
      setOpen(false);
    }
  };

  const handleCancel = useCallback(() => {
    setActionItems('');
    esgActionItemForm.resetFields();
    setOpen(false);
  }, []);

  const fetchESGActionItemsPillar = async () => {
    setEsgPillarLoading(true);
    try {
      await Promise.all([
        (!hasFetchedEsgActionItems || esgActionItems?.length === 0) &&
          fetchEsgActionItems(),
        fetchEsgPillarDropDown()
      ]);
    } catch (error: any) {
      console.error(error);
    } finally {
      setEsgPillarLoading(false);
    }
  };

  useEffect(() => {
    void fetchESGActionItemsPillar();
  }, []);

  useEffect(() => {
    esgActionItemInputRef.current?.focus();
  }, []);

  return (
    <PageContent>
      <Card
        title="Action Items"
        extra={
          <Button
            onClick={() => {
              setOpen(true);
            }}
            className="btn-primary"
          >
            Create Action Item
          </Button>
        }
      >
        <Flex align="center" justify="center">
          <div className="actionItem-container">
            <div className="model-container">
              <Model
                className="actionItem-model"
                title="Action Item"
                open={open}
                confirmLoading={confirmLoading}
                handleOk={() => {
                  void handleSubmit();
                }}
                handleCancel={handleCancel}
                element={
                  <Card className="card__box">
                    <Form
                      form={esgActionItemForm}
                      onValuesChange={() => {
                        setIsFormChanged(true);
                      }}
                      onFinish={() => {
                        void handleSubmit();
                      }}
                      initialValues={{
                        itemActionTitle: '',
                        isActive: true
                      }}
                      layout="vertical"
                      scrollToFirstError
                    >
                      <Row className="actionItem-name">
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label="Pillar"
                            name="esgPillarId"
                            rules={[ValidationRules?.requiredSelect('Pillar')]}
                          >
                            <Select
                              placeholder="Select a pillar"
                              disabled={!!actionItems || !!esgPillarLoading}
                              loading={!!esgPillarLoading}
                            >
                              {esgPillarDropDown?.map((esgPillar, index) => (
                                <Select.Option
                                  key={index}
                                  value={esgPillar?._id}
                                >
                                  {esgPillar?.esgPillarTitle}
                                </Select.Option>
                              ))}
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label="Action Item Name"
                            name="itemActionTitle"
                            rules={[
                              ValidationRules?.required('Action Item Name'),
                              ValidationRules?.max('Action Item Name', 50),
                              ValidationRules?.min('Action Item Name', 3),
                              ValidationRules?.allowedSpecialChar(
                                'Action Item Name'
                              )
                            ]}
                          >
                            <Input
                              placeholder="Enter Action Item Name"
                              ref={esgActionItemInputRef}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={8} className="gutter-row">
                          <Form.Item label=" ">
                            <Button
                              className="Add-btn"
                              htmlType="submit"
                              disabled={confirmLoading || !isFormChanged}
                              loading={confirmLoading}
                            >
                              {actionItems
                                ? 'Update Action Item'
                                : 'Create Action Item'}
                            </Button>
                            {actionItems && (
                              <div className="cancel_btn">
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
            <div className="actionItem-table">
              <Table
                columns={columns}
                dataSource={esgActionItems}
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

export default ActionItem;
