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
import useESGProjectTypeStore from '../../../../store/masterStore/exploreSolutionMasterStore/projectTypeStore/projectTypeStore';
import {
  ESGProjectTypeType,
  ESGProjectTypePayload,
  UpdateESGProjectTypePayload
} from '../../../../types/interfaces';

const ProjectType: React.FC = () => {
  const [esgProjectTypeForm] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [esgProjectTypeList, setESGProjectTypeList] = useState<string>('');
  const [isFormChanged, setIsFormChanged] = useState(false);
  const [searchedColumn, setSearchedColumn] = useState('');
  const searchInput = useRef<InputRef>(null);
  const esgProjectTypeInputRef = useRef<InputRef>(null);
  const [open, setOpen] = useState(false);
  const {t} = useTranslation();

  const {
    isLoading,
    hasFetchedEsgProjectType,
    esgProjectType,
    fetchEsgProjectType,
    addEsgProjectType,
    updateEsgProjectType,
    deleteEsgProjectType
  } = useESGProjectTypeStore();

  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleSearch = useCallback(
    (
      selectedKeys: string[],
      confirm: FilterDropdownProps['confirm'],
      dataIndex: keyof ESGProjectTypeType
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
    dataIndex: keyof ESGProjectTypeType
  ): TableColumnType<ESGProjectTypeType> => ({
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

  const handleStatusUpdate = useCallback(async (record: ESGProjectTypeType) => {
    setConfirmLoading(true);
    const newUpdatedEsgProjectType = {
      projectTypeTitle: record?.projectTypeTitle,
      isActive: !record.isActive
    };
    try {
      const response = await updateEsgProjectType(
        record?._id,
        newUpdatedEsgProjectType
      );
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  }, []);

  const StatusBadge: React.FC<{
    isActive: boolean;
    record: ESGProjectTypeType;
  }> = ({isActive, record}) => (
    <Popconfirm
      title="Are you sure you want to update the project type status"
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
  );

  const handleEdit = useCallback((record: ESGProjectTypeType) => {
    setOpen(true);
    esgProjectTypeInputRef.current?.focus();
    esgProjectTypeForm.setFieldsValue({...record});
    setESGProjectTypeList(record?._id);
  }, []);

  const ActionIcons: React.FC<{record: ESGProjectTypeType}> = ({record}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          handleEdit(record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title="Are you sure you want to delete the pillar type"
        onConfirm={() => {
          void (async () => {
            try {
              const response = await deleteEsgProjectType(record._id);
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
  );

  const columns: TableProps<ESGProjectTypeType>['columns'] = useMemo(
    () => [
      {
        title: 'Project Type',
        dataIndex: 'projectTypeTitle',
        key: 'projectTypeTitle',
        width: '30%',
        ...getColumnSearchProps('projectTypeTitle')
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
    const values = await esgProjectTypeForm.validateFields();
    const newEsgProjectType: ESGProjectTypePayload = {
      projectTypeTitle: values.projectTypeTitle.trim()
    };
    const newUpdatedEsgProjectType: UpdateESGProjectTypePayload = {
      projectTypeTitle: values.projectTypeTitle.trim()
    };
    try {
      const response = esgProjectTypeList
        ? await updateEsgProjectType(
            esgProjectTypeList,
            newUpdatedEsgProjectType
          )
        : await addEsgProjectType(newEsgProjectType);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      esgProjectTypeForm.resetFields();
      setESGProjectTypeList('');
      setConfirmLoading(false);
      setOpen(false);
    }
  };

  const handleCancel = useCallback(() => {
    setESGProjectTypeList('');
    esgProjectTypeForm.resetFields();
    setOpen(false);
  }, []);

  const fetchESGProjectType = async () => {
    try {
      if (!hasFetchedEsgProjectType || esgProjectType?.length === 0) {
        await fetchEsgProjectType();
      }
    } catch (error: any) {}
  };

  useEffect(() => {
    void fetchESGProjectType();
  }, [fetchEsgProjectType]);

  useEffect(() => {
    esgProjectTypeInputRef.current?.focus();
  }, []);

  return (
    <PageContent>
      <Card
        title="Project Type"
        extra={
          <Button
            onClick={() => {
              setOpen(true);
            }}
            className="btn-primary"
          >
            Create Project Type
          </Button>
        }
      >
        <Flex align="center" justify="center">
          <div className="projectType-container">
            <div className="model-container">
              <Model
                className="projectType-model"
                title="Project Type"
                open={open}
                confirmLoading={confirmLoading}
                handleOk={() => {
                  void handleSubmit();
                }}
                handleCancel={handleCancel}
                element={
                  <Card className="card__box">
                    <Form
                      form={esgProjectTypeForm}
                      onValuesChange={() => {
                        setIsFormChanged(true);
                      }}
                      onFinish={() => {
                        void handleSubmit();
                      }}
                      initialValues={{
                        projectTypeTitle: '',
                        isActive: true
                      }}
                      scrollToFirstError
                    >
                      <Row className="projectType-name">
                        <Col span={10} className="gutter-row">
                          <Form.Item
                            label="Project Type Name"
                            name="projectTypeTitle"
                            rules={[
                              ValidationRules?.required('Project Type Name'),
                              ValidationRules?.max('Project Type Name', 50),
                              ValidationRules?.min('Project Type Name', 3),
                              ValidationRules?.allowedSpecialChar(
                                'Project Type Name'
                              )
                            ]}
                          >
                            <Input
                              placeholder="Enter Project Type Name"
                              ref={esgProjectTypeInputRef}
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
                              {esgProjectTypeList
                                ? 'Update Project Type'
                                : 'Create Project Type '}
                            </Button>
                            {esgProjectTypeList && (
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
            <div className="projectType-table">
              <Table
                columns={columns}
                dataSource={esgProjectType}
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

export default ProjectType;
