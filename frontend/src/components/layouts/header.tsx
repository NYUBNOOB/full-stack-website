import { Fragment } from 'react'
import { Flex, Layout, theme, Typography } from 'antd';

const { Header } = Layout;
const { Title } = Typography;

const HeaderComponent = () => {
  const { token } = theme.useToken();

  return (
    <Fragment>
      <Header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          padding: "0 16px",
          gap: 16,
          height: "auto",
          minHeight: 64,
          flexWrap: "wrap",
        }}
      >
        <Flex align="center" gap={8}>
          <Title level={4} style={{ color: token.colorBgBase, margin: 0, whiteSpace: 'nowrap' }} children="Excel Management Application" />
        </Flex>
      </Header>
    </Fragment>
  )
}

export default HeaderComponent