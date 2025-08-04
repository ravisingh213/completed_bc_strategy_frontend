import {Collapse, CollapseProps, Flex, Form} from 'antd';
import Checkbox from 'antd/es/checkbox';
import React, {FC, useCallback, useEffect, useState} from 'react';

import Add from '../../../assets/icons/Add-Circle.svg';
import QL from '../../../assets/icons/QL.svg';
import QN from '../../../assets/icons/QN.svg';
import Remove from '../../../assets/icons/Remove-Circle.svg';
import {ValidationRules} from '../../../constants/Constant';
import useQuestionStore from '../../../store/masterStore/questionStore/questionStore';

import {SelectQuestionnaireProps} from './Interfaces/interfaces';

const SelectQuestionnaire: FC<SelectQuestionnaireProps> = ({
  pillarsQuestion,
  questionId,
  templateForm,
  selectedStakeholderName
}) => {
  const [activePanels, setActivePanels] = useState<string[]>([]);
  const {questionsType} = useQuestionStore();

  useEffect(() => {
    const allPillarIds = pillarsQuestion.map((pillar) => pillar._id);
    setActivePanels(allPillarIds);

    templateForm.setFieldsValue({
      questionId
    });
  }, [questionId, templateForm, pillarsQuestion]);

  const [checkedList, setCheckedList] = useState(
    templateForm.getFieldValue('questionId') || []
  );

  const handleCheckboxChange = (checked: boolean, questionId: string) => {
    let currentSelected: string[] =
      templateForm.getFieldValue('questionId') || [];
    if (!Array.isArray(currentSelected)) {
      currentSelected = [];
    }

    let updatedSelected = checked
      ? [...currentSelected, questionId]
      : currentSelected.filter((id) => id !== questionId);

    updatedSelected = updatedSelected.filter((id) => id);
    setCheckedList(updatedSelected);
    templateForm.setFieldsValue({
      questionId: updatedSelected
    });
  };

  const handleSelectAll = (checked: boolean) => {
    const allQuestionIds = pillarsQuestion
      .flatMap((pillar) =>
        pillar.kpi.flatMap((kpi) =>
          kpi.questions.map((question) => question._id)
        )
      )
      .filter((id) => id);

    let updatedSelected: string[] = [];

    if (checked) {
      updatedSelected = [...new Set([...checkedList, ...allQuestionIds])];
    } else {
      updatedSelected = checkedList.filter(
        (id: string) => !allQuestionIds.includes(id)
      );
    }

    setCheckedList(updatedSelected);
    templateForm.setFieldsValue({
      questionId: updatedSelected
    });
  };

  const handleCollapseChange = useCallback((keys: string | string[]) => {
    setActivePanels(Array.isArray(keys) ? keys : [keys]);
  }, []);

  const getItems = (): CollapseProps['items'] => {
    const filteredPillars = pillarsQuestion.filter((pillar) =>
      pillar.kpi.some((kpi) => kpi.questions.length > 0)
    );

    return filteredPillars
      .map((pillar) => {
        if (filteredPillars?.length > 0) {
          const isOpen = activePanels.includes(pillar._id);

          return {
            key: pillar._id,
            label: (
              <div
                key={pillar._id}
                className="collapse-label"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <p>{pillar.pillarTitle}</p>

                <img
                  src={isOpen ? Remove : Add}
                  className="action-icons"
                  alt={isOpen ? 'remove' : 'add'}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePanels((prevKeys) =>
                      prevKeys.includes(pillar._id)
                        ? prevKeys.filter((key) => key !== pillar._id)
                        : [...prevKeys, pillar._id]
                    );
                  }}
                />
              </div>
            ),
            children: pillar?.kpi
              ?.filter((kpi) => kpi.questions.length > 0)
              .map((kpi) => {
                return (
                  <>
                    <div className="qa-member" key={kpi._id}>
                      <div className="qa__type">
                        <h3>{kpi.kpiTitle}</h3>
                        <div className="qa__question">
                          <p>
                            {kpi.questions[0]?.question ||
                              'No question available!'}{' '}
                            {questionsType
                              .filter(
                                (category) =>
                                  category._id === kpi.questions[0]?.type
                              )
                              .map(
                                (matchedCategory) =>
                                  `(${matchedCategory?.questionSortName})`
                              )
                              .join('') || null}
                          </p>
                        </div>
                      </div>
                      <div
                        className="qa__check"
                        style={{
                          display: kpi.questions.length > 0 ? 'block' : 'none'
                        }}
                      >
                        {kpi.questions.map((question) => (
                          <Form.Item
                            key={question._id}
                            name={['questionId', question._id]}
                            noStyle
                            rules={[
                              ValidationRules?.requiredSelect('question')
                            ]}
                          >
                            <Checkbox
                              checked={checkedList?.includes(question._id)}
                              onChange={(e) => {
                                handleCheckboxChange(
                                  e.target.checked,
                                  question._id
                                );
                              }}
                            />
                          </Form.Item>
                        ))}
                      </div>
                    </div>
                  </>
                );
              }),
            forceRender: true
          };
        } else {
          return {};
        }
      })
      .filter((pillar) => Object.keys(pillar).length > 0);
  };

  const isAllChecked = pillarsQuestion
    .flatMap((pillar) =>
      pillar.kpi.flatMap((kpi) => kpi.questions.map((question) => question._id))
    )
    .every((id) => checkedList.includes(id));

  return (
    <div>
      <div className="steps__head">
        <h3>{selectedStakeholderName}</h3>
        <h2>Select / deselect the questions</h2>
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between'
          }}
        >
          <Flex>
            <span className="board-des">
              <img
                src={QN}
                style={{height: '10px', width: '16px'}}
                className="action-icons"
                alt="users"
              />{' '}
              Quantitative (QN)
            </span>
            <span className="board-des">
              <img
                src={QL}
                style={{height: '16px', width: '12px'}}
                className="action-icons"
                alt="template"
              />{' '}
              Qualitative (QL)
            </span>
          </Flex>
          <Checkbox
            checked={isAllChecked}
            onChange={(e) => {
              handleSelectAll(e.target.checked);
            }}
          >
            Select All
          </Checkbox>
        </div>
      </div>
      <Form.Item
        name="question"
        rules={[ValidationRules?.required('Question selection')]}
      >
        <input type="hidden" />
      </Form.Item>
      <div>
        <Collapse
          items={getItems()}
          bordered={false}
          onChange={handleCollapseChange}
          activeKey={activePanels}
        />
      </div>
    </div>
  );
};
export default SelectQuestionnaire;
