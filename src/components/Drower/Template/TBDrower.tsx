import {Button, Drawer, Form, message, Spin, Steps} from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React, {useCallback, useEffect, useState} from 'react';

import ArrowLeft from '../../../assets/icons/ArrowLeft.svg';
import ArrowRight from '../../../assets/icons/ArrowRight.svg';
import Close from '../../../assets/icons/Close.svg';
import Template from '../../../assets/icons/Template.svg';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
import usePillarStore from '../../../store/masterStore/pillarsStore/pillarsStore';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import useTemplateStore from '../../../store/strategyStore/templateStore/templateStore';

import {TBDrawerProps} from './Interfaces/interfaces';
import SelectQuestionnaire from './SelectQuestionnaire';
import TemplateDetails from './TemplateDetails';
import TemplateName from './TemplateName';

dayjs.extend(customParseFormat);

const TBDrower: React.FC<TBDrawerProps> = ({
  onClose,
  open,
  stakeholderId,
  selectedStakeholderName,
  templateForm,
  current,
  setCurrent,
  formValues,
  setFormValues,
  BtnDisabled,
  setBtnDisabled,
  handleSubmit,
  loading,
  questions,
  setQuestions
}) => {
  const [steps, setSteps] = useState<any[]>([]);
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [isFormChanged, setIsFormChanged] = useState(false);
  const {activeFrameworks} = useFrameworkStore();
  const {isLoading: stakeholderGroupsLoading} = useStakeholderStore();
  const {pillarsQuestion, isLoading: isPillarLoading} = usePillarStore();

  const {isLoading, validateNameLoading} = useTemplateStore();

  const handleFrameworkChange = useCallback(
    (_id: string, _id2: string) => {
      try {
        const matchingData = pillarsQuestion
          .filter((pillar: any) => pillar.frameworkId === _id)
          .map((pillar: any) => ({
            ...pillar,
            kpi: pillar.kpi
              .map((kpi: any) => ({
                ...kpi,
                questions: kpi.questions.filter(
                  (question: any) =>
                    question.frameworkId === _id &&
                    question.stakeholderId.includes(_id2)
                )
              }))
              .filter((kpi: any) => kpi.questions.length > 0)
          }))
          .filter((pillar: any) => pillar.kpi.length > 0);
        setQuestions(matchingData);
        if (matchingData.length === 0) {
          setBtnDisabled(true);
        } else {
          setBtnDisabled(false);
        }
      } catch (error) {
        void message.error('Failed to fetch questions!');
      }
    },
    [pillarsQuestion]
  );

  useEffect(() => {
    if (activeFrameworks.length && stakeholderId) {
      setSteps([
        {
          title: 'Create Template',
          content: (
            <TemplateName
              handleFrameworkChange={handleFrameworkChange}
              stakeholderId={stakeholderId}
              templateForm={templateForm}
              setIsValid={setIsValid}
              isValid={isValid}
            />
          )
        },
        {
          title: 'Select Questionnaire',
          content: (
            <>
              <SelectQuestionnaire
                templateForm={templateForm}
                pillarsQuestion={questions}
                questionId={templateForm.getFieldValue('questionId')}
                stakeholderId={stakeholderId}
                selectedStakeholderName={selectedStakeholderName}
              />
            </>
          )
        },
        {
          title: 'Preview Details',
          content: (
            <TemplateDetails
              pillarsQuestion={questions}
              templateForm={templateForm}
            />
          )
        }
      ]);
    }
  }, [pillarsQuestion, isValid, formValues, activeFrameworks, stakeholderId]);

  const handleStepClick = async (stepIndex: number) => {
    // Don't do anything if clicking the current step
    if (stepIndex === current) return;

    // If trying to go forward, validate the current step
    if (stepIndex > current) {
      try {
        // Validate based on current step
        if (current === 0) {
          await templateForm.validateFields(['name', 'frameworkId']);
        } else if (current === 1) {
          const formData = templateForm.getFieldsValue(true);
          if (
            !formData.questionId ||
            !Array.isArray(formData.questionId) ||
            formData?.questionId?.length === 0
          ) {
            templateForm.setFields([
              {
                name: 'question',
                errors: [
                  'Please select at least one question before proceeding!'
                ]
              }
            ]);

            return;
          }
          await templateForm.validateFields(['questionId']);
        }

        // If validation passes, update form values and go to the clicked step
        const formData = templateForm.getFieldsValue(true);
        setFormValues(formData);
        setCurrent(stepIndex);
      } catch (errorInfo) {
        console.error('Failed to proceed:', errorInfo);
      }
    } else {
      // If going backward, just update the current step
      setCurrent(stepIndex);
    }
  };

  const items = steps.map((item, index) => ({
    key: item.title,
    title: item.title,
    icon: (
      <div
        className="steps-Style"
        style={{
          backgroundColor: current === index ? '#024064' : '#557f97'
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>
    )
  }));

  const next = useCallback(async () => {
    const formData = templateForm.getFieldsValue(true);
    setFormValues(formData);
    try {
      if (current === 0) {
        await templateForm.validateFields(['name', 'frameworkId']);
      } else if (current === 1) {
        if (
          !formData.questionId ||
          !Array.isArray(formData.questionId) ||
          formData?.questionId?.length === 0
        ) {
          templateForm.setFields([
            {
              name: 'question',
              errors: ['Please select at least one question before proceeding!']
            }
          ]);

          return;
        }
        await templateForm.validateFields(['questionId']);
      }
      setCurrent(current + 1);
    } catch (errorInfo) {
      console.error('Failed to proceed:', errorInfo);
      const errorFields = templateForm
        .getFieldsError()
        .filter(({errors}: {errors: any[]}) => errors.length);

      if (errorFields.length > 0) {
        const fieldName = errorFields[0].name;
        setTimeout(() => {
          templateForm.scrollToField(fieldName, {
            behavior: 'smooth',
            block: 'center',
            scrollMode: 'if-needed'
          });
        }, 100);
      }
    }
  }, [templateForm, current]);

  const prev = () => {
    setCurrent(current - 1);
  };

  useEffect(() => {
    setIsValid(null);
  }, [open]);

  return (
    <Drawer onClose={onClose} open={open} closable={false}>
      <Form
        form={templateForm}
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
        onFinish={() => {
          handleSubmit();
        }}
      >
        <Steps
          current={current}
          items={items}
          onChange={(stepIndex) => {
            void handleStepClick(stepIndex);
          }}
        />
        <div className="steps__con">
          <div className="stepsContents">
            {steps[current]?.content || (
              <div className="loader">
                <Spin size="large" tip="Loading..." />
              </div>
            )}
            <p
              style={{
                color: 'red',
                textAlign: 'center',
                marginTop: '20px',
                fontSize: '14px',
                display: BtnDisabled ? 'block' : 'none'
              }}
            >
              No Questions available in this framework for this user type!
            </p>
          </div>
        </div>
        <div className="btn-drawer">
          <Button disabled={isLoading || loading} onClick={onClose}>
            Cancel <img src={Close} alt="close" />
          </Button>
          <div className="btn-bottom">
            {current > 0 && (
              <Button
                disabled={isLoading || loading}
                style={{margin: '0 8px'}}
                onClick={() => {
                  prev();
                }}
              >
                <img src={ArrowLeft} alt="left" /> Back
              </Button>
            )}
            {current < steps.length - 1 && (
              <Form.Item>
                <Button
                  disabled={
                    validateNameLoading ||
                    isPillarLoading ||
                    !pillarsQuestion ||
                    BtnDisabled ||
                    isValid === false
                  }
                  type="primary"
                  onClick={() => {
                    void next();
                  }}
                >
                  Next <img src={ArrowRight} alt="right" />
                </Button>
              </Form.Item>
            )}

            {current === steps.length - 1 && (
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isLoading || stakeholderGroupsLoading || loading}
                  disabled={
                    isLoading ||
                    stakeholderGroupsLoading ||
                    loading ||
                    !isFormChanged
                  }
                >
                  {formValues?._id ? 'Update Template' : 'Create Template'}
                  <img src={Template} alt="Temp" />
                </Button>
              </Form.Item>
            )}
          </div>
        </div>
      </Form>
    </Drawer>
  );
};

export default TBDrower;
