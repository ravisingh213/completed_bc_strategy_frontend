import {
  CalendarOutlined,
  PlusOutlined,
  SearchOutlined
} from '@ant-design/icons';
import {
  Card,
  Flex,
  Avatar,
  Button,
  Space,
  Collapse,
  message,
  CollapseProps,
  Table,
  Badge,
  Input,
  Form,
  Select,
  Popconfirm
} from 'antd';
import type {InputRef, TableColumnType} from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React, {useState, useEffect, useRef, useCallback, useMemo} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';

import Trash from '../../../assets/icons/Delete.svg';
import Edit from '../../../assets/icons/Edit.svg';
import users from '../../../assets/icons/Users_Group.svg';
import template from '../../../assets/icons/Window_Sidebar.svg';
import TBDrower from '../../../components/Drower/Template/TBDrower';
import Loader from '../../../components/Loader/Loader';
import NoData from '../../../components/NoData/NoData';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants, StakeholderEnum} from '../../../constants/enums';
import {useLocalizedDateFormatter} from '../../../hooks/useLocalizedDate/useLocalizedDate';
import useFrameworkStore from '../../../store/masterStore/frameworkStore/frameworkStore';
import usePillarStore from '../../../store/masterStore/pillarsStore/pillarsStore';
import useQuestionStore from '../../../store/masterStore/questionStore/questionStore';
import useStakeholderStore from '../../../store/masterStore/stakeholderStore/stakeholderStore';
import useTemplateStore from '../../../store/strategyStore/templateStore/templateStore';
import useUserStore from '../../../store/userStore/userStore';
import {TemplateType, StakeholderGroupsType} from '../../../types/interfaces';

dayjs.extend(customParseFormat);

