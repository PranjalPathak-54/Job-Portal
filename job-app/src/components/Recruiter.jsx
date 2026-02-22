import React, { useState, useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import { Appcontext } from '../context/AppContext'
const Recruiter = () => {
  const [recruiter,setrecruiter]=useState('Login')
  const [name,setname]=useState('')
  const [password,setpassword]=useState('')
  const [email,setemail]=useState('')
  const [image,setimage]=useState(null)
  const [istextdata,setistextdata]=useState(false)
  const {showrecruiter,setshowrecruiter}=useContext(Appcontext)
  const onSubmitHandle=async(e)=>{
    e.preventDefault();
    if(recruiter=='Sign Up' && !istextdata){
        setistextdata(true)
    }
  }
  useEffect(()=>{
     document.body.style.overflow='hidden'
     return ()=>document.body.style.overflow='unset'
  },[])
  return showrecruiter ? (
    <div className='absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
        <form onSubmit={onSubmitHandle} className='relative bg-white p-10 rounded-xl text-slate-500' action="">
            <h1 className='text-center text-2xl text-neutral-700 font-medium'>Recruiter {recruiter}</h1>
            <p className='text-sm'>Welcome Back Please sign in to continue</p>
            {recruiter==='Sign Up' && istextdata ? 
            <>
              <div className='flex items-center gap-4 my-10'>
                <label htmlFor='image'>
                  <img className='w-16 rounded-full' src={image?URL.createObjectURL(image):assets.upload_area}/>
                  <input onChange={e=>setimage(e.target.files[0])} type='file' id='image' hidden/>
                </label>
                <p>Upload Company <br/>logo</p>
              </div>
            </>:<>
              {recruiter!=='Login' &&(
                <div className='border px-4 py-2 flex items-center gap-2 rounded-full mt-5'>
                <img src={assets.person_icon}/>
                <input className='outline-none text-sm' onChange={e=>setname(e.target.value)} type='text' placeholder='Company Name' required/>
              </div>
              )}
              <div className='border px-4 py-2 flex items-center gap-2 rounded-full mt-5'>
                <img src={assets.email_icon}/>
                <input className='outline-none text-sm' onChange={e=>setemail(e.target.value)} type='email' placeholder='Email' required/>
              </div>
              <div className='border px-4 py-2 flex items-center gap-2 rounded-full mt-5'>
                <img src={assets.lock_icon}/>
                <input className='outline-none text-sm' onChange={e=>setpassword(e.target.value)} type='password' placeholder='Password' required/>
              </div>

            </>}
            {recruiter==='Login' && <p className='text-sm text-blue-600 mt-4 cursor-pointer'>Forgot Password</p>}
            <button type="submit" className='bg-blue-600 w-full text-white py-2 rounded-full'>
                {recruiter==='Login'?'login':istextdata?'Sign Up':'next'}
            </button>
            {recruiter==='Login' ? (
              <p className='mt-5 text-center'>Don't Have an account? <span className='text-blue-600 cursor-pointer' onClick={()=>setrecruiter('Sign Up')}>Sign Up</span></p>
            ):(
              <p className='mt-5 text-center'>Already have an account <span className='text-blue-600 cursor-pointer' onClick={()=>setrecruiter('Login')}>Login</span></p>
            )}
            <img onClick={e=>setshowrecruiter(false)} className='absolute top-5 right-5 cursor-pointer' src={assets.cross_icon}/>
        </form>
    </div>
  ) : null 
}

export default Recruiter