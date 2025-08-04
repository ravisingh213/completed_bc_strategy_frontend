/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {useAuth0} from '@auth0/auth0-react';
import {LoadScriptNext} from '@react-google-maps/api';
import {Layout, message} from 'antd';
import {jwtDecode} from 'jwt-decode';
import React, {useEffect, useState} from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';

import CollapseSIdeNav from './CollapseSIdeNav';
import MainHeader from './components/Header/MainHeader';
import Loader from './components/Loader/Loader';
import BottomMenu from './components/Menu/BottomMenu';
import LogoMenu from './components/Menu/LogoMenu';
import Menu from './components/Menu/Menu';
import {useAuthToken} from './hooks/useAuthToken/useAuthToken';
import CarbonCreditManager from './pages/exploreSolution/carbonCreditManager/carbonCreditManager';
import CarbonOffsetSolutionManager from './pages/exploreSolution/carbonOffsetSolutionManager/carbonOffsetSolutionManager';
import ESGServiceManager from './pages/exploreSolution/ESGServiceManager/ESGServiceManager';
import ActionItem from './pages/master/exploreSolutionMaster/actionItem/ActionItem';
import ExplorePillar from './pages/master/exploreSolutionMaster/pillarMaster/ExplorePillar';
import ProjectMaster from './pages/master/exploreSolutionMaster/projectMaster/ProjectMaster';
import ProjectMasterForm from './pages/master/exploreSolutionMaster/projectMaster/ProjectMasterForm';
import ProjectType from './pages/master/exploreSolutionMaster/projectType/ProjectType';
import AddQuestion from './pages/master/question/AddQuestion';
import {
  Framework,
  Kpi,
  Pillars,
  QuestionManager,
  Stakeholders,
  TemplateManager,
  Analytics,
  CampaignManager,
  TemplateBuilder,
  Tracking,
  CarbonCredit,
  CarbonOffsetSolution,
  ESGService,
  ProjectDetails,
  SDGPriorities,
  TargetSetting,
  NetZeroSimulator,
  AddSDG,
  NetZeroPlan
} from './pages/pages';
import './App.scss';
import useUserStore from './store/userStore/userStore';

