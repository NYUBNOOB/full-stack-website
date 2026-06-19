import { ConfigProvider } from 'antd';
import { Router } from './router';

export const App = () => {

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1677ff",
          fontFamily: "'PSU STiDti', sans-serif",
        },
      }}
    >
      <Router />
    </ConfigProvider>
  );
};