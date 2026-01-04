import React from 'react'
import type { Metadata } from "next";
import Background from '@/components/background'
import dashboard from '@/public/background/dashboard.png'
export const metadata: Metadata = {
    title: "Dashboard",
    description: "Dashboard app",
  };
export default function page({children}: {children: React.ReactNode}) {
  return (
    <div>
      <h1>dashboard</h1>
      <Background imageUrl={dashboard} alt='dashboard' content='dashboard' />
      {children}
    </div>
  )
}
