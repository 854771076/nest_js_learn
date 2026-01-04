import React from 'react'
import type { Metadata } from "next";
import Background from '@/components/background'
import scale from '@/public/background/scale.png'
export const metadata: Metadata = {
    title: "Scale",
    description: "Scale app",
  };
export default function page({children}: {children: React.ReactNode}) {
  return (
    <div>
      <h1>scale</h1>
      <Background imageUrl={scale} alt='scale' content='scale' />
      
      {children}
    </div>
  )
}
