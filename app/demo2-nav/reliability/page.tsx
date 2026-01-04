import React from 'react'
import type { Metadata } from "next";
import Background from '@/components/background'
import reliability from '@/public/background/reliability.png'
export const metadata: Metadata = {
    title: "Reliability",
    description: "reliability app",
  };
export default function page({children}: {children: React.ReactNode}) {
  return (
    <div>
      <h1>reliability</h1>
      <Background imageUrl={reliability} alt='reliability' content='reliability' />
      
      {children}
    </div>
  )
}
