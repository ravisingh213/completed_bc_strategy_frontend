/* eslint-disable n/no-callback-literal */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {UploadOutlined} from '@ant-design/icons';
import {Autocomplete} from '@react-google-maps/api';
import {
  Form,
  Input,
  Button,
  Select,
  Upload,
  message,
  Row,
  Col,
  Card,
  InputNumber
} from 'antd';
import React, {useEffect, useState} from 'react';
import ReactQuill from 'react-quill';
import {useNavigate, useSearchParams} from 'react-router-dom';

import Loader from '../../../../components/Loader/Loader';
import PageContent from '../../../../components/PageContent/PageContent';
import {ValidationRules} from '../../../../constants/Constant';
import {
  CategoryLabels,
  CategoryOptions,
  ServiceOptions
} from '../../../../enums/Enums';
import {axiosInstance} from '../../../../helper/api/axiosInstance';
import useESGActionMasterStore from '../../../../store/masterStore/exploreSolutionMasterStore/actionItemStore/actionItemStore';
import useProjectMasterStore from '../../../../store/masterStore/exploreSolutionMasterStore/projectMasterStore/projectMasterStore';
import useESGProjectTypeStore from '../../../../store/masterStore/exploreSolutionMasterStore/projectTypeStore/projectTypeStore';
import 'react-quill/dist/quill.snow.css';
import {
  CarbonCreditProjectMasterTypePayload,
  CarbonOffsetProjectMasterTypePayload,
  ESGProjectMasterTypePayload,
  UpdateCarbonCreditProjectMasterTypePayload,
  UpdateCarbonOffsetProjectMasterTypePayload,
  UpdateESGProjectMasterTypePayload
} from '../../../../types/interfaces';

import {FormData, UploadFile} from './interfaces/Interfaces';

const {Option} = Select;

