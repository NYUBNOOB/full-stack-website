
import { Layout as AntLayout, theme } from 'antd';
import type { FC, ReactNode } from 'react';

const { Content } = AntLayout;

interface ContentComponentProps {
  children: ReactNode;
}

const ContentComponent: FC<ContentComponentProps> = ({
  children,
}) => {

  const { token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Content
      style={{
        margin: 16,
        padding: 24,
        minHeight: 280,
        background: colorBgContainer,
        borderRadius: borderRadiusLG,
      }}
    >
      {children}
    </Content>
  )
}

export default ContentComponent