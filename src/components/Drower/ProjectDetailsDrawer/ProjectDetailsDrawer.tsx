import {CheckOutlined} from '@ant-design/icons';
import {Drawer, Steps, Button, Form} from 'antd';
import React, {useEffect, useState} from 'react';

import ArrowLeft from '../../../assets/icons/ArrowLeft.svg';
import ArrowRight from '../../../assets/icons/ArrowRight.svg';
import Close from '../../../assets/icons/Close.svg';

import PreviousDetails from './components/PreviousDetails';
import {ProjectDetailsDrawerProps} from './interfaces/Interfaces';
import Questionnaire from './Questionnaire';

const ProjectDetailsDrawer: React.FC<ProjectDetailsDrawerProps> = ({
  onClose,
  open,
  tab,
  form,
  onSubmit,
  loading,
  current,
  setCurrent
}) => {
  const [haveEmissionSource, setHaveEmissionSource] = useState<string>('');
  const [goalIsOther, setGoalIsOther] = useState(false);
  const [currentPracticesOptions, setCurrentPracticesOptions] = useState<
    string[]
  >([]);
  const [stakeholderEngagementOptions, setStakeholderEngagementOptions] =
    useState<string[]>([]);
  const [dataAvailabilityOptions, setDataAvailabilityOptions] = useState<
    string[]
  >([]);
  const [budgetandResourcesOptions, setBudgetandResourcesOptions] = useState<
    string[]
  >([]);
  const [impactGoalsValue, setImpactGoalsValue] = useState<string>('');

  const [formValues, setFormValues] = useState<any>(null);
  const [isFormChanged, setIsFormChanged] = useState(false);

  useEffect(() => {
    // setCurrent(0);
    setHaveEmissionSource('');
    setGoalIsOther(false);
    setFormValues(null);
    form.resetFields();
    setCurrentPracticesOptions([]);
    setStakeholderEngagementOptions([]);
    setDataAvailabilityOptions([]);
    setBudgetandResourcesOptions([]);
  }, [open]);

  const handleOptionClick = (
    value: string,
    setOptions: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setOptions((prev) => {
      if (value === 'none') {
        return ['none'];
      }
      if (prev.includes('none')) {
        return [value];
      }

      return prev.includes(value)
        ? prev.filter((option) => option !== value)
        : [...prev, value];
    });
  };

  const handleCurrentPracticesClick = (value: string) => {
    handleOptionClick(value, setCurrentPracticesOptions);
  };
  const handleStakeholderEngagementClick = (value: string) => {
    handleOptionClick(value, setStakeholderEngagementOptions);
  };

  const handleDataAvailabilityClick = (value: string) => {
    handleOptionClick(value, setDataAvailabilityOptions);
  };

  const handleBudgetAndResourcesClick = (value: string) => {
    handleOptionClick(value, setBudgetandResourcesOptions);
  };

  const onDesiredBenefitsChange = (selectedValues: any) => {
    if (selectedValues.includes('Other')) {
      setGoalIsOther(true);
    } else {
      setGoalIsOther(false);
    }
  };

  const steps = [
    {
      title: 'Questionnaire',
      content: (
        <Questionnaire
          tab={tab}
          currentPracticesOptions={currentPracticesOptions}
          handleCurrentPracticesClick={handleCurrentPracticesClick}
          stakeholderEngagementOptions={stakeholderEngagementOptions}
          handleStakeholderEngagementClick={handleStakeholderEngagementClick}
          dataAvailabilityOptions={dataAvailabilityOptions}
          handleDataAvailabilityClick={handleDataAvailabilityClick}
          budgetandResourcesOptions={budgetandResourcesOptions}
          handleBudgetAndResourcesClick={handleBudgetAndResourcesClick}
          haveEmissionSource={haveEmissionSource}
          setHaveEmissionSource={setHaveEmissionSource}
          onDesiredBenefitsChange={onDesiredBenefitsChange}
          goalIsOther={goalIsOther}
        />
      )
    },
    {
      title: 'Preview Details',
      content: (
        <PreviousDetails
          formValues={formValues}
          tab={tab}
          impactGoalsValue={impactGoalsValue}
        />
      )
    },
    {
      title: 'Last',
      content: <></>
    }
  ];

  const next = async () => {
    try {
      const data = await form.validateFields();
      setImpactGoalsValue(
        data.impactGoals ? data.impactGoals : formValues?.impactGoals || null
      );
      setFormValues(data);
      setCurrent(current + 1);
    } catch (error: any) {
      console.error({error});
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

  const stepsItems = steps.map((item) => ({
    key: item.title,
    title: item.title
  }));

  return (
    <Drawer onClose={onClose} open={open} closable={false}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
      >
        <Steps current={current} items={stepsItems} />
        <div className="steps__con">
          <div className="stepsContents">{steps[current].content}</div>
        </div>
        <div className="btn-drawer">
          <Button disabled={loading} onClick={onClose}>
            Cancel <img src={Close} alt="close" />
          </Button>
          <div className="btn-bottom">
            {current > 0 && (
              <Button
                style={{margin: '0 8px'}}
                disabled={loading}
                onClick={() => {
                  prev();
                }}
              >
                <img src={ArrowLeft} alt="left" /> Back
              </Button>
            )}
            {current === 0 && (
              <Button
                type="primary"
                className="ms-auto"
                disabled={loading}
                onClick={() => {
                  void next();
                }}
              >
                Next <img src={ArrowRight} alt="right" />
              </Button>
            )}
            {current > 0 && (
              <Button
                loading={loading}
                disabled={loading || !isFormChanged}
                type="primary"
                htmlType="submit"
              >
                Add To Plan <CheckOutlined />
              </Button>
            )}
          </div>
        </div>
      </Form>
    </Drawer>
  );
};

export default ProjectDetailsDrawer;
