import React from 'react'
import Navbar from '../components/Navbar'
import Job from '../components/Job'
import Main from '../components/Main'
import Download from '../components/Download'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Main/>
        <Job/>
        <Download/>
        <Footer/>
    </div>
  )
}

export default Home