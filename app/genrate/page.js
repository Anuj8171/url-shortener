"use client"
import React, { useState } from 'react'

const genrate = () => {
    const [url, setUrl] =useState("")
    const [shortUrl, setShortUrl] = useState("")
    const[genrated , setGenrated] = useState(false);
    async function apiCall(){
        const res = await fetch("/api/generate",{
            method:"POST",
            headers:{ "Content-Type":"application/json"},       
            body:JSON.stringify({url,shortUrl})
        })
        const data = await res.json();    
        alert(data.message);
        if(data.success){
            setGenrated(process.env.NEXT_PUBLIC_BASE_URL + "/" + shortUrl);
            setUrl("");
            setShortUrl("");
        }




    }
    function handleChange(e){
        setUrl(e.target.value)
    }
  return (
    <div className='mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg flex flex-col gap-6'>
      <h1 className='font-bold text-2xl'>
        Genrate your short url here
      </h1>
      <div className='flex flex-col gap-2'>
        <input value={url} type='text' className='px-4 py-2 bg-white focus:outline-purple-600 rounded-md' placeholder='Enter the url'  onChange={handleChange}/>
        <input value={shortUrl} type='text' className='px-4 py-2 bg-white focus:outline-purple-600 rounded-md' placeholder='Enter the preferred short URL text' onChange={e=>{setShortUrl(e.target.value)}}/>
        
        <button onClick={apiCall} className='bg-purple-600 text-white px-4 py-2 my-3 rounded-md'>Genrate</button>
      </div>
      {genrated && <div className='bg-green-100 px-4 py-2 rounded-md'>
        <p className='text-green-700 font-bold'>Your short URL is:</p>
        <a href={genrated}   className='text-green-500' target="_blank" rel="noopener noreferrer">{genrated}</a>
      </div>}

    </div>
  )
}

export default genrate
