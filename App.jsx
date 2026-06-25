import React, { createContext, useState } from 'react'
// import Greeting from './Greeting'
import Destructuringprops from './Destructuringprops'
import ExternalStyle from './ExternalStyle'
import ModuleStyle from './ModuleStyle'
import ObjectStyle from './ObjectStyle'
import FetchAPI from './FetchAPI'
import FetchApiTable from './FetchApiTable'
import UseRefHook from './UseRefHook'
import Form from './Context/Form'
import { Router, Routes } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Home from './Router/Home'
import About from './Router/About'
import Contact from './Router/Contact'
import Service from './Router/Service'
import Profile from './Router/Profile'
import { Link } from 'react-router-dom'
import WebDev from './Router/WebDev'
import AppDev from './Router/AppDev'
import UI_UX from './Router/UI/UI_UX'
import UserList from './Router/Params/UserList'
import UserDetails from './Router/Params/UserDetails'
import UseStatePrac from './Practce/UseStatePrac'
import ChatApp from './ChatApp'
import Pagination from './Pagination'
import APIIntegration from './APIIntegration'
import UserTable from './UserTable'

export const Pass = createContext();

export default function App() {
  // const name = "Ravi"
  // const city = "Hyder"
  // const age = 23

  // const name2= "shiva"
  // const city2 = "bglr"
  // const age2 = 22

  // const name3 ="Mohd"
  // const city3 = "chennnai"
  // const age3 = 21

  //  const[formData, setFormData]= useState(
  //   {name : "",
  //    mail : "",
  //    id : "",
  //    designation : "",
  //    phone :"",
  //    address :'',
  //    city :"",
  //   })  

  //   const [theme,setTheme] = useState("light")

  //   const handleChange = (e)=>{
  //     setFormData({
  //       ...formData,
  //       [e.target.name]: e.target.value,
  //     })
  //   } 
  //   const toggleTheme = ()=>{
  //     setTheme(theme === "light"?"dark":"light")
  //   }

  // const users = [
  //   {
  //     id: 2601,
  //     name: "Ravi",
  //     email :"ravipotnuru@gmail.com",
  //     phone : 6304984545,
  //     address : "Amerpet",
  //     city : "Hyderabad"
  //   },
  //   {
  //     id: 2602,
  //     name: "Komal",
  //     email :"Komal@gmail.com",
  //     phone : 63034384545,
  //     address : "Whitefield",
  //     city : "Bengaluru"
  //   },
  //   {
  //     id: 2603,
  //     name: "Kiran",
  //     email :"KLiran@gmail.com",
  //     phone : 7304984545,
  //     address : "Manipakam",
  //     city : "Chennai"
  //   },
  //   {
  //     id: 2604,
  //     name: "Raju",
  //     email :"raju@gmail.com",
  //     phone : 8704984545,
  //     address : "It Hub",
  //     city : "Mumbai"
  //   }
  // ]
  return (

      <BrowserRouter>
      <div className="cont">
        <UserTable/>
        {/* <APIIntegration/> */}
        {/* <Pagination/> */}
          {/* <div>
            <ChatApp/>
          </div> */}
        {/* <UseStatePrac/> */}
    {/* //   <BrowserRouter>
    //     <Routes>
    //       <Route path="/" element={<UserList users={users}/>}></Route>
    //       <Route path="/user/:id" element={<UserDetails users={users}/>}></Route>
    //     </Routes>
    //   </BrowserRouter> */}

      {/* <BrowserRouter>
        <div className="header">
          <div className='nav'>
          <Link className='nav-link' to={""}>Home</Link>
          <Link className='nav-link' to={"/about"}>About</Link>
          <Link className='nav-link' to={"/service"}>Service</Link>
          <Link className='nav-link' to={"/contact"}>Contact</Link>
          <Link className='nav-link' to={"/profile"}>Profile</Link>
          </div>
        </div>
        <Routes>
          <Route path='' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/service' element={<Service/>}>
            <Route path='Web-Development' element={<WebDev/>}></Route>
            <Route path='App-Development' element={<AppDev/>}></Route>
            <Route path='UI-UX' element={<UI_UX/>}></Route>
          </Route>
          <Route path='/profile' element={<Profile/>}/>
        </Routes>
      </BrowserRouter> */}
  {/* //     <Pass.Provider value={{formData,handleChange,theme,toggleTheme}}>
  //       <div className={theme}>
  //         <h1>Context Form</h1>
  //         <div className="main">
  //           <Form/>
  //         </div>
  //       </div>
  //     </Pass.Provider> */}
      {/* <FetchAPI/> */}
      {/* <FetchApiTable/> */}
      {/* <h2 style={{backgroundColor: "red"}}>Inline</h2> */}

      {/* <UseRefHook/> */}

         {/* <Destructuringprop s name={name} city={city} age={age}/>
       <Destructuringprops name={name2} city={city2} age={age2}/>
       <Destructuringprops name={name3} city={city3} age={age3}/> */}
    {/* <ExternalStyle/> */}
     {/* <h2>hello React {name}</h2>
     <Greeting first={name} second={name2} /> */}
    {/* <ObjectStyle/> */}
    {/* <ModuleStyle/> */}
    </div>
    </BrowserRouter>
  )
}















