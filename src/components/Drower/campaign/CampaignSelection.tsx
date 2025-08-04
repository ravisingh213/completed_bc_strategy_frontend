import {LayoutOutlined} from '@ant-design/icons';
import {
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Select,
  Tag,
  Typography
} from 'antd';
import React, {FC, useEffect, useState} from 'react';

import users from '../../../assets/icons/Users_Group.svg';
import {ValidationRules} from '../../../constants/Constant';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import {StakeholderGroupsType} from '../../../types/interfaces';
import Loader from '../../Loader/Loader';
import NoData from '../../NoData/NoData';

import {CampaignSelectionProps} from './Interfaces/interfaces';

const {Title, Text} = Typography;
const CampaignSelection: FC<CampaignSelectionProps> = ({
  stakeholderGroupsTemplates,
  frameworkDropdownList,
  checkedState,
  handleCheckboxChange,
  form,
  open,
  onClose,
  frameWorkDrop,
  setFrameworkDrop,
  setCheckedState,
  listError
}) => {
  const [framework, setFramework] = useState<string | null>(
    form.getFieldValue('frameworkId')
  );

  const [filteredStakeholdersData, setFilteredStakeholdersData] = useState<
    StakeholderGroupsType[]
  >(stakeholderGroupsTemplates);

  const {isLoading: isLoadingStakeholders} = useStakeholderStore();

  useEffect(() => {
    if (stakeholderGroupsTemplates?.length > 0) {
      const currentValues = form.getFieldValue('stakeholderTemplateId');

      if (
        !currentValues ||
        currentValues.length !== stakeholderGroupsTemplates.length
      ) {
        const initialValues = stakeholderGroupsTemplates.map((stakeholder) => ({
          stakeholderId: stakeholder._id,
          templateId:
            currentValues?.find((v: any) => v.stakeholderId === stakeholder._id)
              ?.templateId || null
        }));

        form.setFieldsValue({
          stakeholderTemplateId: initialValues
        });
      }
    }
  }, [stakeholderGroupsTemplates, form]);

  const handleFrameworkChange = (
    frameworkId: string,
    frameworkCategory: string[]
  ) => {
    setFrameworkDrop(frameworkCategory);
    const stakeholderTemplateId = stakeholderGroupsTemplates.map(
      (stakeholder) => ({
        stakeholderId: stakeholder._id,
        templateId: null
      })
    );

    const updatedStakeholderTemplateId = stakeholderTemplateId.map(
      (item: any) => ({
        ...item,
        templateId: null
      })
    );
    const initialValues = stakeholderGroupsTemplates
      .filter((t) => t.type === 'Internal')
      .map((stakeholder) => ({
        stakeholderId: stakeholder._id,
        templateId:
          stakeholderTemplateId?.find(
            (v: any) => v.stakeholderId === stakeholder._id
          )?.templateId ?? null
      }));
    if (
      frameworkCategory.length > 1 &&
      frameworkCategory.includes('external')
    ) {
      form.setFieldsValue({
        stakeholderTemplateId: updatedStakeholderTemplateId
      });
    } else {
      form.setFieldsValue({
        stakeholderTemplateId: initialValues
      });
    }
    setFramework(frameworkId);

    if (
      frameworkCategory.length === 1 &&
      frameworkCategory.includes('internal')
    ) {
      const internalTemplates = stakeholderGroupsTemplates?.filter(
        (stakeholder) => stakeholder?.type === 'Internal'
      );
      setFilteredStakeholdersData(internalTemplates);
      setCheckedState(internalTemplates?.map(() => false));
    } else {
      setFilteredStakeholdersData(stakeholderGroupsTemplates);
      setCheckedState(stakeholderGroupsTemplates?.map(() => false));
    }
  };

  useEffect(() => {
    if (!open) {
      setFramework(null);
    }
  }, [open]);

  useEffect(() => {
    if (!form.getFieldValue('frameworkId')) {
      setFilteredStakeholdersData(stakeholderGroupsTemplates);
      setFramework(null);
    } else {
      if (frameWorkDrop?.length === 1 && frameWorkDrop?.includes('internal')) {
        const internalTemplates = stakeholderGroupsTemplates.filter(
          (stakeholder) => stakeholder.type === 'Internal'
        );
        setFilteredStakeholdersData(internalTemplates);
        setFramework(form?.getFieldValue('frameworkId'));
      } else {
        setFilteredStakeholdersData(stakeholderGroupsTemplates);
        setFramework(form?.getFieldValue('frameworkId'));
      }
    }
  }, [onClose]);

  return (
    <div>
      <div className="steps__head" style={{marginBottom: '20px'}}>
        <div>
          <div style={{marginBottom: '10px'}}>
            <div style={{marginBottom: '5px'}}>
              <Text strong>Campaign Name :</Text>
            </div>
            <Form.Item
              name="campaignName"
              rules={[
                ValidationRules?.required('Campaign Name'),
                ValidationRules?.max('Campaign Name', 30),
                ValidationRules?.min('Campaign Name', 3),
                ValidationRules?.allowedSpecialChar('Campaign Name')
              ]}
            >
              <Input
                placeholder="Enter Campaign Name"
                style={{
                  fontSize: '14px',
                  fontWeight: '400'
                }}
              />
            </Form.Item>
          </div>
          <div style={{marginBottom: '10px'}}>
            <div style={{marginBottom: '5px'}}>
              <Text strong>Select Framework :</Text>
            </div>
            <Form.Item
              name="frameworkId"
              rules={[ValidationRules?.required('Framework')]}
            >
              <Select
                placeholder="Select Framework"
                onChange={(value) => {
                  const selectedFramework = frameworkDropdownList.find(
                    (fw) => fw._id === value
                  );
                  if (selectedFramework) {
                    handleFrameworkChange(
                      selectedFramework._id,
                      selectedFramework.frameworkCategory
                    );
                  }
                }}
                options={
                  frameworkDropdownList.length
                    ? frameworkDropdownList.map((framework) => ({
                        label: framework.frameworkTitle,
                        value: framework._id,
                        frameworkCategory: framework.frameworkCategory
                      }))
                    : []
                }
              />
            </Form.Item>
          </div>
        </div>
        <Text strong>Select Stakeholders & Templates : </Text>
      </div>
      {stakeholderGroupsTemplates?.length > 0 ? (
        <div>
          <Form.List name="stakeholderTemplateId">
            {(fields) => {
              return (
                <>
                  {fields.map((field, index) => {
                    const stakeholderInfo = filteredStakeholdersData[index];
                    if (!stakeholderInfo) return null;
                    const isChecked = checkedState[index];

                    return (
                      <Card
                        className="drawer-card"
                        style={{marginBottom: '16px', width: '100%'}}
                        key={index}
                      >
                        <Row align="middle">
                          {/* Stakeholder Details with Checkbox */}
                          <Col span={14}>
                            <Row align={'middle'}>
                              <Col span={3}>
                                <Form.Item
                                  key={field.key}
                                  name={[field.name, 'stakeholderId']}
                                >
                                  <Checkbox
                                    disabled={!framework}
                                    checked={isChecked}
                                    onChange={(e) => {
                                      handleCheckboxChange(
                                        index,
                                        e.target.checked,
                                        e.target.value
                                      );
                                    }}
                                  ></Checkbox>
                                </Form.Item>
                              </Col>
                              <Col span={21}>
                                <Title level={5}>
                                  {stakeholderInfo?.stakeholderTitle}
                                </Title>
                                <Row align={'middle'}>
                                  <Col span={3}>
                                    <img
                                      src={users}
                                      className="action-icons"
                                      alt="users"
                                      style={{
                                        marginTop: '4px'
                                      }}
                                    />
                                  </Col>
                                  <Col span={8}>
                                    {stakeholderInfo?.usersCount} People
                                  </Col>
                                  <Col span={13}>
                                    {stakeholderInfo?.templateCount > 0 ? (
                                      <Tag color="green">
                                        <LayoutOutlined
                                          style={{
                                            marginRight: '5px'
                                          }}
                                        />
                                        {stakeholderInfo?.templateCount}{' '}
                                        Template
                                        {stakeholderInfo?.templateCount > 0
                                          ? 's'
                                          : ''}
                                      </Tag>
                                    ) : (
                                      <Tag color="red">
                                        <LayoutOutlined
                                          style={{
                                            marginRight: '5px'
                                          }}
                                        />
                                        No Template
                                      </Tag>
                                    )}
                                  </Col>
                                </Row>
                              </Col>
                            </Row>
                          </Col>

                          {/* Template Selection Dropdown */}
                          <Col span={10}>
                            <Form.Item
                              key={field.key}
                              name={[field.name, 'templateId']}
                              rules={[
                                {
                                  required: isChecked,
                                  message: 'Please Select a Template!'
                                }
                              ]}
                            >
                              <Select
                                placeholder="Select Template"
                                style={{width: '100%'}}
                                disabled={!isChecked}
                                showSearch
                                filterOption={(input, option) =>
                                  (option?.label ?? '')
                                    .toLowerCase()
                                    .includes(input.toLowerCase())
                                }
                                optionFilterProp="label"
                                allowClear
                                options={stakeholderInfo?.templates
                                  .filter(
                                    (template) =>
                                      template.frameworkId === framework
                                  )
                                  .map((template) => ({
                                    label: template?.name,
                                    value: template?._id
                                  }))}
                              />
                            </Form.Item>
                          </Col>
                        </Row>
                      </Card>
                    );
                  })}
                  <Form.Item>
                    <div style={{color: 'red', marginTop: '8px'}}>
                      {listError}
                    </div>
                  </Form.Item>
                </>
              );
            }}
          </Form.List>
        </div>
      ) : isLoadingStakeholders ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '30vh'
          }}
        >
          <Loader />
        </div>
      ) : (
        <NoData />
      )}
    </div>
  );
};
export default CampaignSelection;
