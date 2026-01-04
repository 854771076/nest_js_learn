"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface HeaderProps {
    linkData: {
        href: string,
        label: string,
    }[]
}
export default function Header({linkData}: HeaderProps) {
  const pathname = usePathname()
  return (
    <div className='flex justify-between pt-8 container mx-auto text-white items-baseline'>
            <Link href="/" className={pathname === linkData[0].href ? 'text-purple-500 text-3xl font-bold' : 'text-3xl font-bold'}>{linkData[0].label}</Link>
            <div className="text-xl space-x-2">
            {linkData.slice(1).map((item) => (
              <Link  key={item.href} href={item.href} className={pathname === item.href ? 'text-purple-500' : ''}>{item.label}</Link>
            ))}
            </div>
            
        </div>
  )
}
