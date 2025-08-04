import {Flex} from 'antd';
import React from 'react';

import noDataSvg from '../../assets/NoData.svg';

const NoData: React.FC<{isHome?: boolean; topMargin?: boolean}> = ({
  isHome = false,
  topMargin = false
}) => {
  return (
    <Flex
      align="center"
      gap="middle"
      justify="center"
      className={`noData ${
        isHome ? 'fullScreen' : topMargin ? 'topMargin' : ''
      }`}
    >
      <div className="container-no-data">
        <div className="css-dev-only-do-not-override-1hxy43u ant-empty ant-empty-normal">
          <div className="ant-empty-image">
            <img src={noDataSvg} alt="No data" />
          </div>
          <div className="ant-empty-description">No data</div>
        </div>
      </div>
    </Flex>
  );
};

export default NoData;
