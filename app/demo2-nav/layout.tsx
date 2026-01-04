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
    href: '/demo2-nav',
    label: 'demo2-nav',
  },
  {
    href: '/demo2-nav/performance',
    label: 'performance',
  },
  {
    href: '/demo2-nav/reliability',
    label: 'reliability',
  },
  {
    href: '/demo2-nav/scale',
    label: 'scale',
  },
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
