/* eslint-disable no-console */
import {CloseOutlined} from '@ant-design/icons';
import {Drawer, Flex} from 'antd';
import React from 'react';

import NoData from '../../components/NoData/NoData';

import SolutionBox from './SolutionBox';

const SolutionPopups: React.FC<{
  solutionDrawer: boolean;
  cOSolutions: any;
  onCancel: () => void;
  drawerTitle?: string;
}> = ({solutionDrawer, cOSolutions, onCancel, drawerTitle}) => {
  return (
    <Drawer
      open={solutionDrawer}
      onClose={onCancel}
      closable={false}
      title={<Flex style={{padding: '20px 0'}}>{drawerTitle}</Flex>}
      width="80%"
      rootClassName="custom-drawer"
      extra={<CloseOutlined onClick={onCancel} style={{cursor: 'pointer'}} />}
    >
      <Flex
        className="carbon_offset"
        style={{maxHeight: '100%', height: '100%'}}
      >
        {Array.isArray(cOSolutions) && cOSolutions?.length > 0 ? (
          <Flex style={{overflow: 'scroll', margin: '18px'}} vertical>
            {solutionDrawer &&
              cOSolutions?.map((item: any, index: number) => {
                return (
                  <Flex key={index} style={{height: '100%'}} vertical>
                    <div
                      style={{
                        font: 'normal 600 16px Montserrat',
                        margin:
                          index !== 0 ? '16px 0px 10px 6px' : '0px 0px 10px 6px'
                      }}
                      key={index}
                    >
                      {item?.label}
                    </div>
                    {item?.solutions?.map(
                      (solutions: any, keyIndex: number) => {
                        return (
                          <Flex style={{width: '100%'}} key={keyIndex}>
                            <SolutionBox item={solutions} index={index} />
                          </Flex>
                        );
                      }
                    )}
                  </Flex>
                );
              })}
          </Flex>
        ) : (
          <NoData />
        )}
      </Flex>
    </Drawer>
  );
};

export default SolutionPopups;
