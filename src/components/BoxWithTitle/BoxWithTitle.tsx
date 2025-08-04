/* eslint-disable no-console */
import {Flex} from 'antd';
import React, {useState} from 'react';

import {ReactComponent as ThreeDotIcon} from '../../assets/icons/ThreeDotIcon.svg';
import SolutionPopups from '../../pages/NetZeroSimulator/SolutionPopups';

const BoxWithTitle: React.FC<{
  title: string;
  content: any;
  threeDot?: boolean;
  viewSolutions?: boolean;
  cOSolutions?: any;
  dataId?: any;
}> = ({
  title = '',
  content,
  threeDot = false,
  viewSolutions = false,
  cOSolutions
  // dataId
}) => {
  const [solutionDrawer, setSolutionDrawer] = useState<boolean>(false);

  const onCancel = () => {
    setSolutionDrawer(false);
  };

  return (
    <Flex
      style={{
        border: '1px solid #D2D4DA',
        borderRadius: '10px',
        height: '100%'
      }}
      vertical
    >
      <Flex
        style={{
          height: '50px',
          width: '100%',
          borderBottom: '1px solid #D2D4DA',
          backgroundColor: '#F3F4F8',
          alignItems: 'center',
          borderTopLeftRadius: '10px',
          borderTopRightRadius: '10px',
          padding: '16px 20px',
          font: 'normal 700 14px Montserrat',
          color: '#282A3A',
          lineHeight: '120%'
        }}
        justify="space-between"
      >
        {title}
        {viewSolutions && (
          <div
            style={{
              color: '#282A3A',
              font: 'normal 500 14px Montserrat',
              lineHeight: '120%',
              textDecorationLine: 'underline',
              textDecorationStyle: 'solid',
              textDecorationSkipInk: 'none',
              textDecorationThickness: 'auto',
              textUnderlineOffset: 'auto',
              textUnderlinePosition: 'from-font',
              cursor: 'pointer'
            }}
            onClick={() => {
              setSolutionDrawer(true);
            }}
          >
            View Solutions
          </div>
        )}
        <SolutionPopups
          solutionDrawer={solutionDrawer}
          cOSolutions={cOSolutions}
          onCancel={onCancel}
          drawerTitle={`Recommended ${title} Solutions`}
        />

        {threeDot && <ThreeDotIcon />}
      </Flex>
      <Flex style={{height: '100%', width: '100%'}}>{content}</Flex>
    </Flex>
  );
};

export default BoxWithTitle;
