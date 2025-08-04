import {Card, Checkbox, Form, Select} from 'antd';
import React from 'react';

import {SelectActionItemsProps} from './interfaces/Interfaces';

const SelectActionItems: React.FC<SelectActionItemsProps> = ({
  actionItems,
  setSelectedItems,
  selectedItems,
  errors,
  priorityForm
}) => {
  const handleCheckboxChange = (
    id: string,
    checked: boolean,
    index: number
  ) => {
    if (checked) {
      setSelectedItems((prev) => ({...prev, [id]: true}));
    } else {
      setSelectedItems((prev) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const {[id]: _, ...rest} = prev;

        return rest;
      });
      const actionItemField = priorityForm.getFieldValue('actionItem') || [];
      actionItemField[index] = {...actionItemField[index], priority: undefined};
      priorityForm.setFieldsValue({
        actionItem: actionItemField
      });
    }
  };

  return (
    <div>
      <div className="steps__head">
        <h2>Select Action Items</h2>

        <Form.List name="actionItem">
          {() => (
            <>
              {actionItems.map((actionItem, index) => {
                const selectedKeys = Object.keys(selectedItems);
                const isSelected = selectedKeys.find(
                  (key) => key === actionItem._id
                );

                return (
                  <Card className="items_action" key={actionItem._id}>
                    <div className="ac-itemschecks">
                      <Form.Item
                        name={[index, 'actionItemId']}
                        initialValue={actionItem._id}
                        rules={[
                          {
                            required: true,
                            message: 'Please Select The Sction Item!'
                          }
                        ]}
                      >
                        <Checkbox
                          onChange={(e) => {
                            handleCheckboxChange(
                              actionItem._id,
                              e.target.checked,
                              index
                            );
                          }}
                          checked={selectedItems[actionItem._id] || false}
                        >
                          {actionItem.itemActionTitle}
                        </Checkbox>
                      </Form.Item>
                    </div>
                    <div className="ac-itemsselect">
                      <Form.Item
                        name={[index, 'priority']}
                        label="Select Priority"
                        rules={[
                          {
                            required: !!isSelected,
                            message: 'Please Select The Priority!'
                          }
                        ]}
                      >
                        <Select placeholder="Select Priority">
                          <Select.Option value="1">Low</Select.Option>
                          <Select.Option value="2">Medium</Select.Option>
                          <Select.Option value="3">High</Select.Option>
                        </Select>
                      </Form.Item>
                    </div>
                  </Card>
                );
              })}

              <div style={{color: 'red', marginTop: '16px'}}>
                <Form.ErrorList
                  errors={errors ? ['No Action Items Selected'] : []}
                />
              </div>
            </>
          )}
        </Form.List>
      </div>
    </div>
  );
};

export default SelectActionItems;
