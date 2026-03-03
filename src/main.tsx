import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.tsx';
import Home from './pages/Home.tsx';
import Notfound from './pages/Notfound.tsx';

import Pages from './pages/Pages.tsx';
import Page from './pages/page.tsx';




const router = createBrowserRouter([
  { path: '/', element: <Home /> ,
errorElement: <Notfound/>
  },      
   
  { path: '/pages', element: <Pages />,
children: [ 

{path: '/pages/:id', element: <Page />}

]


   },      
])  

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App></App>
    <RouterProvider router={router} />
  </StrictMode>,
)


