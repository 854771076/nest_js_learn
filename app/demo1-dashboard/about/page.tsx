import React from 'react'
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "About",
    description: "About app",
  };
export default function page({children}: {children: React.ReactNode}) {
  return (
    <div>
      <h1>about content</h1>
      {children}
    </div>
  )
}
