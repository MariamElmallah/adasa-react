
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Componants/Layout/Layout';
import Home from './Componants/Home/Home';
import NotFound from './Componants/NotFound/NotFound';
import Blog from './Componants/Blog/Blog';
import About from './Componants/About/About';
import PostDetails from './Componants/PostDetails/PostDetails';



const router =createBrowserRouter([
  {path:"",element:<Layout/>,children:[
{index:true ,element:<Home/>},
{path:"blog" ,element:<Blog/>},
{path:"blog/:slug" ,element:<PostDetails/>},
{path:"about",element:<About/>},
{ path:"*",element:<NotFound/>},
  ]}
])

function App() {
  

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
