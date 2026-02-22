import { createContext, useEffect } from "react";
import { useState } from "react";
import { jobsData } from "../assets/assets";
export const Appcontext=createContext()

export const AppContextProvider=(props)=>{
   const [searchFilter,setsearchFilter]=useState({
    title:'',
    Location:'',
   })
   const [isSearched,setisSearched]=useState(false)
   const [jobs,setjobs]=useState([])
   const [showrecruiter,setshowrecruiter]=useState(false)
   const fetchJobs=async()=>{
     setjobs(jobsData)
   }
   useEffect(()=>{
     fetchJobs()
   },[])
   const value={
    setsearchFilter,searchFilter,
    isSearched,setisSearched,jobs,setjobs,showrecruiter,setshowrecruiter,
   }
   return(
    <Appcontext.Provider value={value}>
        {props.children}
    </Appcontext.Provider>
   )
}