import {CheckOutlined} from '@ant-design/icons';
import {Drawer, Steps, Button, Form, message, Spin} from 'antd';
import React, {useEffect, useMemo, useState} from 'react';

import ArrowLeft from '../../../assets/icons/ArrowLeft.svg';
import ArrowRight from '../../../assets/icons/ArrowRight.svg';
import Close from '../../../assets/icons/Close.svg';
import usePriorityStore from '../../../store/prioritiesStore/PrioritiesStore';
import useUserStore from '../../../store/userStore/userStore';

import {PriorityDrawerProps} from './interfaces/Interfaces';
import PreDetails from './PreDetails';
import SelectActionItems from './SelectActionItems';
import SelectPillar from './SelectPillar';

const PriorityDrawer: React.FC<PriorityDrawerProps> = ({
  open,
  selectedFinancialYear,
  setOpen
}) => {
  const [priorityForm] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const [current, setCurrent] = useState<number>(0);
  const [steps, setSteps] = useState<any[]>([]);
  const [selectedPillar, setSelectedPillar] = useState<string>('');
  const [isFormChanged, setIsFormChanged] = useState(false);
  const [pillarLoading, setPillarLoading] = useState<boolean>(false);
  const [values, setValues] = useState<any>({});
  const {pillars, fetchActivePillars, addPriority} = usePriorityStore();
  const [errors, setErrors] = useState<any>();
  const [selectedItems, setSelectedItems] = useState<Record<string, boolean>>(
    {}
  );
  const [actionItemInPillar, setActionItemInPillar] = useState<boolean>(false);
  const {esgActionItemsByPillar, fetchEsgActionItemsByPillar} =
    usePriorityStore();
  const {user} = useUserStore();

  useEffect(() => {
    if (selectedItems) {
      setErrors(null);
    }
  }, [selectedItems]);

  const pillarOptions = useMemo(
    () =>
      pillars?.map((pillar) => ({
        label: pillar?.esgPillarTitle,
        value: pillar?._id
      })) ?? [],
    [pillars]
  );

  const handlePillarChange = async (value: string) => {
    setPillarLoading(true);
    setSelectedPillar(value);
    priorityForm.setFieldsValue({
      actionItem: []
    });
    try {
      const response = await fetchEsgActionItemsByPillar(value);
      setActionItemInPillar((response?.length ?? 0) > 0);
    } catch (error: any) {
      console.error('Error fetching data:', error);
    } finally {
      setPillarLoading(false);
    }
  };

  useEffect(() => {
    if (esgActionItemsByPillar && pillarOptions) {
      setSteps([
        {
          title: 'Select Pillar',
          content: (
            <SelectPillar
              pillarLoading={pillarLoading}
              pillarOptions={pillarOptions}
              selectedFinancialYear={selectedFinancialYear}
              handlePillarChange={(value) => {
                void handlePillarChange(value);
              }}
              priorityForm={priorityForm}
              actionItemInPillar={actionItemInPillar}
              selectedPillar={selectedPillar}
            />
          )
        },
        {
          title: 'Select Action Items',
          content: (
            <SelectActionItems
              actionItems={esgActionItemsByPillar}
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
              errors={errors}
              priorityForm={priorityForm}
            />
          )
        },
        {
          title: 'Details',
          content: (
            <PreDetails
              pillars={pillars}
              actionItems={esgActionItemsByPillar}
              values={values}
              selectedItems={selectedItems}
            />
          )
        }
      ]);
    }
  }, [
    priorityForm,
    pillars,
    values,
    esgActionItemsByPillar,
    pillarOptions,
    pillarLoading,
    selectedFinancialYear,
    selectedPillar,
    selectedItems,
    setSelectedItems
  ]);

  const items = steps.map((item) => ({key: item.title, title: item.title}));

  const next = async () => {
    const formData = priorityForm.getFieldsValue(true);
    try {
      if (current === 0) {
        await priorityForm.validateFields();
      } else if (current === 1) {
        if (Object.keys(selectedItems).length === 0) {
          throw new Error('No action items selected');
        }

        await priorityForm.validateFields();
      }
      priorityForm.setFields([
        {
          name: 'actionItem',
          errors: []
        }
      ]);
      setErrors(null);
      setValues(formData);
      setCurrent(current + 1);
    } catch (error: any) {
      setErrors(error.message);
      console.error('Validation error:', error);
      const errorFields = priorityForm
        .getFieldsError()
        .filter(({errors}: {errors: any[]}) => errors.length);

      if (errorFields.length > 0) {
        const fieldName = errorFields[0].name;
        setTimeout(() => {
          priorityForm.scrollToField(fieldName, {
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

  const fetchData = async () => {
    setPillarLoading(true);

    try {
      await fetchActivePillars();
    } catch (error: any) {
      console.error('Error fetching data:', error);
    } finally {
      setPillarLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, [open]);

  const onSubmit = async () => {
    setLoading(true);
    const formData = await priorityForm.getFieldsValue(true);

    const selected = formData?.actionItem?.filter(
      (itemId: any) => selectedItems[itemId.actionItemId]
    );

    const filteredActionItems = formData.actionItem.filter(
      (item: {actionItemId: string}) =>
        selected.some(
          (selectedItem: {actionItemId: string}) =>
            selectedItem.actionItemId === item.actionItemId
        )
    );
    try {
      const formValues = {
        year: selectedFinancialYear,
        companyId: user?.company,
        userId: user?._id,
        esgPillarId: formData?.esgPillarId,
        actionItem: filteredActionItems
      };
      const response = await addPriority(formValues);
      void message.success(response?.message || 'Priority added successfully');
      resetForm();
    } catch (error) {
      void message.error('Failed to add priority');
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setValues({});
    setSelectedPillar('');
    priorityForm.resetFields();
    setSelectedItems({});
    setOpen(false);
    setTimeout(() => {
      setCurrent(0);
    }, 100);
  };

  useEffect(() => {
    resetForm();
  }, []);

  return (
    <Drawer onClose={resetForm} open={open} closable={false}>
      <Form
        form={priorityForm}
        layout="vertical"
        onFinish={() => onSubmit}
        onValuesChange={() => {
          setIsFormChanged(true);
        }}
      >
        <Steps current={current} items={items} />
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
          <Button disabled={loading} onClick={resetForm}>
            Cancel <img src={Close} alt="close" />
          </Button>
          <div className="btn-bottom">
            {current > 0 && (
              <Button
                disabled={loading}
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
                  type="primary"
                  className="ms-auto"
                  disabled={pillarLoading || !actionItemInPillar}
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
                  onClick={() => {
                    void onSubmit();
                  }}
                  loading={loading}
                  disabled={loading || !isFormChanged}
                  type="primary"
                  htmlType="submit"
                >
                  Add Priority <CheckOutlined />
                </Button>
              </Form.Item>
            )}
          </div>
        </div>
      </Form>
    </Drawer>
  );
};

export default PriorityDrawer;
