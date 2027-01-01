import React from 'react'
import {motion} from 'framer-motion'

const PageTransition = () => {
  return (
    <>
    <motion.div className='fixed inset-0 z-9999 bg-[#174d38] pointer-events-none' initial={{scaleX: 1}} animate={{scaleX: 0}} transition={{
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1]
    }} style={{
        transformOrigin: "left"
    }} />
    
    
    </>
  )
}

export default PageTransition