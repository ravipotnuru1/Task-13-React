import React, { useEffect, useState } from 'react'

export default function UseFetchData(url) {
  const[data, setData] = useState([])
  const[loading, setLoading] = useState(false)
  const[error, setError] =useState(null)

  useEffect(()=>{
    async function fetchData() {
      try{
        setLoading(true)
        const response = await fetch(url);
        if(!response.ok){
          throw new Error("Failed to Fetch")
        }

        const result = await response.json();
        setData(result)

      }catch(err){
          setError(err.message);
      }
      finally{
        setLoading(false)
      }
      
    }
    fetchData();
  },[url])
  return {data, loading , error}
}
