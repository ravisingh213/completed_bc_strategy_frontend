import {
  Flex,
  Button,
  Space,
  Table,
  Popconfirm,
  message,
  Badge,
  Select,
  Card
} from 'antd';
import type {TableProps, InputRef} from 'antd';
import React, {useState, useEffect, useRef, useMemo, useCallback} from 'react';
import {useNavigate} from 'react-router-dom';

import Trash from '../../../../assets/icons/Delete.svg';
import Edit from '../../../../assets/icons/Edit.svg';
import PageContent from '../../../../components/PageContent/PageContent';
import {ServiceOptions} from '../../../../enums/Enums';
import useProjectMasterStore from '../../../../store/masterStore/exploreSolutionMasterStore/projectMasterStore/projectMasterStore';
import {
  ESGProjectMasterType,
  CarbonOffsetProjectMasterType,
  CarbonCreditProjectMasterType
} from '../../../../types/interfaces';
const {Option} = Select;

const ProjectMaster: React.FC = () => {
  const ESGPillarInputRef = useRef<InputRef>(null);
  const solutionTypeRef = useRef('esgServices');

  const {
    exploreSolutionProjectMaster,
    isLoading,
    hasFetchedExploreSolutionProjectMaster,
    carbonOffsetProjectMaster,
    hasFetchedCarbonOffsetProjectMaster,
    carbonCreditProjectMaster,
    hasFetchedCarbonCreditProjectMaster,
    fetchExploreSolutionProjectMaster,
    fetchCarbonOffsetProjectMaster,
    fetchCarbonCreditProjectMaster,
    deleteExploreSolutionProjectMaster,
    deleteCarbonCreditProjectMaster,
    deleteCarbonOffsetProjectMaster,
    updateStatusExploreSolutionProjectMaster,
    updateStatusCarbonOffsetProjectMaster,
    updateStatusCarbonCreditProjectMaster
  } = useProjectMasterStore();
  
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<string>(
    ServiceOptions?.ESG_SERVICES?.value
  );
  const navigate = useNavigate();

  type ProjectRecordType =
  | ESGProjectMasterType
    | CarbonOffsetProjectMasterType
    | CarbonCreditProjectMasterType;

  const handleStatusUpdate = useCallback(async (record: ProjectRecordType) => {
    setConfirmLoading(true);
    const formData = {isActive: !record.isActive};
    try {
      if (solutionTypeRef.current === ServiceOptions?.ESG_SERVICES?.value) {
        const response = await updateStatusExploreSolutionProjectMaster(
          record?._id,
          formData
        );
        void message.success(response?.message);
      } else if (
        solutionTypeRef.current === ServiceOptions?.CARBON_OFFSET?.value
      ) {
        const response = await updateStatusCarbonOffsetProjectMaster(
          record?._id,
          formData
        );
        void message.success(response?.message);
      } else {
        const response = await updateStatusCarbonCreditProjectMaster(
          record?._id,
          formData
        );
        void message.success(response?.message);
      }
    } catch (error: any) {
      void message.error(error?.message);
    } finally {
      setConfirmLoading(false);
    }
  }, []);

  const StatusBadge: React.FC<{
    isActive: boolean;
    record: ProjectRecordType;
  }> = ({isActive, record}) => (
    <Popconfirm
      title="Are you sure you want to update the project status"
      onConfirm={() => {
        void handleStatusUpdate(record);
      }}
      okText="Yes"
      cancelText="No"
      okButtonProps={{loading: confirmLoading}}
      placement="topLeft"
    >
      <div style={{cursor: 'pointer'}}>
        <Badge
          count={isActive ? 'Active' : 'Inactive'}
          style={{backgroundColor: isActive ? '#90EE90' : '#ff2c2c'}}
        />
      </div>
    </Popconfirm>
  );

  const handleEdit = useCallback((record: ProjectRecordType) => {
    navigate(
      `/ExploreSolutionMaster/ProjectMaster/ProjectMasterForm?id=${record._id}&type=${solutionTypeRef.current}`
    );
  }, []);

  const ActionIcons: React.FC<{record: ProjectRecordType}> = ({record}) => (
    <Space size="middle" className="action__icon">
      <a
        onClick={() => {
          handleEdit(record);
        }}
      >
        <img src={Edit} className="action-icons" alt="edit" />
      </a>
      <Popconfirm
        title="Are you sure you want to delete the project?"
        onConfirm={() => {
          void (async () => {
            try {
              let response = null;
              if (
                solutionTypeRef.current === ServiceOptions?.ESG_SERVICES?.value
              ) {
                response = await deleteExploreSolutionProjectMaster(record._id);
              } else if (
                solutionTypeRef.current === ServiceOptions?.CARBON_OFFSET?.value
              ) {
                response = await deleteCarbonOffsetProjectMaster(record._id);
              } else {
                response = await deleteCarbonCreditProjectMaster(record._id);
              }
              await message.success(response?.message);
            } catch (error: any) {
              await message.error(error?.message);
            }
          })();
        }}
        okButtonProps={{loading: confirmLoading}}
        okText="Yes"
        cancelText="No"
        placement="topRight"
      >
        <a>
          <img src={Trash} className="action-icons" alt="delete" />
        </a>
      </Popconfirm>
    </Space>
  );

  const esgColumns: TableProps<ESGProjectMasterType>['columns'] = useMemo(
    () => [
      {
        title: 'Project Name',
        dataIndex: 'projectMasterTitle',
        key: 'projectMasterTitle',
        fixed: 'left'
      },
      {
        title: 'Esg Category',
        dataIndex: 'esgCategory',
        key: 'esgCategory'
      },
      {
        title: 'Status',
        dataIndex: 'isActive',
        key: 'isActive',
        render: (isActive, record) => (
          <StatusBadge isActive={isActive} record={record} />
        )
      },
      {
        title: 'Action',
        key: 'action',
        fixed: 'right',
        render: (_, record) => <ActionIcons record={record} />
      }
    ],
    []
  );

  const carbonOffsetColumns: TableProps<CarbonOffsetProjectMasterType>['columns'] =
    useMemo(
      () => [
        {
          title: 'Project Name',
          dataIndex: 'carbonOffsetTitle',
          key: 'carbonOffsetTitle',
          fixed: 'left'
        },
        {
          title: 'Esg Category',
          dataIndex: 'esgCategory',
          key: 'esgCategory'
        },
        {
          title: 'Status',
          dataIndex: 'isActive',
          key: 'isActive',
          render: (isActive, record) => (
            <StatusBadge isActive={isActive} record={record} />
          )
        },
        {
          title: 'Action',
          key: 'action',
          fixed: 'right',
          render: (_, record) => <ActionIcons record={record} />
        }
      ],
      []
    );

  const carbonCreditColumns: TableProps<CarbonCreditProjectMasterType>['columns'] =
    useMemo(
      () => [
        {
          title: 'Project Name',
          dataIndex: 'carbonCreditsTitle',
          key: 'carbonCreditsTitle',
          fixed: 'left'
        },
        {
          title: 'Esg Category',
          dataIndex: 'esgCategory',
          key: 'esgCategory'
        },
        {
          title: 'Status',
          dataIndex: 'isActive',
          key: 'isActive',
          render: (isActive, record) => (
            <StatusBadge isActive={isActive} record={record} />
          )
        },
        {
          title: 'Action',
          key: 'action',
          fixed: 'right',
          render: (_, record) => <ActionIcons record={record} />
        }
      ],
      []
    );

  const handleProjectList = async (value: string) => {
    setConfirmLoading(true);
    setSelectedSolution(value);
    try {
      if (value === ServiceOptions?.ESG_SERVICES?.value) {
        if (
          !hasFetchedExploreSolutionProjectMaster ||
          exploreSolutionProjectMaster?.length === 0
        ) {
          await fetchExploreSolutionProjectMaster();
        }
      } else if (value === ServiceOptions?.CARBON_OFFSET?.value) {
        if (
          !hasFetchedCarbonOffsetProjectMaster ||
          carbonOffsetProjectMaster?.length === 0
        ) {
          await fetchCarbonOffsetProjectMaster();
        }
      } else {
        if (
          !hasFetchedCarbonCreditProjectMaster ||
          carbonCreditProjectMaster?.length === 0
        ) {
          await fetchCarbonCreditProjectMaster();
        }
      }
    } catch (error: any) {
      console.error(error);
    } finally {
      setConfirmLoading(false);
    }
  };

  const fetchESGProject = async () => {
    try {
      if (
        !hasFetchedExploreSolutionProjectMaster ||
        exploreSolutionProjectMaster?.length === 0
      ) {
        await fetchExploreSolutionProjectMaster();
      }
    } catch (error: any) {
      console.error(error);
    }
  };

  useEffect(() => {
    void fetchESGProject();
  }, [fetchExploreSolutionProjectMaster]);

  useEffect(() => {
    ESGPillarInputRef.current?.focus();
  }, []);

  return (
    <PageContent>
      <Card
        title='Project Master'
        extra={
            <Button
              onClick={() => {
                navigate('/ExploreSolutionMaster/ProjectMaster/ProjectMasterForm');
              }}
              className="btn-primary"
            >
              Create Project
            </Button>
        }
      >
      <Flex align="center" justify="center">
        <div className="explorePillar-container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              width: '100%'
            }}
          >
            <Select
              placeholder="Select a solution type"
              className="Add-btn"
              style={{width: '25%', marginTop: '20px'}}
              onChange={(value: string) => {
                solutionTypeRef.current = value;
                void handleProjectList(value);
              }}
              value={selectedSolution}
            >
              {Object.values(ServiceOptions).map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div>
          <div className="explorePillar-table">
            <Table<any>
              columns={
                selectedSolution === ServiceOptions?.ESG_SERVICES?.value
                  ? esgColumns
                  : selectedSolution === ServiceOptions?.CARBON_OFFSET?.value
                    ? carbonOffsetColumns
                    : carbonCreditColumns
              }
              dataSource={
                selectedSolution === ServiceOptions?.ESG_SERVICES?.value
                  ? exploreSolutionProjectMaster
                  : selectedSolution === ServiceOptions?.CARBON_OFFSET?.value
                    ? carbonOffsetProjectMaster
                    : carbonCreditProjectMaster
              }
              loading={confirmLoading || isLoading}
              rowKey={(record) => record?._id}
              scroll={{x: 'max-content'}}
            />
          </div>
        </div>
      </Flex>
      </Card>
    </PageContent>
  );
};

export default ProjectMaster;
