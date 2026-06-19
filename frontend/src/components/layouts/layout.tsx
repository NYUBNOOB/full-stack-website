import { Layout as AntLayout } from 'antd';
import HeaderComponent from './header';
import ContentComponent from './content';
import type { FC } from 'react';
import { Outlet } from 'react-router-dom';

const Layout: FC = () => {
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <HeaderComponent />
      <ContentComponent>
        <Outlet />
      </ContentComponent>
    </AntLayout>
  )
}

export default Layout