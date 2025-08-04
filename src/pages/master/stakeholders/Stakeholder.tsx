import {
  Flex,
  Input,
  Button,
  Space,
  Table,
  Card,
  Col,
  Row,
  Form,
  message,
  Select
} from 'antd';
import type {TableProps} from 'antd';
import React, {useEffect, useState, useCallback, useMemo} from 'react';

import EditIcon from '../../../assets/icons/Edit.svg';
import Model from '../../../components/Models/Model';
import PageContent from '../../../components/PageContent/PageContent';
import {ValidationRules} from '../../../constants/Constant';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import {StakeholderPayload, StakeholderType} from '../../../types/interfaces';

const stakeholderTypeName = [{name: 'Internal'}, {name: 'External'}];

const Stakeholders: React.FC = () => {
  const [stakeholderForm] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [stakeholder, setStakeholder] = useState<string>('');
  const [isFormChanged, setIsFormChanged] = useState(false);

  const {
    stakeholders,
    isLoading: stakeholderLoading,
    addStakeholder,
    updateStakeholders,
    fetchStakeholders
  } = useStakeholderStore();

  // Fetch Data
  const fetchData = useCallback(async () => {
    try {
      await fetchStakeholders();
    } catch (error: any) {
      void message.error(error?.message || 'Failed to fetch stakeholders');
    }
  }, [stakeholders.length, fetchStakeholders]);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  const handleEdit = useCallback(
    (record: StakeholderType) => {
      stakeholderForm.setFieldsValue(record);
      setStakeholder(record?._id);
      setOpen(true);
    },
    [stakeholderForm]
  );
  // Column Configuration
  const columns: TableProps<StakeholderType>['columns'] = useMemo(
    () => [
      {
        title: 'Stakeholder Group Name',
        dataIndex: 'name',
        key: 'name',
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Type',
        dataIndex: 'type',
        key: 'type',
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Action',
        key: 'action',
        render: (_, record) => (
          <Space size="middle" className="action__icon">
            <a
              onClick={() => {
                handleEdit(record);
              }}
            >
              <img src={EditIcon} className="action-icons" alt="edit" />
            </a>
          </Space>
        )
      }
    ],
    [handleEdit]
  );

  // Form Handlers
  const handleOk = useCallback(async () => {
    try {
      setConfirmLoading(true);
      const values = await stakeholderForm.validateFields();
      const newStakeholder: StakeholderPayload = {
        name: values.name.trim(),
        type: values.type
      };

      const response = stakeholder
        ? await updateStakeholders(stakeholder, newStakeholder)
        : await addStakeholder(newStakeholder);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message || 'Failed to process the stakeholder');
    } finally {
      setConfirmLoading(false);
      handleCancel();
    }
  }, [stakeholderForm, stakeholder, addStakeholder, updateStakeholders]);

  const handleCancel = useCallback(() => {
    stakeholderForm.resetFields();
    setStakeholder('');
    setOpen(false);
  }, [stakeholderForm]);

  return (
    <PageContent>
      <Card
        title="Stakeholders Groups"
        extra={
          <Button
            onClick={() => {
              setOpen(true);
            }}
            className="btn-primary"
          >
            Create Stakeholder
          </Button>
        }
      >
        <Flex align="center" justify="center">
          <div className="framework-container">
            <Model
              className="stakeholder-model"
              title="Stakeholders"
              open={open}
              confirmLoading={confirmLoading}
              handleOk={() => {
                void handleOk();
              }}
              handleCancel={handleCancel}
              element={
                <Card className="card__box">
                  <Form
                    name="stakeholderForm"
                    form={stakeholderForm}
                    onValuesChange={() => {
                      setIsFormChanged(true);
                    }}
                    onFinish={() => {
                      void handleOk();
                    }}
                    layout="vertical"
                    autoComplete="off"
                    scrollToFirstError
                  >
                    <Row className="framework-name" gutter={16}>
                      <Col span={10}>
                        <Form.Item
                          label="Stakeholder Name"
                          name="name"
                          rules={[
                            ValidationRules?.required('Stakeholder Name'),
                            ValidationRules?.allowedSpecialChar(
                              'Stakeholder Name'
                            )
                          ]}
                        >
                          <Input placeholder="Enter Stakeholder Name" />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item
                          label="Type"
                          name="type"
                          rules={[ValidationRules?.requiredSelect('Type')]}
                        >
                          <Select
                            placeholder="Select Type"
                            options={stakeholderTypeName.map(({name}) => ({
                              label: name,
                              value: name
                            }))}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item label=" ">
                          <Button
                            className="Add-btn"
                            htmlType="submit"
                            disabled={!isFormChanged || confirmLoading}
                            loading={confirmLoading || stakeholderLoading}
                            style={{marginRight: 8}}
                          >
                            {stakeholder
                              ? 'Update Stakeholder'
                              : 'Create Stakeholder'}
                          </Button>
                        </Form.Item>
                      </Col>
                    </Row>
                  </Form>
                </Card>
              }
            />

            <div className="framework-table">
              <Table<StakeholderType>
                columns={columns}
                loading={stakeholderLoading}
                dataSource={stakeholders}
                rowKey="_id"
              />
            </div>
          </div>
        </Flex>
      </Card>
    </PageContent>
  );
};

export default Stakeholders;
