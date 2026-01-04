import React from 'react'
import type { Metadata } from "next";
import Background from '@/components/background'
import performance from '@/public/background/performance.png'
export const metadata: Metadata = {
    title: "Performance",
    description: "Performance app",
  };
export default function page({children}: {children: React.ReactNode}) {
  return (
    <div>
      <h1>performance</h1>
      <Background imageUrl={performance} alt='performance' content='performance' />
      {children}
    </div>
  )
}
