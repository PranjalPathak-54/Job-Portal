import React, { useContext,useState,useEffect } from 'react'
import { Appcontext } from '../context/AppContext'
import { assets, JobCategories, JobLocations, jobsData } from '../assets/assets'
import Card from './Card'
import Download from './Download'
const Job = () => {
  const {isSearched,searchFilter,setsearchFilter,jobs}=useContext(Appcontext)
  const [showfilter,setshowfilter]=useState(false)
  const [currentPage,setcurrentPage]=useState(1)
  const [selectcategory,setselectcategory]=useState([])
  const [selectlocation,setselectlocation]=useState([])
  const [filteredjobs,setfilteredjobs]=useState(jobs)
  const handleCategory=(category)=>{
    setselectcategory(prev=>prev.includes(category)?prev.filter(c=>c!==category):[...prev,category])
  }
  const handleLocation=(location)=>{
    setselectlocation(prev=>prev.includes(location)?prev.filter(c=>c!==location):[...prev,location])
  }
  useEffect(()=>{
    const matchescategory=job=>selectcategory.length===0||selectcategory.includes(job.category)
    const matcheslocation=job=>selectlocation.length===0||selectlocation.includes(job.location)
    const matchestitle=job=>searchFilter.title===''||job.title.toLowerCase().includes(searchFilter.title.toLowerCase())
    const matchesSearchLocation=job=>searchFilter.Location===''||job.location.toLowerCase().includes(searchFilter.Location.toLowerCase())
    const newFilteredJobs=jobs.slice().reverse().filter(
        job=>matchescategory(job) && matcheslocation(job) && matchestitle(job) && matchesSearchLocation(job)
    )
    setfilteredjobs(newFilteredJobs)
    setcurrentPage(1)
  },[jobs,selectcategory,selectlocation,searchFilter])
  return (
    <div className='container 2xl:px-20 mx-auto flex flex-col lg:flex-row max-lg:space-y-8 py-8'>
        <div className='w-full lg:w-1/4 bg-white px-4'>
           {isSearched && (searchFilter.title!==""||searchFilter.Location!=="")&&(
            <>
              <h3 className='font-medium text-lg mb-4'>Current Search</h3>
              <div className='mb-4 text-gray-600'>
                {searchFilter.title && (
                    <span className='inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded'>
                      {searchFilter.title}
                      <img onClick={e=>setsearchFilter(prev=>({...prev,title:''}))} src={assets.cross_icon} className='cursor-pointer'/>
                    </span>
                )}
                {searchFilter.Location && (
                    <span className='ml-2 inline-flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-1.5 rounded'>
                      {searchFilter.Location}
                      <img onClick={e=>setsearchFilter(prev=>({...prev,Location:''}))} src={assets.cross_icon} className='cursor-pointer'/>
                    </span>
                )}
              </div>
            </>
           )}
           <button onClick={e=>setshowfilter(prev=>!prev)} className='px-5 py-1.5 rounded border border-gray-400 lg:hidden'>
            {showfilter ? 'Close':'Filters'}
           </button>
           <div className={showfilter?"":"max-lg:hidden"}>
            <h4 className='font-medium text-lg py-4'>Search Categories</h4>
            <ul className='space-y-4 text-gray-600'>
              {
                JobCategories.map((category,index)=>(
                  <li className='flex gap-3 items-center' key={index}>
                    <input className='scale-125' type='checkbox' onChange={()=>handleCategory(category)} checked={selectcategory.includes(category)} name='' id=''/>
                    {category}
                  </li>
                ))
              }
            </ul>
           </div>
           <div className={showfilter?"":"max-lg:hidden"}>
            <h4 className='font-medium text-lg py-4'>Search By Location</h4>
            <ul className='space-y-4 text-gray-600'>
              {
                JobLocations.map((category,index)=>(
                  <li className='flex gap-3 items-center' key={index}>
                    <input className='scale-125' type='checkbox' onChange={()=>handleLocation(category)} checked={selectlocation.includes(category)} name='' id=''/>
                      {category}
                  </li>
                ))
              }
            </ul>
           </div>
        </div>
        <section className='w-full lg:w-3/4 text-gray-800 max-lg:px-4'>
             <h3 className='font-medium text-3xl py-2' id='job-list'>Latest Jobs</h3>
             <p className='mb-8'>Get your desired jobs in your dream companies</p>
             <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'>
                {filteredjobs.slice((currentPage-1)*6,currentPage*6).map((job,index)=>(
                  <Card key={index} job={job}/>
                ))}
             </div>
             {filteredjobs.length>0 && (
              <div className='flex items-center justify-center space-x-2 mt-10'>
                <a href='#job-list'>
                  <img onClick={()=>setcurrentPage(Math.max(currentPage-1))} src={assets.left_arrow_icon}/>
                </a>
                {Array.from({length:Math.ceil(filteredjobs.length/6)}).map((_,index)=>(
                  <a key={index} href='#job-list'>
                    <button onClick={()=>setcurrentPage(index+1)}className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded ${currentPage===index+1?'bg-blue-100 text-blue-500':'text-gray-500'}`}>{index +1}</button>
                  </a>
                ))}
                <a href='#job-list'>
                  <img onClick={()=>setcurrentPage(Math.min(currentPage+1,Math.ceil(filteredjobs.length/6)))} src={assets.right_arrow_icon}/>
                </a>
              </div>
             )}
        </section>
    </div>
  )
}

export default Job;