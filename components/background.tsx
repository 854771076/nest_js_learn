import React from 'react'
import Link from 'next/link'
import Image,{StaticImageData} from 'next/image'


interface BackgroundProps {
  imageUrl:StaticImageData,
  alt:string,
  content:string
}

export default function background(props: BackgroundProps) {
  
  return (
    <div className='absolute inset-0 z-[-1]'>
      <Image
        src={props.imageUrl}
        alt={props.alt}
        fill
        className='object-cover'
        style={{objectFit: 'cover'}}
      />
      <div className='absolute inset-0 bg-linear-to-r from-gray-900 to-transparent'></div>
      <div className='absolute inset-0 flex items-center justify-center'>
        <h1 className='text-5xl font-bold text-white'>{props.content}</h1>
      </div>
    </div>
  )
}
