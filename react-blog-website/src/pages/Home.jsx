import React from 'react'
import Banner from '../components/Banner'
import BlogPage from '../components/BlogPage'
import SideBar from '../components/SideBar'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Banner/>
     <div className='max-w-7xl mx-auto'>
       <BlogPage />
     </div>
     <Footer /> 
    </div>
  )
}

export default Home