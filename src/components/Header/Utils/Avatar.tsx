import {Flex, Avatar as AvatarAnt} from 'antd';
import React from 'react';

import useUserStore from '../../../store/userStore/userStore';

const Avatar: React.FC = () => {
  const {user, company} = useUserStore();

  const getInitials = (firstName: string, lastName: string) => {
    const firstInitial = firstName?.charAt(0) || '';
    const lastInitial = lastName?.charAt(0) || '';

    return `${firstInitial}${lastInitial}`.toUpperCase();
  };

  const avatarRender = getInitials(user?.firstName, user?.lastName);

  return (
    <Flex className="headUserInfo">
      <AvatarAnt
        className="userAvatar"
        size={{md: 32, lg: 42, xl: 48, xxl: 54}}
        style={{
          backgroundColor: '#fde3cf',
          color: '#f56a00',
          fontSize: avatarRender && avatarRender.length > 1 ? 20 : 30
        }}
      >
        {avatarRender ?? ''}
      </AvatarAnt>
      <Flex
        style={{flexDirection: 'column', marginLeft: '32px'}}
        align="flex-start"
      >
        <span
          style={{
            color: '#282A3A',
            font: 'normal normal 500 16px Montserrat',
            lineHeight: '120%',
            marginBottom: '5px'
          }}
        >
          {company?.companyName}
        </span>
        <span
          style={{
            color: '#777986',
            font: 'normal 500 12px Montserrat',
            lineHeight: '75%',
            display: 'inline-block'
          }}
        >
          {user.email}
        </span>
      </Flex>
    </Flex>
  );
};

export default Avatar;
