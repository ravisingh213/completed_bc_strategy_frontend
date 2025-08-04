/* eslint-disable */
/* eslint-disable no-console */

import {
  Flex,
  CollapseProps,
  Collapse,
  theme,
  Card,
  Button,
  Form,
  Select,
  Radio,
  Table,
  Space
} from 'antd';
import type {CSSProperties} from 'react';
import React, {useState} from 'react';
import {
  CaretRightOutlined,
  CloudDownloadOutlined,
  DeleteOutlined,
  FileSearchOutlined
} from '@ant-design/icons';
import type {TableColumnsType, TableProps} from 'antd';
import PageContent from '../../../components/PageContent/PageContent';

import Rating from '../../../assets/icons/emotions.svg';

const text = (
  <div className="ratingtypeCon">
    <div className="rateTypeLists">
      <div className="headname">Board</div>
      <div className="ratingColorBoxes">
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
      </div>
      <span className="rateNumber">3.5</span>
    </div>

    <div className="rateTypeLists">
      <div className="headname">Upper Management</div>
      <div className="ratingColorBoxes">
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
      </div>
      <span className="rateNumber">3.5</span>
    </div>

    <div className="rateTypeLists">
      <div className="headname">Middle Management</div>
      <div className="ratingColorBoxes">
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
      </div>
      <span className="rateNumber">3.5</span>
    </div>

    <div className="rateTypeLists">
      <div className="headname">Employees</div>
      <div className="ratingColorBoxes">
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox light-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox mid-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox lightse-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
        <span className="racolorBox darkg-color"></span>
      </div>
      <span className="rateNumber">3.5</span>
    </div>
  </div>
);

const analystHead = (
  <div className="analyticCoHeader">
    <div className="headname">Clarity of Purpose</div>
    <div className="analyticName">
      <div className="boardC boardsratebox">3.4 (12 People)</div>
      <div className="apperMaC boardsratebox">4.0 (32 People)</div>
      <div className="middleM boardsratebox">4.1 (148 People)</div>
      <div className="emplyeeC boardsratebox">4.2 (820 People)</div>
    </div>
    <div className="AnalyticRateing">
      <img src={Rating} /> <span>3.5</span>
    </div>
  </div>
);

const getItems: (panelStyle: CSSProperties) => CollapseProps['items'] = (
  panelStyle
) => [
  {
    key: '1',
    label: <div>{analystHead}</div>,
    children: <div className="collpaserating">{text}</div>,
    style: panelStyle
  },
  {
    key: '2',
    label: <div>{analystHead}</div>,
    children: <div>{text}</div>,
    style: panelStyle
  },
  {
    key: '3',
    label: <div>{analystHead}</div>,
    children: <div>{text}</div>,
    style: panelStyle
  }
];

const {Option} = Select;

interface DataType {
  key: React.Key;
  cid: string;
  name: string;
  date: string;
  responce: string;
  totalScore: string;
}

const columns: TableColumnsType<DataType> = [
  {
    title: 'Campaign ID',
    dataIndex: 'cid'
  },
  {
    title: 'Name',
    dataIndex: 'name',
    render: (text: string) => <a>{text}</a>
  },
  {
    title: 'Date',
    dataIndex: 'date'
  },
  {
    title: 'Responses',
    dataIndex: 'responce'
  },
  {
    title: 'Total Score',
    dataIndex: 'totalScore',
    render: (_, record) => (
      <div className="totalscorecon">
        <div className="totalscrrow">
          <h6>Purpose</h6>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
        </div>

        <div className="totalscrrow">
          <h6>Covernance</h6>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
        </div>

        <div className="totalscrrow">
          <h6>Culture</h6>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
        </div>

        <div className="totalscrrow">
          <h6>Strategy</h6>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
        </div>

        <div className="totalscrrow">
          <h6>Risk Opportunities</h6>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
          <span className="startagli">3.5</span>
        </div>

        <div className="totalscrrow">
          <h6>Performance</h6>
          <span className="startagda">3.5</span>
          <span className="startagda">3.5</span>
          <span className="startagda">3.5</span>
          <span className="startagda">3.5</span>
          <span className="startagda">3.5</span>
        </div>
      </div>
    )
  },
  {
    title: 'Action',
    dataIndex: 'action',
    render: (_, record) => (
      <div className="actionbtn">
        <a>
          <FileSearchOutlined />
        </a>
        <a>
          <CloudDownloadOutlined />
        </a>
        <a>
          <DeleteOutlined />
        </a>
      </div>
    )
  }
];

const data: DataType[] = [
  {
    key: '1',
    cid: '#PO3456',
    name: 'Campaign 1',
    date: '10/10/2024',
    responce: '1200',
    totalScore: ''
  },
  {
    key: '2',
    cid: '#PO3456',
    name: 'Campaign 2',
    date: '14/10/2024',
    responce: '900',
    totalScore: ''
  },
  {
    key: '3',
    cid: '#PO3456',
    name: 'Campaign 3',
    date: '15/10/2024',
    responce: '800',
    totalScore: ''
  }
];

// rowSelection object indicates the need for row selection
const rowSelection: TableProps<DataType>['rowSelection'] = {
  onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
    console.warn(
      `selectedRowKeys: ${selectedRowKeys}`,
      'selectedRows: ',
      selectedRows
    );
  }
};

const Analytics: React.FC = () => {
  const {token} = theme.useToken();

  const panelStyle: React.CSSProperties = {
    marginBottom: 1,
    background: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: 'none'
  };

  const [selectionType, setSelectionType] = useState<'checkbox' | 'radio'>(
    'checkbox'
  );

  return (
    <PageContent>
      <div className="analylics_container">
        <Card
          title="Analytics"
          extra={
            <Button className="btn-primary">
              <CloudDownloadOutlined /> Generate Report
            </Button>
          }
        >
          <div className="collapse-section">
            <div className="filterRating">
              <Form.Item name="purpose">
                <Select placeholder="Select" allowClear>
                  <Option value="male">Purpose</Option>
                  <Option value="female">Purpose</Option>
                  <Option value="other">other</Option>
                </Select>
              </Form.Item>

              <Form.Item name="date">
                <Select placeholder="Select" allowClear>
                  <Option value="male">Campaign 1 - 12/10/2024</Option>
                  <Option value="female">Campaign 1 - 12/10/2024</Option>
                  <Option value="other">other</Option>
                </Select>
              </Form.Item>
            </div>

            <Card
              className="analytic-card"
              title="Purpose"
              extra={
                <div className="extentiontext">
                  <div>
                    <span></span> Board
                  </div>{' '}
                  <div>
                    <span className="um"></span> Upper Management
                  </div>{' '}
                  <div>
                    <span className="mm"></span> Middle Management
                  </div>{' '}
                  <div>
                    <span className="emp"></span> Employees
                  </div>
                </div>
              }
            >
              <Collapse
                bordered={false}
                expandIcon={({isActive}) => (
                  <CaretRightOutlined rotate={isActive ? 90 : 0} />
                )}
                style={{background: token.colorBgContainer}}
                items={getItems(panelStyle)}
              />
            </Card>
          </div>

          <div className="campaignTable">
            <Table<DataType>
              rowSelection={{type: selectionType, ...rowSelection}}
              columns={columns}
              dataSource={data}
            />
          </div>
        </Card>
      </div>
    </PageContent>
  );
};

export default Analytics;
