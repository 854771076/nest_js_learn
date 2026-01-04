"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Background from '@/components/background'
import home from '@/public/background/home.png'
import Header from '@/components/header'
const linkData=[
  {
    href: '/home',
    label: 'Home',
  },
  {
    href: '/demo3-antd',
    label: 'demo3-antd',
  },
  {
    href: '/demo3-antd/button',
    label: 'button',
  }
]
export default function layout({children}: {children: React.ReactNode}) {
  const [count, setCount] = React.useState(0)
  const pathname = usePathname()
  return (
    <div>
      <Header linkData={linkData} />
      <Background imageUrl={home} alt='home' content='Home' />
     {children}
    </div>
    
  )
}
