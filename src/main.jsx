import React from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import NewPost, { action as newPostAction} from './routes/NewPost'
import RootLayout from './routes/RootLayout'
import './index.css'
import Posts, { loader as postsLoader } from './routes/Posts'
import PostDetail, { loader as postDetailsLoader } from './routes/PostDetails'
import PostDetails from './routes/PostDetails'

const x = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {     
        path: '/', 
        element: <Posts />,
        loader: postsLoader,
        children: [
          {
            path: '/new-post', 
            element: <NewPost />,
            action: newPostAction
          },
          {
            path: '/:id', 
            element: <PostDetails  />,
            loader: postDetailsLoader
          }
        ]
      }      
    ]
  }  
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={x} />
  </React.StrictMode>
)