const ProjectMasterForm: React.FC = () => {
  const [form] = Form.useForm();
  const [solutionType, setSolutionType] = useState<string>('');
  const [autocomplete, setAutocomplete] =
    useState<google.maps.places.Autocomplete | null>(null);
  const [location, setLocation] = useState<string>('');
  const [actionItemLoader, setActionItemLoader] = useState<boolean>(false);
  const [selectedPillar, setSelectedPillar] = useState<string>('');
  const [confirmLoading, setConfirmLoading] = useState<boolean>(false);
  const [confirmLoadingPage, setConfirmLoadingPage] = useState<boolean>(true);
  const [projectDetails, setProjectDetails] = useState<any>({});
  const [sustainableDevelopmentGoals, setSustainableDevelopmentGoals] =
    useState<any>([]);
  const [isFormChanged, setIsFormChanged] = useState(false);
  const {esgProjectTypeDropdown, fetchEsgProjectTypeDropdown} =
    useESGProjectTypeStore();

  const {
    esgActionItemsByPillar,
    fetchEsgActionItemsByPillar,
    fetchEsgPillarDropDown,
    esgPillarDropDown
  } = useESGActionMasterStore();

  const {
    addExploreSolutionProjectMaster,
    addCarbonOffsetProjectMaster,
    addCarbonCreditProjectMaster,
    updateExploreSolutionProjectMaster,
    updateCarbonOffsetProjectMaster,
    updateCarbonCreditProjectMaster
  } = useProjectMasterStore();

  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('id');
  const solutionName = searchParams.get('type');
  const navigate = useNavigate();

  const onPlaceSelected = () => {
    if (autocomplete) {
      const place = autocomplete.getPlace();
      const locationObject = {
        city: place.formatted_address ?? '',
        latitude: String(place.geometry?.location?.lat()) ?? 0,
        longitude: String(place.geometry?.location?.lng()) ?? 0
      };

      setLocation(locationObject?.city);
      form.setFieldsValue({location: locationObject});
    }
  };

  const toBase64 = async (file: File): Promise<string> =>
    await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = (error) => {
        reject(error);
      };
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (values: FormData) => {
    setConfirmLoading(true);

    let formData = {};

    const galleryImages = await Promise.all(
      values?.galleryImages?.map(async (file: any) => {
        if (file?.url) {
          return file?.url;
        } else {
          const base64Image = await toBase64(file?.originFileObj);

          return base64Image;
        }
      })
    );

    const {...rest} = values;

    formData = {
      ...rest,
      galleryImages
    };

    let response = null;

    if (values?.solutionName === ServiceOptions?.ESG_SERVICES?.value) {
      if (projectId) {
        const {
          solutionName,
          esgItemActionId,
          esgPillarId,
          esgProjectTypeId,
          ...rest
        } = values;

        formData = {
          ...rest,
          galleryImages
        };
      }
      try {
        if (projectId) {
          response = await updateExploreSolutionProjectMaster(
            projectId,
            formData as unknown as UpdateESGProjectMasterTypePayload
          );
        } else {
          response = await addExploreSolutionProjectMaster(
            formData as unknown as ESGProjectMasterTypePayload
          );
        }
        await message.success(response?.message);
        navigate('/ExploreSolutionMaster/ProjectMaster');
      } catch (error: any) {
        await message.error(error?.message);
      } finally {
        setConfirmLoading(false);
      }
    } else if (values?.solutionName === ServiceOptions?.CARBON_OFFSET?.value) {
      try {
        if (projectId) {
          response = await updateCarbonOffsetProjectMaster(
            projectId,
            formData as unknown as UpdateCarbonOffsetProjectMasterTypePayload
          );
        } else {
          response = await addCarbonOffsetProjectMaster(
            formData as unknown as CarbonOffsetProjectMasterTypePayload
          );
        }
        await message.success(response?.message);
        navigate('/ExploreSolutionMaster/ProjectMaster');
      } catch (error: any) {
        await message.error(error?.message);
      } finally {
        setConfirmLoading(false);
      }
    } else {
      try {
        if (projectId) {
          response = await updateCarbonCreditProjectMaster(
            projectId,
            formData as unknown as UpdateCarbonCreditProjectMasterTypePayload
          );
        } else {
          response = await addCarbonCreditProjectMaster(
            formData as unknown as CarbonCreditProjectMasterTypePayload
          );
        }
        await message.success(response?.message);
        navigate('/ExploreSolutionMaster/ProjectMaster');
      } catch (error: any) {
        await message.error(error?.message);
      } finally {
        setConfirmLoading(false);
      }
    }
  };

  const findActionItemByPillar = async (id: string) => {
    setActionItemLoader(true);
    form?.setFieldsValue({
      esgItemActionId: ''
    });
    try {
      await fetchEsgActionItemsByPillar(id);
      setSelectedPillar(id);
    } catch (error: any) {
      console.error('Error fetching ESG Action Items:', error);
      await message.error(error?.message);
    } finally {
      setActionItemLoader(false);
    }
  };

  const fetchProjectDetailsById = async () => {
    try {
      if (solutionName === ServiceOptions?.ESG_SERVICES?.value) {
        const res = await axiosInstance.get(`/esgprojectmaster/${projectId}`);
        setProjectDetails(res?.data?.data);
      } else if (solutionName === ServiceOptions?.CARBON_OFFSET?.value) {
        const res = await axiosInstance.get(
          `/carbonoffsetsolution/solution/${projectId}`
        );
        setProjectDetails(res?.data?.data);
      } else {
        const res = await axiosInstance.get(`/carboncredits/${projectId}`);
        setProjectDetails(res?.data?.data);
      }
    } catch (error: any) {
      console.error('Error fetching project details:', error);
      await message.error(error?.message);
      navigate('/ExploreSolutionMaster/ProjectMaster');
    }
  };

  const fetchESGPillar = async () => {
    try {
      await fetchEsgPillarDropDown();
      await fetchEsgProjectTypeDropdown();

      const res = await axiosInstance.get('/esgprojectmaster/sdg/list');
      setSustainableDevelopmentGoals(res?.data?.data);
      if (projectId) {
        await fetchProjectDetailsById();
      } else {
        setConfirmLoadingPage(false);
      }
    } catch (error: any) {
      console.error('Error fetching ESG Pillars:', error);
      await message.error(error?.message);
    }
  };

  useEffect(() => {
    void fetchESGPillar();
  }, [fetchEsgPillarDropDown]);

  const validateMaximumApproximateSpace = (
    rule: any,
    value: number | undefined,
    callback: (error?: string | undefined) => void
  ): void => {
    if (!value || !form.getFieldValue('minimumApproximateSpace')) {
      callback();

      return;
    }

    const minimumValue = Number(form.getFieldValue('minimumApproximateSpace'));
    if (value < minimumValue) {
      callback(
        'Maximum approximate space must be greater than minimum approximate space'
      );
    } else {
      callback();
    }
  };

  const setFieldData = async () => {
    try {
      if (projectDetails?.esgPillarId) {
        await findActionItemByPillar(projectDetails?.esgPillarId);
      }

      const transformedImages = projectDetails?.galleryImages?.map(
        (image: string, index: number) => ({
          uid: `-${index}`,
          name: `image-${index}`,
          status: 'done',
          url: image
        })
      );

      if (solutionName) {
        setSolutionType(solutionName);
      }

      form.setFieldsValue({
        solutionName,
        ...projectDetails,
        galleryImages: transformedImages
      });

      if (projectDetails.location) {
        const address = projectDetails?.location;
        setLocation(address?.city);
      }
      if (projectDetails?._id) {
        setConfirmLoadingPage(false);
      }
    } catch (error) {
      console.error('error', error);
    }
  };

  useEffect(() => {
    if (projectDetails) {
      void setFieldData();
    }
  }, [projectDetails, form]);

  const handleCancel = () => {
    form.resetFields();
    setIsFormChanged(false);
    navigate('/ExploreSolutionMaster/ProjectMaster');
  };

  return (
    <PageContent>
      {confirmLoadingPage ? (
        <div>
          <Loader isHome={true} />
        </div>
      ) : (
        <Card title="Project Master Form">
          <Form
            form={form}
            onValuesChange={() => {
              setIsFormChanged(true);
            }}
            onFinish={(e) => {
              void handleSubmit(e);
            }}
            layout="vertical"
            className="project-master-form"
            scrollToFirstError
          >
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="solutionName"
                  label="Solution Name"
                  rules={[ValidationRules?.requiredSelect('Solution Type')]}
                >
                  <Select
                    placeholder="Select a solution type"
                    onChange={(value: string) => {
                      setSolutionType(value);
                      form.resetFields();
                      form.setFieldValue('solutionName', value);
                    }}
                    disabled={!!solutionName}
                  >
                    {Object.values(ServiceOptions).map(({value, label}) => (
                      <Option key={value} value={value}>
                        {label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            {solutionType === ServiceOptions?.ESG_SERVICES?.value && (
              <div>
                <Row gutter={16}>
                  <Col span={8}>
                    <Form.Item
                      name="esgPillarId"
                      label="Pillar"
                      rules={[ValidationRules?.requiredSelect('Pillar')]}
                    >
                      <Select
                        placeholder="Select a pillar"
                        onChange={(e) => {
                          void findActionItemByPillar(e);
                        }}
                        disabled={!!projectId}
                      >
                        {esgPillarDropDown?.map((pillar) => (
                          <Option key={pillar?._id} value={pillar?._id}>
                            {pillar?.esgPillarTitle}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      name="esgItemActionId"
                      label="Action Item"
                      rules={[ValidationRules?.requiredSelect('Action Item')]}
                    >
                      <Select
                        placeholder="Select a action item"
                        loading={actionItemLoader}
                        disabled={!selectedPillar || !!projectId}
                      >
                        {esgActionItemsByPillar?.map((actionItem) => (
                          <Option key={actionItem?._id} value={actionItem?._id}>
                            {actionItem?.itemActionTitle}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      name="esgProjectTypeId"
                      label="Project type"
                      rules={[ValidationRules?.requiredSelect('Project Type')]}
                    >
                      <Select
                        placeholder="Select a project type"
                        disabled={!!projectId}
                      >
                        {esgProjectTypeDropdown?.map((projectType) => (
                          <Option
                            key={projectType?._id}
                            value={projectType?._id}
                          >
                            {projectType?.projectTypeTitle}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>
              </div>
            )}
            {/* this section is currently removed  */}
            {solutionType === 'none' && (
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    name="projectType"
                    label="Select Project Type"
                    rules={[
                      {
                        required: true,
                        message: 'Please select a select Project Type!'
                      }
                    ]}
                  >
                    <Select placeholder="Select a select Project Type">
                      <Option value="wasteManagement">Waste Management</Option>
                      <Option value="agriculture">Agriculture</Option>
                      <Option value="solarPower">Solar Power</Option>
                      <Option value="forestry">Forestry</Option>
                      <Option value="water">Water</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            )}
            {/* // this section is on hold */}
            {/* // this section is on hold */}
            {solutionType === 'none' && (
              <Row gutter={16}>
                <Col span={8}>
                  <div className="ApproximateSpace">
                    <Form.Item
                      name="minimumApproximateSpace"
                      label="Minimum Approximate Space"
                      rules={[
                        ValidationRules?.required('Minimum Approximate Space'),
                        ValidationRules?.nonDecimalNonNegative(
                          'Minimum Approximate Space'
                        )
                      ]}
                    >
                      <InputNumber
                        addonAfter="sq.ft"
                        min={0}
                        style={{
                          width: '100%',
                          height: '42px',
                          lineHeight: '42px'
                        }}
                        placeholder="Enter minimum approximate space"
                      />
                    </Form.Item>
                  </div>
                </Col>
                <Col span={8}>
                  <div className="ApproximateSpace">
                    <Form.Item
                      name="maximumApproximateSpace"
                      label="Maximum Approximate Space"
                      rules={[
                        ValidationRules?.required('Maximum Approximate Space'),
                        ValidationRules?.nonDecimalNonNegative(
                          'Maximum Approximate Space'
                        ),
                        {validator: validateMaximumApproximateSpace}
                      ]}
                    >
                      <InputNumber
                        addonAfter="sq.ft"
                        min={0}
                        style={{
                          width: '100%',
                          height: '42px',
                          lineHeight: '42px'
                        }}
                        placeholder="Enter maximum approximate space"
                      />
                    </Form.Item>
                  </div>
                </Col>
                <Col span={8}>
                  <Form.Item
                    name="multiplicationFactor"
                    label="Multiplication Factor"
                    rules={[
                      ValidationRules?.required('Multiplication Factor'),
                      ValidationRules?.positiveDecimal('Multiplication Factor')
                    ]}
                  >
                    <InputNumber
                      min={0}
                      step={0.01}
                      precision={2}
                      style={{
                        width: '100%',
                        height: '42px',
                        lineHeight: '42px'
                      }}
                      placeholder="Enter multiplication factor"
                    />
                  </Form.Item>
                </Col>
              </Row>
            )}
            {/* this section is on hold */}

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="esgCategory"
                  label="Select ESG Category"
                  rules={[ValidationRules?.requiredSelect('ESG Category')]}
                >
                  <Select placeholder="Select a Category">
                    {Object.values(CategoryOptions).map(({value, label}) => (
                      <Option key={value} value={value}>
                        {label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              {solutionType === 'carbonCredit' && (
                <Col span={12}>
                  <Form.Item
                    name="location"
                    label="Location"
                    rules={[ValidationRules?.required('Location')]}
                  >
                    <div className="autoCompleteStyles ">
                      <Autocomplete
                        onLoad={(autocomplete) => {
                          setAutocomplete(autocomplete);
                        }}
                        onPlaceChanged={onPlaceSelected}
                      >
                        <Input
                          placeholder="Search location"
                          value={location}
                          onChange={(e) => {
                            setLocation(e.target.value);
                          }}
                        />
                      </Autocomplete>
                    </div>
                  </Form.Item>
                </Col>
              )}
            </Row>

            <Row gutter={16}>
              <Col span={16}>
                <Form.Item
                  name={
                    solutionType === ServiceOptions?.ESG_SERVICES?.value
                      ? 'projectMasterTitle'
                      : solutionType === ServiceOptions?.CARBON_OFFSET?.value
                        ? 'carbonOffsetTitle'
                        : 'carbonCreditsTitle'
                  }
                  label="Project Name"
                  rules={[ValidationRules?.required('Project Title')]}
                >
                  <Input placeholder="Enter Project Name" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name={'sustainableDevelopmentGoals'}
                  label="SDG"
                  rules={[ValidationRules?.requiredSelect('SDG')]}
                >
                  <Select placeholder="Select a SDG" mode="multiple">
                    {sustainableDevelopmentGoals?.map((sdg: any) => {
                      return (
                        <Option key={sdg?._id} value={sdg?._id}>
                          {sdg?.name}
                        </Option>
                      );
                    })}
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name={
                solutionType === ServiceOptions?.ESG_SERVICES?.value
                  ? 'projectAboutService'
                  : solutionType === ServiceOptions?.CARBON_OFFSET?.value
                    ? 'carbonOffsetAboutService'
                    : 'carbonCreditsAboutService'
              }
              label={
                solutionType === 'esgServices'
                  ? 'About This Service'
                  : 'About This Solution'
              }
              rules={[ValidationRules?.required('Description')]}
            >
              <Input.TextArea placeholder="Enter About This Project" rows={2} />
            </Form.Item>

            <Form.Item
              name="galleryImages"
              label="Upload Images"
              valuePropName="fileList"
              getValueFromEvent={(e) => {
                if (Array.isArray(e)) {
                  return e;
                }

                return e?.fileList;
              }}
              rules={[
                ValidationRules?.requiredImage(),
                {
                  validator: async (_, fileList: UploadFile[]) => {
                    if (!fileList?.length) {
                      await Promise.resolve();

                      return;
                    }

                    if (fileList.length > 3) {
                      throw new Error('You can only upload up to 3 images.');
                    }

                    await Promise.all(
                      fileList.map(async (file: UploadFile) => {
                        if (file?.url) {
                          await Promise.resolve();

                          return;
                        }

                        const isLessThan450KB = file.size / 1024 < 450;
                        if (!isLessThan450KB) {
                          throw new Error('Image must be smaller than 450 Kb');
                        }

                        const isValidType = [
                          'image/jpeg',
                          'image/png',
                          'image/jpg'
                        ].includes(file.type);
                        if (!isValidType) {
                          throw new Error(
                            'Only JPG, JPEG and PNG files allowed'
                          );
                        }

                        await Promise.resolve();
                      })
                    );
                  }
                }
              ]}
            >
              <Upload
                listType="picture-card"
                maxCount={3}
                multiple
                showUploadList={{showRemoveIcon: true, showPreviewIcon: false}}
                beforeUpload={() => false}
              >
                <UploadOutlined />
              </Upload>
            </Form.Item>
            <Row>
              <Col span={24}>
                <Form.Item
                  name={
                    solutionType === ServiceOptions?.ESG_SERVICES?.value
                      ? 'projectDetailDescription'
                      : solutionType === ServiceOptions?.CARBON_OFFSET?.value
                        ? 'carbonOffsetDetailDescription'
                        : 'carbonCreditsDetailDescription'
                  }
                  label={
                    solutionType === ServiceOptions?.ESG_SERVICES?.value
                      ? 'Breakdown of Service'
                      : 'Breakdown of Solution'
                  }
                  rules={[ValidationRules?.required('Content')]}
                >
                  <ReactQuill
                    placeholder="Enter Project Impact & Benefits"
                    style={{width: '100%', marginBottom: '40px'}}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="disclaimer"
              label="Disclaimer"
              rules={[ValidationRules?.required('Disclaimer')]}
            >
              <ReactQuill
                placeholder="Enter  disclaimer"
                style={{width: '100%', marginBottom: '40px'}}
              />
            </Form.Item>
            {/* <Form.Item
              name="disclaimer"
              label="Disclaimer"
              rules={[ValidationRules?.required('Disclaimer')]}
            >
              <Input.TextArea placeholder="Enter  disclaimer" rows={2} />
            </Form.Item> */}
            <Row justify="end" style={{marginTop: '20px'}}>
              <Form.Item>
                <Button
                  htmlType="submit"
                  loading={confirmLoading}
                  disabled={confirmLoading || !isFormChanged}
                >
                  Submit
                </Button>
                <div className="cancel_btn">
                  <Button
                    className="Add-btn"
                    onClick={handleCancel}
                    style={{marginLeft: 8}}
                  >
                    Cancel
                  </Button>
                </div>
              </Form.Item>
            </Row>
          </Form>
        </Card>
      )}
    </PageContent>
  );
};

export default ProjectMasterForm;
