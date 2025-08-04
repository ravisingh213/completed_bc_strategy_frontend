import {
  CheckOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  PlusOutlined
} from '@ant-design/icons';
import {
  Card,
  Row,
  Col,
  Button,
  Tag,
  Form,
  Flex,
  Slider,
  InputNumber,
  Tooltip,
  message
} from 'antd';
import React, {useCallback, useEffect, useState} from 'react';
import {Carousel} from 'react-responsive-carousel';
import {useNavigate, useSearchParams} from 'react-router-dom';

import ProjectDetailsDrawer from '../../components/Drower/ProjectDetailsDrawer/ProjectDetailsDrawer';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import Loader from '../../components/Loader/Loader';
import PageContent from '../../components/PageContent/PageContent';
import {EstimatedEmissionMarks} from '../../constants/Constant';
import {ProjectDetailsTab, StaticQuestionsEnum} from '../../enums/Enums';
import useCarbonCreditStore from '../../store/exploreSolutionStore/carbonCreditStore/carbonCreditStore';
import useCarbonOffsetStore from '../../store/exploreSolutionStore/carbonOffsetStore/carbonOffsetStore';
import useESGServiceStore from '../../store/exploreSolutionStore/ESGServiceStore/ESGServiceStore';
import useUserStore from '../../store/userStore/userStore';
import {CapitalizeFirstChar} from '../../utils/CapitalizeFirstChar';

