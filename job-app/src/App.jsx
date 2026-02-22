import { useState,useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Apply from './pages/Apply'
import Application from './pages/Application'
import Recruiter from './components/Recruiter'
import { Appcontext } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'
import ManageJobs from './pages/ManageJobs'
import ViewApplication from './pages/ViewApplication'
import 'quill/dist/quill.snow.css'
function App() {
  const {showrecruiter}=useContext(Appcontext)
  return (
    <div>
      <Recruiter/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/apply/:id' element={<Apply/>}/>
        <Route path='/applications' element={<Application/>}/>
        <Route path='/dashboard' element={<Dashboard/>}>
          <Route path='add-job' element={<AddJob/>}/>
          <Route path='manage-job' element={<ManageJobs/>}/>
          <Route path='view-application' element={<ViewApplication/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App
