import { Component, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from './Root/Root.jsx';
import Home from './Root/Home.jsx';
import Mobaile from './Root/Mobaile.jsx';
import About from './Root/About.jsx';
import Laptop from './Root/Laptop.jsx';
import LaptopDetails from './Root/LaptopDetails.jsx';

const postData = 
  fetch('https://jsonplaceholder.typicode.com/posts')
  .then(res => res.json())



const router =createBrowserRouter([
  {
    path : "",
    Component : Root,
    children :
    [
        {
          index: true,
          Component: Home
        },
        {
          path: '/mobaile',
          element: <Mobaile />
        },
        {
          path : '/about',
          loader: async () =>await fetch("https://jsonplaceholder.typicode.com/users") ,
          Component : About
        },
        {
          path:'/laptop',
          element : <Suspense fallback={<h1>Loading Data.........</h1>}>
            <Laptop postData={postData}></Laptop>
          </Suspense>
        },
        {
          path:'/laptop/:laptopId',
          loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.laptopId}`),
          element:<LaptopDetails/>
        }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   {/* <RouterProvider router={router}></RouterProvider> */}
   <App/>
  </StrictMode>,
)