const ProjectDetails: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [addToPlanLoading, setAddToPlannLoading] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  const tab: 'CarbonOffsetSolution' | 'esgServices' | 'carbonCredit' | null =
    searchParams.get('tab') as
      | 'CarbonOffsetSolution'
      | 'esgServices'
      | 'carbonCredit'
      | null;
  const id = searchParams.get('id');
  const plan = searchParams.get('plan');

  const {cOSolutions, addCarbonOffsetSolutionplan, fetchCOSolutions} =
    useCarbonOffsetStore();
  const {carbonCredits, addCarbonCreditPlan, fetchCarbonCredits} =
    useCarbonCreditStore();
  const {ESGServices, addESGServicePlan, fetchESGServices} =
    useESGServiceStore();
  const {company, user} = useUserStore();

  const currentSolutions = (() => {
    switch (tab) {
      case ProjectDetailsTab?.CARBON_CREDIT:
        return carbonCredits || [];
      case ProjectDetailsTab?.ESG_SERVICES:
        return ESGServices || [];
      case ProjectDetailsTab?.CARBON_OFFSET_SOLUTION:
        return cOSolutions || [];
      default:
        return [];
    }
  })();

  const product = Array.isArray(currentSolutions)
    ? currentSolutions.find((solution) => solution._id === id)
    : null;
  const fetchProduct = async (id: any) => {
    setLoading(true);
    try {
      if (tab === ProjectDetailsTab?.CARBON_OFFSET_SOLUTION && id) {
        if (cOSolutions.length === 0) {
          await fetchCOSolutions('', id, '');
        }
      } else if (tab === ProjectDetailsTab?.ESG_SERVICES && id) {
        if (ESGServices.length === 0) {
          await fetchESGServices('', '', '', '', '', id, '');
        }
      } else if (tab === ProjectDetailsTab?.CARBON_CREDIT && id) {
        if (carbonCredits.length === 0) {
          await fetchCarbonCredits('', '', '', '', id, '');
        }
      }
    } catch (error: any) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    void fetchProduct(id);
  }, [id]);

  useEffect(() => {
    if (plan) {
      setOpen(true);
    }
  }, [plan]);

  const getPageName = () => {
    switch (tab) {
      case ProjectDetailsTab?.CARBON_CREDIT:
        return 'Carbon Credit';
      case ProjectDetailsTab?.ESG_SERVICES:
        return 'ESG Services';
      case ProjectDetailsTab?.CARBON_OFFSET_SOLUTION:
        return 'Decarbonization Solutions';
    }
  };

  const onClose = () => {
    setOpen(false);
    setTimeout(() => {
      setCurrent(0);
    }, 1000);
  };

  const [sliderValue, setSliderValue] = useState(7000);

  const handleSliderChange = (value: number | null) => {
    if (value === null) {
      return;
    }
    setSliderValue(value);
  };

  const staticQuestions = [
    StaticQuestionsEnum.FEASIBILITY_REPORT,
    StaticQuestionsEnum.DBR,
    StaticQuestionsEnum.EQUIPMENT_SUPPLY,
    StaticQuestionsEnum.CARBON_CREDIT_ASSISTANCE,
    StaticQuestionsEnum.CARBON_CREDIT_MONETIZATION
  ];

  const parseFormData = (formData: any, prefix: string) => {
    const parsedData: any[] = [];

    Object.keys(formData).forEach((key) => {
      if (key.startsWith(prefix)) {
        const question = key.replace(`${prefix}_`, '').replace(/_/g, ' ');
        const answer = formData[key];
        parsedData.push({
          [`selected${capitalize(prefix)}`]: question,
          [`selected${capitalize(prefix)}Details`]: answer
        });
      }
    });

    return parsedData;
  };
  const capitalize = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const submitForm = (data: any) => {
    switch (tab) {
      case ProjectDetailsTab?.CARBON_CREDIT:
        return {
          objectsAndScope: [
            {
              question: 'What are your goals for purchasing carbon credits?',
              answer: data.objective,
              objectsAndScopeOthers: data.objectiveOthers || null
            }
          ],
          preferencesForCarbonCreditProjects: {
            question: 'Do you value projects offering additional co-benefits?',
            answer: data.coBenefits,
            preferencesForCarbonCreditProjectsOthers:
              data.coBenefitsOthers || null
          },
          qualityAndStandards: {
            question: 'What level of assurance do you need?',
            answer: data.assurance
          },
          budgetAndFinancials: [
            {
              question: 'What is your budget range for carbon credits?',
              answer: data.budget
            },
            {
              question: 'What payment model do you prefer?',
              answer: data.paymentModel
            }
          ],
          esgCategory: product?.esgCategory,
          userId: user?._id,
          companyId: company?._id,
          carbonCreditsId: id,
          title: product?.carbonCreditsTitle
        };

      case ProjectDetailsTab?.ESG_SERVICES:
        return {
          currentPractices: parseFormData(data, 'Practices'),
          stakeholderEngagement: parseFormData(data, 'StakeholderEngagement'),
          dataAvailability: parseFormData(data, 'DataAvailability'),
          budgetAndResources: parseFormData(data, 'BudgetAndResources'),
          impactGoals: data.impactGoals,
          companyId: company?._id,
          userId: user?._id,
          esgPillarId: product?.esgPillarId,
          esgItemActionId: product?.esgItemActionId,
          esgProjectTypeId: product?.esgProjectTypeId,
          esgServiceId: id,
          esgCategory: product?.esgCategory,
          title: product?.projectMasterTitle
        };
      case ProjectDetailsTab?.CARBON_OFFSET_SOLUTION:
        return {
          carbonOffsetGeneralProjectRequirements: staticQuestions.map(
            (question, index) => ({
              carbonOffsetQuestion: question,
              carbonOffsetAnswer: data[`carbonOffsetAnswer${index}`]
            })
          ),
          emissionSources: {
            question:
              'Do you have carbon emissions as stack emissions from your process?',
            answer: data.emissionSourcesAnswer,
            emissionSourcesOthers: data.emissionSourcesOthers || null
          },
          availableSpace: {
            question:
              'What is the approximate space available for the project (in square meters)?',
            answer: data.availableSpaceAnswer
          },
          capitalExpenditurePreferences: {
            question: 'What is your preferred investment range?',
            answer: data.capitalExpenditurePreferencesAnswer
          },
          desiredBenefits: {
            question: 'What are your main goals for project benefits?',
            answer: data.desiredBenefitsAnswer,
            desiredBenefitsOther: data.desiredBenefitsOther || null
          },
          esgCategory: product?.esgCategory,
          companyId: company?._id,
          userId: user?._id,
          carbonOffsetSolutionId: id,
          title: product?.carbonOffsetTitle
        };
    }
  };

  const handleFormSubmit = async () => {
    setAddToPlannLoading(true);
    if (!(await form.validateFields())) {
      void message.error('Form is invalid fill all the required fields!');

      return;
    }
    try {
      const data = await form.getFieldsValue(true);
      const formValues = submitForm(data);
      let response;
      switch (tab) {
        case ProjectDetailsTab?.CARBON_CREDIT:
          response = await addCarbonCreditPlan(formValues);
          break;
        case ProjectDetailsTab?.ESG_SERVICES:
          response = await addESGServicePlan(formValues);
          break;
        case ProjectDetailsTab?.CARBON_OFFSET_SOLUTION:
          response = await addCarbonOffsetSolutionplan(formValues);
          break;
        default:
          throw new Error('Invalid tab selected');
      }
      if (response?.message) {
        void message.success(response.message);
      }
      resetForm();
    } catch (error: any) {
      void message.error(error.message || 'Something went wrong');
    } finally {
      setAddToPlannLoading(false);
    }
  };

  const resetForm = useCallback(() => {
    form.resetFields();
    navigate(-1);
    setOpen(false);
  }, []);

  return (
    <PageContent>
      {loading ? (
        <Loader isHome={true} />
      ) : (
        <div className="kpis-container">
          <Card title={getPageName()}>
            <Card>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <div className="carousal-thumb">
                    <Carousel showArrows={false}>
                      {product?.galleryImages.map(
                        (item: any, index: React.Key | null | undefined) => (
                          <div key={index}>
                            <img src={item} />
                          </div>
                        )
                      )}
                    </Carousel>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="credit-card-txt">
                    <div className="creditcardHed">
                      <h2>
                        {tab === ProjectDetailsTab?.CARBON_OFFSET_SOLUTION
                          ? product?.carbonOffsetTitle
                          : tab === ProjectDetailsTab?.ESG_SERVICES
                            ? product?.projectMasterTitle
                            : tab === ProjectDetailsTab?.CARBON_CREDIT &&
                              product?.carbonCreditsTitle}
                      </h2>
                      <Flex>
                        <Tag
                          color="#d3eec6"
                          className="custom-tag"
                          style={
                            tab === ProjectDetailsTab?.ESG_SERVICES
                              ? {display: 'block'}
                              : {display: 'none'}
                          }
                        >
                          {product?.esgPillarTitle}
                        </Tag>
                        <Tag
                          color="#d3eec6"
                          className="custom-tag"
                          style={
                            tab === ProjectDetailsTab?.ESG_SERVICES
                              ? {display: 'block'}
                              : {display: 'none'}
                          }
                        >
                          {tab === ProjectDetailsTab?.ESG_SERVICES &&
                            product?.projectTypeTitle}
                        </Tag>
                        <Tag color="#EFEFEF" className="custom-tag">
                          {tab === ProjectDetailsTab?.CARBON_CREDIT
                            ? product?.location.city
                            : CapitalizeFirstChar(product?.esgCategory)}
                        </Tag>
                      </Flex>
                    </div>

                    <h4>
                      {tab === ProjectDetailsTab?.CARBON_OFFSET_SOLUTION
                        ? 'About the Solution'
                        : 'About the Service'}
                    </h4>
                    <p className="about-service">
                      {tab === ProjectDetailsTab?.CARBON_OFFSET_SOLUTION
                        ? product?.carbonOffsetAboutService
                        : tab === ProjectDetailsTab?.ESG_SERVICES
                          ? product?.projectAboutService
                          : tab === ProjectDetailsTab?.CARBON_CREDIT &&
                            product?.carbonCreditsAboutService}
                    </p>
                    <Button
                      disabled={product?.plans?.length > 0}
                      className="btn-primary detail-btn"
                      style={{maxWidth: '200px', marginBottom: '25px'}}
                      onClick={() => {
                        setOpen(true);
                      }}
                      icon={
                        product?.plans?.length > 0 ? (
                          <CheckOutlined />
                        ) : (
                          <PlusOutlined />
                        )
                      }
                    >
                      {product?.plans?.length > 0 ? 'Added' : 'Add To Plan'}
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card>
            <h2 className="mt-3">Projects Aligned SDGs:</h2>

            <Row>
              {product?.sustainableDevelopmentGoals.map(
                (item: any, index: React.Key | null | undefined) => (
                  <Col key={index}>
                    <div className="thumblogos">
                      <img src={item?.imageUrl} />
                    </div>
                  </Col>
                )
              )}
            </Row>

            <div style={{display: 'none'}} className="custom-slider-container">
              <div className="slider-header">
                <h2>Estimated Emission Offset for Selected Sq ft</h2>

                <Tooltip title="This shows the estimated offset based on the selected square footage.">
                  <InfoCircleOutlined />
                </Tooltip>
              </div>
              <Row align="middle">
                <Col span={18}>
                  <Slider
                    // min={product?.maximumApproximateSpace}
                    min={1000}
                    // max={product?.minimumApproximateSpace}
                    max={10000}
                    step={10}
                    value={sliderValue}
                    onChange={handleSliderChange}
                    marks={EstimatedEmissionMarks}
                    tooltip={{formatter: (value) => `${value} Sq ft`}}
                    included
                  />
                </Col>
                <Col span={6}>
                  <InputNumber
                    // min={product?.maximumApproximateSpace}
                    min={1000}
                    // max={product?.minimumApproximateSpace}
                    max={10000}
                    step={10}
                    value={sliderValue * product?.multiplicationFactor}
                    onChange={handleSliderChange}
                    formatter={(value) => `${value} tCo2/Yr`}
                    parser={(value) => {
                      const parsedValue = value?.replace('tCo2/Yr', '');

                      return parsedValue ? parseInt(parsedValue, 10) : 0;
                    }}
                  />
                </Col>
              </Row>
            </div>

            <div className="listDetails">
              <h2>
                {tab === ProjectDetailsTab?.CARBON_OFFSET_SOLUTION
                  ? 'Breakdown of Solution :'
                  : tab === ProjectDetailsTab?.ESG_SERVICES
                    ? 'Breakdown of Service :'
                    : tab === ProjectDetailsTab?.CARBON_CREDIT &&
                      'Project Impacts and Benefits :'}
              </h2>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    tab === ProjectDetailsTab?.CARBON_OFFSET_SOLUTION
                      ? product?.carbonOffsetDetailDescription || ''
                      : tab === ProjectDetailsTab?.ESG_SERVICES
                        ? product?.projectDetailDescription || ''
                        : (tab === ProjectDetailsTab?.CARBON_CREDIT &&
                            product?.carbonCreditsDetailDescription) ||
                          ''
                }}
              />
            </div>

            <div
              style={
                tab === ProjectDetailsTab?.CARBON_CREDIT
                  ? {display: 'block'}
                  : {display: 'block'}
              }
            >
              <div className="disclaimer-card">
                <div className="disclaimer-head">
                  <ExclamationCircleOutlined className="icon" />
                  <h3 className="title">Disclaimer</h3>
                </div>
                <div
                  className="description"
                  dangerouslySetInnerHTML={{
                    __html: product?.disclaimer || ''
                  }}
                />
              </div>
            </div>
          </Card>
        </div>
      )}
      <Form
        form={form}
        onFinish={() => {
          void handleFormSubmit();
        }}
      >
        <ProjectDetailsDrawer
          onClose={onClose}
          open={open}
          tab={tab}
          form={form}
          onSubmit={() => {
            void handleFormSubmit();
          }}
          loading={addToPlanLoading}
          current={current}
          setCurrent={setCurrent}
        />
      </Form>
    </PageContent>
  );
};

export default ProjectDetails;
