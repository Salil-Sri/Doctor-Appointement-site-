import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Doctors from './pages/doctors'
import Contact from './pages/contact'
import Login from './pages/Login'
import MyAppointements from './pages/MyAppointements'
import MyProfile from './pages/MyProfile'
import Appointement from './pages/Appointement'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar/>
       <Routes>
        <Route path='/' element = {<Home/>}/>
        <Route path='/about' element = {<About/>}/>
        <Route path='/doctors' element = {<Doctors/>}/>
        <Route path='/contact' element = {<Contact/>}/>
        <Route path='/doctors/:speciality' element = {<Doctors/>}/>
        <Route path='/login' element = {<Login/>}/>
        <Route path='/my-appointements' element = {<MyAppointements/>}/>
        <Route path='/my-profile' element = {<MyProfile/>}/>
        <Route path='/appointement/:docid' element = {<Appointement/>}/>
       </Routes>
       <Footer/>
    </div>
  )
}

export default App