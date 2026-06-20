import 'bootstrap/dist/css/bootstrap.min.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import App from './App.tsx';
import Notfound from './pages/Notfound.tsx';
import Pages from './pages/Pages.tsx';
import './index.css';
import Page from './pages/Page.tsx';



const router = createBrowserRouter([
  { 
    path: '/', 
    // ✅ Redirects from / to /pages automatically
    element: <Navigate to="/pages" replace />, 
    errorElement: <Notfound />
  }, 
  { 
    path: '/pages', 
    element: <Pages />,
    children: [ 
      // ✅ Note: In children, paths are usually relative
      // Change '/pages/:id' to ':id' to avoid path nesting errors
      { path: ':id', element: <Page /> }
    ]
  },      
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <RouterProvider router={router} />
  <BrowserRouter>
    <App />
  </BrowserRouter>
  </StrictMode>,
)


