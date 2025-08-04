/* eslint-disable max-len */
import {CaretDownOutlined, CaretUpOutlined} from '@ant-design/icons';
import {Menu as MenuAnt, MenuProps} from 'antd';
import React, {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {Link, useLocation, useNavigate} from 'react-router-dom';

import {ReactComponent as Admin} from '../../assets/icons/Admin.svg';
import {ReactComponent as Arrow} from '../../assets/icons/Arrow.svg';
import {ReactComponent as Bulb} from '../../assets/icons/Bulb.svg';
import {ReactComponent as NetZeroSimulator} from '../../assets/icons/NetZeroSimulator.svg';
import {ReactComponent as Priority} from '../../assets/icons/Priority.svg';
import {ReactComponent as Target} from '../../assets/icons/Target.svg';
import {ReactComponent as Stakeholder} from '../../assets/icons/User.svg';
import {LabelConstants} from '../../constants/enums';
import useIsAdminFind from '../../hooks/useIsAdminFind/UseIsAdminFind';
import TranslatedText from '../../libraries/I18N/TranslatedText';
import useUserStore from '../../store/userStore/userStore';

const Menu: React.FC<{
  setOpenKeys: React.Dispatch<React.SetStateAction<string[]>>;
  openKeys: string[];
}> = ({setOpenKeys, openKeys}) => {
  const {user} = useUserStore();
  const navigate = useNavigate();
  const location = useLocation();
  const {t} = useTranslation();

  const isAdmin = useIsAdminFind(user);

  const sideNav = [
    {
      key: 'Master',
      icon: <Admin className="icon" style={{textAlign: 'center'}} />,
      label: <TranslatedText translationKey={t(LabelConstants.MASTER)} />,
      route: '/Master',
      disabled: false,
      hidden: !isAdmin,
      children: [
        {
          key: 'Stakeholders',
          label: (
            <Link to={'/Master/Stakeholders'}>
              <TranslatedText translationKey={t(LabelConstants.STAKEHOLDERS)} />
            </Link>
          )
        },
        {
          key: 'Framework',
          label: (
            <Link to={'/Master/Framework'}>
              <TranslatedText translationKey={t(LabelConstants.FRAMEWORKS)} />
            </Link>
          )
        },
        {
          key: 'Pillars',
          label: (
            <Link to={'/Master/Pillars'}>
              <TranslatedText translationKey={t(LabelConstants.PILLARS)} />
            </Link>
          )
        },
        {
          key: 'Kpi',
          label: (
            <Link to={'/Master/Kpi'}>
              <TranslatedText translationKey={t(LabelConstants.KPI)} />
            </Link>
          )
        },

        {
          key: 'ManageQuestions',
          label: (
            <Link to={'/Master/ManageQuestions'}>
              <TranslatedText translationKey="Manage Questions" />
            </Link>
          )
        }
      ]
    },
    {
      key: 'ExploreSolutionMaster',
      icon: <Admin className="icon" style={{textAlign: 'center'}} />,
      label: 'Explore Solution Master',
      route: '/ExploreSolutionMaster',
      disabled: false,
      hidden: !isAdmin,
      children: [
        {
          key: 'ExplorePillar',
          label: (
            <Link to={'/ExploreSolutionMaster/ExplorePillar'}>
              <TranslatedText translationKey="Pillar" />
            </Link>
          )
        },
        {
          key: 'ProjectType',
          label: (
            <Link to={'/ExploreSolutionMaster/ProjectType'}>
              <TranslatedText translationKey="Project Type" />
            </Link>
          )
        },
        {
          key: 'ActionItem',
          label: (
            <Link to={'/ExploreSolutionMaster/ActionItem'}>
              <TranslatedText translationKey="Action Item" />
            </Link>
          )
        },
        {
          key: 'ProjectMaster',
          label: (
            <Link to={'/ExploreSolutionMaster/ProjectMaster'}>
              <TranslatedText translationKey="Project Master" />
            </Link>
          )
        }
      ]
    },
    {
      key: 'PriorityMaster',
      icon: <Admin className="icon" />,
      label: <TranslatedText translationKey="Priority Master" />,
      route: '/PriorityMaster',
      disabled: false,
      hidden: !isAdmin,
      ...(isAdmin ? {} : {children: []})
    },
    {
      key: 'StakeholderEngagement',
      icon: <Stakeholder className="icon" />,
      label: <TranslatedText translationKey="Stakeholder Engagement" />,
      route: '/StakeholderEngagement',
      disabled: false,
      children: [
        {
          key: 'TemplateBuilder',
          label: (
            <Link to={'/StakeholderEngagement/TemplateBuilder'}>
              <TranslatedText translationKey="Create Your Template" />
            </Link>
          )
        },
        {
          key: 'TemplateManager',
          label: (
            <Link to={'/StakeholderEngagement/TemplateManager'}>
              <TranslatedText translationKey="Template Manager" />
            </Link>
          )
        },
        {
          key: 'CampaignManager',
          label: (
            <Link to={'/StakeholderEngagement/CampaignManager'}>
              <TranslatedText translationKey="My Campaign" />
            </Link>
          )
        },
        {
          key: 'Tracking',
          label: (
            <Link to={'/StakeholderEngagement/Tracking'}>
              <TranslatedText translationKey="Campaign Tracker" />
            </Link>
          )
        }
      ]
    },
    {
      key: 'SdgPriorities',
      icon: <Priority className="icon" />,
      label: <TranslatedText translationKey="My SDG Priorities" />,
      route: '/SdgPriorities',
      disabled: false
    },
    {
      key: 'NetZeroTarget',
      icon: <Target className="icon" style={{textAlign: 'center'}} />,
      label: <TranslatedText translationKey="My Net Zero Target" />,
      route: '/NetZeroTarget',
      disabled: false
    },
    {
      key: 'NetZeroSimulator',
      icon: <NetZeroSimulator className="icon" style={{textAlign: 'center'}} />,
      label: <TranslatedText translationKey="Net Zero Simulator" />,
      route: '/NetZeroSimulator',
      disabled: false
    },
    {
      key: 'ExploreSolutions',
      icon: <Bulb className="icon" />,
      label: <TranslatedText translationKey="Explore Solutions" />,
      route: '/ExploreSolution',
      disabled: false,
      children: [
        {
          key: 'ESGService',
          label: (
            <Link to={'/ExploreSolution/ESGService'}>
              <TranslatedText translationKey="ESG Services" />
            </Link>
          )
        },
        {
          key: 'CarbonOffsetSolution',
          label: (
            <Link to={'/ExploreSolution/CarbonOffsetSolution'}>
              <TranslatedText translationKey="Decarbonization Solutions" />
            </Link>
          )
        },
        {
          key: 'CarbonCredit',
          label: (
            <Link to={'/ExploreSolution/CarbonCredit'}>
              <TranslatedText translationKey="Carbon Credits" />
            </Link>
          )
        }
        // {
        //   key: 'carbon-credits-view',
        //   label: (
        //     <Link to={'/carbon-credits-view'}>
        //       <TranslatedText translationKey="Carbon credit view" />
        //     </Link>
        //   ),
        //   hidden: true
        // },
        // {
        //   key: 'carbon-offset-view',
        //   hidden: true,
        //   label: (
        //     <Link to={'/carbon-offset-view'}>
        //       <TranslatedText translationKey="Carbon offset view" />
        //     </Link>
        //   )
        // },
        // {
        //   key: 'esg-service-view',
        //   label: (
        //     <Link to={'/esgService-view'}>
        //       <TranslatedText translationKey="Esg Service view" />
        //     </Link>
        //   ),
        //   hidden: true
        // }
      ]
    },
    {
      key: 'StrategyBuilder',
      icon: <Arrow className="icon" />,
      label: <TranslatedText translationKey="My Net Zero Strategy" />,
      route: '/StrategyBuilder',
      disabled: false,
      children: [
        {
          key: 'NetZeroPlan',
          label: (
            <Link to={'/StrategyBuilder/NetZeroPlan'}>
              <TranslatedText translationKey="Planning" />
            </Link>
          )
        },
        {
          key: 'Impact',
          label: (
            <Link
              to={
                'https://www.figma.com/proto/P4AzGUpoMnK791PDhlW5iR/Bharat-Carbon?node-id=4611-14291&t=0vKqg62cIOeL6Mgz-0&scaling=min-zoom&content-scaling=fixed&page-id=33%3A6671&starting-point-node-id=1680%3A5269'
              }
              target="_blank"
            >
              <TranslatedText translationKey="Progress" />
            </Link>
          )
        }
      ]
    }
  ];

  useEffect(() => {
    const path = location.pathname;
    const matchedNavItem = sideNav.find((item) => path.startsWith(item.route));

    if (matchedNavItem) {
      setOpenKeys([matchedNavItem.key]);
    }
  }, [location.pathname, setOpenKeys]);

  const handleRedirect = ({key}: {key: string}) => {
    const route = sideNav.find((item) => item.key === key)?.route ?? '';
    if (route) {
      navigate(route);
    }
  };

  const onOpenChange: MenuProps['onOpenChange'] = (keys) => {
    const lastKey = keys[keys.length - 1];
    keys.shift();

    setOpenKeys(keys.length > 0 ? keys : [lastKey]);
  };

  return (
    <div className="topMenu">
      <span className="menuTopTitle">Main Menu</span>
      <MenuAnt
        mode="inline"
        items={sideNav}
        onClick={handleRedirect}
        openKeys={openKeys}
        onOpenChange={onOpenChange}
        expandIcon={({isOpen}) => {
          return isOpen ? <CaretUpOutlined /> : <CaretDownOutlined />;
        }}
        selectedKeys={location.pathname.split('/')}
        className="menu"
        triggerSubMenuAction="click"
      />
    </div>
  );
};

export default Menu;
