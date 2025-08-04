import {Button, Drawer, Form, message, Spin, Steps} from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React, {useEffect, useState} from 'react';

import ArrowLeft from '../../../assets/icons/ArrowLeft.svg';
import ArrowRight from '../../../assets/icons/ArrowRight.svg';
import Close from '../../../assets/icons/Close.svg';
import Plane from '../../../assets/icons/Plane.svg';
import {getInitialFormValues} from '../../../constants/Constant';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';

import CampaignPreview from './CampaignPreview';
import CampaignSelection from './CampaignSelection';
import {CampaignDrawerProps} from './Interfaces/interfaces';
import SendingPreference from './SendingPreference';

dayjs.extend(customParseFormat);

const CampaignDrawer: React.FC<CampaignDrawerProps> = ({
  onClose,
  open,
  onFormSubmit,
  stakeholderGroupsTemplates,
  campaignFormData,
  checkedState,
  setCheckedState,
  handleCheckboxChange,
  form,
  current,
  setCurrent,
  confirmBtnDisable,
  setConfirmBtnDisable,
  userCount,
  setUserCount
}) => {
  const [stepData, setStepData] = useState({});
  const [steps, setSteps] = useState<any[]>([]);
  const [nextButtonDisabled, setNextButtonDisabled] = useState(true);
  const [frameworkDrop, setFrameworkDrop] = useState<string[] | null>(null);
  const [listError, setListError] = useState<string>('');
  const [isFormChanged, setIsFormChanged] = useState(false);

  const {activeFrameworks: frameworkDropdownList} = useFrameworkStore();

  useEffect(() => {
    // setCurrent(0);
    setStepData({});
    setListError('');
  }, [open]);

  const items = steps.map((item) => ({key: item.title, title: item.title}));

  const getStakeholdersWithTemplate = (
    values: any,
    stakeholderGroupsTemplates: any[]
  ): {hasInternal: boolean; hasExternal: boolean} => {
    const selectedStakeholderIds = values.stakeholderTemplateId
      .filter((item: {templateId: null}) => item.templateId !== null)
      .map((item: {stakeholderId: any}) => item.stakeholderId);

    const selectedStakeholderGroups = stakeholderGroupsTemplates.filter(
      (group) => selectedStakeholderIds.includes(group.stakeHolderGroupId)
    );

    const hasInternal = selectedStakeholderGroups.some(
      (group) => group.type === 'Internal'
    );
    const hasExternal = selectedStakeholderGroups.some(
      (group) => group.type === 'External'
    );

    return {hasInternal, hasExternal};
  };

  const validateReminders = (values: any, form: any): boolean => {
    const firstRemindersNumber = Number(values?.firstReminders);
    const secondRemindersNumber = Number(values?.secondReminders);

    if (firstRemindersNumber <= 0 || secondRemindersNumber <= 0) {
      form.setFields([
        {
          name: 'firstReminders',
          errors: ['Please select reminder options!']
        },
        {
          name: 'secondReminders',
          errors: ['Please select reminder options!']
        }
      ]);

      return false;
    }

    return true;
  };

  const next = async () => {
    try {
      const values = await form.validateFields();
      if (current === 0) {
        const FrameworkId = values.frameworkId;
        const selectedFramework = frameworkDropdownList.find(
          (item) => item?._id === FrameworkId
        );

        if (selectedFramework?.frameworkCategory.length === 2) {
          const {hasInternal, hasExternal} = getStakeholdersWithTemplate(
            values,
            stakeholderGroupsTemplates
          );

          if (!hasInternal || !hasExternal) {
            setListError(
              'Please Select Stakeholders from both Internal and External Types!'
            );
            void message.error(
              'Please Select Stakeholders from both Internal and External Types!'
            );

            return;
          }
        }

        setListError('');
      }

      if (current === 1) {
        if (!validateReminders(values, form)) {
          return;
        }
      }

      setStepData({
        ...stepData,
        ...values
      });
      setCurrent(current + 1);
    } catch (error) {
      console.error('Validation error:', error);
      const errorFields = form
        .getFieldsError()
        .filter(({errors}: {errors: any[]}) => errors.length);

      if (errorFields.length > 0) {
        const fieldName = errorFields[0].name;
        setTimeout(() => {
          form.scrollToField(fieldName, {
            behavior: 'smooth',
            block: 'center',
            scrollMode: 'if-needed'
          });
        }, 100);
      }
    }
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const onFinish = () => {
    setConfirmBtnDisable(true);
    try {
      onFormSubmit({...stepData, sendCount: userCount});
    } catch (error) {
      setConfirmBtnDisable(false);
    }
  };

  useEffect(() => {
    setSteps([
      {
        title: 'Select Stakeholder & Template',
        content: (
          <CampaignSelection
            stakeholderGroupsTemplates={stakeholderGroupsTemplates}
            frameworkDropdownList={frameworkDropdownList}
            checkedState={checkedState}
            handleCheckboxChange={handleCheckboxChange}
            onClose={onClose}
            open={open}
            form={form}
            frameWorkDrop={frameworkDrop}
            setFrameworkDrop={setFrameworkDrop}
            setCheckedState={setCheckedState}
            campaignFormData={campaignFormData}
            listError={listError}
          />
        )
      },
      {
        title: 'Sending Preferences',
        content: <SendingPreference form={form} />
      },
      {
        title: 'Select Stakeholder & Template',
        content: (
          <CampaignPreview
            checkedState={checkedState}
            form={form}
            stakeholders={stakeholderGroupsTemplates}
            userCount={userCount}
            setUserCount={setUserCount}
          />
        )
      }
    ]);
  }, [
    checkedState,
    campaignFormData,
    stakeholderGroupsTemplates,
    form,
    listError
  ]);

  useEffect(() => {
    const allFalse = checkedState?.every((item) => !item);
    if (allFalse) {
      setNextButtonDisabled(true);
    } else {
      setNextButtonDisabled(false);
    }
  }, [checkedState]);

  const initialValues = getInitialFormValues(campaignFormData);

  return (
    <Drawer onClose={onClose} open={open} closable={false}>
      {stakeholderGroupsTemplates && <Steps current={current} items={items} />}
      <Form
        form={form}
        onFinish={onFinish}
        initialValues={initialValues}
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
      >
        <div className="steps__con">
          <div className="stepsContents">
            {steps[current]?.content || (
              <div className="loader">
                <Spin size="large" tip="Loading..." />
              </div>
            )}
          </div>
        </div>
        <div className="btn-drawer">
          <Button disabled={confirmBtnDisable} onClick={onClose}>
            Cancel <img src={Close} alt="close" />
          </Button>
          <div className="btn-bottom">
            {current > 0 && (
              <Button
                style={{margin: '0 8px'}}
                onClick={() => {
                  prev();
                }}
                disabled={confirmBtnDisable}
              >
                <img src={ArrowLeft} alt="back" /> Back
              </Button>
            )}
            {current < steps.length - 1 && (
              <Form.Item>
                <Button
                  type="primary"
                  onClick={() => {
                    void next();
                  }}
                  disabled={nextButtonDisabled}
                >
                  Next <img src={ArrowRight} alt="next" />
                </Button>
              </Form.Item>
            )}

            {current === steps.length - 1 && (
              <Form.Item>
                <Button
                  type="primary"
                  loading={confirmBtnDisable}
                  disabled={confirmBtnDisable || !isFormChanged}
                  htmlType="submit"
                >
                  Confirm & Send <img src={Plane} alt="plane" />
                </Button>
              </Form.Item>
            )}
          </div>
        </div>
      </Form>
    </Drawer>
  );
};

export default CampaignDrawer;
