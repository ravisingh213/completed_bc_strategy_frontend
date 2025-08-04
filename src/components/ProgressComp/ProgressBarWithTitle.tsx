/* eslint-disable no-console */
import {Flex, Form, Slider} from 'antd';
import React, {useState} from 'react';

import {FieldValue} from '../../pages/NetZeroSimulator/NetZeroSimulator';
import {formatIndian} from '../../utils/FormatNumber';

const ProgressBarWithTitle: React.FC<{
  data: any;
  onSliderChange: (name: string, value: number) => void;
  allFieldValues: FieldValue[];
}> = ({data = [], onSliderChange, allFieldValues}) => {
  const [fieldValues, setFieldValues] = useState<
    Array<{name: string; value: number; allocatedValue?: number}>
  >([]);

  // const totalValue = allFieldValues.reduce((sum, item) => sum + item.value, 0);

  const handleSliderChange = (name: string, newValue: number) => {
    // const currentField = allFieldValues.find((f) => f.name === fieldName);
    // const currentValue = currentField ? currentField.value : 0;

    // // const newTotalValue = totalValue - currentValue + newValue;

    // // if (newTotalValue > 100) {
    // //   console.log(
    // //     'Total value cannot exceed 100. Adjust other sliders to increase this value.'
    // //   );

    // //   return;
    // // }

    setFieldValues((prevValues) => {
      const existingFieldIndex = prevValues.findIndex(
        (item) => item?.name === name
      );

      const updatedValues =
        existingFieldIndex !== -1
          ? [
              ...prevValues.slice(0, existingFieldIndex),
              {name, value: newValue},
              ...prevValues.slice(existingFieldIndex + 1)
            ]
          : [...prevValues, {name, value: newValue}];

      onSliderChange(name, newValue);

      return updatedValues;
    });
  };

  return (
    <Flex vertical style={{width: '100%', padding: '20px'}}>
      {data?.map((item: any, index: number) => {
        const fieldValue = allFieldValues.find((f) => f?.name === item?.name);
        const allocatedValue = fieldValue ? fieldValue?.allocatedValue : 0;
        const sliderValue = fieldValue ? fieldValue.value : 0;
        // const fieldValue = allFieldValues.find((f) => f.name === item?.name);
        // const isSelected = fieldValue && fieldValue.value > 0;

        // const isDisabled = totalValue >= 100 && !isSelected;

        return (
          <Form.Item name={item?.name} key={index}>
            <Flex vertical style={{width: '100%'}}>
              <Flex vertical={false} justify="space-between">
                <div
                  style={{font: 'normal 500 14px Montserrat', color: '#282A3A'}}
                >
                  {item?.title}
                </div>
                <div
                  style={{font: 'normal 500 14px Montserrat', color: '#282A3A'}}
                >
                  {`₹ ${formatIndian(Number(allocatedValue))}`}
                </div>
              </Flex>
              <Flex
                vertical={false}
                style={{width: '100%', alignItems: 'center'}}
                gap={20}
              >
                <Slider
                  min={0}
                  max={100}
                  step={5}
                  onChange={(e) => {
                    handleSliderChange(item?.name, e);
                  }}
                  style={{
                    flex: 1
                  }}
                  // disabled={isDisabled}
                  value={
                    fieldValues?.find((f) => f?.name === item?.name)?.value ?? 0
                  }
                  tooltip={{open: false}}
                  className="nzSimulatorSlider"
                />
                <div
                  style={{font: 'normal 500 14px Montserrat', color: '#282A3A'}}
                >
                  {sliderValue}
                </div>
              </Flex>
            </Flex>
          </Form.Item>
        );
      })}
    </Flex>
  );
};

export default ProgressBarWithTitle;
