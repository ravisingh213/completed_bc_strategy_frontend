import {Flex, Breadcrumb} from 'antd';
import React from 'react';
import {Link, useLocation, useSearchParams} from 'react-router-dom';

import Avatar from './Utils/Avatar';

const MainHeader: React.FC = () => {
  const location = useLocation();

  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname
      .split('/')
      .filter((segment) => segment);

    const [searchParams] = useSearchParams();

    const id = searchParams.get('id');
    const tab = searchParams.get('tab');

    return pathSegments.map((segment, index) => {
      let pathTo = `/${pathSegments.slice(0, index + 1).join('/')}`;

      switch (pathTo) {
        case '/StakeholderEngagement':
          pathTo = '/StakeholderEngagement/TemplateBuilder';
          break;
        case '/ExploreSolutionMaster':
          pathTo = '/ExploreSolutionMaster/ExplorePillar';
          break;
        case '/Master':
          pathTo = '/Master/Stakeholders';
          break;
        case '/ExploreSolution':
          pathTo = '/ExploreSolution/ESGService';
          break;
        case '/StrategyBuilder':
          pathTo = '/StrategyBuilder/NetZeroPlan';
          break;
        case '/ExploreSolution/ESGService/Project-Details':
          pathTo = `/ExploreSolution/ESGService/Project-Details?tab=${tab}&id=${id}`;
          break;
        case '/ExploreSolution/CarbonOffsetSolution/Project-Details':
          pathTo = `/ExploreSolution/CarbonOffsetSolution/Project-Details?tab=${tab}&id=${id}`;
          break;
        case '/ExploreSolution/CarbonCredit/Project-Details':
          pathTo = `/ExploreSolution/CarbonCredit/Project-Details?tab=${tab}&id=${id}`;
          break;
        default:
          break;
      }

      return {
        title: <Link to={pathTo}>{segment.replace(/-/g, ' ')}</Link>
      };
    });
  };

  return (
    <Flex justify="space-between" className="mainHeader">
      <div className="headerData">
        <Breadcrumb
          items={[
            {title: <Link to="/">Dashboard</Link>},
            ...generateBreadcrumbs()
          ]}
        />
      </div>
      <Avatar />
    </Flex>
  );
};

export default MainHeader;