const App: React.FC = () => {
  const [, contextHolder] = message.useMessage();
  const {Header, Sider, Content} = Layout;
  const [openKeys, setOpenKeys] = useState<string[]>(['master']);
  const [collapsed, setCollapsed] = useState(false);
  const {userToken} = useAuthToken();
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  console.log('hasPermission:', hasPermission);
  const arrowDirection = collapsed ? 'right' : 'left';

  const {isLoading, error, loginWithRedirect, user, logout} = useAuth0();
  console.log('user:', user);

  const {
    isLoading: userLoading,
    error: userError,
    company,
    fetchUser,
    fetchCompanyDetails
  } = useUserStore();

  const googleMapsApiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY ?? '';

  const validateToken = (token: string) => {
    try {
      const decodedToken: any = jwtDecode(token);
      const currentTime = Math.floor(Date.now() / 1000);
      if (decodedToken.exp < currentTime) {
        throw new Error('Token is expired');
      }

      return true;
    } catch (error) {
      console.error('Token validation error:', error);

      return false;
    }
  };

  useEffect(() => {
    const hasStrategyPermission = user?.auth0Permission?.some((i: string) => {
      return i === 'strategy';
    });
    const fetchData = async () => {
      try {
        if (userToken) {
          const userInfo: any = await fetchUser(userToken);
          if (userInfo?.data.company) {
            await fetchCompanyDetails(userInfo?.data.company).then(() => {
              setHasPermission(true);
            });
          }
        }
      } catch (error: any) {
        console.error('Error fetching user & company details:', error);
        await loginWithRedirect({
          appState: {
            returnTo: window.location.pathname
          }
        });
      }
    };
    if (hasStrategyPermission !== undefined) {
      if (hasStrategyPermission) {
        void fetchData();
      } else {
        void message.error(
          'You don\'t have permission to access this platform',
          5,
          () => {
            logout({logoutParams: {returnTo: window.location.origin}})
              .then(() => {})
              .catch(() => {});
            localStorage.removeItem('isLogged');
            localStorage.removeItem('token');
          }
        );
      }
    }
  }, [userToken]);

  const showSessionExpiredSnackbar = () => {
    let countdown = 5;
    const snackbarKey = 'session-expired';

    void message.info({
      content: `Your session is expired. Logging out in ${countdown} seconds...`,
      key: snackbarKey,
      duration: 5
    });

    const interval = setInterval(() => {
      countdown -= 1;
      void message.info({
        content: `Your session is expired. Logging out in ${countdown} seconds...`,
        key: snackbarKey,
        duration: 5
      });

      if (countdown <= 0) {
        clearInterval(interval);
        void loginWithRedirect({
          appState: {returnTo: window.location.pathname}
        });
      }
    }, 1000);
  };

  const checkTokenAndRedirect = () => {
    if (userToken && !validateToken(userToken)) {
      showSessionExpiredSnackbar();
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      checkTokenAndRedirect();
    }, 120000);

    return () => {
      clearInterval(interval);
    };
  }, [userToken, loginWithRedirect]);

  if (error) {
    return (
      <div>
        <div>Oops... {error.message}</div>
        <div>Please login again.</div>
      </div>
    );
  }

  console.log(
    '(!userToken || userLoading) && !hasPermission:',
    (!userToken || userLoading) && !hasPermission,
    !userToken || userLoading,
    !hasPermission
  );

  return !hasPermission ? (
    <Loader isHome />
  ) : (
    <LoadScriptNext googleMapsApiKey={googleMapsApiKey} libraries={['places']}>
      <Layout className="main">
        {contextHolder}
        <Sider
          className="sideNavContainer"
          collapsible={true}
          collapsed={collapsed}
          onCollapse={(value) => {
            setCollapsed(value);
          }}
          trigger={<CollapseSIdeNav arrowDirection={arrowDirection} />}
        >
          <LogoMenu />
          <Menu setOpenKeys={setOpenKeys} openKeys={openKeys} />
          <BottomMenu setOpenKeys={setOpenKeys} openKeys={openKeys} />
        </Sider>
        <Layout>
          <Header className="header">
            <MainHeader />
          </Header>
          <Content className="mainContent">
            <Routes>
              <Route
                path="/"
                element={
                  <Navigate to={'/StakeholderEngagement/TemplateBuilder'} />
                }
              />
              <Route path="/Master">
                <Route path="Stakeholders" element={<Stakeholders />} />
                <Route path="Framework" element={<Framework />} />
                <Route path="Pillars" element={<Pillars />} />
                <Route path="Kpi" element={<Kpi />} />
                <Route path="ManageQuestions" element={<QuestionManager />} />
                <Route path="AddQuestion" element={<AddQuestion />} />
              </Route>
              <Route path="/ExploreSolutionMaster">
                <Route path="ExplorePillar" element={<ExplorePillar />} />
                <Route path="ProjectType" element={<ProjectType />} />
                <Route path="ActionItem" element={<ActionItem />} />
                <Route path="ProjectMaster" element={<ProjectMaster />} />
                <Route
                  path="ProjectMaster/ProjectMasterForm"
                  element={<ProjectMasterForm />}
                />
              </Route>
              <Route path="/StakeholderEngagement">
                <Route path="TemplateBuilder" element={<TemplateBuilder />} />
                <Route path="TemplateManager" element={<TemplateManager />} />
                <Route path="CampaignManager" element={<CampaignManager />} />
                <Route path="Tracking" element={<Tracking />} />
                <Route path="Analytics" element={<Analytics />} />
              </Route>
              <Route path="/ExploreSolution">
                <Route path="ESGService" element={<ESGService />} />
                <Route
                  path="CarbonOffsetSolution"
                  element={<CarbonOffsetSolution />}
                />
                <Route path="CarbonCredit" element={<CarbonCredit />} />
              </Route>
              <Route
                path="/ExploreSolution/ESGService/Project-Details"
                element={<ProjectDetails />}
              />
              <Route
                path="/ExploreSolution/CarbonOffsetSolution/Project-Details"
                element={<ProjectDetails />}
              />
              <Route
                path="/ExploreSolution/CarbonCredit/Project-Details"
                element={<ProjectDetails />}
              />
              <Route
                path="/ExploreSolution/ESGService/Esg-Service-view"
                element={<ESGServiceManager />}
              />
              <Route
                path="/ExploreSolution/CarbonOffsetSolution/Carbon-Offset-View"
                element={<CarbonOffsetSolutionManager />}
              />
              <Route
                path="/ExploreSolution/CarbonCredit/Carbon-Credits-View"
                element={<CarbonCreditManager />}
              />
              <Route path="Analytics" element={<Analytics />} />
              <Route path="/PriorityMaster" element={<AddSDG />} />
              <Route path="/SdgPriorities" element={<SDGPriorities />} />
              <Route path="/NetZeroTarget" element={<TargetSetting />} />
              <Route path="/NetZeroSimulator" element={<NetZeroSimulator />} />
              <Route path="/StrategyBuilder">
                <Route path="NetZeroPlan" element={<NetZeroPlan />} />
              </Route>
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </LoadScriptNext>
  );
};

export default App;
