import React from 'react'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Home app",
};

export default function page(
  {children}: {children: React.ReactNode}
) {
  return (
    
    <div>
      {children}
    </div>
    
  )
}
