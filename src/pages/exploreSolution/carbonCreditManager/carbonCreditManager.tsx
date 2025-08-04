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
import useCarbonCreditPlanStore from '../../../store/exploreSolutionStore/carbonCreditsPlanViewStore/carbonCreditsPlanViewStore';
import useUserStore from '../../../store/userStore/userStore';
import {CarbonCreditsPlanViewType} from '../../../types/interfaces';

const CarbonCreditManager: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const searchInput = useRef<InputRef>(null);
  const {t} = useTranslation();
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] =
    useState<CarbonCreditsPlanViewType | null>(null);

  const {
    carbonCreditsPlan,
    isLoading,
    fetchCarbonCreditsPlanView,
    deleteCarbonCreditPlan
  } = useCarbonCreditPlanStore();
  const {user} = useUserStore();

  const {formatLocalizedDate} = useLocalizedDateFormatter();

  const fetchData = async (companyId: string) => {
    try {
      await fetchCarbonCreditsPlanView(companyId);
    } catch (error: any) {
      console.error('Error fetching Carbon Credits Plan views:', error);
    }
  };
  useEffect(() => {
    if (user?.company) {
      void fetchData(user?.company);
    }
  }, []);

  type DataIndex = keyof CarbonCreditsPlanViewType;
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
  //   (dataIndex: DataIndex): TableColumnType<CarbonCreditsPlanViewType> => ({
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
      dataIndex: keyof CarbonCreditsPlanViewType
    ): TableColumnType<CarbonCreditsPlanViewType> => ({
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
    ({record}: {record: CarbonCreditsPlanViewType}) => (
      <Space size="middle" className="action__icon">
        <a
          onClick={() => {
            handleOpenModal(record);
          }}
        >
          <EyeOutlined className="action-icons" />
        </a>
        <Popconfirm
          title={'Are you sure you want to delete this record?'}
          onConfirm={() => {
            void (async () => {
              try {
                const response = await deleteCarbonCreditPlan(record._id);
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

  const columns: Array<TableColumnType<CarbonCreditsPlanViewType>> = useMemo(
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
        dataIndex: 'carbonCreditsTitle',
        key: 'carbonCreditsTitle',
        width: '20%',
        ...getColumnSearchProps('carbonCreditsTitle'),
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
        value: selectedItem.carbonCreditsTitle
      },

      {
        key: '2',
        field: 'Preference',
        value: (
          <div>
            <p>
              Question:{' '}
              {selectedItem.preferencesForCarbonCreditProjects.question}
            </p>
            <p>
              Answer: {selectedItem.preferencesForCarbonCreditProjects.answer}
            </p>
            <p>
              Other Preference:
              {
                selectedItem.preferencesForCarbonCreditProjects
                  .preferencesForCarbonCreditProjectsOthers
              }
            </p>
          </div>
        )
      },

      {
        key: '3',
        field: 'Quality And Standards',
        value: (
          <div>
            <p>Question: {selectedItem.qualityAndStandards.question}</p>
            <p>Answer: {selectedItem.qualityAndStandards.answer}</p>
          </div>
        )
      },

      {
        key: '4',
        field: 'Budget And Financials',
        value: selectedItem.budgetAndFinancials.map((data, index) => (
          <div key={index}>
            <span>
              <p>Question : {data.question}</p>
            </span>
            {data.question && <p>Answer: {data.answer}</p>}
          </div>
        ))
      },

      {
        key: '5',
        field: 'Created At',
        value: formatLocalizedDate(selectedItem.createdAt)
      },
      {
        key: '6',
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

  const handleOpenModal = (item: CarbonCreditsPlanViewType) => {
    setSelectedItem(item);
    setOpenModal(true);
  };

  return (
    <>
      {openModal && selectedItem && (
        <Modal
          title={`Plan Details for ${selectedItem.carbonCreditsTitle}`}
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
        <Card title="Carbon Credit - Projects Selected">
          <Flex align="center" justify="center">
            <div className="framework-container">
              <div className="template-table">
                <Table<CarbonCreditsPlanViewType>
                  columns={columns}
                  dataSource={carbonCreditsPlan}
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

export default CarbonCreditManager;
