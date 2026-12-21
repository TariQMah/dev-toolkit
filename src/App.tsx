import { lazy } from 'react';
import { createBrowserRouter, RouterProvider, type RouteObject } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import HomePage from '@/pages/HomePage';
import NotFoundPage from '@/pages/NotFoundPage';

const AllToolsPage = lazy(() => import('@/pages/AllToolsPage'));
const ToolPage = lazy(() => import('@/pages/ToolPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContributePage = lazy(() => import('@/pages/ContributePage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'tools', element: <AllToolsPage /> },
      { path: 'tools/:slug', element: <ToolPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contribute', element: <ContributePage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}
