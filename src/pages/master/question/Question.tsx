import {SearchOutlined} from '@ant-design/icons';
import {
  Flex,
  Input,
  Button,
  Space,
  Table,
  Card,
  Popconfirm,
  Badge,
  message
} from 'antd';
import type {TableColumnsType, InputRef, TableColumnType} from 'antd';
import type {FilterDropdownProps} from 'antd/es/table/interface';
import React, {
  useState,
  useRef,
  useEffect,
  Key,
  useCallback,
  useMemo
} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router-dom';

import Trash from '../../../assets/icons/Delete.svg';
import Edit from '../../../assets/icons/Edit.svg';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants} from '../../../constants/enums';
// import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
// import useKpiStore from '../../../store/masterStore/kpiStore/kpiStore';
import usePillarStore from '../../../store/masterStore/pillarsStore/pillarsStore';
import useQuestionStore from '../../../store/masterStore/questionStore/questionStore';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import {
  QuestionType,
  UpdateQuestionStatusPayload,
  QStakeholder
} from '../../../types/interfaces';

const QuestionManager: React.FC = () => {
  const [searchText, setSearchText] = useState<string>('');
  const [searchedColumn, setSearchedColumn] = useState<string>('');
  const [confirmLoading, setConfirmLoading] = useState<boolean>(false);
  const searchInput = useRef<InputRef>(null);
  const [isDataLoading, setIsDataLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const navigate = useNavigate();

  const {
    questions,
    questionsType,
    isLoading,
    hasFetchedQuestions,
    fetchQuestions,
    deleteQuestion,
    updateQuestionStatus
  } = useQuestionStore();

  const {stakeholders} = useStakeholderStore();

  // const {fetchActiveFrameworks} = useFrameworkStore();

  const {fetchPillarsQuestion} = usePillarStore();

  // const {fetchActiveKpis} = useKpiStore();

  const fetchData = async () => {
    setIsDataLoading(true);
    try {
      const apiCalls = [
        (!hasFetchedQuestions || questions.length === 0) &&
          Promise.allSettled([fetchQuestions()])

        // Promise.allSettled([fetchQuestionsType()]),

        // Promise.allSettled([fetchActiveFrameworks()]),

        // Promise.allSettled([fetchActivePillars()]),

        // Promise.allSettled([fetchActiveKpis()]),

        // Promise.allSettled([fetchStakeholders()])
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

  // Search handlers
  type DataIndex = keyof QuestionType;

  const handleSearch = useCallback(
    (
      selectedKeys: string[],
      confirm: FilterDropdownProps['confirm'],
      dataIndex: DataIndex
    ) => {
      confirm();
      setSearchText(selectedKeys[0]);
      setSearchedColumn(dataIndex);
    },
    []
  );

  const handleReset = useCallback((clearFilters: () => void) => {
    clearFilters();
    setSearchText('');
  }, []);

  const getColumnSearchProps = useCallback(
    (dataIndex: DataIndex): TableColumnType<QuestionType> => ({
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters,
        close
      }) => (
        <div
          style={{padding: 8}}
          onKeyDown={(e) => {
            e.stopPropagation();
          }}
        >
          <Input
            ref={searchInput}
            placeholder={`Search ${dataIndex}`}
            value={selectedKeys[0]}
            onChange={(e) => {
              setSelectedKeys(e.target.value ? [e.target.value] : []);
            }}
            onPressEnter={() => {
              handleSearch(selectedKeys as string[], confirm, dataIndex);
            }}
            style={{marginBottom: 8, display: 'block'}}
          />
          <Space>
            <Button
              type="primary"
              onClick={() => {
                handleSearch(selectedKeys as string[], confirm, dataIndex);
              }}
              icon={<SearchOutlined />}
              size="small"
              style={{width: 90}}
            >
              {t(LabelConstants.SEARCH)}
            </Button>
            <Button
              onClick={() => {
                clearFilters && handleReset(clearFilters);
              }}
              size="small"
              style={{width: 90}}
            >
              {t(LabelConstants.RESET)}
            </Button>
            <Button
              type="link"
              size="small"
              onClick={() => {
                confirm({closeDropdown: false});
                setSearchText((selectedKeys as string[])[0]);
                setSearchedColumn(dataIndex);
              }}
            >
              {t(LabelConstants.FILTER)}
            </Button>
            <Button
              type="link"
              size="small"
              onClick={() => {
                close();
              }}
            >
              {t(LabelConstants.CLOSE)}
            </Button>
          </Space>
        </div>
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}} />
      ),
      onFilter: (value, record) =>
        record[dataIndex]
          .toString()
          .toLowerCase()
          .includes((value as string).toLowerCase()),
      onFilterDropdownOpenChange: (visible) => {
        if (visible) {
          setTimeout(() => searchInput.current?.select(), 100);
        }
      },
      render: (text) =>
        searchedColumn === dataIndex ? (
          <Highlighter
            highlightStyle={{backgroundColor: '#ffc069', padding: 0}}
            searchWords={[searchText]}
            autoEscape
            textToHighlight={text ? text.toString() : ''}
          />
        ) : (
          text
        )
    }),
    [searchText, searchedColumn]
  );

  const StatusBadge = React.memo(
    ({isActive, record}: {isActive: boolean; record: QuestionType}) => (
      <Popconfirm
        title={t(LabelConstants.ISACTIVE_POPUP)}
        onConfirm={() => {
          void handleStatusUpdate(record);
        }}
        okText={t(LabelConstants.YES)}
        cancelText={t(LabelConstants.NO)}
        okButtonProps={{loading: confirmLoading}}
        placement="top"
      >
        <div style={{cursor: 'pointer'}}>
          <Badge
            count={
              isActive
                ? `${t(LabelConstants.ISACTIVE_ACTIVE)}`
                : `${t(LabelConstants.ISACTIVE_INACTIVE)}`
            }
            style={{backgroundColor: isActive ? '#90EE90' : '#ff2c2c'}}
          />
        </div>
      </Popconfirm>
    )
  );

  StatusBadge.displayName = 'StatusBadge';

  const ApprovedBadge = React.memo(
    ({isApproved, record}: {isApproved: boolean; record: QuestionType}) => (
      <Popconfirm
        title={t(LabelConstants.ISACTIVE_POPUP)}
        onConfirm={() => {
          void handleApprovalUpdate(record);
        }}
        okText={t(LabelConstants.YES)}
        cancelText={t(LabelConstants.NO)}
        okButtonProps={{loading: confirmLoading}}
        placement="top"
      >
        <div style={{cursor: 'pointer'}}>
          <Badge
            count={isApproved ? 'Approved' : 'Not approved'}
            style={{backgroundColor: isApproved ? '#90EE90' : '#ff2c2c'}}
          />
        </div>
      </Popconfirm>
    )
  );

  ApprovedBadge.displayName = 'ApprovedBadge';

  const ActionIcons = React.memo(({record}: {record: QuestionType}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          handleEdit(record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title={`${t(LabelConstants.QUESTION_DELETE_POPUP)}`}
        placement="topRight"
        onConfirm={() => {
          void (async () => {
            try {
              const response = await deleteQuestion(record._id);
              await fetchPillarsQuestion();
              await message.success(response?.message);
            } catch (error: any) {
              await message.error(error?.message);
            }
          })();
        }}
        okButtonProps={{loading: confirmLoading}}
        okText={t(LabelConstants.YES)}
        cancelText={t(LabelConstants.NO)}
      >
        <a>
          <img src={Trash} className="action-icons" alt="delete" />
        </a>
      </Popconfirm>
    </Space>
  ));
  ActionIcons.displayName = 'ActionIcons';

  const columns: TableColumnsType<QuestionType> = useMemo(
    () => [
      {
        title: `${t(LabelConstants.QUESTIONS)}`,
        dataIndex: 'question',
        key: 'question',
        width: 200,
        ellipsis: true,
        fixed: 'left',
        ...getColumnSearchProps('question')
      },

      {
        title: `${t(LabelConstants.FRAMEWORK)}`,
        dataIndex: 'frameworkTitle',
        key: 'frameworkTitle',
        ...getColumnSearchProps('frameworkTitle'),
        render: (text) => <span>{text}</span>
      },
      {
        title: `${t(LabelConstants.PILLAR)}`,
        dataIndex: 'pillarTitle',
        key: 'pillarTitle',
        ...getColumnSearchProps('pillarTitle'),
        render: (text) => <span>{text}</span>
      },
      {
        title: `${t(LabelConstants.KPI)}`,
        dataIndex: 'kpiTitle',
        key: 'kpiTitle',
        ...getColumnSearchProps('kpiTitle'),
        render: (text) => <span>{text}</span>
      },
      {
        title: `${t(LabelConstants.STAKEHOLDER_NAME)}`,
        dataIndex: 'stakeholder',
        width: 200,
        key: 'stakeholder',
        filters: stakeholders.map((stakeholder) => ({
          text: stakeholder.name,
          value: stakeholder._id
        })),
        onFilter: (value: boolean | Key, record: {stakeholderId: string[]}) => {
          return record.stakeholderId && Array.isArray(record.stakeholderId)
            ? record.stakeholderId.includes(value as string)
            : false;
        },
        render: (stakeholder: QStakeholder[]) => {
          return (
            <span>
              {stakeholder.map((stakeholder) => stakeholder.name).join(', ')}
            </span>
          );
        }
      },

      {
        title: `${t(LabelConstants.TYPE)}`,
        dataIndex: 'questionCateName',
        key: 'questionCateName',
        filters: questionsType.map((category) => ({
          text: category.questionCateName,
          value: category._id
        })),
        onFilter: (value, record) => record.type === value,
        render: (text) => <span>{text}</span>
      },
      {
        title: `${t(LabelConstants.STATUS)}`,
        dataIndex: 'isActive',
        key: 'isActive',
        width: '10%',
        filters: [
          {text: `${t(LabelConstants.ISACTIVE_ACTIVE)}`, value: true},
          {text: `${t(LabelConstants.ISACTIVE_INACTIVE)}`, value: false}
        ],
        onFilter: (value, record) => record.isActive === value,
        render: (isActive: boolean, record: QuestionType) => (
          <StatusBadge isActive={isActive} record={record} />
        )
      },
      {
        title: `${t(LabelConstants.APPROVE_STATUS)}`,
        width: 200,
        dataIndex: 'isApproved',
        key: 'isApproved',
        filters: [
          {text: `${t(LabelConstants.ISACTIVE_ACTIVE)}`, value: true},
          {text: `${t(LabelConstants.ISACTIVE_INACTIVE)}`, value: false}
        ],
        onFilter: (value, record) => record.isApproved === value,
        render: (isApproved: boolean, record: QuestionType) => (
          <ApprovedBadge isApproved={isApproved} record={record} />
        )
      },
      {
        title: `${t(LabelConstants.ACTION)}`,
        fixed: 'right',
        width: '8%',
        key: 'action',
        render: (_: any, record: QuestionType) => (
          <ActionIcons record={record} />
        )
      }
    ],
    [searchText, searchedColumn]
  );

  const handleEdit = (record: QuestionType) => {
    navigate('/Master/AddQuestion', {
      state: {
        question: record
      }
    });
  };

  const handleStatusUpdate = useCallback(async (record: QuestionType) => {
    setConfirmLoading(true);
    const updatedQuestion: UpdateQuestionStatusPayload = {
      isApproved: record.isApproved,
      isActive: !record.isActive
    };
    try {
      const response = await updateQuestionStatus(record._id, updatedQuestion);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  }, []);

  const handleApprovalUpdate = useCallback(async (record: QuestionType) => {
    setConfirmLoading(true);
    const updatedQuestion: UpdateQuestionStatusPayload = {
      isApproved: !record.isApproved,
      isActive: record.isActive
    };
    try {
      const response = await updateQuestionStatus(record._id, updatedQuestion);
      void message.success(response?.message);
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  }, []);

  return (
    <PageContent>
      <Card
        title={t(LabelConstants.QUESTIONS)}
        extra={
          <Button
            onClick={() => {
              navigate('/Master/AddQuestion');
            }}
            className="btn-primary"
          >
            {t(LabelConstants.QUESTION_ADD_BTN)}
          </Button>
        }
      >
        <Flex align="center" justify="center">
          <div className="question-container">
            <div className="Questions-table">
              <Table<QuestionType & {key?: string}>
                columns={columns}
                loading={isLoading || isDataLoading}
                scroll={{x: 'max-content'}}
                expandable={{
                  expandedRowRender: (record) => (
                    <div className="question-expendable">
                      <p style={{margin: 0}}>{record.question}</p>
                    </div>
                  )
                }}
                dataSource={questions.map((x) => ({...x, key: x._id}))}
              />
            </div>
          </div>
        </Flex>
      </Card>
    </PageContent>
  );
};

export default QuestionManager;
