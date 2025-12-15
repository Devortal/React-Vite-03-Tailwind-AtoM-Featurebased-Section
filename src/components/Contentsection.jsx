import React from 'react'
import Rightcontent from './Rightcontent'
import Leftcontent from './Leftcontent'

const Contentsection = () => {
  return (
    <div className='flex justify-between gap-10 h-[70vh]'>
        <Leftcontent />
        <Rightcontent />
    </div>
  )
}

export default Contentsection
