import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx'
import Github, { gtihubInfoLoader } from './components/GitHub/GitHub.jsx'

//in createBrowserRouter funtion we take an array of all the list of objects which have paths.

//There are two ways to call components which are constant in every path, either call them in each path
//or return those constant components dynamically using "Outlet" from react-router-dom from App.jsx

//nesting of paths.
// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<App/>,
//     children:[{
//       path:'',
//       element:<Home/>
//     },{
//       path:'/about',
//       element:<About/>
//     },{
//       path:'/contact',
//       element:<Contact/>
//     },{
//       path:'/github',
//       element:<GitHub/>
//     }]
//   }
// ]) 



// second syntax of above code.
const router=createBrowserRouter(
  createRoutesFromElements(
   <Route path='/' element={<App/>}>
    <Route path='' element={<Home/>} />
    <Route path='about' element={<About/>} />
    <Route path='contact' element={<Contact/>} />
    <Route path='user/:userid' element={<User/>}/>
    {/*This is normal way of calling a component for api call*/}
    {/* <Route path='github' element={<Github/>} /> */}
    
    {/* for api calling we can optimise it by using Loader */}
    {/* In loader we can write api call itself */}
    <Route
      loader={gtihubInfoLoader}
      path='github' 
      element={<Github/>} />
   </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/> /*Take One Prop "router"*/
  </StrictMode>,
)
