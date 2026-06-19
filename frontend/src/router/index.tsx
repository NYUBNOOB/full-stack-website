import { useRoutes } from 'react-router-dom'
import { UserPage } from '@/pages/user/user-page';
import Layout from '@/components/layouts/layout';

export const Router = () => {
  const element = useRoutes([
    {
      element: <Layout />,
      children: [
        {
          path: "user",
          element: <UserPage />
        }
      ]
    }
  ])
  return element;
};

