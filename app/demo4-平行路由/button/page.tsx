"use client"
import React from 'react';
import { Button } from 'antd';


export default function page(
  {children}: {children: React.ReactNode}
) {
  const [count, setCount] = React.useState(0)
  return (
    
    <div>
      <Button type="primary" onClick={() => setCount(count + 1)}>Button</Button>
      <p>count: {count}</p>
      {children}
    </div>
    
  )
}
