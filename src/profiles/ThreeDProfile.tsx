import React from 'react'
import Three from '@/components/profile-comp/ThreeDComponents/Three'
type Props = {}

const ThreeDProfile = (props: Props) => {
  return (
    <div>
      <div>
        <p className='text-2xl font-bold'>3D Analysis of POD </p>
        <p className='text-muted-foreground'>Orbit, Hover or Pan to view other sides of the pod.</p>
      </div>
      <Three/>
      </div>
  )
}

export default ThreeDProfile