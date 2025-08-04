import {CalendarOutlined, EyeOutlined, SearchOutlined} from '@ant-design/icons';
import {
  Flex,
  Button,
  Space,
  Table,
  Modal,
  Card,
  Input,
  message,
  Popconfirm
} from 'antd';
import type {TableColumnType, InputRef} from 'antd';
import dayjs from 'dayjs';
import React, {useState, useEffect, useRef, useCallback, useMemo} from 'react';
import Highlighter from 'react-highlight-words';
import {useTranslation} from 'react-i18next';

import Trash from '../../../assets/icons/Delete.svg';
import PageContent from '../../../components/PageContent/PageContent';
import {LabelConstants} from '../../../constants/enums';
import {useLocalizedDateFormatter} from '../../../hooks/useLocalizedDate/useLocalizedDate';
import useCarbonOffsetSolutionPlanStore from '../../../store/exploreSolutionStore/carbonOffsetSolutionViewStore/carbonOffsetSolutioPlanViewStore';
import useUserStore from '../../../store/userStore/userStore';
import {CarbonOffsetSolutionPlanViewType} from '../../../types/interfaces';

const CarbonOffsetSolutionSolutionManager: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const searchInput = useRef<InputRef>(null);
  const {t} = useTranslation();
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] =
    useState<CarbonOffsetSolutionPlanViewType | null>(null);

  const {
    carbonOffsetSolutionPlan,
    isLoading,
    fetchCarbonOffsetSolutionPlanView,
    deleteCarbonOffsetPlan
  } = useCarbonOffsetSolutionPlanStore();
  const {user} = useUserStore();

  const {formatLocalizedDate} = useLocalizedDateFormatter();

  const fetchData = async (companyId: string) => {
    try {
      await fetchCarbonOffsetSolutionPlanView(companyId);
    } catch (error: any) {
      console.error('Error fetching Carbon Offset Solution Plan views:', error);
    }
  };
  useEffect(() => {
    if (user?.company) {
      void fetchData(user?.company);
    }
  }, []);

  type DataIndex = keyof CarbonOffsetSolutionPlanViewType;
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

  // const getColumnSearchProps = useCallback(
  //   (
  //     dataIndex: DataIndex
  //   ): TableColumnType<CarbonOffsetSolutionPlanViewType> => ({
  //     filterDropdown: ({
  //       selectedKeys,
  //       setSelectedKeys,
  //       confirm,
  //       clearFilters,
  //       close
  //     }) => (
  //       <div
  //         style={{padding: 8}}
  //         onKeyDown={(e) => {
  //           e.stopPropagation();
  //         }}
  //       >
  //         <Input
  //           ref={searchInput}
  //           placeholder={`Search ${dataIndex}`}
  //           value={selectedKeys[0]}
  //           onChange={(e) => {
  //             setSelectedKeys(e.target.value ? [e.target.value] : []);
  //           }}
  //           onPressEnter={() => {
  //             handleSearch(selectedKeys as string[], confirm, dataIndex);
  //           }}
  //           style={{marginBottom: 8, display: 'block'}}
  //         />
  //         <Space>
  //           <Button
  //             type="primary"
  //             onClick={() => {
  //               handleSearch(selectedKeys as string[], confirm, dataIndex);
  //             }}
  //             icon={<SearchOutlined />}
  //             size="small"
  //             style={{width: 90}}
  //           >
  //             {t(LabelConstants.SEARCH)}
  //           </Button>
  //           <Button
  //             // eslint-disable-next-line @typescript-eslint/no-confusing-void-expression
  //             onClick={() => clearFilters && handleReset(clearFilters)}
  //             size="small"
  //             style={{width: 90}}
  //           >
  //             {t(LabelConstants.RESET)}
  //           </Button>
  //           <Button
  //             type="link"
  //             size="small"
  //             onClick={() => {
  //               confirm({closeDropdown: false});
  //               setSearchText((selectedKeys as string[])[0]);
  //               setSearchedColumn(dataIndex);
  //             }}
  //           >
  //             {t(LabelConstants.FILTER)}
  //           </Button>
  //           <Button type="link" size="small" onClick={close}>
  //             {t(LabelConstants.CLOSE)}
  //           </Button>
  //         </Space>
  //       </div>
  //     ),
  //     filterIcon: (filtered: boolean) => (
  //       <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}} />
  //     ),
  //     onFilterDropdownOpenChange: (visible) => {
  //       if (visible) {
  //         setTimeout(() => searchInput.current?.select(), 100);
  //       }
  //     },
  //     render: (text) =>
  //       searchedColumn === dataIndex ? (
  //         <Highlighter
  //           highlightStyle={{backgroundColor: '#ffc069', padding: 0}}
  //           searchWords={[searchText]}
  //           autoEscape
  //           textToHighlight={text ? text.toString() : ''}
  //         />
  //       ) : (
  //         text
  //       )
  //   }),
  //   [searchText, searchedColumn, handleSearch, handleReset, t]
  // );

  const getColumnSearchProps = useCallback(
    (
      dataIndex: keyof CarbonOffsetSolutionPlanViewType
    ): TableColumnType<CarbonOffsetSolutionPlanViewType> => ({
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters
      }) => (
        <div style={{padding: 8}}>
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
          </Space>
        </div>
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}} />
      ),
      onFilter: (value, record) =>
        record[dataIndex]
          ?.toString()
          .toLowerCase()
          .includes((value as string).toLowerCase()) ?? false,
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
    [searchText, searchedColumn, t]
  );

  const ActionIcons = React.memo(
    ({record}: {record: CarbonOffsetSolutionPlanViewType}) => (
      <Space size="middle" className="action__icon">
        <a
          onClick={() => {
            handleOpenModal(record);
          }}
        >
          <EyeOutlined className="action-icons" />
        </a>
        <Popconfirm
          title={'Are you sure to delete this record?'}
          onConfirm={() => {
            void (async () => {
              try {
                const response = await deleteCarbonOffsetPlan(record._id);
                await message.success(response?.message);
              } catch (error: any) {
                await message.error(error?.message);
              }
            })();
          }}
          // okButtonProps={{loading}}
          okText={t(LabelConstants.YES)}
          cancelText={t(LabelConstants.NO)}
          placement="topRight"
        >
          <a>
            <img src={Trash} className="action-icons" alt="delete" />
          </a>
        </Popconfirm>
      </Space>
    )
  );
  ActionIcons.displayName = 'ActionIcons';

  const columns: Array<TableColumnType<CarbonOffsetSolutionPlanViewType>> =
    useMemo(
      () => [
        {
          title: 'ID',
          dataIndex: '_id',
          key: '_id',
          width: '20%',
          ...getColumnSearchProps('_id'),
          render: (text) => <span>{text}</span>
        },
        {
          title: 'Project Name',
          dataIndex: 'carbonOffsetSolutionsTitle',
          key: 'carbonOffsetSolutionsTitle',
          width: '20%',
          ...getColumnSearchProps('carbonOffsetSolutionsTitle'),
          render: (text) => <span>{text}</span>
        },
        {
          title: 'Created At',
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
          title: 'Action',
          dataIndex: 'action',
          key: 'action',
          width: '15%',
          render: (text, record) => <ActionIcons record={record} />
        }
      ],
      [getColumnSearchProps, formatLocalizedDate]
    );

  // Define the type for the modal data
  interface ModalDataType {
    key: string;
    field: string;
    value: string | React.ReactNode;
  }

  const modalColumns: Array<TableColumnType<ModalDataType>> = [
    {
      title: 'Field',
      dataIndex: 'field',
      key: 'field',
      render: (text) => <strong>{text}</strong>
    },
    {
      title: 'Value',
      dataIndex: 'value',
      key: 'value'
    }
  ];

  const renderUserAnswer = () => {
    if (!selectedItem) return null;

    const data: ModalDataType[] = [
      {
        key: '1',
        field: 'Project Title',
        value: selectedItem.carbonOffsetSolutionsTitle
      },

      {
        key: '2',
        field: 'General Project Requirements',
        value: selectedItem.carbonOffsetGeneralProjectRequirements?.map(
          (data, index) => (
            <div key={index}>
              <span>
                <p>Question : {data.carbonOffsetQuestion}</p>
              </span>
              {data.carbonOffsetQuestion && (
                <p>Answer: {data.carbonOffsetAnswer}</p>
              )}
            </div>
          )
        )
      },

      {
        key: '3',
        field: 'Emission Sources',
        value: (
          <div>
            <p>Question: {selectedItem.emissionSources.question}</p>
            <p>Answer: {selectedItem.emissionSources.answer}</p>
            <p>
              Other Sources:{' '}
              {selectedItem.emissionSources.emissionSourcesOthers}
            </p>
          </div>
        )
      },

      {
        key: '4',
        field: 'Available Space',
        value: (
          <div>
            <p>Question: {selectedItem.emissionSources.question}</p>
            <p>Answer: {selectedItem.emissionSources.answer}</p>
          </div>
        )
      },

      {
        key: '5',
        field: 'Capital Expenditure Preferences',
        value: (
          <div>
            <p>
              Question: {selectedItem.capitalExpenditurePreferences.question}
            </p>
            <p>Answer: {selectedItem.capitalExpenditurePreferences.answer}</p>
          </div>
        )
      },

      {
        key: '6',
        field: 'Desired Benefits',
        value: (
          <div>
            <p>Question: {selectedItem.desiredBenefits.question}</p>

            {/* Render each item in the "answer" array */}
            <div>
              <p>Answer:</p>
              <ul>
                {selectedItem.desiredBenefits.answer.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Render "desiredBenefitsOther" */}
            <p>
              Other Benefits:{' '}
              {selectedItem.desiredBenefits.desiredBenefitsOther}
            </p>
          </div>
        )
      },

      {
        key: '7',
        field: 'Created At',
        value: formatLocalizedDate(selectedItem.createdAt)
      },
      {
        key: '8',
        field: 'Last Updated',
        value: formatLocalizedDate(selectedItem.updatedAt)
      }
    ];

    return (
      <Table
        columns={modalColumns}
        dataSource={data}
        pagination={false}
        showHeader={true}
      />
    );
  };

  const handleOpenModal = (item: CarbonOffsetSolutionPlanViewType) => {
    setSelectedItem(item);
    setOpenModal(true);
  };

  return (
    <>
      {openModal && selectedItem && (
        <Modal
          title={`Plan Details for ${selectedItem.carbonOffsetSolutionsTitle}`}
          open={openModal}
          onCancel={() => {
            setOpenModal(false);
            setSelectedItem(null);
          }}
          className="modal-lg"
          footer={
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                width: '100%'
              }}
            >
              <Button
                key="ok"
                className="btn-primary"
                onClick={() => {
                  setOpenModal(false);
                }}
              >
                Close
              </Button>
            </div>
          }
        >
          {renderUserAnswer()}
        </Modal>
      )}
      <PageContent>
        <Card title="Decarbonization Solutions - Projects Selected">
          <Flex align="center" justify="center">
            <div className="framework-container">
              <div className="template-table">
                <Table<CarbonOffsetSolutionPlanViewType>
                  columns={columns}
                  dataSource={carbonOffsetSolutionPlan}
                  rowKey={(record) => record._id}
                  loading={isLoading}
                  pagination={{pageSize: 10}}
                />
              </div>
            </div>
          </Flex>
        </Card>
      </PageContent>
    </>
  );
};

export default CarbonOffsetSolutionSolutionManager;
