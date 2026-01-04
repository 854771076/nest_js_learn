"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const linkData=[
    {
    href: '/demo1-dashboard',
    label: 'dashboard',
  },
  {
    href: '/demo1-dashboard/about',
    label: 'about',
  },
  {
    href: '/demo1-dashboard/settings',
    label: 'settings',
  },
]
export default function layout({children}: {children: React.ReactNode}) {
  const [count, setCount] = React.useState(0)
  const pathname = usePathname()
  return (
    <div className='border border-white border-dashed p-4 w-1/2 mx-auto mt-10 text-white'>
    <div className='flex gap-4 font-bold text-lg mb-4 '>
        {linkData.map((item) => (
          <Link key={item.href} href={item.href} className={pathname === item.href ? 'text-purple-500' : ''}>{item.label}</Link>
        ))}
    </div>
     
     <h2>dashboard layout {pathname} {count}</h2>
     <button onClick={() => setCount(count + 1)} className='bg-purple-500 text-white px-4 py-2 rounded-md'>click me</button>
     {children}
    </div>
    
  )
}
