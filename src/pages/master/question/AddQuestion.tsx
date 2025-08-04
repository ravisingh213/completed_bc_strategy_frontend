import {PlusOutlined} from '@ant-design/icons';
import {
  Flex,
  Input,
  Button,
  Card,
  Col,
  Row,
  Form,
  Select,
  message,
  Spin,
  Modal,
  Space
} from 'antd';
import React, {useState, useEffect, useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {useLocation, useNavigate} from 'react-router-dom';

import PageContent from '../../../components/PageContent/PageContent';
import {ValidationRules} from '../../../constants/Constant';
import {LabelConstants} from '../../../constants/enums';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
import useKpiStore from '../../../store/masterStore/kpiStore/kpiStore';
import usePillarStore from '../../../store/masterStore/pillarsStore/pillarsStore';
import useQuestionStore from '../../../store/masterStore/questionStore/questionStore';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import useQuestionAnswerStore from '../../../store/questionAnswerOption/questionAnswerOption';
import {
  QuestionPayload,
  UpdateQuestionPayload,
  StakeholderType,
  PillarType,
  ActiveKpiType
} from '../../../types/interfaces';

const AddQuestion: React.FC = () => {
  const [questionForm] = Form.useForm();
  const [answerOptionForm] = Form.useForm();
  const [question, setQuestion] = useState<string>('');
  const [confirmLoading, setConfirmLoading] = useState<boolean>(false);
  const [isDataLoading, setIsDataLoading] = useState<boolean>(true);
  const [isFormChanged, setIsFormChanged] = useState(false);
  const [option, setOption] = useState<string>('');
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [modalLoading, setModalLoading] = useState<boolean>(false);
  const {t} = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const questionRecord = location.state?.question;

  console.warn('questionRecord', questionRecord);

  const {
    questionsType,
    isLoading,
    addQuestion,
    updateQuestion,
    fetchQuestionsType
  } = useQuestionStore();

  const {stakeholders, fetchStakeholders} = useStakeholderStore();

  const {
    activeFrameworks,
    fetchActiveFrameworks,
    isLoading: isFrameworkLoading
  } = useFrameworkStore();

  const {
    activePillars,
    fetchActivePillars,
    isLoading: isPillarsLoading
  } = usePillarStore();

  const {ActiveKpis, fetchActiveKpis, isLoading: isKpisLoading} = useKpiStore();

  const {
    questionAnswerOptions,
    fetchQuestionAnswerOptions,
    addQuestionAnswerOption,
    isLoading: isQuestionAnswerOptionLoading
  } = useQuestionAnswerStore();

  const [filteredPillars, setFilteredPillars] =
    useState<PillarType[]>(activePillars);
  const [filteredKpis, setFilteredKpis] = useState<ActiveKpiType[]>(ActiveKpis);
  const [filteredStakeholders, setFilteredStakeholders] =
    useState<StakeholderType[]>(stakeholders);
  const [questionType, setQuestionType] = useState(questionsType);
  const [selectedQuestionType, setSelectedQuestionType] = useState<string>('');

  const fetchData = async () => {
    setIsDataLoading(true);
    try {
      const apiCalls = [
        Promise.allSettled([fetchQuestionAnswerOptions()]),
        Promise.allSettled([fetchQuestionsType()]),
        Promise.allSettled([fetchActiveFrameworks()]),
        Promise.allSettled([fetchActivePillars()]),
        Promise.allSettled([fetchActiveKpis()]),
        Promise.allSettled([fetchStakeholders()])
      ];

      const filteredApiCalls = apiCalls.filter(Boolean);
      await Promise.allSettled(filteredApiCalls);
    } catch (error: any) {
    } finally {
      setIsDataLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  const handleFrameworkChange = (
    frameworkId: string,
    frameworkCategory: string[]
  ) => {
    const filtered = activePillars.filter(
      (pillar) => pillar.frameworkId === frameworkId
    );
    setFilteredPillars(filtered);
    setFilteredKpis([]);
    if (
      frameworkCategory.length === 1 &&
      frameworkCategory.includes('internal')
    ) {
      const internalStakeholders = stakeholders.filter(
        (stakeholder) => stakeholder.type === 'Internal'
      );
      setFilteredStakeholders(internalStakeholders);
      setQuestionType(questionsType);
    } else {
      setFilteredStakeholders(stakeholders);
      if (questionsType.length > 1) {
        setQuestionType([questionsType[1]]);
      }
    }
    questionForm.resetFields(['pillarId', 'kpiId', 'stakeholderId', 'type']);
  };

  const handlePillarChange = (pillarId: string) => {
    const filtered = ActiveKpis.filter((kpi) => kpi.pillarId === pillarId);
    setFilteredKpis(filtered);
    questionForm.resetFields(['kpiId']);
  };

  const handleOk = useCallback(async () => {
    setConfirmLoading(true);
    const values = await questionForm.validateFields();
    const newQuestion: QuestionPayload = {
      frameworkId: values.frameworkId,
      pillarId: values.pillarId,
      kpiId: values.kpiId,
      stakeholderId: values.stakeholderId,
      question: values.question,
      type: values.type,
      questionAnswerOptionId: values.answerOptions, // Add answer options to payload
      isApproved: false,
      isActive: true
    };
    const editQuestion: UpdateQuestionPayload = {
      question: values.question,
      questionAnswerOptionId: values?.answerOptions, // Add answer options to edit payload
      isApproved: false,
      isActive: values.isActive
    };

    try {
      const response = question
        ? await updateQuestion(question, editQuestion)
        : await addQuestion(newQuestion);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
      handleCancel();
    }
  }, [updateQuestion, addQuestion, question]);

  const handleCancel = useCallback(() => {
    setQuestion('');
    questionForm.resetFields();
    setOption('');
    navigate('/master/ManageQuestions');
  }, []);

  // Modal handlers
  const showModal = () => {
    setIsModalVisible(true);
    answerOptionForm.resetFields();
  };

  const handleModalOk = async () => {
    try {
      setModalLoading(true);
      const values = await answerOptionForm.validateFields();

      console.warn('values', values);

      const response = await addQuestionAnswerOption({
        options: values
      });

      console.warn('response', response);

      // Refresh the question answer options after adding new one
      // await fetchQuestionAnswerOptions();

      await message.success('Answer option created successfully!');
      setIsModalVisible(false);
    } catch (error) {
      console.error('Validation failed:', error);
      await message.error('Failed to create answer option');
    } finally {
      setModalLoading(false);
    }
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    answerOptionForm.resetFields();
  };

  // Get all answer options from store
  const getAllAnswerOptions = () => {
    if (!questionAnswerOptions || questionAnswerOptions.length === 0) {
      return [];
    }

    return questionAnswerOptions
      .filter((option: any) => option.isActive && !option.isDeleted)
      .map((option: any) => ({
        value: option._id,
        label: Object.values(option.options).join(', ')
      }));
  };

  // Get the current answer option values for display
  const getCurrentAnswerOptionValues = () => {
    if (!option || !questionAnswerOptions) return null;

    const selectedOption = questionAnswerOptions.find(
      (opt: any) => opt._id === option
    );

    return selectedOption ? selectedOption.options : null;
  };

  // Add this useEffect after the existing useEffect for fetchData
  useEffect(() => {
    if (questionRecord) {
      setQuestion(questionRecord?._id);
      questionForm.setFieldsValue({
        frameworkId: questionRecord?.frameworkId,
        pillarId: questionRecord?.pillarId,
        kpiId: questionRecord?.kpiId,
        stakeholderId: questionRecord?.stakeholderId,
        question: questionRecord?.question,
        type: questionRecord?.type,
        answerOptions: questionRecord?.questionAnswerOptionId
      });

      // Set the option state for display
      if (questionRecord.questionAnswerOptionId) {
        setSelectedQuestionType(questionRecord?.type);
        setOption(questionRecord.questionAnswerOptionId);
      }
    }
  }, [questionRecord, activeFrameworks, questionForm]);

  console.warn('questionType', questionType);

  return (
    <PageContent>
      <Card title={question ? 'Edit Question' : 'Add Question'}>
        {isDataLoading ? (
          <Flex align="center" justify="center">
            <Spin size="large" />
          </Flex>
        ) : (
          <Flex align="center" justify="center">
            <div className="question-container">
              <Card className="card__box">
                <Form
                  form={questionForm}
                  name="addQuestion"
                  labelCol={{span: 8}}
                  onFinish={() => {
                    void handleOk();
                  }}
                  onValuesChange={() => {
                    setIsFormChanged(true);
                  }}
                  layout="vertical"
                  autoComplete="off"
                  scrollToFirstError
                >
                  {!question && (
                    <>
                      <Row className="first-row">
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label={t(LabelConstants.FRAMEWORK)}
                            name="frameworkId"
                            rules={[
                              ValidationRules?.requiredSelect('Framework')
                            ]}
                          >
                            <Select
                              placeholder={t(LabelConstants.SELECT_FRAMEWORK)}
                              loading={isFrameworkLoading}
                              disabled={isFrameworkLoading}
                              onChange={(value) => {
                                const selectedFramework = activeFrameworks.find(
                                  (fw) => fw._id === value
                                );
                                if (selectedFramework) {
                                  handleFrameworkChange(
                                    selectedFramework._id,
                                    selectedFramework.frameworkCategory
                                  );
                                }
                              }}
                              options={activeFrameworks.map((framework) => ({
                                label: framework.frameworkTitle,
                                value: framework._id,
                                frameworkCategory: framework.frameworkCategory
                              }))}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label={t(LabelConstants.PILLARS)}
                            name="pillarId"
                            rules={[ValidationRules?.requiredSelect('Pillar')]}
                          >
                            <Select
                              placeholder={t(LabelConstants.SELECT_PILLAR)}
                              loading={isPillarsLoading}
                              onChange={handlePillarChange}
                              options={(filteredPillars || []).map(
                                (pillar) => ({
                                  label: pillar.pillarTitle,
                                  value: pillar._id
                                })
                              )}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label={t(LabelConstants.KPI)}
                            name="kpiId"
                            rules={[ValidationRules?.requiredSelect('Kpi')]}
                          >
                            <Select
                              placeholder={t(LabelConstants.KPI_INPUT)}
                              loading={isKpisLoading}
                              options={(filteredKpis || []).map((kpi) => ({
                                label: kpi.kpiTitle,
                                value: kpi._id
                              }))}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                      <Row className="second-row mt-3">
                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label={t(LabelConstants.STAKEHOLDER)}
                            name="stakeholderId"
                            rules={[
                              ValidationRules?.requiredSelect('Stakeholder')
                            ]}
                          >
                            <Select
                              mode="multiple"
                              placeholder={t(LabelConstants.STAKEHOLDER_INPUT)}
                              loading={false}
                              options={(filteredStakeholders || []).map(
                                (stakeholder) => ({
                                  label: stakeholder.name,
                                  value: stakeholder._id
                                })
                              )}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={8} className="gutter-row">
                          <Form.Item
                            label={t(LabelConstants.TYPE)}
                            name="type"
                            rules={[
                              ValidationRules?.requiredSelect('Question type')
                            ]}
                          >
                            <Select
                              placeholder="Select Question Type"
                              loading={isLoading}
                              options={(questionType || []).map((category) => ({
                                label: category.questionCateName,
                                value: category._id
                              }))}
                              onChange={(value) => {
                                setSelectedQuestionType(value);
                              }}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </>
                  )}
                  <Row className="third-row mt-3">
                    <Col span={24} className="gutter-row">
                      <Form.Item
                        label={t(LabelConstants.QUESTION)}
                        name="question"
                        rules={[ValidationRules?.required('Question')]}
                      >
                        <Input.TextArea
                          rows={6}
                          className="textarea-margin"
                          placeholder="Enter Question"
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  {selectedQuestionType === questionType[1]?._id && (
                    <Row className="second-row mt-3 mb-5">
                      <Col span={24} className="gutter-row">
                        <Form.Item
                          label={
                            <Space>
                              Answer Options
                              <Button
                                type="dashed"
                                icon={<PlusOutlined />}
                                onClick={showModal}
                                size="small"
                              >
                                Add New Option
                              </Button>
                            </Space>
                          }
                          name="answerOptions"
                          rules={[
                            ValidationRules?.requiredSelect('answer Options')
                          ]}
                        >
                          <Select
                            showSearch
                            placeholder="Select a answer option"
                            loading={isQuestionAnswerOptionLoading}
                            filterOption={(input, option) =>
                              (option?.label ?? '')
                                .toLowerCase()
                                .includes(input.toLowerCase())
                            }
                            onChange={(value) => {
                              setOption(value);
                            }}
                            options={getAllAnswerOptions()}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  )}
                  {option && getCurrentAnswerOptionValues() && (
                    <Row className="fourth-row">
                      <Col span={24} className="gutter-row">
                        <div style={{marginBottom: '16px'}}>
                          <h4>Selected Option Values:</h4>
                          <div
                            style={{
                              padding: '12px',
                              backgroundColor: '#f5f5f5',
                              borderRadius: '6px',
                              fontSize: '14px'
                            }}
                          >
                            {Object.entries(
                              getCurrentAnswerOptionValues() ?? {}
                            )
                              .map(
                                ([key, value]: any) => `option ${key}: ${value}`
                              )
                              .join(' | ')}
                          </div>
                        </div>
                      </Col>
                    </Row>
                  )}
                  <Row
                    className="third-row"
                    justify={'end'}
                    style={{marginRight: '8px', marginTop: '10px'}}
                  >
                    <Form.Item>
                      <Button
                        className="ques-btn"
                        htmlType="submit"
                        loading={confirmLoading || isLoading}
                        disabled={confirmLoading || !isFormChanged}
                      >
                        {question
                          ? t(LabelConstants.QUESTION_UPDATE_BTN)
                          : t(LabelConstants.QUESTION_ADD_BTN)}
                      </Button>
                      <div className="cancel_btn">
                        <Button
                          className="ques-btn"
                          onClick={handleCancel}
                          style={{marginLeft: 8}}
                        >
                          {t(LabelConstants.CANCEL)}
                        </Button>
                      </div>
                    </Form.Item>
                  </Row>
                </Form>
              </Card>
            </div>
          </Flex>
        )}
      </Card>

      {/* Modal for adding new answer options */}
      <Modal
        title="Add New Answer Option"
        open={isModalVisible}
        onOk={() => {
          void handleModalOk();
        }}
        onCancel={handleModalCancel}
        confirmLoading={modalLoading}
        width={600}
        destroyOnClose
      >
        <Form form={answerOptionForm} layout="vertical" name="answerOptionForm">
          <Row gutter={16}>
            <Col span={24}>
              <p style={{marginBottom: '16px', color: '#666'}}>
                Create a custom answer option with 5 choices. Each option will
                be numbered 1-5.
              </p>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Option 1"
                name="1"
                rules={[{required: true, message: 'Please enter option 1'}]}
              >
                <Input placeholder="Enter first option" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Option 2"
                name="2"
                rules={[{required: true, message: 'Please enter option 2'}]}
              >
                <Input placeholder="Enter second option" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Option 3"
                name="3"
                rules={[{required: true, message: 'Please enter option 3'}]}
              >
                <Input placeholder="Enter third option" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Option 4"
                name="4"
                rules={[{required: true, message: 'Please enter option 4'}]}
              >
                <Input placeholder="Enter fourth option" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Option 5"
                name="5"
                rules={[{required: true, message: 'Please enter option 5'}]}
              >
                <Input placeholder="Enter fifth option" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </PageContent>
  );
};

export default AddQuestion;
