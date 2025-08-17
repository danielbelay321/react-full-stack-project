import { useState } from 'react'
import './App.css'
import axios from 'axios';
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ArticlesList from './pages/ArticlesList.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import Layout from './Layout.Jsx'
import { createBrowserRouter, RouterProvider,  } from 'react-router-dom'
import ArticleNotFound from './pages/ArticleNotFound.jsx'
import CreateAccountPage from './pages/CreateAccountPage.jsx';
import LoginPage from './pages/LoginPage.jsx';


const routes = [{
  path: '/',
  element: <Layout />,
  errorElement: <ArticleNotFound />,

  children: [{
      path: '/',
  element: <HomePage />
},
{
  path: '/about',
  element: <AboutPage />
},
{
  path: '/articles',
  element: <ArticlesList />
},
{
  path: 'articles/:name',
  element: <ArticlePage />,
    path: '/articles/:name', // -> /articles/learn-react
    element: <ArticlePage />,
    loader: async function() {
      const response = await axios.get('/api/articles/learn-node');
      const { upvotes, comments } = response.data;
      return { upvotes, comments };
    }

  },
  {
    path:'/create-account',
    element:<CreateAccountPage />
  },
  {
      path:'/login',
      element:<LoginPage />
 },
    ],
  },
];



const router = createBrowserRouter(routes)

function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>

  )
}

export default App
