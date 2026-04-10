import { Component, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Mobiles from './Components/Mobiles/Mobiles.jsx';
import laptops from './Components/Laptops/laptops.jsx';
import Users from './Components/Users/Users.jsx';
import User2 from './Components/Users/User2.jsx';
import UserDetail from './Components/UserDetails/UserDetail.jsx';
import Posts from './Components/Posts/Posts.jsx';
import PostDetail from './Components/PostDetaail/PostDetail.jsx';


const getUserData = fetch('https://jsonplaceholder.typicode.com/users/1/todos').then(res=>res.json())

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {
        index:true, Component: Home
      },
      {
        path:"Mobiles", Component: Mobiles
      },
      {
        path:"Laptops", Component:laptops
      },
      {
        path: "users",
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users
      },
      {
        path: "User2",
        element: <Suspense fallback={<span>Loading....</span>}>
              <User2 getUserData={getUserData}></User2>
        </Suspense> 
      }  ,
      {
        path:"users/:userId",
        loader: ({params})=>   
          
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`), 
        Component: UserDetail
      },
      {
        path:"posts",
        loader:()=>fetch(`https://jsonplaceholder.typicode.com/posts`),
        Component: Posts,
      },
      {
        path: "posts/:postId",
        loader:({params})=>fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetail
      }
        
      
    ]

  },
  {
    path:"about", 
    element: <div>About me</div>
  }, 
  {
    path: "app",
    Component: App
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
