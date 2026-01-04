import React from 'react'
import type { Metadata } from "next";
import Background from '@/components/background'
import home from '@/public/background/home.png'
import Header from '@/components/header'
export const metadata: Metadata = {
  title: "Home",
  description: "Home app",
};
const linkData=[
  {
    href: '/',
    label: 'Home',
  },
  {
    href: '/demo1-dashboard',
    label: 'demo1-dashboard',
  },
  {
    href: '/demo2-nav',
    label: 'demo2-nav',
  },
  {
    href: '/demo3-antd',
    label: 'demo3-antd',
  },
]
export default function page(
  {children}: {children: React.ReactNode}
) {
  return (
    
    <div>
      <Header linkData={linkData} />
      <Background imageUrl={home} alt='home' content='Home' />
      root
      {children}
    </div>
    
  )
}
