/* eslint-disable react/no-unescaped-entities */
import {
  Flex,
  Button,
  Space,
  Table,
  Col,
  Card,
  Row,
  Form,
  Popconfirm,
  message,
  Select,
  Tag
} from 'antd';
import type {TableProps} from 'antd';
import React, {useState, useEffect, useMemo, useCallback} from 'react';

import Trash from '../../assets/icons/Delete.svg';
import Edit from '../../assets/icons/Edit.svg';
import Model from '../../components/Models/Model';
import PageContent from '../../components/PageContent/PageContent';
import {ValidationRules} from '../../constants/Constant';
import usePriorityStore from '../../store/prioritiesStore/PrioritiesStore';
import useUserStore from '../../store/userStore/userStore';

const AddSDG: React.FC = () => {
  const [priorityForm] = Form.useForm();
  const [actionItem, setActionItem] = useState<string>('');
  const [open, setOpen] = useState(false);

  const {
    actionItems,
    fetchActionItems,
    sDGGoals,
    hasFetchedSDGGoals,
    fetchSDGGoals,
    addSDGInActionItem,
    updatedActionItems,
    fetchUpdatedActionItems,
    updateSDGInActionItem,
    deleteSDGInActionItem
  } = usePriorityStore();

  const {user} = useUserStore();

  const [loading, setLoading] = useState(false);
  const [SDGLoading, setSDGLoading] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [isFormChanged, setIsFormChanged] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      await fetchActionItems();
      if (!hasFetchedSDGGoals || sDGGoals.length === 0) {
        await fetchSDGGoals();
      }
      await fetchUpdatedActionItems();
    } catch (error: any) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  const ActionIcons = React.memo(({record}: {record: any}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          handleEdit(record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title="Are you sure you want to delete the Action Item"
        onConfirm={() => {
          void handleDelete(record);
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

  const columns: TableProps<any>['columns'] = useMemo(
    () => [
      {
        title: 'Action Item',
        dataIndex: 'itemAction',
        key: 'itemAction',
        width: '30%',
        render: (itemAction) => (
          <div>
            <strong>{itemAction?.itemActionTitle}</strong>
          </div>
        )
      },

      // Column for SDG Priorities
      {
        title: 'SDG Priorities',
        dataIndex: 'sdg',
        key: 'sdg',
        width: '40%',
        render: (sdg) =>
          sdg?.map((item: any, index: number) => (
            <Tag key={index} color="#7D929E">
              {item.name}
            </Tag>
          ))
      },

      // Column for Actions
      {
        title: 'Action',
        key: 'action',
        width: '30%',
        render: (_, record) => <ActionIcons record={record} />
      }
    ],
    []
  );

  const handleDelete = useCallback(
    async (record: any) => {
      setConfirmLoading(true);
      try {
        await deleteSDGInActionItem(record._id);
        void message.success('Action item deleted Successfully');
      } catch (error: any) {
        console.error(error);
      } finally {
        setConfirmLoading(false);
      }
    },
    [deleteSDGInActionItem]
  );

  const handleEdit = useCallback(
    (record: any) => {
      setActionItem(record?._id);

      priorityForm.setFieldsValue({
        actionItem: record.esgItemActionId,
        sDGGoals: record.sdgId
      });

      setOpen(true);
    },
    [actionItem, priorityForm]
  );

  const handleSubmit = useCallback(async () => {
    setSDGLoading(true);
    const values = await priorityForm.validateFields();
    const newItem: any = {
      esgItemActionId: values.actionItem,
      sdgId: values.sDGGoals,
      isActive: true
    };
    const newUpdatedItem: any = {
      sdgId: values.sDGGoals
    };
    try {
      const response = actionItem
        ? await updateSDGInActionItem(actionItem, newUpdatedItem)
        : await addSDGInActionItem(newItem);
      void message.success(response?.message ?? 'Successfully added SDG');
    } catch (error: any) {
      void message.error(error?.message ?? 'Failed to add SDG');
    } finally {
      setSDGLoading(false);
      handleCancel();
    }
  }, [actionItem, priorityForm, user]);

  const handleCancel = useCallback(() => {
    setActionItem('');
    priorityForm.resetFields();
    setOpen(false);
  }, [priorityForm, handleSubmit]);

  return (
    <PageContent>
      <Card
        title="Action Items with Assigned SDGs"
        extra={
          <Button
            onClick={() => {
              setOpen(true);
            }}
            className="btn-primary"
          >
            Add SDGs
          </Button>
        }
      >
        <Flex align="center" justify="center">
          <div className="framework-container">
            <div className="model-container">
              <Model
                className="framework-model"
                title="Add SDG's"
                open={open}
                confirmLoading={confirmLoading}
                handleOk={() => {
                  void handleSubmit();
                }}
                handleCancel={handleCancel}
                element={
                  <Card className="card__box">
                    <Form
                      form={priorityForm}
                      onValuesChange={() => {
                        setIsFormChanged(true);
                      }}
                      onFinish={() => {
                        void handleSubmit();
                      }}
                      layout="vertical"
                      scrollToFirstError
                    >
                      <Row className="framework-name">
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label="Action Item"
                            name="actionItem"
                            rules={[
                              ValidationRules?.requiredSelect('Action Item')
                            ]}
                          >
                            <Select
                              placeholder="Select Action Item"
                              disabled={actionItem ? !!actionItems : false}
                              loading={loading}
                              options={
                                actionItem
                                  ? updatedActionItems?.map((item) => ({
                                      ...item,
                                      value: item?.itemAction?._id,
                                      label: item?.itemAction?.itemActionTitle
                                    }))
                                  : actionItems?.map((item) => ({
                                      ...item,
                                      value: item?._id,
                                      label: item?.itemActionTitle
                                    }))
                              }
                            />
                          </Form.Item>
                        </Col>
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label="SDGs"
                            name="sDGGoals"
                            rules={[ValidationRules?.requiredSelect('SDGs')]}
                          >
                            <Select
                              mode="multiple"
                              placeholder="Select SDGs"
                              style={{width: '100%'}}
                              virtual={false}
                              disabled={!sDGGoals}
                              loading={loading}
                              options={sDGGoals.map((item) => ({
                                ...item,
                                label: item.name,
                                value: item._id
                              }))}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={6} className="gutter-row">
                          <div className="AddSdgSelect">
                            <Form.Item>
                              <Button
                                className="Add-btn"
                                htmlType="submit"
                                loading={SDGLoading}
                                disabled={!isFormChanged || SDGLoading}
                              >
                                {actionItem ? 'Update SDGs' : 'Add SDGs'}
                              </Button>
                              {actionItem && (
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
                          </div>
                        </Col>
                      </Row>
                    </Form>
                  </Card>
                }
              />
            </div>
            <div className="framework-table">
              <Table
                columns={columns}
                dataSource={updatedActionItems}
                loading={loading || confirmLoading}
                rowKey={(record) => record?._id}
              />
            </div>
          </div>
        </Flex>
      </Card>
    </PageContent>
  );
};

export default AddSDG;
