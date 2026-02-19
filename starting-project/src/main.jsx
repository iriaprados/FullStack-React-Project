// Importat librerías de react 
import React from 'react'
import ReactDOM from 'react-dom/client'
import {RouterProvider, createBrowserRouter} from 'react-router-dom'; 
import NewPost, {action as newPostAction} from './routes/NewPost';
import Posts, {loader as postLoader} from './routes/Posts'
import RootLayout from './routes/RootLayout'; 
import PostDetails, {loader as postDetailLoader} from './routes/PostDetails';
import './index.css'

// Configurations for routes  
const router = createBrowserRouter([
  {path: "/", 
    element: <RootLayout/>, 
    children:[
      {path: "/", 
        element: <Posts />, 
        loader:postLoader,  
        children: [
          {path: "/create-post", element: <NewPost />, action: newPostAction}, 
          {path: "/:id", element: <PostDetails />, loader: postDetailLoader}
        ]
      },
    ],
  },
  
]); 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
