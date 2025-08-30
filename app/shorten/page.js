"use client"
import Link from 'next/link'
import React, { useState } from 'react'


function page() {
  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [genrate, setgenrate] = useState("")
  const handlegenrate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "url": url,
      "shorturl": shorturl
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/genrate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setgenrate(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
        alert(result.message)
        seturl("")
        setshorturl("")
      })
      .catch((error) => console.error(error));
  }
  return (
    <div className='mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg flex flex-col gap-4'>
      <h1 className='font-bold text-2xl'>Genrate your short URL now</h1>
      <div className='flex flex-col gap-2'>
        <input className='bg-white py-2 px-4 focus:outline-purple-500 rounded-md-2' type='text' value={url} onChange={e => { seturl(e.target.value) }} placeholder='Enter your URL' />
        <input className='bg-white py-2 px-4 focus:outline-purple-500 rounded-md-2' type='text' value={shorturl} onChange={e => { setshorturl(e.target.value) }} placeholder='Enter your prefered URL' />
        <button className='bg-purple-400 shadow-lg rounded-lg font-bold p-3 py-1 my-3 text-white cursor-pointer' onClick={handlegenrate}>Genrate</button>
      </div>
      {genrate && 
      <>
      <span className='font-bold text-xl'>Your Link:</span>
      <Link target="_blank" href={genrate}>  {genrate}</Link>
      </>}
    </div>
  )
}

export default page