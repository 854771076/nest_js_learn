"use client"
import React from 'react'
import Link from 'next/link'


export default function template({children}: {children: React.ReactNode}) {
  const [count, setCount] = React.useState(0)
  return (
    <div className='border border-white border-dashed p-4 w-1/2 mx-auto mt-10 text-white'>
     <h2>dashboard template {count}</h2>
     <button onClick={() => setCount(count + 1)} className='bg-purple-500 text-white px-4 py-2 rounded-md'>click me</button>
     {children}
    </div>
    
  )
}
