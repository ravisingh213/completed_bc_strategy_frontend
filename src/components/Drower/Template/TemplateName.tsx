import {Col, Form, Input, Row, Select, Spin} from 'antd';
import {SearchProps} from 'antd/es/input';
import React, {FC, useEffect, useMemo, useState} from 'react';

import {ValidationRules} from '../../../constants/Constant';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import useTemplateStore from '../../../store/strategyStore/templateStore/templateStore';
import useUserStore from '../../../store/userStore/userStore';
import {FrameworkType} from '../../../types/interfaces';

import {templateNameProps} from './Interfaces/interfaces';

const TemplateName: FC<templateNameProps> = ({
  handleFrameworkChange,
  stakeholderId,
  templateForm,
  isValid,
  setIsValid
}) => {
  const [frameworks, setFrameworks] = useState<FrameworkType[] | null>(null);
  const [debouncedSearch, setDebouncedSearch] = useState<string | undefined>(
    ''
  );
  const {stakeholdersGroups} = useStakeholderStore();
  const {activeFrameworks, isLoading: isFrameworksDropdownLoading} =
    useFrameworkStore();
  const {validateNameLoading, validateTemplateName} = useTemplateStore();
  const {user} = useUserStore();

  const formData = templateForm.getFieldsValue(true);

  useEffect(() => {
    if (formData?.frameworkId && formData?.stakeholderId) {
      handleFrameworkChange(formData.frameworkId, formData.stakeholderId);
    }
  }, [formData?.frameworkId, formData?.stakeholderId, handleFrameworkChange]);

  useEffect(() => {
    const stakeholder = stakeholdersGroups?.find(
      (s) => s._id === stakeholderId
    );

    if (stakeholder) {
      const filteredFrameworks =
        stakeholder.type === 'Internal'
          ? activeFrameworks
          : activeFrameworks.filter((f) =>
              f.frameworkCategory.includes('external')
            );

      setFrameworks(filteredFrameworks.length > 0 ? filteredFrameworks : null);
    }
  }, [stakeholdersGroups, activeFrameworks, stakeholderId]);

  const frameworkOptions = useMemo(
    () =>
      frameworks?.map((framework) => ({
        label: framework.frameworkTitle,
        value: framework._id
      })) ?? [],
    [frameworks]
  );

  const onFrameworkChange = (value: string) => {
    templateForm.resetFields(['questionId']);
    handleFrameworkChange(value, stakeholderId);
  };

  let handler: NodeJS.Timeout | undefined;
  const onSearch: SearchProps['onSearch'] = (value) => {
    clearTimeout(handler);
    handler = setTimeout(() => {
      handler = setTimeout(() => {
        if (value) {
          setDebouncedSearch(value);
        }
      }, 500);
    }, 500);
  };

  const validateName = async () => {
    if (debouncedSearch && debouncedSearch?.length >= 3) {
      try {
        const response: any = await validateTemplateName(
          user?.company,
          formData.name
        );
        if (response?.isValid) {
          setIsValid(response?.isValid);
        }
      } catch (error: any) {
        setIsValid(false);
        console.error(error);
      }
    }
  };
  useEffect(() => {
    void validateName();
  }, [debouncedSearch]);

  return (
    <div>
      {!isFrameworksDropdownLoading && activeFrameworks.length > 0 ? (
        <div className="steps-body">
          <Row>
            <Col span={24}>
              <div
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  width: '100%'
                }}
              >
                <Form.Item
                  label="Template Name"
                  name="name"
                  rules={[
                    ValidationRules?.required('Template Name'),
                    ValidationRules?.max('Template Name', 30),
                    ValidationRules?.min('Template Name', 3),
                    ValidationRules?.allowedSpecialChar('Template Name')
                  ]}
                >
                  <Input
                    placeholder="Enter Template Name"
                    disabled={!!formData?._id}
                    onChange={(e) => {
                      onSearch(e.target.value);
                    }}
                    style={{
                      paddingRight: validateNameLoading ? '30px' : '12px'
                    }}
                  />
                </Form.Item>
                {validateNameLoading && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '70%',
                      right: '10px',
                      transform: 'translateY(-50%)'
                    }}
                  >
                    <Spin size="small" />
                  </div>
                )}
              </div>
              <div
                className="error-message"
                style={{
                  color: isValid === true ? 'green' : 'red'
                }}
              >
                {isValid === null
                  ? null
                  : isValid
                    ? 'Template name is available!'
                    : 'Template name already exists!'}
              </div>
            </Col>
            <Col span={24}>
              <Form.Item
                label="Select Framework"
                name="frameworkId"
                rules={[ValidationRules?.requiredSelect('Framework')]}
              >
                <Select
                  placeholder="Select Framework"
                  loading={isFrameworksDropdownLoading}
                  disabled={formData?._id}
                  onChange={onFrameworkChange}
                  options={frameworkOptions}
                />
              </Form.Item>
            </Col>
          </Row>
        </div>
      ) : (
        <Spin />
      )}
    </div>
  );
};
export default TemplateName;
