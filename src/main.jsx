import React from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import App from './App'
import NewPost from './components/NewPost'
import RootLayout from './routes/RootLayout'
import './index.css'

const x = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {path: '/', element: <App />},
      {path: '/new-post', element: <NewPost />}
    ]
  }  
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={x} />
  </React.StrictMode>
)