const TemplateBuilder: React.FC = () => {
  const [templateForm] = Form.useForm();
  const [open, setOpen] = useState<boolean>(false);
  const [selectedStakeholderId, setSelectedStakeholderId] =
    useState<string>('');
  const [selectedStakeholderName, setSelectedStakeholderName] =
    useState<string>('');
  const [searchText, setSearchText] = useState<string>('');
  const searchInput = useRef<InputRef>(null);
  const [searchedColumn, setSearchedColumn] = useState<string>('');
  const [activePanelKey, setActivePanelKey] = useState<string[]>([]);
  const [selectedStakeholderType, setSelectedStakeholderType] = useState<
    string | null
  >('Internal');
  const [filteredStakeholderData, setFilteredStakeholderData] = useState<
    StakeholderGroupsType[] | null
  >(null);
  const [current, setCurrent] = useState(0);
  const [formValues, setFormValues] = useState<any>([]);
  const [BtnDisabled, setBtnDisabled] = useState<boolean>(false);
  const [noData, setNoData] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [questions, setQuestions] = useState<any[]>([]);

  const {t} = useTranslation();
  const {isLoading, addTemplate, updateTemplate} = useTemplateStore();
  const {formatLocalizedDate} = useLocalizedDateFormatter();
  const {fetchQuestionsType} = useQuestionStore();
  const {fetchActiveFrameworks} = useFrameworkStore();
  const {
    stakeholdersGroups,
    isLoading: isStakeholderLoading,
    hasStakeholdersGroups,
    fetchStakeholdersGroups,
    deleteTemplate,
    isTemplateLoading
  } = useStakeholderStore();

  const {user, token} = useUserStore();

  const {
    hasFetchedPillarsQuestion,
    pillarsQuestion,
    isLoading: isPillarLoading,
    fetchPillarsQuestion
  } = usePillarStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([
          ((!isStakeholderLoading && !hasStakeholdersGroups) ||
            stakeholdersGroups?.length === 0) &&
            fetchStakeholdersGroups(user?.company, token),

          fetchActiveFrameworks(),

          ((!isPillarLoading && !hasFetchedPillarsQuestion) ||
            pillarsQuestion.length === 0) &&
            fetchPillarsQuestion(),

          fetchQuestionsType()
        ]);
        setNoData(false);
      } catch (error: any) {
      } finally {
        setNoData(true);
      }
    };

    if (user?.company) {
      void fetchData();
    }
  }, [user]);

  type DataIndex = keyof TemplateType;
  const handleSearch = useCallback(
    (selectedKeys: string[], confirm: any, dataIndex: DataIndex) => {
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

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    const values = templateForm.getFieldsValue(true);

    const selectedPillars = pillarsQuestion.filter((pillar) =>
      pillar.kpi.some((kpi) =>
        kpi.questions.some((q) => values.questionId.includes(q._id))
      )
    );

    const pillarIds = Array.from(
      new Set(selectedPillars.map((pillar) => pillar._id))
    );

    const kpiIds = selectedPillars.flatMap((pillar) =>
      pillar.kpi
        .filter((kpi) =>
          kpi.questions.some((q) => values.questionId.includes(q._id))
        )
        .map((kpi) => kpi._id)
    );

    const payload = {
      name: values.name.trim(),
      questionId: values.questionId,
      stakeholderId: selectedStakeholderId,
      frameworkId: values.frameworkId,
      companyId: user?.company,
      pillarId: pillarIds,
      kpiId: kpiIds,
      isActive: true,
      isApproved: false
    };

    try {
      const response = values?._id
        ? await updateTemplate(values._id, payload)
        : await addTemplate(payload);
      await fetchStakeholdersGroups(user?.company, token);

      void message.success(response?.message);
      setLoading(false);
      resetFormData();
    } catch (error: any) {
      setLoading(false);
      void message.error(error?.message);
    }
  }, [
    updateTemplate,
    addTemplate,
    fetchStakeholdersGroups,
    selectedStakeholderId
  ]);

  const getColumnSearchProps = useCallback(
    (dataIndex: DataIndex): TableColumnType<TemplateType> => ({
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
            placeholder={dataIndex === '_id' ? 'Template ID' : 'Template Name'}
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
            <Button type="link" size="small" onClick={close}>
              {t(LabelConstants.CLOSE)}
            </Button>
          </Space>
        </div>
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}} />
      ),
      onFilter: (value, record) => {
        const recordValue = record[dataIndex];

        return recordValue !== undefined && recordValue !== null
          ? recordValue
              .toString()
              .toLowerCase()
              .includes((value as string).toLowerCase())
          : false;
      },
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

  const ActionIcons = React.memo(({record}: {record: TemplateType}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          onOpenChange(record, record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title={'Are you sure you want to delete this template?'}
        onConfirm={() => {
          void (async () => {
            try {
              const response = await deleteTemplate(record._id);
              await fetchStakeholdersGroups(user?.company, token);
              await message.success(response?.message);
            } catch (error: any) {
              await message.error(error?.message);
            }
          })();
        }}
        okButtonProps={{loading: isLoading}}
        okText={t(LabelConstants.YES)}
        cancelText={t(LabelConstants.NO)}
        placement="topRight"
      >
        <a>
          <img src={Trash} className="action-icons" alt="delete" />
        </a>
      </Popconfirm>
    </Space>
  ));
  ActionIcons.displayName = 'ActionIcons';

  const columns: Array<TableColumnType<TemplateType>> = useMemo(
    () => [
      {
        title: '#S.No',
        key: 'index',
        width: '5%',
        render: (_: any, __: TemplateType, index: number) => (
          <span>{String(index + 1).padStart(2, '0')}</span>
        )
      },
      {
        title: 'Template ID',
        dataIndex: '_id',
        key: '_id',
        width: '20%',
        ...getColumnSearchProps('_id'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Template Name',
        dataIndex: 'name',
        key: 'name',
        width: '20%',
        ...getColumnSearchProps('name'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Framework Name',
        dataIndex: 'frameworkName',
        key: 'frameworkName',
        width: '20%',
        ...getColumnSearchProps('frameworkName'),
        render: (text) => <span>{text}</span>
      },
      {
        title: 'Created On',
        dataIndex: 'createdAt',
        key: 'createdAt',
        width: '15%',
        render: (text) => (
          <Flex>
            <span className="board-des-camp">
              <CalendarOutlined />
            </span>
            <span>{formatLocalizedDate(dayjs(text)?.toDate())}</span>
          </Flex>
        )
      },
      {
        title: 'Last Updated',
        dataIndex: 'updatedAt',
        key: 'updatedAt',
        width: '15%',
        render: (text) => (
          <Flex>
            <span className="board-des-camp">
              <CalendarOutlined />
            </span>
            <span>{formatLocalizedDate(dayjs(text)?.toDate())}</span>
          </Flex>
        )
      },
      {
        title: 'Total Questions',
        dataIndex: 'questionId',
        key: 'questionId',
        width: '15%',
        render: (questionIds: string[]) => <span>{questionIds.length}</span>
      },
      {
        title: 'Action',
        key: 'action',

        render: (_: any, record: TemplateType) => (
          <ActionIcons record={record} />
        )
      }
    ],
    []
  );

  const getAvatar = (users: any) => {
    const visibleUsers = users.slice(0, 3);
    const missingAvatars = 3 - visibleUsers.length;

    const placeholderAvatars = Array(missingAvatars).fill({firstName: null});
    const allAvatars = [...placeholderAvatars, ...visibleUsers];

    return (
      <Avatar.Group shape="circle">
        {allAvatars.map((user: {firstName: string | null}, index: number) => (
          <Avatar key={index} size={54} style={{backgroundColor: '#f56a00'}}>
            {user.firstName ? user.firstName.charAt(0) : ''}
          </Avatar>
        ))}
      </Avatar.Group>
    );
  };

  const getItems = (): CollapseProps['items'] => {
    return filteredStakeholderData?.map(
      (item: StakeholderGroupsType, index: any) => {
        return {
          key: item._id,
          label: (
            <Card
              key={index}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <Flex justify="space-between" align="center">
                <div className="boardMembers">
                  <div className="MemberPic" style={{marginRight: '20px'}}>
                    {getAvatar(item?.users)}
                  </div>
                  <div className="memberListName">
                    <h2>{item.stakeholderTitle}</h2>
                    <Flex>
                      {/* {item.members} */}
                      <span className="board-des">
                        <img src={users} className="action-icons" alt="users" />
                        {item.usersCount} People
                      </span>
                      <Badge
                        className="count-badge"
                        count={
                          <span>
                            <img
                              src={template}
                              className="action-icons"
                              alt="template"
                            />
                            {item.templateCount === 0
                              ? ' No Templates'
                              : ` ${item.templateCount} Template${
                                  item.templateCount !== 1 ? 's' : ''
                                }`}
                          </span>
                        }
                        style={{
                          backgroundColor: item.templateCount
                            ? '#D3EEC6'
                            : '#B3261E29',
                          // opacity: '70%',
                          borderRadius: '10px',
                          paddingLeft: '10px',
                          paddingRight: '10px',
                          paddingTop: '2px',
                          paddingBottom: '2px',
                          display: 'flex',
                          alignItems: 'center',
                          height: 'auto'
                        }}
                      />
                    </Flex>
                  </div>
                </div>

                <div className="btn-group">
                  <div
                    className="ActionBTN"
                    style={{
                      display: item.templates.length > 0 ? 'block' : 'none'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePanelKey((prevKeys) =>
                        prevKeys?.includes(item._id)
                          ? prevKeys?.filter((key) => key !== item._id)
                          : [...prevKeys, item._id]
                      );
                    }}
                  >
                    <p>
                      {' '}
                      {activePanelKey.includes(item._id)
                        ? 'Show less'
                        : `See +${item.templateCount}`}
                    </p>
                  </div>
                  <div className="btn-addTemp">
                    <Button
                      type="primary"
                      size="large"
                      shape="circle"
                      icon={<PlusOutlined />}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenChange(item);
                      }}
                    ></Button>
                  </div>
                </div>
              </Flex>
            </Card>
          ),
          children: (
            <div className="template-table">
              <Table<TemplateType>
                columns={columns}
                dataSource={item.templates}
                rowKey={(record) => record._id}
                loading={isLoading || isTemplateLoading}
                pagination={{pageSize: 10}}
              />
            </div>
          )
        };
      }
    );
  };

  const onOpenChange = (stakeholder: any, record?: TemplateType) => {
    templateForm.setFieldsValue(record);
    setSelectedStakeholderId(
      record ? stakeholder?.stakeholderId : stakeholder?._id
    );
    setSelectedStakeholderName(
      record ? record?.stakeholderName : stakeholder?.stakeholderTitle
    );
  };

  useEffect(() => {
    if (selectedStakeholderType) {
      setFilteredStakeholderData(
        stakeholdersGroups?.filter(
          (stakeholder) => stakeholder?.type === selectedStakeholderType
        )
      );
    }
  }, [selectedStakeholderType, stakeholdersGroups]);

  const stakeholderChange = useCallback((type: string) => {
    setSelectedStakeholderType(type);
  }, []);

  useEffect(() => {
    if (selectedStakeholderId) {
      setOpen(true);
    }
  }, [selectedStakeholderId]);

  const resetFormData = useCallback(() => {
    setSelectedStakeholderId('');
    templateForm.resetFields();
    setFormValues({});
    setBtnDisabled(false);
    setQuestions([]);
    setOpen(false);
    setTimeout(() => {
      setCurrent(0);
    }, 1000);
  }, []);

  return (
    <PageContent>
      <div className="templateContainer">
        <Card title="Create Your Template">
          {pillarsQuestion?.length === 0 || stakeholdersGroups?.length === 0 ? (
            noData ? (
              <NoData />
            ) : (
              <Loader topMargin={true} />
            )
          ) : (
            <Space direction="vertical" size="middle" style={{display: 'flex'}}>
              <Flex align="center" justify="space-between">
                <h3>
                  {
                    StakeholderEnum.find(
                      (stakeholder) =>
                        stakeholder.value === selectedStakeholderType
                    )?.label
                  }
                </h3>
                <Select
                  showSearch
                  style={{minHeight: '40px'}}
                  placeholder="Select Stakeholder Type"
                  defaultValue="Internal"
                  onChange={(value) => {
                    stakeholderChange(value);
                  }}
                  options={
                    StakeholderEnum.length
                      ? StakeholderEnum.map((stakeholder) => ({
                          label: stakeholder.label,
                          value: stakeholder.value
                        }))
                      : []
                  }
                />
              </Flex>
              <Collapse
                items={getItems()}
                bordered={false}
                activeKey={activePanelKey}
                onChange={(keys) => {
                  setActivePanelKey(Array.isArray(keys) ? keys : [keys]);
                }}
              />
            </Space>
          )}
        </Card>
      </div>

      <TBDrower
        onClose={resetFormData}
        stakeholderId={selectedStakeholderId}
        selectedStakeholderName={selectedStakeholderName}
        current={current}
        open={open}
        templateForm={templateForm}
        formValues={formValues}
        BtnDisabled={BtnDisabled}
        setCurrent={setCurrent}
        setFormValues={setFormValues}
        setBtnDisabled={setBtnDisabled}
        handleSubmit={() => {
          void handleSubmit();
        }}
        loading={loading}
        setQuestions={setQuestions}
        questions={questions}
      />
    </PageContent>
  );
};

export default TemplateBuilder;
